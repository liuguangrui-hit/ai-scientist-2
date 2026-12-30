var yd=0,Wh=1,Md=2;var Xh=1,Sd=2,_i=3,Qn=0,rn=1,Pe=2,ni=0,gi=1,zo=2,qh=3,Yh=4,bd=5,cs=100,wd=101,Ed=102,Td=103,Ad=104,Cd=200,Rd=201,Pd=202,Id=203,el=204,nl=205,Ld=206,Dd=207,Ud=208,Nd=209,Fd=210,Od=211,Bd=212,zd=213,kd=214,Al=0,Cl=1,Rl=2,Fs=3,Pl=4,Il=5,Ll=6,Dl=7,$h=0,Vd=1,Gd=2,Xi=0,Hd=1,Wd=2,Xd=3,qd=4,Yd=5,$d=6,Zd=7;var Zh=300,Ws=301,Xs=302,Ul=303,Nl=304,ko=306,wr=1e3,ls=1001,il=1002,sn=1003,Jd=1004;var Vo=1005;var ke=1006,Fl=1007;var vi=1008;var gn=1009,Jh=1010,Kh=1011,Ur=1012,Ol=1013,ii=1014,yi=1015,Nr=1016,Bl=1017,zl=1018,Fr=1020,jh=35902,Qh=35899,tu=1021,eu=1022,xn=1023,Er=1026,Or=1027,Br=1028,kl=1029,nu=1030,Vl=1031;var Gl=1033,Go=33776,Ho=33777,Wo=33778,Xo=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,$l=37492,Zl=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286;var Mo=2300,sl=2301,Qa=2302,Uh=2400,Nh=2401,Fh=2402;var Kd=3200,jd=3201;var Qd=0,tp=1,si="",Pn="srgb",Os="srgb-linear",So="linear",ae="srgb";var Ns=7680;var Oh=519,ep=512,np=513,ip=514,qo=515,sp=516,rp=517,op=518,ap=519,Bh=35044;var zr="300 es",jn=2e3,bo=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,rl=180/Math.PI;function Yo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function l0(i,t){return(i%t+t)%t}function hh(i,t,e){return(1-e)*i+e*t}function po(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*v);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let _=a*v;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uh.copy(this).projectOnVector(t),this.sub(uh)}reflect(t){return this.sub(uh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new N,$f=new Hi,Vt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],b=s[2],M=s[5],A=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*y+l*M,r[6]=o*p+a*_+l*A,r[1]=c*x+h*v+f*b,r[4]=c*m+h*y+f*M,r[7]=c*p+h*_+f*A,r[2]=u*x+d*v+g*b,r[5]=u*m+d*y+g*M,r[8]=u*p+d*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fh.makeScale(t,e)),this}rotate(t){return this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Vt;function iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=wo("canvas");return i.style.display="block",i}var Zf={};function Tr(i){i in Zf||(Zf[i]=!0,console.warn(i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let i={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?So:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Os]:{primaries:t,whitePoint:n,transfer:So,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Jf,fromXYZ:Kf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var Qt=c0();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=wo("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dh(s[o].image)):r.push(dh(s[o]))}else r=dh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,ph=new N,fn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=ke,o=vi,a=xn,l=gn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Yo(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wr:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wr:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Zh;fn.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,b=(p+1)/2,M=(h+u)/4,A=(f+x)/4,P=(g+m)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=A/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=P/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=P/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Eo=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mo),Aa.subVectors(this.max,mo),fr.subVectors(t.a,mo),dr.subVectors(t.b,mo),pr.subVectors(t.c,mo),ns.subVectors(dr,fr),is.subVectors(pr,dr),Is.subVectors(fr,pr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Is.z,Is.y,ns.z,0,-ns.x,is.z,0,-is.x,Is.z,0,-Is.x,-ns.y,ns.x,0,-is.y,is.x,0,-Is.y,Is.x,0];return!mh(e,fr,dr,pr,Aa)||(e=[1,0,0,0,1,0,0,0,1],!mh(e,fr,dr,pr,Aa))?!1:(Ca.crossVectors(ns,is),e=[Ca.x,Ca.y,Ca.z],mh(e,fr,dr,pr,Aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new N,new N,new N,new N,new N,new N,new N,new N],Zn=new N,Ta=new hs,fr=new N,dr=new N,pr=new N,ns=new N,is=new N,Is=new N,mo=new N,Aa=new N,Ca=new N,Ls=new N;function mh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var f0=new hs,go=new N,gh=new N,us=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;go.subVectors(t,this.center);let e=go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(go.copy(t.center).add(gh)),this.expandByPoint(go.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fi=new N,xh=new N,Ra=new N,ss=new N,_h=new N,Pa=new N,vh=new N,Cr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xh.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=ss.dot(this.direction),l=-ss.dot(Ra),c=ss.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xh).addScaledVector(Ra,u),d}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){_h.subVectors(e,t),Pa.subVectors(n,t),vh.crossVectors(_h,Pa);let o=this.direction.dot(vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,t);let l=a*this.direction.dot(Pa.crossVectors(ss,Pa));if(l<0)return null;let c=a*this.direction.dot(_h.cross(ss));if(c<0||l+c>o)return null;let h=-a*ss.dot(vh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,p0)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),rs.crossVectors(n,Cn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),rs.crossVectors(n,Cn)),rs.normalize(),Ia.crossVectors(Cn,rs),s[0]=rs.x,s[4]=Ia.x,s[8]=Cn.x,s[1]=rs.y,s[5]=Ia.y,s[9]=Cn.y,s[2]=rs.z,s[6]=Ia.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],b=n[15],M=s[0],A=s[4],P=s[8],w=s[12],E=s[1],D=s[5],O=s[9],z=s[13],G=s[2],q=s[6],X=s[10],rt=s[14],W=s[3],ct=s[7],dt=s[11],Tt=s[15];return r[0]=o*M+a*E+l*G+c*W,r[4]=o*A+a*D+l*q+c*ct,r[8]=o*P+a*O+l*X+c*dt,r[12]=o*w+a*z+l*rt+c*Tt,r[1]=h*M+f*E+u*G+d*W,r[5]=h*A+f*D+u*q+d*ct,r[9]=h*P+f*O+u*X+d*dt,r[13]=h*w+f*z+u*rt+d*Tt,r[2]=g*M+x*E+m*G+p*W,r[6]=g*A+x*D+m*q+p*ct,r[10]=g*P+x*O+m*X+p*dt,r[14]=g*w+x*z+m*rt+p*Tt,r[3]=v*M+y*E+_*G+b*W,r[7]=v*A+y*D+_*q+b*ct,r[11]=v*P+y*O+_*X+b*dt,r[15]=v*w+y*z+_*rt+b*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,b=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,M=e*v+n*y+s*_+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=v*A,t[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*A,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=y*A,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=_*A,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*p-e*f*p)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*A,t[12]=b*A,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,v=l*c,y=l*h,_=l*f,b=n.x,M=n.y,A=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+y)*A,s[9]=(m-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);let c=1/r,h=1/o,f=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===jn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new N,Jn=new ne,d0=new N(0,0,0),p0=new N(1,1,1),rs=new N,Ia=new N,Cn=new N,jf=new ne,Qf=new Hi,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,td=new N,gr=new Hi,Oi=new ne,La=new N,xo=new N,g0=new N,x0=new Hi,ed=new N(1,0,0),nd=new N(0,1,0),id=new N(0,0,1),sd={type:"added"},_0={type:"removed"},xr={type:"childadded",child:null},yh={type:"childremoved",child:null},pn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new xi,n=new Hi,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Vt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(xo,La,this.up):Oi.lookAt(La,xo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Oi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,x0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new N(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new N,Bi=new N,Mh=new N,zi=new N,_r=new N,vr=new N,rd=new N,Sh=new N,bh=new N,wh=new N,Eh=new ie,Th=new ie,Ah=new ie,ki=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Bi.subVectors(n,e),Mh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Bi),l=Kn.dot(Mh),c=Bi.dot(Bi),h=Bi.dot(Mh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Eh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,n),Ah.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Bi.subVectors(t,e),Kn.cross(Bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),Kn.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),vr.subVectors(r,n),Sh.subVectors(t,n);let l=_r.dot(Sh),c=vr.dot(Sh);if(l<=0&&c<=0)return e.copy(n);bh.subVectors(t,s);let h=_r.dot(bh),f=vr.dot(bh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_r,o);wh.subVectors(t,r);let d=_r.dot(wh),g=vr.dot(wh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(vr,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return rd.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(rd,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(_r,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=l0(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=hp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return Qt.workingToColorSpace(Qe.copy(this),t),Math.round(Jt(Qe.r*255,0,255))*65536+Math.round(Jt(Qe.g*255,0,255))*256+Math.round(Jt(Qe.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Pn){Qt.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(Da);let n=hh(os.h,Da.h,e),s=hh(os.s,Da.s,e),r=hh(os.l,Da.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Kt;Kt.NAMES=hp;var v0=0,Wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=gi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},In=class extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new N,Ua=new Wt,y0=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=po(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=po(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=po(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=po(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bh&&(t.usage=this.usage),t}};var Ao=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Co=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},M0=0,Bn=new ne,Rh=new pn,yr=new N,Rn=new hs,_o=new hs,We=new N,Ae=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?Co:Ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(Rn.min,_o.min),Rn.expandByPoint(We),We.addVectors(Rn.max,_o.max),Rn.expandByPoint(We)):(Rn.expandByPoint(_o.min),Rn.expandByPoint(_o.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),We.add(yr)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let c=new N,h=new N,f=new N,u=new Wt,d=new Wt,g=new Wt,x=new N,m=new N;function p(P,w,E){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,E),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(D),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(x),a[w].add(x),a[E].add(x),l[P].add(m),l[w].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,w=v.length;P<w;++P){let E=v[P],D=E.start,O=E.count;for(let z=D,G=D+O;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new N,_=new N,b=new N,M=new N;function A(P){b.fromBufferAttribute(s,P),M.copy(b);let w=a[P];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(M,w);let D=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,w=v.length;P<w;++P){let E=v[P],D=E.start,O=E.count;for(let z=D,G=D+O;z<G;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new _e(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new ne,Ds=new Cr,Na=new us,ad=new N,Fa=new N,Oa=new N,Ba=new N,Ph=new N,za=new N,ld=new N,ka=new N,ve=class extends pn{constructor(t=new Ae,e=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){za.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ph.fromBufferAttribute(f,t),o?za.addScaledVector(Ph,h):za.addScaledVector(Ph.sub(e),h))}e.add(za)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Ds.copy(t.ray).recast(t.near),!(Na.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Na,ad)===null||Ds.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(od),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let M=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=Va(this,p,t,n,c,h,f,M,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Va(this,o,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let M=_,A=_+1,P=_+2;s=Va(this,p,t,n,c,h,f,M,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Va(this,o,t,n,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(i,t,e,n,s,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qn,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:i}}function Va(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fa),i.getVertexPosition(l,Oa),i.getVertexPosition(c,Ba);let h=S0(i,t,e,n,Fa,Oa,Ba,ld);if(h){let f=new N;ki.getBarycoord(ld,Fa,Oa,Ba,f),s&&(h.uv=ki.getInterpolatedAttribute(s,a,l,c,f,new Wt)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,l,c,f,new Wt)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};ki.getNormal(Fa,Oa,Ba,u.normal),h.face=u,h.barycoord=f}return h}var zn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function g(x,m,p,v,y,_,b,M,A,P,w){let E=_/A,D=b/P,O=_/2,z=b/2,G=M/2,q=A+1,X=P+1,rt=0,W=0,ct=new N;for(let dt=0;dt<X;dt++){let Tt=dt*D-z;for(let $t=0;$t<q;$t++){let fe=$t*E-O;ct[x]=fe*v,ct[m]=Tt*y,ct[p]=G,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=M>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push($t/A),f.push(1-dt/P),rt+=1}}for(let dt=0;dt<P;dt++)for(let Tt=0;Tt<A;Tt++){let $t=u+Tt+q*dt,fe=u+Tt+q*(dt+1),ye=u+(Tt+1)+q*(dt+1),re=u+(Tt+1)+q*dt;l.push($t,fe,re),l.push(fe,ye,re),W+=6}a.addGroup(d,W,w),d+=W,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function b0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var up={clone:qs,merge:en},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=b0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ro=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new N,cd=new Wt,hd=new Wt,tn=class extends Ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,cd,hd),e.subVectors(hd,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mr=-90,Sr=1,cl=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new tn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new tn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new tn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let l=new tn(Mr,Sr,t,e);l.layers=this.layers,this.add(l);let c=new tn(Mr,Sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends fn{constructor(t=[],e=Ws,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ni});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=ke),new cl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oe=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Pr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ih=new N,A0=new N,C0=new Vt,mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ih.subVectors(n,e).cross(A0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Us=new us,R0=new Wt(.5,.5),Ga=new N,Io=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,p-g,b-v).normalize(),s[1].setComponents(c+o,d+h,p+g,b+v).normalize(),s[2].setComponents(c+a,d+f,p+x,b+y).normalize(),s[3].setComponents(c-a,d-f,p-x,b-y).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,d-u,p-m,b-_).normalize();else if(s[4].setComponents(c-l,d-u,p-m,b-_).normalize(),e===jn)s[5].setComponents(c+l,d+u,p+m,b+_).normalize();else if(e===bo)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=R0.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ga.x=s.normal.x>0?t.max.x:t.min.x,Ga.y=s.normal.y>0?t.max.y:t.min.y,Ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ti=class extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ul=new N,fl=new N,ud=new ne,vo=new Cr,Ha=new us,Lh=new N,fd=new N,fs=class extends pn{constructor(t=new Ae,e=new ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ul.fromBufferAttribute(e,s-1),fl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ul.distanceTo(fl);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;ud.copy(s).invert(),vo.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),y=Wa(this,t,vo,l,p,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Wa(this,t,vo,l,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=Wa(this,t,vo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Wa(this,t,vo,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ul.fromBufferAttribute(a,s),fl.fromBufferAttribute(a,r),e.distanceSqToSegment(ul,fl,Lh,fd)>n)return;Lh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lh);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var dd=new N,pd=new N,Bs=class extends fs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)dd.fromBufferAttribute(e,s),pd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+dd.distanceTo(pd);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dl=class extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new ne,zh=new Cr,Xa=new us,qa=new N,Lo=class extends pn{constructor(t=new Ae,e=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,t.ray.intersectsSphere(Xa)===!1)return;md.copy(s).invert(),zh.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);qa.fromBufferAttribute(f,m),gd(qa,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)qa.fromBufferAttribute(f,g),gd(qa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gd(i,t,e,n,s,r,o){let a=zh.distanceSqToPoint(i);if(a<e){let l=new N;zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Do=class extends fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends fn{constructor(t,e,n=ii,s,r,o,a=sn,l=sn,c,h=Er,f=1){if(h!==Er&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uo=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var pl=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function v(){let _=new N,b=new N,M=0,A=(e-t)/n;for(let P=0;P<=r;P++){let w=[],E=P/r,D=E*(e-t)+t;for(let O=0;O<=s;O++){let z=O/s,G=z*l+a,q=Math.sin(G),X=Math.cos(G);b.x=D*q,b.y=-E*n+m,b.z=D*X,f.push(b.x,b.y,b.z),_.set(q,A,X).normalize(),u.push(_.x,_.y,_.z),d.push(z,1-E),w.push(g++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let E=x[w][P],D=x[w+1][P],O=x[w+1][P+1],z=x[w][P+1];(t>0||w!==0)&&(h.push(E,D,z),M+=3),(e>0||w!==r-1)&&(h.push(D,O,z),M+=3)}c.addGroup(p,M,0),p+=M}function y(_){let b=g,M=new Wt,A=new N,P=0,w=_===!0?t:e,E=_===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let G=O/s*l+a,q=Math.cos(G),X=Math.sin(G);A.x=w*X,A.y=m*E,A.z=w*q,f.push(A.x,A.y,A.z),u.push(0,E,0),M.x=q*.5+.5,M.y=X*.5*E+.5,d.push(M.x,M.y),g++}for(let O=0;O<s;O++){let z=b+O,G=D+O;_===!0?h.push(G,G+1,z):h.push(G+1,G,z),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class i extends pl{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ya=new N,$a=new N,Dh=new N,Za=new ki,zs=class extends Ae{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(tl*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=Za;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Za.getNormal(Dh),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=f[v],b=f[y],M=Za[h[v]],A=Za[h[y]],P=`${_}_${b}`,w=`${b}_${_}`;w in u&&u[w]?(Dh.dot(u[w].normal)<=r&&(d.push(M.x,M.y,M.z),d.push(A.x,A.y,A.z)),u[w]=null):P in u||(u[P]={index0:c[v],index1:c[y],normal:Dh.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];Ya.fromBufferAttribute(a,x),$a.fromBufferAttribute(a,m),d.push(Ya.x,Ya.y,Ya.z),d.push($a.x,$a.y,$a.z)}this.setAttribute("position",new De(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function P0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=N0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return No(r,o,e,a,l,c,0),o}function fp(i,t,e,n,s){let r;if(s===q0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=xd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=xd(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(Oo(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lr(e,e.next)||Te(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(i,t,e,n,s,r,o){if(!i)return;!o&&r&&k0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?L0(i,n,s,r):I0(i)){t.push(l.i,i.i,c.i),Oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=D0(ks(i),t),No(i,t,e,n,s,r,2)):o===2&&U0(i,t,e,n,s,r):No(ks(i),t,e,n,s,r,1);break}}}function I0(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&yo(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function L0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),p=kh(d,g,t,e,n),v=kh(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&yo(a,h,l,f,c,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yo(a,h,l,f,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&yo(a,h,l,f,c,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yo(a,h,l,f,c,u,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function D0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Lr(n,s)&&pp(n,e,e.next,s)&&Fo(n,s)&&Fo(s,n)&&(t.push(n.i,e.i,s.i),Oo(e),Oo(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function U0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H0(o,a)){let l=mp(o,a);o=ks(o,o.next),l=ks(l,l.next),No(o,t,e,n,s,r,0),No(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=fp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G0(c))}s.sort(F0);for(let r=0;r<s.length;r++)e=O0(s[r],e);return e}function F0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function O0(i,t){let e=B0(i,t);if(!e)return t;let n=mp(e,i);return ks(n,n.next),ks(e,e.next)}function B0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Lr(i,e))return e;do{if(Lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&dp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Fo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&z0(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function z0(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function k0(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,V0(s)}function V0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function dp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&dp(i,t,e,n,s,r,o,a)}function H0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!W0(i,t)&&(Fo(i,t)&&Fo(t,i)&&X0(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Lr(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lr(i,t){return i.x===t.x&&i.y===t.y}function pp(i,t,e,n){let s=Ka(Te(i,t,e)),r=Ka(Te(i,t,n)),o=Ka(Te(e,n,i)),a=Ka(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&Ja(i,e,t)||r===0&&Ja(i,n,t)||o===0&&Ja(e,i,n)||a===0&&Ja(e,t,n))}function Ja(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ka(i){return i>0?1:i<0?-1:0}function W0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fo(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function X0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mp(i,t){let e=Vh(i.i,i.x,i.y),n=Vh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(i,t,e,n){let s=Vh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gh=class{static triangulate(t,e,n=2){return P0(t,e,n)}},ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_d(t),vd(n,t);let o=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vd(n,e[l]);let a=Gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _d(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vs=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),b=v+1+c*(p+1),M=v+1+c*p;d.push(y,_,M),d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Dr=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,u=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let M=b/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(M+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],b=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,M),(p!==n-1||l<Math.PI)&&d.push(_,b,M)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ml=class extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ja(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Y0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uh,endingEnd:Uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,a=2*e-n;break;case Fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=t,l=2*n-e;break;case Fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+v*o[c+b]+y*o[l+b]+_*o[f+b];return r}},_l=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},vl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Y0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=sl;var ps=class extends Ln{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Mo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};yl.prototype.ValueTypeName="color";var Ml=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="number";var Sl=class extends Gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Ln{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Mo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};bl.prototype.ValueTypeName="vector";var wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gp=new wl,El=class{constructor(t){this.manager=t!==void 0?t:gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends Ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Tl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ru="\\[\\]\\.:\\/",$0=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",Z0="[^"+ru.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",ou),K0=/(WCOD+)?/.source.replace("WCOD",Z0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),tg=new RegExp("^"+J0+K0+j0+Q0+"$"),eg=["material","materials","bones","map"],Hh=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($0,"")}static parseTrackName(t){let e=tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Hh;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);function au(i,t,e,n){let s=ng(n);switch(e){case tu:return i*t;case Br:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case nu:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case eu:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(t,8)/4;case Hl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(i){switch(i){case gn:case Jh:return{byteLength:1,components:1};case Ur:case Kh:case Nr:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case ii:case Ol:case yi:return{byteLength:4,components:1};case jh:case Qh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_g=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`struct PhysicalMaterial {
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_x=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,S1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,T1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,I1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:fg,batching_pars_vertex:dg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:xg,iridescence_fragment:_g,bumpmap_pars_fragment:vg,clipping_planes_fragment:yg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:bg,color_fragment:wg,color_pars_fragment:Eg,color_pars_vertex:Tg,color_vertex:Ag,common:Cg,cube_uv_reflection_fragment:Rg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ug,colorspace_fragment:Ng,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Kg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Hg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:fx,map_particle_fragment:dx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:xx,morphcolor_vertex:_x,morphnormal_vertex:vx,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:bx,normal_pars_fragment:wx,normal_pars_vertex:Ex,normal_vertex:Tx,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Ux,project_vertex:Nx,dithering_fragment:Fx,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Vx,shadowmap_vertex:Gx,shadowmask_pars_fragment:Hx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:$x,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:jx,transmission_pars_fragment:Qx,uv_pars_fragment:t1,uv_pars_vertex:e1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:o1,backgroundCube_frag:a1,cube_vert:l1,cube_frag:c1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:f1,distanceRGBA_frag:d1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:x1,meshbasic_vert:_1,meshbasic_frag:v1,meshlambert_vert:y1,meshlambert_frag:M1,meshmatcap_vert:S1,meshmatcap_frag:b1,meshnormal_vert:w1,meshnormal_frag:E1,meshphong_vert:T1,meshphong_frag:A1,meshphysical_vert:C1,meshphysical_frag:R1,meshtoon_vert:P1,meshtoon_frag:I1,points_vert:L1,points_frag:D1,shadow_vert:U1,shadow_frag:N1,sprite_vert:F1,sprite_frag:O1},lt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Mi={basic:{uniforms:en([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:en([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:en([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:en([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:en([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:en([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:en([lt.points,lt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:en([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:en([lt.common,lt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:en([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:en([lt.sprite,lt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:en([lt.common,lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:en([lt.lights,lt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Mi.physical={uniforms:en([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var xc={r:0,b:0,g:0},Ys=new xi,B1=new ne;function z1(i,t,e,n,s,r,o){let a=new Kt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,b=g(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===ko)?(h===void 0&&(h=new ve(new zn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:qs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ys.copy(_.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B1.makeRotationFromEuler(Ys)),h.material.toneMapped=Qt.getTransfer(b.colorSpace)!==ae,(f!==b||u!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,u=b.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ve(new Vs(2,2),new mn({name:"BackgroundMaterial",uniforms:qs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(b.colorSpace)!==ae,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(xc,su(i)),n.buffers.color.setClear(xc.r,xc.g,xc.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(E,D,O,z,G){let q=!1,X=f(z,O,D);r!==X&&(r=X,c(r.object)),q=d(E,z,O,G),q&&g(E,z,O,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(E,D,O,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,D,O){let z=O.wireframe===!0,G=n[E.id];G===void 0&&(G={},n[E.id]=G);let q=G[D.id];q===void 0&&(q={},G[D.id]=q);let X=q[z];return X===void 0&&(X=u(l()),q[z]=X),X}function u(E){let D=[],O=[],z=[];for(let G=0;G<e;G++)D[G]=0,O[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:z,object:E,attributes:{},index:null}}function d(E,D,O,z){let G=r.attributes,q=D.attributes,X=0,rt=O.getAttributes();for(let W in rt)if(rt[W].location>=0){let dt=G[W],Tt=q[W];if(Tt===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(Tt=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(Tt=E.instanceColor)),dt===void 0||dt.attribute!==Tt||Tt&&dt.data!==Tt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(E,D,O,z){let G={},q=D.attributes,X=0,rt=O.getAttributes();for(let W in rt)if(rt[W].location>=0){let dt=q[W];dt===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(dt=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(dt=E.instanceColor));let Tt={};Tt.attribute=dt,dt&&dt.data&&(Tt.data=dt.data),G[W]=Tt,X++}r.attributes=G,r.attributesNum=X,r.index=z}function x(){let E=r.newAttributes;for(let D=0,O=E.length;D<O;D++)E[D]=0}function m(E){p(E,0)}function p(E,D){let O=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;O[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),G[E]!==D&&(i.vertexAttribDivisor(E,D),G[E]=D)}function v(){let E=r.newAttributes,D=r.enabledAttributes;for(let O=0,z=D.length;O<z;O++)D[O]!==E[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function y(E,D,O,z,G,q,X){X===!0?i.vertexAttribIPointer(E,D,O,G,q):i.vertexAttribPointer(E,D,O,z,G,q)}function _(E,D,O,z){x();let G=z.attributes,q=O.getAttributes(),X=D.defaultAttributeValues;for(let rt in q){let W=q[rt];if(W.location>=0){let ct=G[rt];if(ct===void 0&&(rt==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),rt==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),ct!==void 0){let dt=ct.normalized,Tt=ct.itemSize,$t=t.get(ct);if($t===void 0)continue;let fe=$t.buffer,ye=$t.type,re=$t.bytesPerElement,Z=ye===i.INT||ye===i.UNSIGNED_INT||ct.gpuType===Ol;if(ct.isInterleavedBufferAttribute){let tt=ct.data,gt=tt.stride,Ft=ct.offset;if(tt.isInstancedInterleavedBuffer){for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et,tt.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Et=0;Et<W.locationSize;Et++)y(W.location+Et,Tt/W.locationSize,ye,dt,gt*re,(Ft+Tt/W.locationSize*Et)*re,Z)}else{if(ct.isInstancedBufferAttribute){for(let tt=0;tt<W.locationSize;tt++)p(W.location+tt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<W.locationSize;tt++)m(W.location+tt);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let tt=0;tt<W.locationSize;tt++)y(W.location+tt,Tt/W.locationSize,ye,dt,Tt*re,Tt/W.locationSize*tt*re,Z)}}else if(X!==void 0){let dt=X[rt];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(W.location,dt);break;case 3:i.vertexAttrib3fv(W.location,dt);break;case 4:i.vertexAttrib4fv(W.location,dt);break;default:i.vertexAttrib1fv(W.location,dt)}}}}v()}function b(){P();for(let E in n){let D=n[E];for(let O in D){let z=D[O];for(let G in z)h(z[G].object),delete z[G];delete D[O]}delete n[E]}}function M(E){if(n[E.id]===void 0)return;let D=n[E.id];for(let O in D){let z=D[O];for(let G in z)h(z[G].object),delete z[G];delete D[O]}delete n[E.id]}function A(E){for(let D in n){let O=n[D];if(O[E.id]===void 0)continue;let z=O[E.id];for(let G in z)h(z[G].object),delete z[G];delete O[E.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function V1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function G1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!P)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:M}}function H1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,u,y,d);for(let b=0;b!==y;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function W1(i){let t=new WeakMap;function e(o,a){return a===Ul?o.mapping=Ws:a===Nl&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ul||a===Nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vr=4,xp=[.125,.215,.35,.446,.526,.582],Js=20,lu=new Hs,_p=new Kt,cu=null,hu=0,uu=0,fu=!1,Zs=(1+Math.sqrt(5))/2,kr=1/Zs,vp=[new N(-Zs,kr,0),new N(Zs,kr,0),new N(-kr,0,Zs),new N(kr,0,Zs),new N(0,Zs,-kr),new N(0,Zs,kr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],X1=new N,yc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=X1}=r;cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cu,hu,uu),this._renderer.xr.enabled=fu,t.scissorTest=!1,_c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cu=this._renderer.getRenderTarget(),hu=this._renderer.getActiveCubeFace(),uu=this._renderer.getActiveMipmapLevel(),fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Nr,format:xn,colorSpace:Os,depthBuffer:!1},s=yp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=Y1(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,lu)}_sceneToCubeUV(t,e,n,s,r){let l=new tn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(_p),f.toneMapping=Xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new In({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new ve(new zn,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(_p),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let b=this._cubeSize;_c(s,_*b,y>2?b:0,b,b),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;_c(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vp[(s-r-1)%vp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ve(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],v=0;for(let A=0;A<Js;++A){let P=A/x,w=Math.exp(-P*P/2);p.push(w),A===0?v+=w:A<m&&(v+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let _=this._sizeLods[s],b=3*_*(s>y-Vr?s-y+Vr:0),M=4*(this._cubeSize-_);_c(e,b,M,3*_,2*_),l.setRenderTarget(e),l.render(f,lu)}};function q1(i){let t=[],e=[],n=[],s=i,r=i-Vr+1+xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Vr?l=xp[o-i+Vr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let A=M%3*2/3-1,P=M>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];v.set(w,x*g*M),y.set(u,m*g*M);let E=[M,M,M,M,M,M];_.set(E,p*g*M)}let b=new Ae;b.setAttribute("position",new _e(v,x)),b.setAttribute("uv",new _e(y,m)),b.setAttribute("faceIndex",new _e(_,p)),t.push(b),s>Vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yp(i,t,e){let n=new dn(i,t,e);return n.texture.mapping=ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _c(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y1(i,t,e){let n=new Float32Array(Js),s=new N(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Mp(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Sp(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function $1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ul||l===Nl,h=l===Ws||l===Xs;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new yc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new yc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],M=v[y+1],A=v[y+2];u.push(b,M,M,A,A,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,M=y+1,A=y+2;u.push(b,M,M,A,A,b)}}else return;let m=new(iu(u)?Co:Ao)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function K1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function j1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q1(i,t,e){let n=new WeakMap,s=new ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*b*4*f),A=new Eo(M,_,b,f);A.type=yi,A.needsUpdate=!0;let P=y*4;for(let E=0;E<f;E++){let D=m[E],O=p[E],z=v[E],G=_*b*4*E;for(let q=0;q<D.count;q++){let X=q*P;d===!0&&(s.fromBufferAttribute(D,q),M[G+X+0]=s.x,M[G+X+1]=s.y,M[G+X+2]=s.z,M[G+X+3]=0),g===!0&&(s.fromBufferAttribute(O,q),M[G+X+4]=s.x,M[G+X+5]=s.y,M[G+X+6]=s.z,M[G+X+7]=0),x===!0&&(s.fromBufferAttribute(z,q),M[G+X+8]=s.x,M[G+X+9]=s.y,M[G+X+10]=s.z,M[G+X+11]=z.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Wt(_,b)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function t_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Vp=new fn,bp=new ds(1,1),Gp=new Eo,Hp=new ll,Wp=new Po,wp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Cp=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sc(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),Ge(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),Ge(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),Ge(e,n)}}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bp.compareFunction=qo,r=bp):r=Vp,e.setTexture2D(t||r,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hp,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wp,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gp,s)}function y_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return d_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function b_(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function w_(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function E_(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T_(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A_(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C_(i,t){i.uniform1iv(this.addr,t)}function R_(i,t){i.uniform2iv(this.addr,t)}function P_(i,t){i.uniform3iv(this.addr,t)}function I_(i,t){i.uniform4iv(this.addr,t)}function L_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function F_(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vp,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hp,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wp,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function k_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return w_;case 35674:return E_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return C_;case 35667:case 35671:return R_;case 35668:case 35672:return P_;case 35669:case 35673:return I_;case 5125:return L_;case 36294:return D_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return B_;case 36289:case 36303:case 36311:case 36292:return z_}}var pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y_(e.type)}},mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}},gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Rp(i,t){i.seq.push(t),i.map[t.id]=t}function V_(i,t,e){let n=i.name,s=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rp(e,c===void 0?new pu(a,i,t):new mu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new gu(a),Rp(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);V_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G_=37297,H_=0;function W_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ip=new Vt;function X_(i){Qt._getMatrix(Ip,Qt.workingColorSpace,i);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case So:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(t),a)}else return r}function q_(i,t){let e=X_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y_(i,t){let e;switch(t){case Hd:e="Linear";break;case Wd:e="Reinhard";break;case Xd:e="Cineon";break;case qd:e="ACESFilmic";break;case $d:e="AgX";break;case Zd:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vc=new N;function $_(){Qt.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function J_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function K_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $o(i){return i!==""}function Dp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(j_,tv)}var Q_=new Map;function tv(i,t){let e=Xt[t];if(e===void 0){let n=Q_.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xu(e)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(i){return i.replace(ev,nv)}function nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:t="ENVMAP_MODE_REFRACTION";break}return t}function ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case Vd:t="ENVMAP_BLENDING_MIX";break;case Gd:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=iv(e),c=sv(e),h=rv(e),f=ov(e),u=av(e),d=Z_(e),g=J_(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter($o).join(`
`),p.length>0&&(p+=`
`)):(m=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,q_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($o).join(`
`)),o=xu(o),o=Dp(o,e),o=Up(o,e),a=xu(a),a=Dp(a,e),a=Up(a,e),o=Np(o),a=Np(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,b=Pp(s,s.VERTEX_SHADER,y),M=Pp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(M)||"",q=O.trim(),X=z.trim(),rt=G.trim(),W=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,M);else{let dt=Lp(s,b,"vertex"),Tt=Lp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+dt+`
`+Tt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||rt==="")&&(ct=!1);ct&&(D.diagnostics={runnable:W,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(b),s.deleteShader(M),P=new Gr(s,x),w=K_(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,G_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var cv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vu(t),e.set(t,n)),n}},vu=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function hv(i,t,e,n,s,r,o){let a=new To,l=new _u,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,E,D,O,z){let G=O.fog,q=z.geometry,X=w.isMeshStandardMaterial?O.environment:null,rt=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),W=rt&&rt.mapping===ko?rt.image.height:null,ct=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=dt!==void 0?dt.length:0,$t=0;q.morphAttributes.position!==void 0&&($t=1),q.morphAttributes.normal!==void 0&&($t=2),q.morphAttributes.color!==void 0&&($t=3);let fe,ye,re,Z;if(ct){let oe=Mi[ct];fe=oe.vertexShader,ye=oe.fragmentShader}else fe=w.vertexShader,ye=w.fragmentShader,l.update(w),re=l.getVertexShaderID(w),Z=l.getFragmentShaderID(w);let tt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ft=z.isInstancedMesh===!0,Et=z.isBatchedMesh===!0,jt=!!w.map,Ke=!!w.matcap,L=!!rt,Me=!!w.aoMap,kt=!!w.lightMap,Dt=!!w.bumpMap,vt=!!w.normalMap,Se=!!w.displacementMap,yt=!!w.emissiveMap,Ht=!!w.metalnessMap,He=!!w.roughnessMap,Le=w.anisotropy>0,R=w.clearcoat>0,S=w.dispersion>0,k=w.iridescence>0,$=w.sheen>0,j=w.transmission>0,Y=Le&&!!w.anisotropyMap,wt=R&&!!w.clearcoatMap,ot=R&&!!w.clearcoatNormalMap,Mt=R&&!!w.clearcoatRoughnessMap,St=k&&!!w.iridescenceMap,it=k&&!!w.iridescenceThicknessMap,ft=$&&!!w.sheenColorMap,Pt=$&&!!w.sheenRoughnessMap,bt=!!w.specularMap,ht=!!w.specularColorMap,Gt=!!w.specularIntensityMap,U=j&&!!w.transmissionMap,st=j&&!!w.thicknessMap,at=!!w.gradientMap,mt=!!w.alphaMap,et=w.alphaTest>0,K=!!w.alphaHash,_t=!!w.extensions,zt=Xi;w.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(zt=i.toneMapping);let de={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:fe,fragmentShader:ye,defines:w.defines,customVertexShaderID:re,customFragmentShaderID:Z,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Et,batchingColor:Et&&z._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&z.instanceColor!==null,instancingMorph:Ft&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Os,alphaToCoverage:!!w.alphaToCoverage,map:jt,matcap:Ke,envMap:L,envMapMode:L&&rt.mapping,envMapCubeUVHeight:W,aoMap:Me,lightMap:kt,bumpMap:Dt,normalMap:vt,displacementMap:u&&Se,emissiveMap:yt,normalMapObjectSpace:vt&&w.normalMapType===tp,normalMapTangentSpace:vt&&w.normalMapType===Qd,metalnessMap:Ht,roughnessMap:He,anisotropy:Le,anisotropyMap:Y,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Mt,dispersion:S,iridescence:k,iridescenceMap:St,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ft,sheenRoughnessMap:Pt,specularMap:bt,specularColorMap:ht,specularIntensityMap:Gt,transmission:j,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:w.transparent===!1&&w.blending===gi&&w.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:K,combine:w.combine,mapUv:jt&&x(w.map.channel),aoMapUv:Me&&x(w.aoMap.channel),lightMapUv:kt&&x(w.lightMap.channel),bumpMapUv:Dt&&x(w.bumpMap.channel),normalMapUv:vt&&x(w.normalMap.channel),displacementMapUv:Se&&x(w.displacementMap.channel),emissiveMapUv:yt&&x(w.emissiveMap.channel),metalnessMapUv:Ht&&x(w.metalnessMap.channel),roughnessMapUv:He&&x(w.roughnessMap.channel),anisotropyMapUv:Y&&x(w.anisotropyMap.channel),clearcoatMapUv:wt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(w.sheenRoughnessMap.channel),specularMapUv:bt&&x(w.specularMap.channel),specularColorMapUv:ht&&x(w.specularColorMap.channel),specularIntensityMapUv:Gt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:st&&x(w.thicknessMap.channel),alphaMapUv:mt&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(vt||Le),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(jt||mt),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:$t,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:jt&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:yt&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pe,flipSided:w.side===rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:_t&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&w.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)E.push(D),E.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(v(E,w),y(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function v(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function y(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let E=g[w.type],D;if(E){let O=Mi[E];D=up.clone(O.uniforms)}else D=w.uniforms;return D}function b(w,E){let D;for(let O=0,z=h.length;O<z;O++){let G=h[O];if(G.cacheKey===E){D=G,++D.usedTimes;break}}return D===void 0&&(D=new lv(i,E,w,r),h.push(D)),D}function M(w){if(--w.usedTimes===0){let E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:P}}function uv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Op(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||fv),n.length>1&&n.sort(u||Op),s.length>1&&s.sort(u||Op)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function dv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Kt};break;case"SpotLight":e={position:new N,direction:new N,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new pv,e=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ne,o=new ne;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,b=0,M=0,A=0;c.sort(xv);for(let w=0,E=c.length;w<E;w++){let D=c[w],O=D.color,z=D.intensity,G=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=O.r*z,f+=O.g*z,u+=O.b*z;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],z);A++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let rt=D.shadow,W=e.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=X,d++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(O).multiplyScalar(z),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;let rt=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,rt.updateMatrices(D),D.castShadow&&M++),n.spotLightMatrix[x]=rt.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=q,_++}x++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(O).multiplyScalar(z),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=X,m++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let rt=D.shadow,W=e.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,W.shadowCameraNear=rt.camera.near,W.shadowCameraFar=rt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=X,g++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(z),X.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==b||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-M,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=b,P.numLightProbes=A,n.version=gv++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function zp(i){let t=new _v(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zp(i),t.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`;function Sv(i,t,e){let n=new Io,s=new Wt,r=new Wt,o=new ie,a=new ml({depthPacking:jd}),l=new gl,c={},h=e.maxTextureSize,f={[Qn]:rn,[rn]:Qn,[Pe]:Pe},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(M,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ni),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=p!==_i&&this.type===_i,G=p===_i&&this.type!==_i;for(let q=0,X=M.length;q<X;q++){let rt=M[q],W=rt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();if(s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||z===!0||G===!0){let Tt=this.type!==_i?{minFilter:sn,magFilter:sn}:{};W.map!==null&&W.map.dispose(),W.map=new dn(s.x,s.y,Tt),W.map.texture.name=rt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let dt=W.getViewportCount();for(let Tt=0;Tt<dt;Tt++){let $t=W.getViewport(Tt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),O.viewport(o),W.updateMatrices(rt,Tt),n=W.getFrustum(),_(A,P,W.camera,rt,this.type)}W.isPointLightShadow!==!0&&this.type===_i&&v(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,E,D)};function v(M,A){let P=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new dn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,P,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,P,d,x,null)}function y(M,A,P,w){let E=null,D=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)E=D;else if(E=P.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=E.uuid,z=A.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let q=G[z];q===void 0&&(q=E.clone(),G[z]=q,A.addEventListener("dispose",b)),E=q}if(E.visible=A.visible,E.wireframe=A.wireframe,w===_i?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let O=i.properties.get(E);O.light=P}return E}function _(M,A,P,w,E){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===_i)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let z=t.update(M),G=M.material;if(Array.isArray(G)){let q=z.groups;for(let X=0,rt=q.length;X<rt;X++){let W=q[X],ct=G[W.materialIndex];if(ct&&ct.visible){let dt=y(M,ct,w,E);M.onBeforeShadow(i,M,A,P,z,dt,W),i.renderBufferDirect(P,null,z,dt,M,W),M.onAfterShadow(i,M,A,P,z,dt,W)}}}else if(G.visible){let q=y(M,G,w,E);M.onBeforeShadow(i,M,A,P,z,q,null),i.renderBufferDirect(P,null,z,q,M,null),M.onAfterShadow(i,M,A,P,z,q,null)}}let O=M.children;for(let z=0,G=O.length;z<G;z++)_(O[z],A,P,w,E)}function b(M){M.target.removeEventListener("dispose",b);for(let P in c){let w=c[P],E=M.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var bv={[Al]:Cl,[Rl]:Ll,[Pl]:Dl,[Fs]:Il,[Cl]:Al,[Ll]:Rl,[Dl]:Pl,[Il]:Fs};function wv(i,t){function e(){let U=!1,st=new ie,at=null,mt=new ie(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(i.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,K,_t,zt,de){de===!0&&(et*=zt,K*=zt,_t*=zt),st.set(et,K,_t,zt),mt.equals(st)===!1&&(i.clearColor(et,K,_t,zt),mt.copy(st))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,mt=null,et=null;return{setReversed:function(K){if(st!==K){let _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=K;let zt=et;et=null,this.setClear(zt)}},getReversed:function(){return st},setTest:function(K){K?tt(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(K){at!==K&&!U&&(i.depthMask(K),at=K)},setFunc:function(K){if(st&&(K=bv[K]),mt!==K){switch(K){case Al:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case Pl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=K}},setLocked:function(K){U=K},setClear:function(K){et!==K&&(st&&(K=1-K),i.clearDepth(K),et=K)},reset:function(){U=!1,at=null,mt=null,et=null,st=!1}}}function s(){let U=!1,st=null,at=null,mt=null,et=null,K=null,_t=null,zt=null,de=null;return{setTest:function(oe){U||(oe?tt(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(oe){st!==oe&&!U&&(i.stencilMask(oe),st=oe)},setFunc:function(oe,Ui,pi){(at!==oe||mt!==Ui||et!==pi)&&(i.stencilFunc(oe,Ui,pi),at=oe,mt=Ui,et=pi)},setOp:function(oe,Ui,pi){(K!==oe||_t!==Ui||zt!==pi)&&(i.stencilOp(oe,Ui,pi),K=oe,_t=Ui,zt=pi)},setLocked:function(oe){U=oe},setClear:function(oe){de!==oe&&(i.clearStencil(oe),de=oe)},reset:function(){U=!1,st=null,at=null,mt=null,et=null,K=null,_t=null,zt=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,M=null,A=new Kt(0,0,0),P=0,w=!1,E=null,D=null,O=null,z=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=rt>=1):W.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=rt>=2);let ct=null,dt={},Tt=i.getParameter(i.SCISSOR_BOX),$t=i.getParameter(i.VIEWPORT),fe=new ie().fromArray(Tt),ye=new ie().fromArray($t);function re(U,st,at,mt){let et=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<at;_t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return K}let Z={};Z[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Fs),Dt(!1),vt(Wh),tt(i.CULL_FACE),Me(ni);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function gt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ft(U,st){return f[U]!==st?(i.bindFramebuffer(U,st),f[U]=st,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Et(U,st){let at=d,mt=!1;if(U){at=u.get(st),at===void 0&&(at=[],u.set(st,at));let et=U.textures;if(at.length!==et.length||at[0]!==i.COLOR_ATTACHMENT0){for(let K=0,_t=et.length;K<_t;K++)at[K]=i.COLOR_ATTACHMENT0+K;at.length=et.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function jt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let Ke={[cs]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Ke[Td]=i.MIN,Ke[Ad]=i.MAX;let L={[Cd]:i.ZERO,[Rd]:i.ONE,[Pd]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Nd]:i.ONE_MINUS_DST_COLOR,[Dd]:i.ONE_MINUS_DST_ALPHA,[Od]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[kd]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(U,st,at,mt,et,K,_t,zt,de,oe){if(U===ni){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),U!==bd){if(U!==m||oe!==w){if((p!==cs||_!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,_=cs),oe)switch(U){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.ONE,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,b=null,M=null,A.set(0,0,0),P=0,m=U,w=oe}return}et=et||st,K=K||at,_t=_t||mt,(st!==p||et!==_)&&(i.blendEquationSeparate(Ke[st],Ke[et]),p=st,_=et),(at!==v||mt!==y||K!==b||_t!==M)&&(i.blendFuncSeparate(L[at],L[mt],L[K],L[_t]),v=at,y=mt,b=K,M=_t),(zt.equals(A)===!1||de!==P)&&(i.blendColor(zt.r,zt.g,zt.b,de),A.copy(zt),P=de),m=U,w=!1}function kt(U,st){U.side===Pe?gt(i.CULL_FACE):tt(i.CULL_FACE);let at=U.side===rn;st&&(at=!at),Dt(at),U.blending===gi&&U.transparent===!1?Me(ni):Me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let mt=U.stencilWrite;a.setTest(mt),mt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){E!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),E=U)}function vt(U){U!==yd?(tt(i.CULL_FACE),U!==D&&(U===Wh?i.cullFace(i.BACK):U===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),D=U}function Se(U){U!==O&&(X&&i.lineWidth(U),O=U)}function yt(U,st,at){U?(tt(i.POLYGON_OFFSET_FILL),(z!==st||G!==at)&&(i.polygonOffset(st,at),z=st,G=at)):gt(i.POLYGON_OFFSET_FILL)}function Ht(U){U?tt(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function He(U){U===void 0&&(U=i.TEXTURE0+q-1),ct!==U&&(i.activeTexture(U),ct=U)}function Le(U,st,at){at===void 0&&(ct===null?at=i.TEXTURE0+q-1:at=ct);let mt=dt[at];mt===void 0&&(mt={type:void 0,texture:void 0},dt[at]=mt),(mt.type!==U||mt.texture!==st)&&(ct!==at&&(i.activeTexture(at),ct=at),i.bindTexture(U,st||Z[U]),mt.type=U,mt.texture=st)}function R(){let U=dt[ct];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(U){fe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),fe.copy(U))}function Pt(U){ye.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ye.copy(U))}function bt(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let mt=at.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(st,U.name),at.set(U,mt))}function ht(U,st){let mt=c.get(st).get(U);l.get(st)!==mt&&(i.uniformBlockBinding(st,mt,U.__bindingPointIndex),l.set(st,mt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ct=null,dt={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,M=null,A=new Kt(0,0,0),P=0,w=!1,E=null,D=null,O=null,z=null,G=null,fe.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:gt,bindFramebuffer:Ft,drawBuffers:Et,useProgram:jt,setBlending:Me,setMaterial:kt,setFlipSided:Dt,setCullFace:vt,setLineWidth:Se,setPolygonOffset:yt,setScissorTest:Ht,activeTexture:He,bindTexture:Le,unbindTexture:R,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:St,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:ht,texStorage2D:ot,texStorage3D:Mt,texSubImage2D:$,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:wt,scissor:ft,viewport:Pt,reset:Gt}}function Ev(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):wo("canvas")}function x(R,S,k){let $=1,j=Le(R);if((j.width>k||j.height>k)&&($=k/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor($*j.width),wt=Math.floor($*j.height);f===void 0&&(f=g(Y,wt));let ot=S?g(Y,wt):f;return ot.width=Y,ot.height=wt,ot.getContext("2d").drawImage(R,0,0,Y,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+wt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,k,$,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=S;if(S===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),S===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){let wt=j?So:Qt.getTransfer($);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=wt===ae?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,S){let k;return R?S===null||S===ii||S===Fr?k=i.DEPTH24_STENCIL8:S===yi?k=i.DEPTH32F_STENCIL8:S===Ur&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===Fr?k=i.DEPTH_COMPONENT24:S===yi?k=i.DEPTH_COMPONENT32F:S===Ur&&(k=i.DEPTH_COMPONENT16),k}function b(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==ke?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function M(R){let S=R.target;S.removeEventListener("dispose",M),P(S),S.isVideoTexture&&h.delete(S)}function A(R){let S=R.target;S.removeEventListener("dispose",A),E(S)}function P(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,$=u.get(k);if($){let j=$[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(R),Object.keys($).length===0&&u.delete(k)}n.remove(R)}function w(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let k=R.source,$=u.get(k);delete $[S.__cacheKey],o.memory.textures--}function E(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let j=0;j<S.__webglFramebuffer[$].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[$][j]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=R.textures;for(let $=0,j=k.length;$<j;$++){let Y=n.get(k[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(R)}let D=0;function O(){D=0}function z(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function q(R,S){let k=n.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,R,S);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function X(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function rt(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Z(k,R,S);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function W(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){tt(k,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let ct={[wr]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},dt={[sn]:i.NEAREST,[Jd]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Tt={[ep]:i.NEVER,[ap]:i.ALWAYS,[np]:i.LESS,[qo]:i.LEQUAL,[ip]:i.EQUAL,[op]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function $t(R,S){if(S.type===yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ke||S.magFilter===Fl||S.magFilter===Vo||S.magFilter===vi||S.minFilter===ke||S.minFilter===Fl||S.minFilter===Vo||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ct[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ct[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ct[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Tt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Vo&&S.minFilter!==vi||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function fe(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",M));let $=S.source,j=u.get($);j===void 0&&(j={},u.set($,j));let Y=G(S);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),j[Y].usedTimes++;let wt=j[R.__cacheKey];wt!==void 0&&(j[R.__cacheKey].usedTimes--,wt.usedTimes===0&&w(S)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return k}function ye(R,S,k){return Math.floor(Math.floor(R/k)/S)}function re(R,S,k,$){let Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,$,S.data);else{Y.sort((it,ft)=>it.start-ft.start);let wt=0;for(let it=1;it<Y.length;it++){let ft=Y[wt],Pt=Y[it],bt=ft.start+ft.count,ht=ye(Pt.start,S.width,4),Gt=ye(ft.start,S.width,4);Pt.start<=bt+1&&ht===Gt&&ye(Pt.start+Pt.count-1,S.width,4)===ht?ft.count=Math.max(ft.count,Pt.start+Pt.count-ft.start):(++wt,Y[wt]=Pt)}Y.length=wt+1;let ot=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let it=0,ft=Y.length;it<ft;it++){let Pt=Y[it],bt=Math.floor(Pt.start/4),ht=Math.ceil(Pt.count/4),Gt=bt%S.width,U=Math.floor(bt/S.width),st=ht,at=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Gt,U,st,at,k,$,S.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Z(R,S,k){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let j=fe(R,S),Y=S.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+k);let wt=n.get(Y);if(Y.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+k);let ot=Qt.getPrimaries(Qt.workingColorSpace),Mt=S.colorSpace===si?null:Qt.getPrimaries(S.colorSpace),St=S.colorSpace===si||ot===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let it=x(S.image,!1,s.maxTextureSize);it=He(S,it);let ft=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),bt=y(S.internalFormat,ft,Pt,S.colorSpace,S.isVideoTexture);$t($,S);let ht,Gt=S.mipmaps,U=S.isVideoTexture!==!0,st=wt.__version===void 0||j===!0,at=Y.dataReady,mt=b(S,it);if(S.isDepthTexture)bt=_(S.format===Or,S.type),st&&(U?e.texStorage2D(i.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,ft,Pt,null));else if(S.isDataTexture)if(Gt.length>0){U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(i.TEXTURE_2D,et,bt,ht.width,ht.height,0,ft,Pt,ht.data);S.generateMipmaps=!1}else U?(st&&e.texStorage2D(i.TEXTURE_2D,mt,bt,it.width,it.height),at&&re(S,it,ft,Pt)):e.texImage2D(i.TEXTURE_2D,0,bt,it.width,it.height,0,ft,Pt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,Gt[0].width,Gt[0].height,it.depth);for(let et=0,K=Gt.length;et<K;et++)if(ht=Gt[et],S.format!==xn)if(ft!==null)if(U){if(at)if(S.layerUpdates.size>0){let _t=au(ht.width,ht.height,S.format,S.type);for(let zt of S.layerUpdates){let de=ht.data.subarray(zt*_t/ht.data.BYTES_PER_ELEMENT,(zt+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,zt,ht.width,ht.height,1,ft,de)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,bt,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,ft,Pt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,bt,ht.width,ht.height,it.depth,0,ft,Pt,ht.data)}else{U&&st&&e.texStorage2D(i.TEXTURE_2D,mt,bt,Gt[0].width,Gt[0].height);for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],S.format!==xn?ft!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,et,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,ft,Pt,ht.data):e.texImage2D(i.TEXTURE_2D,et,bt,ht.width,ht.height,0,ft,Pt,ht.data)}else if(S.isDataArrayTexture)if(U){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,bt,it.width,it.height,it.depth),at)if(S.layerUpdates.size>0){let et=au(it.width,it.height,S.format,S.type);for(let K of S.layerUpdates){let _t=it.data.subarray(K*et/it.data.BYTES_PER_ELEMENT,(K+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ft,Pt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isData3DTexture)U?(st&&e.texStorage3D(i.TEXTURE_3D,mt,bt,it.width,it.height,it.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Pt,it.data)):e.texImage3D(i.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,ft,Pt,it.data);else if(S.isFramebufferTexture){if(st)if(U)e.texStorage2D(i.TEXTURE_2D,mt,bt,it.width,it.height);else{let et=it.width,K=it.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,bt,et,K,0,ft,Pt,null),et>>=1,K>>=1}}else if(Gt.length>0){if(U&&st){let et=Le(Gt[0]);e.texStorage2D(i.TEXTURE_2D,mt,bt,et.width,et.height)}for(let et=0,K=Gt.length;et<K;et++)ht=Gt[et],U?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft,Pt,ht):e.texImage2D(i.TEXTURE_2D,et,bt,ft,Pt,ht);S.generateMipmaps=!1}else if(U){if(st){let et=Le(it);e.texStorage2D(i.TEXTURE_2D,mt,bt,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Pt,it)}else e.texImage2D(i.TEXTURE_2D,0,bt,ft,Pt,it);m(S)&&p($),wt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,k){if(S.image.length!==6)return;let $=fe(R,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let Y=n.get(j);if(j.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+k);let wt=Qt.getPrimaries(Qt.workingColorSpace),ot=S.colorSpace===si?null:Qt.getPrimaries(S.colorSpace),Mt=S.colorSpace===si||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!St&&!it?ft[K]=x(S.image[K],!0,s.maxCubemapSize):ft[K]=it?S.image[K].image:S.image[K],ft[K]=He(S,ft[K]);let Pt=ft[0],bt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Gt=y(S.internalFormat,bt,ht,S.colorSpace),U=S.isVideoTexture!==!0,st=Y.__version===void 0||$===!0,at=j.dataReady,mt=b(S,Pt);$t(i.TEXTURE_CUBE_MAP,S);let et;if(St){U&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,Pt.width,Pt.height);for(let K=0;K<6;K++){et=ft[K].mipmaps;for(let _t=0;_t<et.length;_t++){let zt=et[_t];S.format!==xn?bt!==null?U?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,zt.width,zt.height,bt,zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Gt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,zt.width,zt.height,bt,ht,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Gt,zt.width,zt.height,0,bt,ht,zt.data)}}}else{if(et=S.mipmaps,U&&st){et.length>0&&mt++;let K=Le(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(it){U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,bt,ht,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,ft[K].width,ft[K].height,0,bt,ht,ft[K].data);for(let _t=0;_t<et.length;_t++){let de=et[_t].image[K].image;U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,de.width,de.height,bt,ht,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Gt,de.width,de.height,0,bt,ht,de.data)}}else{U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt,ht,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,bt,ht,ft[K]);for(let _t=0;_t<et.length;_t++){let zt=et[_t];U?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,bt,ht,zt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Gt,bt,ht,zt.image[K])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function gt(R,S,k,$,j,Y){let wt=r.convert(k.format,k.colorSpace),ot=r.convert(k.type),Mt=y(k.internalFormat,wt,ot,k.colorSpace),St=n.get(S),it=n.get(k);if(it.__renderTarget=S,!St.__hasExternalTextures){let ft=Math.max(1,S.width>>Y),Pt=Math.max(1,S.height>>Y);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,Mt,ft,Pt,S.depth,0,wt,ot,null):e.texImage2D(j,Y,Mt,ft,Pt,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,j,it.__webglTexture,0,Se(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,j,it.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let $=S.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=_(S.stencilBuffer,j),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Se(S);yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,Y,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let $=S.textures;for(let j=0;j<$.length;j++){let Y=$[j],wt=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),Mt=y(Y.internalFormat,wt,ot,Y.colorSpace),St=Se(S);k&&yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Mt,S.width,S.height):yt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let j=$.__webglTexture,Y=Se(S);if(S.depthTexture.format===Er)yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Or)yt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function jt(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?Et(S.__webglFramebuffer[0],R):Et(S.__webglFramebuffer,R)}else if(k){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),Ft(S.__webglDepthbuffer[$],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Y)}}else{let $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ft(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(R,S,k){let $=n.get(R);S!==void 0&&gt($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&jt(R)}function L(R){let S=R.texture,k=n.get(R),$=n.get(S);R.addEventListener("dispose",A);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),Y){k.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ot]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)k.__webglFramebuffer[ot][Mt]=i.createFramebuffer()}else k.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)k.__webglFramebuffer[ot]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,Mt=j.length;ot<Mt;ot++){let St=n.get(j[ot]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ot=0;ot<j.length;ot++){let Mt=j[ot];k.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ot]);let St=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),ft=y(Mt.internalFormat,St,it,Mt.colorSpace,R.isXRRenderTarget===!0),Pt=Se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ft,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,k.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),$t(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)gt(k.__webglFramebuffer[ot][Mt],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt);else gt(k.__webglFramebuffer[ot],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,Mt=j.length;ot<Mt;ot++){let St=j[ot],it=n.get(St),ft=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),$t(ft,St),gt(k.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+ot,ft,0),m(St)&&p(ft)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),$t(ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)gt(k.__webglFramebuffer[Mt],R,S,i.COLOR_ATTACHMENT0,ot,Mt);else gt(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ot,0);m(S)&&p(ot),e.unbindTexture()}R.depthBuffer&&jt(R)}function Me(R){let S=R.textures;for(let k=0,$=S.length;k<$;k++){let j=S[k];if(m(j)){let Y=v(R),wt=n.get(j).__webglTexture;e.bindTexture(Y,wt),p(Y),e.unbindTexture()}}}let kt=[],Dt=[];function vt(R){if(R.samples>0){if(yt(R)===!1){let S=R.textures,k=R.width,$=R.height,j=i.COLOR_BUFFER_BIT,Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),ot=S.length>1;if(ot)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let it=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,k,$,0,0,k,$,j,i.NEAREST),l===!0&&(kt.length=0,Dt.length=0,kt.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(kt.push(Y),Dt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let it=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Se(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function He(R,S){let k=R.colorSpace,$=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Os&&k!==si&&(Qt.getTransfer(k)===ae?($!==xn||j!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=W,this.rebindTextures=Ke,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=yt}function Tv(i,t){function e(n,s=si){let r,o=Qt.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===Kh)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===eu)return i.RGB;if(n===xn)return i.RGBA;if(n===Er)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===Br)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===nu)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Go||n===Ho||n===Wo||n===Xo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===$l)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Uo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:Av,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new yu,p={},v=e.getContextAttributes(),y=null,_=null,b=[],M=[],A=new Wt,P=null,w=new tn;w.viewport=new ie;let E=new tn;E.viewport=new ie;let D=[w,E],O=new Tl,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=b[Z];return tt===void 0&&(tt=new Rr,b[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=b[Z];return tt===void 0&&(tt=new Rr,b[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=b[Z];return tt===void 0&&(tt=new Rr,b[Z]=tt),tt.getHandSpace()};function q(Z){let tt=M.indexOf(Z.inputSource);if(tt===-1)return;let gt=b[tt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",rt);for(let Z=0;Z<b.length;Z++){let tt=M[Z];tt!==null&&(M[Z]=null,b[Z].disconnect(tt))}z=null,G=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),d=null,u=null,f=null,s=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ft=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?Or:Er,Ft=v.stencil?Fr:ii);let jt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new dn(u.textureWidth,u.textureHeight,{format:xn,type:gn,depthTexture:new ds(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new dn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(Z){for(let tt=0;tt<Z.removed.length;tt++){let gt=Z.removed[tt],Ft=M.indexOf(gt);Ft>=0&&(M[Ft]=null,b[Ft].disconnect(gt))}for(let tt=0;tt<Z.added.length;tt++){let gt=Z.added[tt],Ft=M.indexOf(gt);if(Ft===-1){for(let jt=0;jt<b.length;jt++)if(jt>=M.length){M.push(gt),Ft=jt;break}else if(M[jt]===null){M[jt]=gt,Ft=jt;break}if(Ft===-1)break}let Et=b[Ft];Et&&Et.connect(gt)}}let W=new N,ct=new N;function dt(Z,tt,gt){W.setFromMatrixPosition(tt.matrixWorld),ct.setFromMatrixPosition(gt.matrixWorld);let Ft=W.distanceTo(ct),Et=tt.projectionMatrix.elements,jt=gt.projectionMatrix.elements,Ke=Et[14]/(Et[10]-1),L=Et[14]/(Et[10]+1),Me=(Et[9]+1)/Et[5],kt=(Et[9]-1)/Et[5],Dt=(Et[8]-1)/Et[0],vt=(jt[8]+1)/jt[0],Se=Ke*Dt,yt=Ke*vt,Ht=Ft/(-Dt+vt),He=Ht*-Dt;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(He),Z.translateZ(Ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Et[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Le=Ke+Ht,R=L+Ht,S=Se-He,k=yt+(Ft-He),$=Me*L/R*Le,j=kt*L/R*Le;Z.projectionMatrix.makePerspective(S,k,$,j,Le,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Tt(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,gt=Z.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),O.near=E.near=w.near=tt,O.far=E.far=w.far=gt,(z!==O.near||G!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,G=O.far),O.layers.mask=Z.layers.mask|6,w.layers.mask=O.layers.mask&3,E.layers.mask=O.layers.mask&5;let Ft=Z.parent,Et=O.cameras;Tt(O,Ft);for(let jt=0;jt<Et.length;jt++)Tt(Et[jt],Ft);Et.length===2?dt(O,w,E):O.projectionMatrix.copy(w.projectionMatrix),$t(Z,O,Ft)};function $t(Z,tt,gt){gt===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=rl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let fe=null;function ye(Z,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let gt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ft=!1;gt.length!==O.cameras.length&&(O.cameras.length=0,Ft=!0);for(let L=0;L<gt.length;L++){let Me=gt[L],kt=null;if(d!==null)kt=d.getViewport(Me);else{let vt=f.getViewSubImage(u,Me);kt=vt.viewport,L===0&&(t.setRenderTargetTextures(_,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(_))}let Dt=D[L];Dt===void 0&&(Dt=new tn,Dt.layers.enable(L),Dt.viewport=new ie,D[L]=Dt),Dt.matrix.fromArray(Me.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Me.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(kt.x,kt.y,kt.width,kt.height),L===0&&(O.matrix.copy(Dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ft===!0&&O.cameras.push(Dt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let L=f.getDepthInformation(gt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Et&&Et.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let L=0;L<gt.length;L++){let Me=gt[L].camera;if(Me){let kt=p[Me];kt||(kt=new Uo,p[Me]=kt);let Dt=f.getCameraImage(Me);kt.sourceTexture=Dt}}}}for(let gt=0;gt<b.length;gt++){let Ft=M[gt],Et=b[gt];Ft!==null&&Et!==void 0&&Et.update(Ft,tt,c||o)}fe&&fe(Z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let re=new kp;re.setAnimationLoop(ye),this.setAnimationLoop=function(Z){fe=Z},this.dispose=function(){}}},$s=new xi,Rv=new ne;function Pv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,$s.copy(_),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler($s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function h(v){let y=f();v.__bindingPointIndex=y;let _=i.createBuffer(),b=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,A=_.length;M<A;M++){let P=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,E=P.length;w<E;w++){let D=P[w];if(d(D,M,w,b)===!0){let O=D.__offset,z=Array.isArray(D.value)?D.value:[D.value],G=0;for(let q=0;q<z.length;q++){let X=z[q],rt=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+G,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,G),G+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,b){let M=v.value,A=y+"_"+_;if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:b[A]=M.clone(),!0;{let P=b[A];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return b[A]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(v){let y=v.uniforms,_=0,b=16;for(let A=0,P=y.length;A<P;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,D=w.length;E<D;E++){let O=w[E],z=Array.isArray(O.value)?O.value:[O.value];for(let G=0,q=z.length;G<q;G++){let X=z[G],rt=x(X),W=_%b,ct=W%rt.boundary,dt=W+ct;_+=ct,dt!==0&&b-dt<rt.storage&&(_+=b-dt),O.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=rt.storage}}}let M=_%b;return M>0&&(_+=b-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Mc=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=Pn;let M=0,A=0,P=null,w=-1,E=null,D=new ie,O=new ie,z=null,G=new Kt(0),q=0,X=e.width,rt=e.height,W=1,ct=null,dt=null,Tt=new ie(0,0,X,rt),$t=new ie(0,0,X,rt),fe=!1,ye=new Io,re=!1,Z=!1,tt=new ne,gt=new N,Ft=new ie,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function Ke(){return P===null?W:1}let L=n;function Me(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),L===null){let F="webgl2";if(L=Me(F,T),L===null)throw Me(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let kt,Dt,vt,Se,yt,Ht,He,Le,R,S,k,$,j,Y,wt,ot,Mt,St,it,ft,Pt,bt,ht,Gt;function U(){kt=new Z1(L),kt.init(),bt=new Tv(L,kt),Dt=new G1(L,kt,t,bt),vt=new wv(L,kt),Dt.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),Se=new j1(L),yt=new uv,Ht=new Ev(L,kt,vt,yt,Dt,bt,Se),He=new W1(_),Le=new $1(_),R=new sg(L),ht=new k1(L,R),S=new J1(L,R,Se,ht),k=new t_(L,S,R,Se),it=new Q1(L,Dt,Ht),ot=new H1(yt),$=new hv(_,He,Le,kt,Dt,ht,ot),j=new Pv(_,yt),Y=new dv,wt=new vv(kt),St=new z1(_,He,Le,vt,k,d,l),Mt=new Sv(_,k,Dt),Gt=new Iv(L,Se,Dt,vt),ft=new V1(L,kt,Se),Pt=new K1(L,kt,Se),Se.programs=$.programs,_.capabilities=Dt,_.extensions=kt,_.properties=yt,_.renderLists=Y,_.shadowMap=Mt,_.state=vt,_.info=Se}U();let st=new Mu(_,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(X,rt,!1))},this.getSize=function(T){return T.set(X,rt)},this.setSize=function(T,F,V=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,rt=F,e.width=Math.floor(T*W),e.height=Math.floor(F*W),V===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(X*W,rt*W).floor()},this.setDrawingBufferSize=function(T,F,V){X=T,rt=F,W=V,e.width=Math.floor(T*V),e.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Tt)},this.setViewport=function(T,F,V,H){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,F,V,H),vt.viewport(D.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy($t)},this.setScissor=function(T,F,V,H){T.isVector4?$t.set(T.x,T.y,T.z,T.w):$t.set(T,F,V,H),vt.scissor(O.copy($t).multiplyScalar(W).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){vt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){ct=T},this.setTransparentSort=function(T){dt=T},this.getClearColor=function(T){return T.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,V=!0){let H=0;if(T){let B=!1;if(P!==null){let nt=P.texture.format;B=nt===Gl||nt===Vl||nt===kl}if(B){let nt=P.texture.type,ut=nt===gn||nt===ii||nt===Ur||nt===Fr||nt===Bl||nt===zl,xt=St.getClearColor(),pt=St.getClearAlpha(),Rt=xt.r,Ut=xt.g,At=xt.b;ut?(g[0]=Rt,g[1]=Ut,g[2]=At,g[3]=pt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Rt,x[1]=Ut,x[2]=At,x[3]=pt,L.clearBufferiv(L.COLOR,0,x))}else H|=L.COLOR_BUFFER_BIT}F&&(H|=L.DEPTH_BUFFER_BIT),V&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),St.dispose(),Y.dispose(),wt.dispose(),yt.dispose(),He.dispose(),Le.dispose(),k.dispose(),ht.dispose(),Gt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",pi),st.removeEventListener("sessionend",Gf),Rs.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=Se.autoReset,F=Mt.enabled,V=Mt.autoUpdate,H=Mt.needsUpdate,B=Mt.type;U(),Se.autoReset=T,Mt.enabled=F,Mt.autoUpdate=V,Mt.needsUpdate=H,Mt.type=B}function et(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let F=T.target;F.removeEventListener("dispose",K),_t(F)}function _t(T){zt(T),yt.remove(T)}function zt(T){let F=yt.get(T).programs;F!==void 0&&(F.forEach(function(V){$.releaseProgram(V)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,H,B,nt){F===null&&(F=Et);let ut=B.isMesh&&B.matrixWorld.determinant()<0,xt=n0(T,F,V,H,B);vt.setMaterial(H,ut);let pt=V.index,Rt=1;if(H.wireframe===!0){if(pt=S.getWireframeAttribute(V),pt===void 0)return;Rt=2}let Ut=V.drawRange,At=V.attributes.position,Zt=Ut.start*Rt,le=(Ut.start+Ut.count)*Rt;nt!==null&&(Zt=Math.max(Zt,nt.start*Rt),le=Math.min(le,(nt.start+nt.count)*Rt)),pt!==null?(Zt=Math.max(Zt,0),le=Math.min(le,pt.count)):At!=null&&(Zt=Math.max(Zt,0),le=Math.min(le,At.count));let Re=le-Zt;if(Re<0||Re===1/0)return;ht.setup(B,H,xt,V,pt);let ge,ue=ft;if(pt!==null&&(ge=R.get(pt),ue=Pt,ue.setIndex(ge)),B.isMesh)H.wireframe===!0?(vt.setLineWidth(H.wireframeLinewidth*Ke()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(B.isLine){let Ct=H.linewidth;Ct===void 0&&(Ct=1),vt.setLineWidth(Ct*Ke()),B.isLineSegments?ue.setMode(L.LINES):B.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else B.isPoints?ue.setMode(L.POINTS):B.isSprite&&ue.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ct=B._multiDrawStarts,we=B._multiDrawCounts,te=B._multiDrawCount,Tn=pt?R.get(pt).bytesPerElement:1,hr=yt.get(H).currentProgram.getUniforms();for(let An=0;An<te;An++)hr.setValue(L,"_gl_DrawID",An),ue.render(Ct[An]/Tn,we[An])}else if(B.isInstancedMesh)ue.renderInstances(Zt,Re,B.count);else if(V.isInstancedBufferGeometry){let Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,we=Math.min(V.instanceCount,Ct);ue.renderInstances(Zt,Re,we)}else ue.render(Zt,Re)};function de(T,F,V){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,Ea(T,F,V),T.side=Qn,T.needsUpdate=!0,Ea(T,F,V),T.side=Pe):Ea(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),p=wt.get(V),p.init(F),y.push(p),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let H=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let nt=B.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){let xt=nt[ut];de(xt,V,B),H.add(xt)}else de(nt,V,B),H.add(nt)}),p=y.pop(),H},this.compileAsync=function(T,F,V=null){let H=this.compile(T,F,V);return new Promise(B=>{function nt(){if(H.forEach(function(ut){yt.get(ut).currentProgram.isReady()&&H.delete(ut)}),H.size===0){B(T);return}setTimeout(nt,10)}kt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let oe=null;function Ui(T){oe&&oe(T)}function pi(){Rs.stop()}function Gf(){Rs.start()}let Rs=new kp;Rs.setAnimationLoop(Ui),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(T){oe=T,st.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},st.addEventListener("sessionstart",pi),st.addEventListener("sessionend",Gf),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,P),p=wt.get(T,y.length),p.init(F),y.push(p),tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ye.setFromProjectionMatrix(tt,jn,F.reversedDepth),Z=this.localClippingEnabled,re=ot.init(this.clippingPlanes,Z),m=Y.get(T,v.length),m.init(),v.push(m),st.enabled===!0&&st.isPresenting===!0){let nt=_.xr.getDepthSensingMesh();nt!==null&&lh(nt,F,-1/0,_.sortObjects)}lh(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,dt),jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,jt&&St.addToRenderList(m,T),this.info.render.frame++,re===!0&&ot.beginShadows();let V=p.state.shadowsArray;Mt.render(V,T,F),re===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,B=m.transmissive;if(p.setupLights(),F.isArrayCamera){let nt=F.cameras;if(B.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){let pt=nt[ut];Wf(H,B,T,pt)}jt&&St.render(T);for(let ut=0,xt=nt.length;ut<xt;ut++){let pt=nt[ut];Hf(m,T,pt,pt.viewport)}}else B.length>0&&Wf(H,B,T,F),jt&&St.render(T),Hf(m,T,F);P!==null&&A===0&&(Ht.updateMultisampleRenderTarget(P),Ht.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(_,T,F),ht.resetDefaultState(),w=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],re===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lh(T,F,V,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ye.intersectsSprite(T)){H&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);let ut=k.update(T),xt=T.material;xt.visible&&m.push(T,ut,xt,V,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ye.intersectsObject(T))){let ut=k.update(T),xt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ft.copy(ut.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(xt)){let pt=ut.groups;for(let Rt=0,Ut=pt.length;Rt<Ut;Rt++){let At=pt[Rt],Zt=xt[At.materialIndex];Zt&&Zt.visible&&m.push(T,ut,Zt,V,Ft.z,At)}}else xt.visible&&m.push(T,ut,xt,V,Ft.z,null)}}let nt=T.children;for(let ut=0,xt=nt.length;ut<xt;ut++)lh(nt[ut],F,V,H)}function Hf(T,F,V,H){let B=T.opaque,nt=T.transmissive,ut=T.transparent;p.setupLightsView(V),re===!0&&ot.setGlobalState(_.clippingPlanes,V),H&&vt.viewport(D.copy(H)),B.length>0&&wa(B,F,V),nt.length>0&&wa(nt,F,V),ut.length>0&&wa(ut,F,V),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Wf(T,F,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new dn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Nr:gn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let nt=p.state.transmissionRenderTarget[H.id],ut=H.viewport||D;nt.setSize(ut.z*_.transmissionResolutionScale,ut.w*_.transmissionResolutionScale);let xt=_.getRenderTarget(),pt=_.getActiveCubeFace(),Rt=_.getActiveMipmapLevel();_.setRenderTarget(nt),_.getClearColor(G),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),jt&&St.render(V);let Ut=_.toneMapping;_.toneMapping=Xi;let At=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),re===!0&&ot.setGlobalState(_.clippingPlanes,H),wa(T,V,H),Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let le=0,Re=F.length;le<Re;le++){let ge=F[le],ue=ge.object,Ct=ge.geometry,we=ge.material,te=ge.group;if(we.side===Pe&&ue.layers.test(H.layers)){let Tn=we.side;we.side=rn,we.needsUpdate=!0,Xf(ue,V,H,Ct,we,te),we.side=Tn,we.needsUpdate=!0,Zt=!0}}Zt===!0&&(Ht.updateMultisampleRenderTarget(nt),Ht.updateRenderTargetMipmap(nt))}_.setRenderTarget(xt,pt,Rt),_.setClearColor(G,q),At!==void 0&&(H.viewport=At),_.toneMapping=Ut}function wa(T,F,V){let H=F.isScene===!0?F.overrideMaterial:null;for(let B=0,nt=T.length;B<nt;B++){let ut=T[B],xt=ut.object,pt=ut.geometry,Rt=ut.group,Ut=ut.material;Ut.allowOverride===!0&&H!==null&&(Ut=H),xt.layers.test(V.layers)&&Xf(xt,F,V,pt,Ut,Rt)}}function Xf(T,F,V,H,B,nt){T.onBeforeRender(_,F,V,H,B,nt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,F,V,H,T,nt),B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=rn,B.needsUpdate=!0,_.renderBufferDirect(V,F,H,B,T,nt),B.side=Qn,B.needsUpdate=!0,_.renderBufferDirect(V,F,H,B,T,nt),B.side=Pe):_.renderBufferDirect(V,F,H,B,T,nt),T.onAfterRender(_,F,V,H,B,nt)}function Ea(T,F,V){F.isScene!==!0&&(F=Et);let H=yt.get(T),B=p.state.lights,nt=p.state.shadowsArray,ut=B.state.version,xt=$.getParameters(T,B.state,nt,F,V),pt=$.getProgramCacheKey(xt),Rt=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?Le:He).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",K),Rt=new Map,H.programs=Rt);let Ut=Rt.get(pt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===ut)return Yf(T,xt),Ut}else xt.uniforms=$.getUniforms(T),T.onBeforeCompile(xt,_),Ut=$.acquireProgram(xt,pt),Rt.set(pt,Ut),H.uniforms=xt.uniforms;let At=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=ot.uniform),Yf(T,xt),H.needsLights=s0(T),H.lightsStateVersion=ut,H.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function qf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Gr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Yf(T,F){let V=yt.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function n0(T,F,V,H,B){F.isScene!==!0&&(F=Et),Ht.resetTextureUnits();let nt=F.fog,ut=H.isMeshStandardMaterial?F.environment:null,xt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Os,pt=(H.isMeshStandardMaterial?Le:He).get(H.envMap||ut),Rt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!V.morphAttributes.position,Zt=!!V.morphAttributes.normal,le=!!V.morphAttributes.color,Re=Xi;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=_.toneMapping);let ge=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ue=ge!==void 0?ge.length:0,Ct=yt.get(H),we=p.state.lights;if(re===!0&&(Z===!0||T!==E)){let nn=T===E&&H.id===w;ot.setState(H,T,nn)}let te=!1;H.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==we.state.version||Ct.outputColorSpace!==xt||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==pt||H.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ot.numPlanes||Ct.numIntersection!==ot.numIntersection)||Ct.vertexAlphas!==Rt||Ct.vertexTangents!==Ut||Ct.morphTargets!==At||Ct.morphNormals!==Zt||Ct.morphColors!==le||Ct.toneMapping!==Re||Ct.morphTargetsCount!==ue)&&(te=!0):(te=!0,Ct.__version=H.version);let Tn=Ct.currentProgram;te===!0&&(Tn=Ea(H,F,B));let hr=!1,An=!1,fo=!1,Ee=Tn.getUniforms(),Fn=Ct.uniforms;if(vt.useProgram(Tn.program)&&(hr=!0,An=!0,fo=!0),H.id!==w&&(w=H.id,An=!0),hr||E!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(L,"projectionMatrix",T.projectionMatrix),Ee.setValue(L,"viewMatrix",T.matrixWorldInverse);let hn=Ee.map.cameraPosition;hn!==void 0&&hn.setValue(L,gt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,An=!0,fo=!0)}if(B.isSkinnedMesh){Ee.setOptional(L,B,"bindMatrix"),Ee.setOptional(L,B,"bindMatrixInverse");let nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ee.setValue(L,"boneTexture",nn.boneTexture,Ht))}B.isBatchedMesh&&(Ee.setOptional(L,B,"batchingTexture"),Ee.setValue(L,"batchingTexture",B._matricesTexture,Ht),Ee.setOptional(L,B,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",B._indirectTexture,Ht),Ee.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",B._colorsTexture,Ht));let On=V.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&it.update(B,V,Tn),(An||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,Ee.setValue(L,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Fn.envMap.value=pt,Fn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),An&&(Ee.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ct.needsLights&&i0(Fn,fo),nt&&H.fog===!0&&j.refreshFogUniforms(Fn,nt),j.refreshMaterialUniforms(Fn,H,W,rt,p.state.transmissionRenderTarget[T.id]),Gr.upload(L,qf(Ct),Fn,Ht)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gr.upload(L,qf(Ct),Fn,Ht),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ee.setValue(L,"center",B.center),Ee.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ee.setValue(L,"normalMatrix",B.normalMatrix),Ee.setValue(L,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let nn=H.uniformsGroups;for(let hn=0,ch=nn.length;hn<ch;hn++){let Ps=nn[hn];Gt.update(Ps,Tn),Gt.bind(Ps,Tn)}}return Tn}function i0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function s0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,F,V){let H=yt.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),yt.get(T.texture).__webglTexture=F,yt.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let V=yt.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let r0=L.createFramebuffer();this.setRenderTarget=function(T,F=0,V=0){P=T,M=F,A=V;let H=!0,B=null,nt=!1,ut=!1;if(T){let pt=yt.get(T);if(pt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(pt.__webglFramebuffer===void 0)Ht.setupRenderTarget(T);else if(pt.__hasExternalTextures)Ht.rebindTextures(T,yt.get(T.texture).__webglTexture,yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let At=T.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&yt.has(At)&&(T.width!==At.image.width||T.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(T)}}let Rt=T.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ut=!0);let Ut=yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?B=Ut[F][V]:B=Ut[F],nt=!0):T.samples>0&&Ht.useMultisampledRTT(T)===!1?B=yt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?B=Ut[V]:B=Ut,D.copy(T.viewport),O.copy(T.scissor),z=T.scissorTest}else D.copy(Tt).multiplyScalar(W).floor(),O.copy($t).multiplyScalar(W).floor(),z=fe;if(V!==0&&(B=r0),vt.bindFramebuffer(L.FRAMEBUFFER,B)&&H&&vt.drawBuffers(T,B),vt.viewport(D),vt.scissor(O),vt.setScissorTest(z),nt){let pt=yt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,V)}else if(ut){let pt=F;for(let Rt=0;Rt<T.textures.length;Rt++){let Ut=yt.get(T.textures[Rt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,V,pt)}}else if(T!==null&&V!==0){let pt=yt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pt.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(T,F,V,H,B,nt,ut,xt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){vt.bindFramebuffer(L.FRAMEBUFFER,pt);try{let Rt=T.textures[xt],Ut=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&V>=0&&V<=T.height-B&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt),L.readPixels(F,V,H,B,bt.convert(Ut),bt.convert(At),nt))}finally{let Rt=P!==null?yt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,H,B,nt,ut,xt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(F>=0&&F<=T.width-H&&V>=0&&V<=T.height-B){vt.bindFramebuffer(L.FRAMEBUFFER,pt);let Rt=T.textures[xt],Ut=Rt.format,At=Rt.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xt),L.readPixels(F,V,H,B,bt.convert(Ut),bt.convert(At),0);let le=P!==null?yt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,le);let Re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cp(L,Re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(Zt),L.deleteSync(Re),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,V=0){let H=Math.pow(2,-V),B=Math.floor(T.image.width*H),nt=Math.floor(T.image.height*H),ut=F!==null?F.x:0,xt=F!==null?F.y:0;Ht.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ut,xt,B,nt),vt.unbindTexture()};let o0=L.createFramebuffer(),a0=L.createFramebuffer();this.copyTextureToTexture=function(T,F,V=null,H=null,B=0,nt=null){nt===null&&(B!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=B,B=0):nt=0);let ut,xt,pt,Rt,Ut,At,Zt,le,Re,ge=T.isCompressedTexture?T.mipmaps[nt]:T.image;if(V!==null)ut=V.max.x-V.min.x,xt=V.max.y-V.min.y,pt=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Ut=V.min.y,At=V.isBox3?V.min.z:0;else{let On=Math.pow(2,-B);ut=Math.floor(ge.width*On),xt=Math.floor(ge.height*On),T.isDataArrayTexture?pt=ge.depth:T.isData3DTexture?pt=Math.floor(ge.depth*On):pt=1,Rt=0,Ut=0,At=0}H!==null?(Zt=H.x,le=H.y,Re=H.z):(Zt=0,le=0,Re=0);let ue=bt.convert(F.format),Ct=bt.convert(F.type),we;F.isData3DTexture?(Ht.setTexture3D(F,0),we=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),we=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),we=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let te=L.getParameter(L.UNPACK_ROW_LENGTH),Tn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hr=L.getParameter(L.UNPACK_SKIP_PIXELS),An=L.getParameter(L.UNPACK_SKIP_ROWS),fo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);let Ee=T.isDataArrayTexture||T.isData3DTexture,Fn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let On=yt.get(T),nn=yt.get(F),hn=yt.get(On.__renderTarget),ch=yt.get(nn.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,hn.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ch.__webglFramebuffer);for(let Ps=0;Ps<pt;Ps++)Ee&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(T).__webglTexture,B,At+Ps),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.get(F).__webglTexture,nt,Re+Ps)),L.blitFramebuffer(Rt,Ut,ut,xt,Zt,le,ut,xt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||yt.has(T)){let On=yt.get(T),nn=yt.get(F);vt.bindFramebuffer(L.READ_FRAMEBUFFER,o0),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,a0);for(let hn=0;hn<pt;hn++)Ee?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,B,At+hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,B),Fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,nt,Re+hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,nt),B!==0?L.blitFramebuffer(Rt,Ut,ut,xt,Zt,le,ut,xt,L.COLOR_BUFFER_BIT,L.NEAREST):Fn?L.copyTexSubImage3D(we,nt,Zt,le,Re+hn,Rt,Ut,ut,xt):L.copyTexSubImage2D(we,nt,Zt,le,Rt,Ut,ut,xt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(we,nt,Zt,le,Re,ut,xt,pt,ue,Ct,ge.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(we,nt,Zt,le,Re,ut,xt,pt,ue,ge.data):L.texSubImage3D(we,nt,Zt,le,Re,ut,xt,pt,ue,Ct,ge):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,Zt,le,ut,xt,ue,Ct,ge.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,Zt,le,ge.width,ge.height,ue,ge.data):L.texSubImage2D(L.TEXTURE_2D,nt,Zt,le,ut,xt,ue,Ct,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,te),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,An),L.pixelStorei(L.UNPACK_SKIP_IMAGES,fo),nt===0&&F.generateMipmaps&&L.generateMipmap(we),vt.unbindTexture()},this.initRenderTarget=function(T){yt.get(T).__webglFramebuffer===void 0&&Ht.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ht.setTextureCube(T,0):T.isData3DTexture?Ht.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ht.setTexture2DArray(T,0):Ht.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){M=0,A=0,P=null,vt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var gs=class{constructor(t,e){this.a=new t(e),this.n=0}need(t){if(this.n+t<=this.a.length)return;let e=new this.a.constructor(Math.max(this.a.length*2,this.n+t));e.set(this.a.subarray(0,this.n)),this.a=e}get view(){return this.a.slice(0,this.n)}},Lv=i=>[i>>16&255,i>>8&255,i&255],C=(i,t=.6,e=0,n=0)=>({c:Lv(i),r:t*255|0,m:e*255|0,g:Math.min(255,n*51|0)}),Si=new N,bc=new N,Ks=class i{constructor(t=4096,e=!1){this.U=e?new gs(Float32Array,t*2):null,this.uv=[0,0],this.P=new gs(Float32Array,t*3),this.N=new gs(Int8Array,t*4),this.C=new gs(Uint8Array,t*4),this.S=new gs(Uint8Array,t*4),this.I=new gs(Uint32Array,t*6),this.v=0,this.m=new ne,this.stack=[],this.rot=!1,this.team=0,this.k=1,this.knife=null,this.cover=null,this.stub=null,this.busy=!1}group(t,e){let n=this.team;return this.team=this.teamOf?this.teamOf(t):0,e(this),this.team=n,this}section(t,e,n,s=Dv){let r=this.knife;return this.knife={y:t+.0037,z:e+.0041,cap:s},n(this),this.knife=r,this}at(t,e,n,s,r=0,o=0,a=0){let l=this.m,c=this.rot,h=new ne().makeTranslation(t,e,n);return(r||o||a)&&(o&&h.multiply(new ne().makeRotationY(o)),r&&h.multiply(new ne().makeRotationX(r)),a&&h.multiply(new ne().makeRotationZ(a))),this.m=l.clone().multiply(h),this.rot=c||!!(r||o||a),s(this),this.m=l,this.rot=c,this}vert(t,e,n,s,r,o,a){let l=this.m.elements,c=l[0]*t+l[4]*e+l[8]*n+l[12],h=l[1]*t+l[5]*e+l[9]*n+l[13],f=l[2]*t+l[6]*e+l[10]*n+l[14],u=s,d=r,g=o;this.rot&&(u=l[0]*s+l[4]*r+l[8]*o,d=l[1]*s+l[5]*r+l[9]*o,g=l[2]*s+l[6]*r+l[10]*o);let{P:x,N:m,C:p,S:v}=this;return x.need(3),m.need(4),p.need(4),v.need(4),x.a[x.n++]=c,x.a[x.n++]=h,x.a[x.n++]=f,m.a[m.n]=u*127,m.a[m.n+1]=d*127,m.a[m.n+2]=g*127,m.n+=4,p.a[p.n++]=a.c[0],p.a[p.n++]=a.c[1],p.a[p.n++]=a.c[2],p.a[p.n++]=this.team,v.a[v.n++]=a.r,v.a[v.n++]=a.m,v.a[v.n++]=a.g,v.a[v.n++]=a.id||0,this.U&&(this.U.need(2),this.U.a[this.U.n++]=this.uv[0],this.U.a[this.U.n++]=this.uv[1]),this.v++}tri(t,e,n){let s=this.I;s.need(3),s.a[s.n++]=t,s.a[s.n++]=e,s.a[s.n++]=n}face(t,e){let n=t.length,s=t[0],r=t[1],o=t[2];Si.set(r[0]-s[0],r[1]-s[1],r[2]-s[2]),bc.set(o[0]-s[0],o[1]-s[1],o[2]-s[2]),Si.cross(bc).normalize();let a=this.v;for(let l of t)this.vert(l[0],l[1],l[2],Si.x,Si.y,Si.z,e);for(let l=1;l<n-1;l++)this.tri(a,a+l,a+l+1)}box(t,e,n,s,r,o,a,l=0){let c=t/2,h=e/2,f=n/2;this.k&&l>0&&(l=Math.min(l,c*.9,h*.9,f*.9));let u=(m,p,v)=>[s+m,r+p,o+v];if(!l)return this.face([u(-c,-h,f),u(c,-h,f),u(c,h,f),u(-c,h,f)],a),this.face([u(c,-h,-f),u(-c,-h,-f),u(-c,h,-f),u(c,h,-f)],a),this.face([u(c,-h,f),u(c,-h,-f),u(c,h,-f),u(c,h,f)],a),this.face([u(-c,-h,-f),u(-c,-h,f),u(-c,h,f),u(-c,h,-f)],a),this.face([u(-c,h,f),u(c,h,f),u(c,h,-f),u(-c,h,-f)],a),this.face([u(-c,-h,-f),u(c,-h,-f),u(c,-h,f),u(-c,-h,f)],a),this;let d=c-l,g=h-l,x=f-l;this.face([u(-d,-g,f),u(d,-g,f),u(d,g,f),u(-d,g,f)],a),this.face([u(d,-g,-f),u(-d,-g,-f),u(-d,g,-f),u(d,g,-f)],a),this.face([u(c,-g,x),u(c,-g,-x),u(c,g,-x),u(c,g,x)],a),this.face([u(-c,-g,-x),u(-c,-g,x),u(-c,g,x),u(-c,g,-x)],a),this.face([u(-d,h,x),u(d,h,x),u(d,h,-x),u(-d,h,-x)],a),this.face([u(-d,-h,-x),u(d,-h,-x),u(d,-h,x),u(-d,-h,x)],a),this.face([u(-d,g,f),u(d,g,f),u(d,h,x),u(-d,h,x)],a),this.face([u(-d,h,-x),u(d,h,-x),u(d,g,-f),u(-d,g,-f)],a),this.face([u(-d,-h,x),u(d,-h,x),u(d,-g,f),u(-d,-g,f)],a),this.face([u(-d,-g,-f),u(d,-g,-f),u(d,-h,-x),u(-d,-h,-x)],a),this.face([u(d,-g,f),u(c,-g,x),u(c,g,x),u(d,g,f)],a),this.face([u(-c,-g,x),u(-d,-g,f),u(-d,g,f),u(-c,g,x)],a),this.face([u(c,-g,-x),u(d,-g,-f),u(d,g,-f),u(c,g,-x)],a),this.face([u(-d,-g,-f),u(-c,-g,-x),u(-c,g,-x),u(-d,g,-f)],a),this.face([u(c,g,x),u(c,g,-x),u(d,h,-x),u(d,h,x)],a),this.face([u(-d,h,x),u(-d,h,-x),u(-c,g,-x),u(-c,g,x)],a),this.face([u(d,-h,x),u(d,-h,-x),u(c,-g,-x),u(c,-g,x)],a),this.face([u(-c,-g,x),u(-c,-g,-x),u(-d,-h,-x),u(-d,-h,x)],a);for(let m of[1,-1])for(let p of[1,-1])for(let v of[1,-1]){let y=[u(m*c,p*g,v*x),u(m*d,p*h,v*x),u(m*d,p*g,v*f)];this.face(m*p*v>0?y:[y[0],y[2],y[1]],a)}return this}span(t,e,n,s,r,o,a,l=0){return this.box(e-t,s-n,o-r,(t+e)/2,(n+s)/2,(r+o)/2,a,l)}corners(t,e,n,s,r,o){let a=e/2,l=n/2,c=(h,f,u)=>[s+h,r+f,o+u];return{Z:()=>[c(-a,-l,0),c(a,-l,0),c(a,l,0),c(-a,l,0)],z:()=>[c(a,-l,0),c(-a,-l,0),c(-a,l,0),c(a,l,0)],X:()=>[c(0,-l,a),c(0,-l,-a),c(0,l,-a),c(0,l,a)],x:()=>[c(0,-l,-a),c(0,-l,a),c(0,l,a),c(0,l,-a)],Y:()=>[c(-a,0,l),c(a,0,l),c(a,0,-l),c(-a,0,-l)],y:()=>[c(-a,0,-l),c(a,0,-l),c(a,0,l),c(-a,0,l)]}[t]()}plate(t,e,n,s,r,o,a){return this.face(this.corners(t,e,n,s,r,o),a),this}card(t,e,[n,s,r,o]=[0,0,1,1]){let[a,l,,c]=t;Si.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]),bc.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]),Si.cross(bc).normalize();let h=this.v,f=[[n,s],[r,s],[r,o],[n,o]];return t.forEach((u,d)=>{this.uv=f[d],this.vert(u[0],u[1],u[2],Si.x,Si.y,Si.z,e)}),this.tri(h,h+1,h+2),this.tri(h,h+2,h+3),h}lathe(t,e,n,s,r,{seg:o=24,axis:a="y",a0:l=0,a1:c=Math.PI*2,smooth:h=!1}={}){let f=a==="y"?(x,m,p,v)=>[e+x*v,n+m,s+x*p]:a==="x"?(x,m,p,v)=>[e+m,n+x*p,s+x*v]:(x,m,p,v)=>[e+x*p,n+x*v,s+m],u=a==="y"?(x,m,p,v)=>[x*v,m,x*p]:a==="x"?(x,m,p,v)=>[m,x*p,x*v]:(x,m,p,v)=>[x*p,x*v,m],d=t.map((x,m)=>!h||m===t.length-1?null:0),g=(x,m)=>{let p=t[m][0]-t[x][0],v=t[m][1]-t[x][1],y=Math.hypot(p,v)||1;return[v/y,-p/y]};for(let x=0;x<t.length-1;x++){let m=g(x,x+1),p=m,v=m;if(h){if(x>0){let M=g(x-1,x);p=[M[0]+m[0],M[1]+m[1]]}if(x<t.length-2){let M=g(x+1,x+2);v=[M[0]+m[0],M[1]+m[1]]}let _=Math.hypot(...p)||1,b=Math.hypot(...v)||1;p=[p[0]/_,p[1]/_],v=[v[0]/b,v[1]/b]}let y=this.v;for(let _=0;_<=o;_++){let b=l+(c-l)*_/o,M=Math.cos(b),A=Math.sin(b),P=f(t[x][0],t[x][1],M,A),w=f(t[x+1][0],t[x+1][1],M,A),E=u(p[0],p[1],M,A),D=u(v[0],v[1],M,A);this.vert(P[0],P[1],P[2],E[0],E[1],E[2],r),this.vert(w[0],w[1],w[2],D[0],D[1],D[2],r)}for(let _=0;_<o;_++){let b=y+_*2,M=t[x][0]<1e-6,A=t[x+1][0]<1e-6;M||this.tri(b,b+2,b+1),A||this.tri(b+1,b+2,b+3)}}return this}cyl(t,e,n,s,r,o,a={}){let l=a.c||0,c=a.r2??t,h=l?[[0,0],[t-l,0],[t,l],[c,e-l],[c-l,e],[0,e]]:[[0,0],[t,0],[c,e],[0,e]];return this.lathe(h,n,s,r,o,{seg:20,...a})}pipe(t,e,n,s,r,o,a,l={}){return this.lathe([[t,0],[e,0],[e,n],[t,n],[t,0]],s,r,o,a,{seg:28,...l})}torus(t,e,n,s,r,o,{seg:a=40,sides:l=10,axis:c="y",a0:h=0,a1:f=Math.PI*2}={}){let u=[];for(let x=0;x<=l;x++){let m=-Math.PI/2+x/l*Math.PI*2;u.push([t+e*Math.cos(m),e*Math.sin(m)])}let d=this.v,g=c==="y"?(x,m,p,v)=>[x*v,m,x*p]:c==="x"?(x,m,p,v)=>[m,x*p,x*v]:(x,m,p,v)=>[x*p,x*v,m];for(let x=0;x<=a;x++){let m=h+(f-h)*x/a,p=Math.cos(m),v=Math.sin(m);for(let y=0;y<=l;y++){let _=g(u[y][0],u[y][1],p,v),b=g((u[y][0]-t)/e,u[y][1]/e,p,v);this.vert(n+_[0],s+_[1],r+_[2],b[0],b[1],b[2],o)}}for(let x=0;x<a;x++)for(let m=0;m<l;m++){let p=d+x*(l+1)+m,v=p+l+1;this.tri(p,v,p+1),this.tri(p+1,v,v+1)}return this}tube(t,e,n,{b:s=0,seg:r=10,arc:o=6,caps:a=!0}={}){let l=t.map(d=>new N(...d)),c=[l[0].clone()];for(let d=1;d<l.length-1;d++){let g=Array.isArray(s)?s[Math.min(d,s.length-1)]:s,x=l[d-1].clone().sub(l[d]),m=l[d+1].clone().sub(l[d]),p=x.length(),v=m.length();x.divideScalar(p),m.divideScalar(v);let y=Math.acos(Math.max(-1,Math.min(1,x.dot(m)))),_=Math.min(g/Math.tan(y/2),p*.49,v*.49);if(!g||y>3.13){c.push(l[d].clone());continue}let b=_*Math.tan(y/2),M=x.clone().add(m).normalize(),A=l[d].clone().addScaledVector(M,b/Math.sin(y/2)),P=l[d].clone().addScaledVector(x,_).sub(A),w=l[d].clone().addScaledVector(m,_).sub(A),E=Math.PI-y,D=P.clone().cross(w).normalize();for(let O=0;O<=o;O++)c.push(A.clone().add(P.clone().applyAxisAngle(D,E*O/o)))}c.push(l[l.length-1].clone());let h=c.map((d,g)=>{let x=c[Math.max(0,g-1)];return c[Math.min(c.length-1,g+1)].clone().sub(x).normalize()}),f=Math.abs(h[0].y)<.9?new N(0,1,0):new N(1,0,0);f.sub(h[0].clone().multiplyScalar(f.dot(h[0]))).normalize();let u=this.v;c.forEach((d,g)=>{f.sub(h[g].clone().multiplyScalar(f.dot(h[g]))).normalize();let x=h[g].clone().cross(f),m=g>0&&g<c.length-1&&!s?1/Math.max(.5,h[g].dot(c[g+1].clone().sub(d).normalize())):1;for(let p=0;p<=r;p++){let v=p/r*Math.PI*2,y=Math.cos(v),_=Math.sin(v),b=f.x*y+x.x*_,M=f.y*y+x.y*_,A=f.z*y+x.z*_;this.vert(d.x+b*e*m,d.y+M*e*m,d.z+A*e*m,b,M,A,n)}});for(let d=0;d<c.length-1;d++)for(let g=0;g<r;g++){let x=u+d*(r+1)+g,m=x+r+1;this.tri(x,x+1,m),this.tri(x+1,m+1,m)}if(a)for(let[d,g]of[[0,-1],[c.length-1,1]]){let x=c[d],m=h[d],p=u+d*(r+1),v=this.vert(x.x,x.y,x.z,m.x*g,m.y*g,m.z*g,n),y=this.v;for(let _=0;_<=r;_++){let b=(p+_)*3,M=this.P.a,A=null;this.raw(M[b],M[b+1],M[b+2],m.x*g,m.y*g,m.z*g,n)}for(let _=0;_<r;_++)g>0?this.tri(v,y+_,y+_+1):this.tri(v,y+_+1,y+_)}return this}raw(t,e,n,s,r,o,a){let l=this.m,c=this.rot,h=l.elements,f=s,u=r,d=o;c&&(f=h[0]*s+h[4]*r+h[8]*o,u=h[1]*s+h[5]*r+h[9]*o,d=h[2]*s+h[6]*r+h[10]*o),this.m=Xp,this.rot=!1;let g=this.vert(t,e,n,f,u,d,a);return this.m=l,this.rot=c,g}prism(t,e,n,s,r,o,{axis:a="y",holes:l=[],side:c=o}={}){let h=a==="y"?(p,v,y)=>[n+p,s+y,r-v]:a==="x"?(p,v,y)=>[n+y,s+v,r-p]:(p,v,y)=>[n+p,s+v,r+y],f=t.map(p=>new Wt(p[0],p[1])),u=l.map(p=>p.map(v=>new Wt(v[0],v[1])));ei.isClockWise(f)&&f.reverse();for(let p of u)ei.isClockWise(p)||p.reverse();let d=ei.triangulateShape(f,u),g=f.concat(...u),x=h(0,0,1).map((p,v)=>p-h(0,0,0)[v]),m=this.v;for(let p of g){let v=h(p.x,p.y,e);this.vert(v[0],v[1],v[2],x[0],x[1],x[2],o)}for(let p of d)this.tri(m+p[0],m+p[1],m+p[2]);m=this.v;for(let p of g){let v=h(p.x,p.y,0);this.vert(v[0],v[1],v[2],-x[0],-x[1],-x[2],o)}for(let p of d)this.tri(m+p[0],m+p[2],m+p[1]);for(let p of[f,...u])for(let v=0;v<p.length;v++){let y=p[v],_=p[(v+1)%p.length];this.face([h(y.x,y.y,0),h(_.x,_.y,0),h(_.x,_.y,e),h(y.x,y.y,e)],c)}return this}carve(t,e){let{P:n,N:s,C:r,S:o,I:a}=this,{y:l,z:c,cap:h}=this.knife,f=this.stub||(this.stub=new i(1024)),u=!1,d=!1;f.team=this.team;for(let _=t;_<this.v;_++)n.a[_*3+1]>l&&(u=!0),n.a[_*3+2]>c&&(d=!0);if(!u||!d){let _=f.v-t;for(let[b,M,A]of[[n,f.P,3],[s,f.N,4],[r,f.C,4],[o,f.S,4]]){let P=b.n-t*A;M.need(P),M.a.set(b.a.subarray(t*A,b.n),M.n),M.n+=P,b.n=t*A}f.I.need(a.n-e);for(let b=e;b<a.n;b++)f.I.a[f.I.n++]=a.a[b]+_;a.n=e,f.v+=this.v-t,this.v=t;return}let g=[];for(let _=e;_<a.n;_+=3)g.push([0,1,2].map(b=>{let M=a.a[_+b];return[n.a[M*3],n.a[M*3+1],n.a[M*3+2],s.a[M*4]/127,s.a[M*4+1]/127,s.a[M*4+2]/127]}));let x=t,m={c:[r.a[x*4],r.a[x*4+1],r.a[x*4+2]],r:o.a[x*4],m:o.a[x*4+1],g:o.a[x*4+2],id:o.a[x*4+3]},p=this.cover||(this.cover=new i(1024));p.team=this.team;let v={...h,id:255};this.v=t,n.n=t*3,s.n=r.n=o.n=t*4,a.n=e,p.m=f.m=Xp,p.rot=f.rot=!1;let y=(_,b,M)=>{if(b.length<3)return;let A=_.v;for(let P of b)_.vert(P[0],P[1],P[2],P[3],P[4],P[5],M);for(let P=1;P<b.length-1;P++)_.tri(A,A+P,A+P+1)};for(let _ of g){let b=_.filter(P=>P[1]>l).length,M=_.filter(P=>P[2]>c).length;if(!b||!M){y(f,_,m);continue}if(b===3&&M===3){y(p,_,m);continue}y(f,Zo(_,1,l,-1),m);let A=Zo(_,1,l,1);y(f,Zo(A,2,c,-1),m),y(p,Zo(A,2,c,1),m)}for(let[_,b,M,A]of[[1,l,2,c],[2,c,1,l]])for(let P of Uv(g,_,b)){let w=_===1?[0,1,0]:[0,0,1],E=Zo(P.map(q=>[...q,...w]),M,A,1);if(E.length<3)continue;let[D,O,z]=E;(_===1?(O[2]-D[2])*(z[0]-D[0])-(O[0]-D[0])*(z[2]-D[2]):(O[0]-D[0])*(z[1]-D[1])-(O[1]-D[1])*(z[0]-D[0]))<0&&E.reverse(),y(f,E,v)}}get tris(){return this.I.n/3}geometry(){let t=new Ae;return t.setAttribute("position",new _e(this.P.view,3)),t.setAttribute("normal",new _e(this.N.view,4,!0)),t.setAttribute("color",new _e(this.C.view,4,!0)),t.setAttribute("pbr",new _e(this.S.view,4,!0)),this.U&&t.setAttribute("uv",new _e(this.U.view,2)),t.setIndex(new _e(this.I.view,1)),t}},Xp=new ne,Dv=C(15493680,.7);for(let i of["box","lathe","prism","tube","torus"]){let t=Ks.prototype[i];Ks.prototype[i]=function(...e){if(!this.knife||this.busy)return t.apply(this,e);let n=this.v,s=this.I.n;return this.busy=!0,t.apply(this,e),this.busy=!1,this.carve(n,s),this}}function Zo(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],l=(o[t]-e)*n,c=(a[t]-e)*n;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push(o.map((f,u)=>f+(a[u]-f)*h))}}return s}function Uv(i,t,e){let n=[];for(let u of i){let d=[];for(let g=0;g<3;g++){let x=u[g],m=u[(g+1)%3],p=x[t]-e,v=m[t]-e;if(p>0!=v>0){let y=p/(p-v);d.push([0,1,2].map(_=>x[_]+(m[_]-x[_])*y))}}d.length===2&&Math.hypot(...d[0].map((g,x)=>g-d[1][x]))>1e-4&&n.push(d)}let[s,r]=t===1?[0,2]:[0,1],o=[],a=(u,d)=>Math.abs(u[s]-d[s])+Math.abs(u[r]-d[r]);for(;n.length;){let u=[...n.pop()];for(;;){let d=u.at(-1),g=.06,x=-1,m=0;if(n.forEach((v,y)=>{for(let _ of[0,1]){let b=a(v[_],d);b<g&&(g=b,x=y,m=_)}}),x<0)break;let p=n.splice(x,1)[0];u.push(p[1-m])}a(u[0],u.at(-1))<.06&&u.pop(),u.length>2&&o.push(u.map(d=>new Wt(d[s],d[r])))}let l=u=>Math.abs(ei.area(u)),c=(u,d)=>{let g=!1;for(let x=0,m=d.length-1;x<d.length;m=x++)d[x].y>u.y!=d[m].y>u.y&&u.x<(d[m].x-d[x].x)*(u.y-d[x].y)/(d[m].y-d[x].y)+d[x].x&&(g=!g);return g};o.sort((u,d)=>l(d)-l(u));let h=o.map((u,d)=>o.slice(0,d).filter(g=>c(u[0],g)).length),f=[];return o.forEach((u,d)=>{if(h[d]%2||l(u)<.001)return;let g=o.filter((m,p)=>p>d&&h[p]===h[d]+1&&c(m[0],u));ei.isClockWise(u)&&u.reverse();for(let m of g)ei.isClockWise(m)||m.reverse();let x=u.concat(...g);for(let m of ei.triangulateShape(u,g))f.push(m.map(p=>t===1?[x[p].x,e,x[p].y]:[x[p].x,x[p].y,e]))}),f}var qp=(i,t,e,n=5,s=0,r=0)=>{let o=[],a=i/2-e,l=t/2-e;for(let[c,h,f]of[[a,l,0],[-a,l,1],[-a,-l,2],[a,-l,3]])for(let u=0;u<=n;u++){let d=(f+u/n)*Math.PI/2;o.push([s+c+e*Math.cos(d),r+h+e*Math.sin(d)])}return o};var qi=950,kn={w:240,d:160,t:1.6},Yp=qi-kn.t;var Wr=-6259,$p=qi+26.5,_n=-4510,Jo={x0:-3196,x1:-596,zones:8,pitch:325,cut:60},bu=0,wc=-7250,Ec=790,Tc={printer:[-6819,-5699,900,-200],placer:[-5420,-3700,878,-484],oven:[-3320,-480,950,60],aoi:[-430,430,898,-220]},Nv={top:1,front:.644,side:.574,shade:.355,topShade:.6},Fv=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4,Ov=i=>Math.round(255*Math.min(1,Math.max(0,i<=.0031308?i*12.92:1.055*i**(1/2.4)-.055))),qt=(i,t="front")=>[16,8,0].reduce((e,n)=>e|Ov(Fv(i>>n&255)/Nv[t])<<n,0),J={white:C(15856111,.55),ivory:C(15920339,.5),pale:C(14213868,.45),grey:C(11120051,.55),steelgrey:C(12239044,.6,.95),slate:C(5661296,.5,.1),dark:C(2831424,.5),black:C(1383202,.45),chrome:C(15001320,.22,1),gold:C(14723386,.35,.6),cut:C(15493680,.7),cutdim:C(15762767,.7),floor:C(15396073,.8),line:C(16180886,.8),blue:C(3112918,.45),green:C(2063692,.4),red:C(13777454,.4),ledGreen:C(5046074,.4,0,3.2),ledAmber:C(16753722,.4,0,1.2),ledRed:C(16730682,.4,0,1.2)};var Xe={sun:[4,7,5],sunShare:.3985,sky:.6015,side:.347,soft:1.2,grain:2.4,ao:.62,aoFar:230,aoNear:34,clay:15855852,box:{min:[-7900,-16,-1750],max:[1560,2300,1520]},wide:{min:[-11500,-1900,-5200],max:[5200,5600,4600]},ground:.134},Cc=96,ri=`
precision highp float; precision highp int; precision highp sampler2DShadow;
uniform vec3 uSun, uCam; uniform vec4 uLight; uniform vec3 uClay; uniform float uTone, uTime; uniform vec4 uClip;
float hash12(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
vec3 toLin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
vec3 toOut(vec3 c){ c = clamp(c, 0., 1.); return mix(c*12.92, 1.055*pow(c, vec3(1./2.4))-.055, step(.0031308, c)); }
`,Rc=`
uniform float uShow; uniform vec4 uFly[${Cc}];
vec4 fly(){ return uFly[int(color.a*255.+.5)]; }`,Pc=`
uniform float uGrain; float grain(){ return hash12(floor(gl_FragCoord.xy/uGrain)); }
uniform sampler2DShadow tFix, tMove; uniform mat4 uFixM, uMoveM; uniform vec4 uTexel; uniform float uShadowOn, uTexMove;
float tap(sampler2DShadow t, vec3 q, vec2 px){
  vec2 r = px*uTexel.z; float s = texture(t, q)*4.;
  s += (texture(t, vec3(q.xy+vec2(r.x,0.),q.z))+texture(t, vec3(q.xy-vec2(r.x,0.),q.z))+texture(t, vec3(q.xy+vec2(0.,r.y),q.z))+texture(t, vec3(q.xy-vec2(0.,r.y),q.z)))*2.;
  s += texture(t, vec3(q.xy+r,q.z))+texture(t, vec3(q.xy-r,q.z))+texture(t, vec3(q.xy+vec2(r.x,-r.y),q.z))+texture(t, vec3(q.xy+vec2(-r.x,r.y),q.z));
  return s/16.;
}
float shadow(vec3 w, vec3 n){
  if(uShadowOn < .5) return 1.;
  float g = 1.-max(dot(n,uSun),0.); vec4 a = uFixM*vec4(w + n*(1.2+2.6*g)*uShadowOn, 1.), b = uMoveM*vec4(w + n*(.6+1.6*g)*uTexel.w, 1.);
  float s = 1.;
  if(all(greaterThan(a.xy, vec2(0.))) && all(lessThan(a.xy, vec2(1.)))) s = tap(tFix, a.xyz, uTexel.xy);
  if(all(greaterThan(b.xy, vec2(.004))) && all(lessThan(b.xy, vec2(.996)))) s = min(s, tap(tMove, b.xyz, vec2(uTexMove)));
  return s;
}
// the room as seen in a reflection: pale floor, bright ceiling, a large window front right, a strip on the left
vec3 studio(vec3 d, float r){
  float w = mix(.05, .95, r);
  vec3 c = mix(vec3(.62,.63,.64), vec3(.74,.75,.77), smoothstep(-w, w, d.y));
  c += .75*smoothstep(.80-w*.8, .80+w*.35, dot(d, uSun));
  c += .32*smoothstep(.16+w*.5, .16-w*.4, abs(d.x+.62))*smoothstep(-.2-w, .25+w, d.y)*(1.-r*.6);
  c -= .20*smoothstep(.13+w*.4, .02, abs(d.y+.02))*(1.-r);
  return mix(c*c*1.35, c, smoothstep(.1, .3, r));       // polished things show the room with more contrast
}
vec3 envPart(vec3 f0, float r, float nv){
  vec4 q = r*vec4(-1.,-.0275,-.572,.022) + vec4(1.,.0425,1.04,-.04);
  float a = min(q.x*q.x, exp2(-9.28*nv))*q.x + q.y; return f0*(-1.04*a+q.z) + (1.04*a+q.w);
}
vec3 shade(vec3 alb, float rough, float metal, float glow, vec3 w, vec3 n){
  vec3 v = normalize(uCam-w); float nl = dot(n,uSun), nv = max(dot(n,v), .02);
  float s = nl > 0. ? shadow(w, n) : 0.;
  float amb = (n.y > 0. ? mix(uLight.y, uLight.x, n.y) : mix(uLight.y, uLight.w, -n.y)) + .012*n.z*n.z;
  vec3 f0 = mix(vec3(.035), alb, metal), c = alb*(1.-metal)*(amb + uLight.z*max(nl,0.)*s);
  vec3 h = normalize(v+uSun); float a = max(rough*rough, .012), nh = max(dot(n,h),0.), dd = nh*nh*(a*a-1.)+1.;
  float D = a*a/(dd*dd), k = (rough+1.)*(rough+1.)*.125, G = 1./((nv*(1.-k)+k)*(max(nl,0.)*(1.-k)+k)*4.);
  vec3 F = f0+(1.-f0)*pow(1.-max(dot(v,h),0.),5.);
  c += F*min(D*G,40.)*max(nl,0.)*s*uLight.z*mix(1.6, .2, metal);
  c += studio(reflect(-v,n), rough)*envPart(f0, rough, nv)*mix(.15+.4*smoothstep(.35, .1, rough), 1., metal)*mix(mix(.75, 1., metal), 1., s*step(0.,nl));
  return c + alb*glow;
}
// before the colour arrives the line stands there in plain clay; colour sweeps in from the right
float tone(float x){ float e = mix(2300., -8700., uTone); return smoothstep(e-420., e+420., x); }
`,Ic="in vec4 color, pbr;",wu=ri+Ic+Rc+`
out vec3 vW, vN; out vec4 vC, vS; out float vHere, vGone;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); vHere = f.w; vGone = f.x; w.xyz += f.xyz;
  float id = floor(pbr.w*255.+.5); if(id > uShow) w.xyz = vec3(0., -1e5, 0.);
  vW = w.xyz; vN = mat3(modelMatrix)*normal; vC = vec4(toLin(color.rgb), 1.); vS = vec4(pbr.xyz*vec3(1.,1.,5.), pbr.w);
  gl_Position = projectionMatrix*viewMatrix*w;
}`,Zp=ri+Pc+`
in vec3 vW, vN; in vec4 vC, vS; in float vHere; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  if(dot(uClip.xyz, uClip.xyz) > 0.5 && dot(vW, uClip.xyz) + uClip.w > 0.0) discard;
  vec3 n = normalize(vN); float t = tone(vW.x);
  vec3 c = shade(mix(uClay, vC.rgb, t), mix(.9, max(vS.x,.06), t), vS.y*t, vS.z*t, vW, n);
  frag = vec4(toOut(c), 1.);
}`,jp=`
uniform vec4 uKnife; uniform vec4 uCuts[4]; in vec3 vW; in float vHere, vGone;
vec4 knife(){ vec4 k = vec4(0.); float x = vW.x-vGone; if(uKnife.w > .5) for(int i=0;i<4;i++) if(x > uCuts[i].x && x < uCuts[i].y) k = uCuts[i]; return k; }
bool cut(vec4 k){ return (k.x != 0. || k.y != 0.) && vW.y > k.z && vW.z > k.w; }`,Bv=ri+Pc+jp+`
in vec3 vN; in vec4 vC, vS; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  if(dot(uClip.xyz, uClip.xyz) > 0.5 && dot(vW, uClip.xyz) + uClip.w > 0.0) discard;
  vec4 k = knife(); if(cut(k)) discard;
  float t = tone(vW.x);
  if(!gl_FrontFacing){ vec3 d = vW-uCam; float a = d.y < 0. ? (k.z-uCam.y)/d.y : 9., b = d.z < 0. ? (k.w-uCam.z)/d.z : 9.; frag = vec4(toOut(shade(mix(uClay, toLin(vec3(.925,.416,.188)), t), .6, 0., 0., vW, a < b ? vec3(0.,1.,0.) : vec3(0.,0.,1.))), 1.); return; }
  frag = vec4(toOut(shade(mix(uClay, vC.rgb, t), mix(.9, max(vS.x,.06), t), vS.y*t, vS.z*t, vW, normalize(vN))), 1.);
}`,zv=ri+Ic+Rc+`
uniform vec2 uShift; out vec3 vW, vN; out vec4 vC, vS; out vec2 vUv; out float vHere;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); vHere = f.w; w.xyz += f.xyz;
  float id = floor(pbr.w*255.+.5); if(id > uShow) w.xyz = vec3(0., -1e5, 0.);
  vW = w.xyz; vN = mat3(modelMatrix)*normal; vC = vec4(toLin(color.rgb), 1.); vS = vec4(pbr.xyz*vec3(1.,1.,5.), pbr.w); vUv = uv + uShift;
  gl_Position = projectionMatrix*viewMatrix*w;
}`,kv=ri+Pc+`
uniform sampler2D tMap; uniform float uLit, uCut; in vec3 vW, vN; in vec4 vC, vS; in vec2 vUv; in float vHere; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  if(dot(uClip.xyz, uClip.xyz) > 0.5 && dot(vW, uClip.xyz) + uClip.w > 0.0) discard;
  vec4 m = texture(tMap, vUv); if(m.a < uCut) discard;
  vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; float t = tone(vW.x); vec3 a = toLin(m.rgb)*vC.rgb;
  vec3 c = uLit > .5 ? shade(mix(uClay, a, t), mix(.9, vS.x, t), vS.y*t, vS.z*t, vW, n)
                     : mix(shade(uClay, .9, 0., 0., vW, n), a, t);
  frag = vec4(toOut(c), 1.);
}`,Jp=ri+Ic+Rc+`
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); w.xyz += f.xyz; float id = floor(pbr.w*255.+.5);
  if(id > uShow || f.w < .5) w.xyz = vec3(0.,-1e5,0.); gl_Position = projectionMatrix*viewMatrix*w; }`,Kp="precision mediump float; out vec4 frag; void main(){ frag = vec4(1.); }",Vv=ri+Ic+Rc+`
out vec3 vW; out float vHere, vGone;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); w.xyz += f.xyz; vW = w.xyz; vHere = f.w; vGone = f.x; float id = floor(pbr.w*255.+.5);
  if(id > uShow || f.w < .5) w.xyz = vec3(0.,-1e5,0.); gl_Position = projectionMatrix*viewMatrix*w; }`,Gv=ri+jp+"out vec4 frag; void main(){ if(cut(knife())) discard; frag = vec4(1.); }",Hv=ri+"out vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",Wv=ri+Pc+"uniform float uDark; in vec3 vW; out vec4 frag; void main(){ float a = uDark*(1.-shadow(vW, vec3(0.,1.,0.))); if(a < .002) discard; frag = vec4(0., 0., 0., a); }",Xv="out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Qp=`
precision highp float; uniform highp sampler2D tDepth; uniform vec2 uNF; uniform vec4 uProj; in vec2 vUv; out vec4 frag;
float far(vec2 u){ float d = textureLod(tDepth, u, 0.).r; return d >= 1. ? 1e9 : uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 at(vec2 u){ float z = far(u); return vec3((u*uProj.xy+uProj.zw)*z, -z); }`,qv=Qp+`
uniform vec2 uPx; uniform float uRad, uScale;
void main(){
  float z0 = far(vUv); if(z0 > 1e8){ frag = vec4(1.); return; }
  vec3 p = at(vUv), l = p-at(vUv-vec2(uPx.x,0.)), r = at(vUv+vec2(uPx.x,0.))-p, d = p-at(vUv-vec2(0.,uPx.y)), u = at(vUv+vec2(0.,uPx.y))-p;
  vec3 n = normalize(cross(abs(l.z)<abs(r.z)?l:r, abs(d.z)<abs(u.z)?d:u));
  float a0 = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.2831853, o = 0., rp = uRad*uScale/z0;
  rp = min(rp, .12);
  for(int i=0;i<TAPS;i++){
    float k = (float(i)+.5)/float(TAPS), a = a0+k*6.2831853*3.; vec2 q = vUv+vec2(cos(a),sin(a)*uPx.y/uPx.x)*rp*k;
    vec3 v = at(q)-p; float vv = dot(v,v), vn = dot(v,n)-z0*.0009; float f = max(uRad*uRad-vv, 0.)/(uRad*uRad);
    o += f*f*max(vn/sqrt(vv+1.), 0.);
  }
  frag = vec4(clamp(1.-o*2.4/float(TAPS), 0., 1.));
}`,Yv=Qp+`
uniform sampler2D tAo; uniform vec2 uStep;
void main(){
  float z = far(vUv); if(z > 1e8){ frag = vec4(1.); return; }
  float s = texture(tAo, vUv).r*.3, w = .3;
  for(int i=1;i<4;i++) for(int j=-1;j<2;j+=2){ vec2 q = vUv+uStep*float(i*j)*1.35; float g = (i==1?.22:i==2?.12:.05)*exp(-abs(far(q)-z)/(z*.006+1.)); s += textureLod(tAo,q,0.).r*g; w += g; }
  frag = vec4(s/w);
}`,$v=`
precision highp float; uniform sampler2D tScene, tAo; uniform float uAo, uEdge; uniform vec4 uRect; uniform vec2 uView; in vec2 vUv; out vec4 frag;
void main(){
  vec4 c = texture(tScene, vUv); float a = texture(tAo, vUv).r; c.rgb *= mix(1., a, uAo);
  vec2 q = uRect.xy+vec2(vUv.x,1.-vUv.y)*uRect.zw, m = min(q, 1.-q)*uView;         // distance to the frame in CSS px of the original
  float e = smoothstep(0., 47., m.x)*smoothstep(0., 47., m.y); c *= mix(1., e, uEdge); frag = c;
}`,Xr=new N,Ac=class{constructor(t,{low:e=!1}={}){this.r=t,this.low=e;let n=new N(...Xe.sun).normalize();t.autoClear=!1,t.setClearColor(0,0),t.sortObjects=!0;let s=r=>new N(...[16,8,0].map(o=>{let a=(r>>o&255)/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4}));this.u={uSun:{value:n},uCam:{value:new N},uClay:{value:s(Xe.clay)},uFly:{value:Array.from({length:Cc},()=>new ie(0,0,0,1))},uKnife:{value:new ie(0,0,0,1)},uCuts:{value:Object.values(Tc).map(r=>new ie(...r))},uTone:{value:1},uGrain:{value:1},uTime:{value:0},uClip:{value:new ie(0,0,0,0)},uLight:{value:new ie(Xe.sky,Xe.side,Xe.sunShare/n.y,.26)},tFix:{value:null},tMove:{value:null},uFixM:{value:new ne},uMoveM:{value:new ne},uTexel:{value:new ie(0,0,Xe.soft,1)},uTexMove:{value:1/1536},uShadowOn:{value:1}},this.showAll={value:999},this.solid=this.mat(wu,Zp,{uShow:this.showAll}),this.cover=this.mat(wu,Bv,{uShow:this.showAll},{side:Pe}),this.depth=this.mat(Jp,Kp,{uShow:this.showAll},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Pe}),this.cover.twin=this.mat(Vv,Gv,{uShow:this.showAll},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Pe}),this.initShadow(),this.initPost(),this.scene=new Pr,this.fixDirty=!0,this.ground()}mat(t,e,n={},s={}){return new mn({glslVersion:zr,vertexShader:t,fragmentShader:e,uniforms:{...this.u,...n},side:Qn,...s})}solidOwn(){let t={value:999},e=this.mat(wu,Zp,{uShow:t});return e.own=t,e.twin=this.mat(Jp,Kp,{uShow:t},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Pe}),e}image(t,{lit:e=!0,cut:n=0,both:s=!1}={}){let r={value:new Wt},o=this.mat(zv,kv,{tMap:{value:t},uLit:{value:e?1:0},uCut:{value:n},uShift:r,uShow:{value:999}},s?{side:Pe}:{});return o.shift=r.value,o}specks(t,e,n={},{slim:s=1}={}){let r=new Ae,o=new Float32Array(t*3);for(let f=0;f<t;f++)o[f*3]=(f+.5)/t;r.setAttribute("position",new _e(o,3));let a=ri+`uniform float uPxPerRad, uLeast; out vec4 vC; ${Object.keys(n).map(f=>`uniform ${Array.isArray(n[f].value)?"vec"+n[f].value.length:n[f].value?.isVector3?"vec3":"float"} ${f};`).join("")}
float rnd(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){ float i = position.x, size = 4., alpha = 1.; vec3 p = vec3(0.), col = vec3(1.); ${e}
  vec4 v = viewMatrix*vec4(p,1.); gl_Position = projectionMatrix*v; float s = size*uPxPerRad/max(1.,-v.z); vC = vec4(toOut(col), alpha*mix(.6, 1., clamp(s/uLeast,0.,1.))*step(1., uTone)); gl_PointSize = max(s, uLeast); }`,l=`precision highp float; in vec4 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord*2.-1.; q.x *= ${s.toFixed(1)}; float a = vC.a*smoothstep(1., .55, dot(q,q)); if(a < .02) discard; frag = vec4(vC.rgb, a); }`,c=this.mat(a,l,{uPxPerRad:this.pxPerRad,uLeast:this.leastPx,...n},{transparent:!0,depthWrite:!1,blending:gi}),h=new Lo(r,c);return h.frustumCulled=!1,h.userData.noShadow=!0,h}ground(){let t=new Ae,e=Xe.box.min[1];t.setAttribute("position",new _e(new Float32Array([-19e3,e,9e3,13e3,e,9e3,13e3,e,-9e3,-19e3,e,-9e3]),3)),t.setIndex([0,1,2,0,2,3]);let n=new ve(t,this.mat(Hv,Wv,{uDark:{value:Xe.ground}},{transparent:!0,depthWrite:!1,blending:gi}));n.frustumCulled=!1,n.renderOrder=-1,n.matrixAutoUpdate=!1,n.userData.noShadow=n.userData.ground=!0,this.scene.add(n)}initShadow(){let t=this.u.uSun.value,e=new N(1,0,0).addScaledVector(t,-t.x).normalize(),n=t.clone().cross(e).normalize();this.basis={X:e,Y:n,Z:t.clone()};let[s,r]=this.span(Xe.box),o=2048,a=Math.min(o,Math.round(o*(r[1]-s[1])/(r[0]-s[0])/64)*64),l=(c,h)=>{let f=new dn(c,h,{format:Br,type:gn,minFilter:sn,magFilter:sn,generateMipmaps:!1});return f.depthTexture=new ds(c,h,ii),f.depthTexture.compareFunction=qo,f.depthTexture.minFilter=f.depthTexture.magFilter=ke,f};this.fix=l(o,a),this.move=l(this.low?1024:1536,this.low?1024:1536),this.u.uTexel.value.x=1/o,this.u.uTexel.value.y=1/a,this.u.uTexMove.value=1/this.move.width,this.u.tFix.value=this.fix.depthTexture,this.u.tMove.value=this.move.depthTexture,this.frame(Xe.box)}span(t){let e=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9],{X:s,Y:r,Z:o}=this.basis;for(let a=0;a<8;a++)Xr.set(a&1?t.min[0]:t.max[0],a&2?t.min[1]:t.max[1],a&4?t.min[2]:t.max[2]),[s,r,o].forEach((l,c)=>{let h=Xr.dot(l);e[c]=Math.min(e[c],h),n[c]=Math.max(n[c],h)});return[e,n]}frame(t){let[e,n]=this.span(t);this.framed=t,this.fixCam=this.sunCam(e[0],n[0],e[1],n[1],e[2],n[2],this.u.uFixM.value,this.fixCam),this.depthRange=[e[2],n[2]],this.u.uShadowOn.value=t===Xe.box?1:2,this.fixDirty=!0}sunCam(t,e,n,s,r,o,a,l=new Hs){let{X:c,Y:h,Z:f}=this.basis;return l.matrixAutoUpdate=!1,l.matrix.makeBasis(c,h,f).setPosition(Xr.copy(f).multiplyScalar(o+10)),l.matrixWorld.copy(l.matrix),l.matrixWorldInverse.copy(l.matrix).invert(),l.left=t,l.right=e,l.bottom=n,l.top=s,l.near=0,l.far=o-r+20,l.updateProjectionMatrix(),l.matrixWorldAutoUpdate=!1,a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),l}cast(t,e,n){let s=this.r,r=new Set(t),o=this.all.filter(l=>!r.has(l)),a=t.map(l=>l.material);o.forEach(l=>{l.visible=!1}),t.forEach(l=>{l.material=l.material.twin||this.depth}),s.setRenderTarget(e),s.clear(!0,!0,!1),s.render(this.scene,n),s.setRenderTarget(null),o.forEach(l=>{l.visible=!0}),t.forEach((l,c)=>{l.material=a[c]})}initPost(){let t=new Ae;t.setAttribute("position",new _e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),t.setAttribute("uv",new _e(new Float32Array([0,0,2,0,0,2]),2));let e=(s,r)=>new mn({glslVersion:zr,vertexShader:Xv,fragmentShader:s,uniforms:r,depthTest:!1,depthWrite:!1,blending:ni}),n=this.p={tDepth:{value:null},uNF:{value:new Wt},uProj:{value:new ie},uPx:{value:new Wt},uRad:{value:40},uScale:{value:1},tAo:{value:null},uStep:{value:new Wt},tScene:{value:null},uAo:{value:Xe.ao},uEdge:{value:0},uRect:{value:new ie(0,0,1,1)},uView:{value:new Wt(1080,682)}};this.aoMat=e(qv.replaceAll("TAPS",this.low?"7":"12"),n),this.blurMat=e(Yv,n),this.finMat=e($v,n),this.quad=new ve(t,this.finMat),this.quad.frustumCulled=!1,this.qs=new Pr,this.qs.add(this.quad),this.qc=new Hs(-1,1,1,-1,0,1),this.pxPerRad={value:1},this.leastPx={value:1.4}}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,this.main?.dispose(),this.ao1?.dispose(),this.ao2?.dispose(),this.main=new dn(t,e,{samples:4,format:xn,type:gn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),this.main.depthTexture=new ds(t,e,ii);let n=()=>new dn(Math.ceil(t/2),Math.ceil(e/2),{format:Br,type:gn,minFilter:ke,magFilter:ke,depthBuffer:!1,generateMipmaps:!1});this.ao1=n(),this.ao2=n()}render(t,{dist:e=5e3,at:n=[0,950,0],edge:s=0,rect:r=[0,0,1,1],target:o=null}={}){let a=this.r,l=this.p;t.updateMatrixWorld(),this.u.uCam.value.setFromMatrixPosition(t.matrixWorld),this.scene.updateMatrixWorld(),this.all=[];let c=[],h=[];this.scene.traverseVisible(_=>{(_.isMesh||_.isPoints||_.isLine)&&(_.userData.overlay||(this.all.push(_),!_.userData.noShadow&&(_.isMesh||_.isPoints)&&(_.userData.fixed?c:h).push(_)))});let f=this.moving?Xe.wide:Xe.box;f!==this.framed&&this.frame(f),this.fixDirty&&(this.cast(c,this.fix,this.fixCam),this.fixDirty=!1);let{X:u,Y:d}=this.basis,g=Math.min(4900,Math.max(Xe.grain*this.move.width,e*.33));Xr.set(...n);let x=Xr.dot(u),m=Xr.dot(d);this.moveCam=this.sunCam(x-g,x+g,m-g,m+g,...this.depthRange,this.u.uMoveM.value,this.moveCam),this.u.uTexel.value.w=Math.max(1,g/900),this.cast(h,this.move,this.moveCam),a.setRenderTarget(this.main),a.clear(),this.pxPerRad.value=this.h*.5*t.projectionMatrix.elements[5],this.leastPx.value=Math.max(1.7,this.h/330),this.u.uGrain.value=Math.max(1,Math.round(this.h/690)),a.render(this.scene,t);let p=t.projectionMatrix.elements;l.uNF.value.set(t.near,t.far),l.uProj.value.set(2/p[0],2/p[5],(p[8]-1)/p[0],(p[9]-1)/p[5]),l.tDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.ao1.width,1/this.ao1.height);let v=Math.min(1,Math.max(0,(e-800)/12e3));l.uRad.value=Xe.aoNear+(Xe.aoFar-Xe.aoNear)*v,l.uScale.value=.5*p[0];let y=(_,b)=>{this.quad.material=_,a.setRenderTarget(b),a.render(this.qs,this.qc)};y(this.aoMat,this.ao1),l.tAo.value=this.ao1.texture,l.uStep.value.set(l.uPx.value.x,0),y(this.blurMat,this.ao2),l.tAo.value=this.ao2.texture,l.uStep.value.set(0,l.uPx.value.y),y(this.blurMat,this.ao1),l.tAo.value=this.ao1.texture,l.tScene.value=this.main.texture,l.uEdge.value=s,l.uRect.value.set(...r),a.setRenderTarget(o),a.clear(),y(this.finMat,o),a.setRenderTarget(null)}dispose(){this.scene.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.uniforms?.tMap?.value?.dispose(),t.material.dispose())}),[this.fix,this.move,this.main,this.ao1,this.ao2].forEach(t=>{t?.depthTexture?.dispose(),t?.dispose()}),[this.solid,this.depth,this.aoMat,this.blurMat,this.finMat].forEach(t=>t.dispose()),this.quad.geometry.dispose()}};var It=(i,t=0,e=1)=>i<t?t:i>e?e:i,pe=(i,t,e)=>i+(t-i)*e,Yi=i=>(i=It(i),i*i*(3-2*i)),Ko=i=>(i=It(i),i*i*i*(i*(i*6-15)+10)),oi=(i,t,e,n=Yi)=>n((i-t)/(e-t)),ai=(i,t,e=Yi)=>{if(i<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(i<t[n][0])return pe(t[n-1][1],t[n][1],e((i-t[n-1][0])/(t[n][0]-t[n-1][0])));return t[t.length-1][1]};var bi=(i,t)=>(i%t+t)%t;var Eu={loader:[-2422,1298,910,.7217,1.514,.83,.935],unloader:[2572,885,848,.66,2.13,.77,.87],printer:[-2013,1782,873,.7117,1.582,.83,.935],printerFrame:[-1162,2555,501,.7083,1.632,.8,.9],printerHead:[-634,2892,-649,.7033,1.636,.8,.9],placer:[-454,-1707,1825,.708,1.702,.81,.935],placerFrame:[522,2340,-684,.695,1.752,.8,.91],placerHead:[709,3522,1421,.685,1.834,.8,.91],feeders:[-830,641,2735,.6925,1.76,.82,.94],trolley:[576,-886,2881,.6883,1.823,.8,.935],links:[-120,-1552,1073,.7167,1.553,.82,.92],oven:[1697,-1689,1703,.6808,1.89,.79,.93],belt:[434,622,-1910,.6817,1.982,.8,.91],aoi:[2270,1603,1324,.6725,1.96,.79,.89],aoiFrame:[1489,2528,-523,.6658,1.992,.79,.89],aoiHead:[889,3171,773,.6617,2.042,.79,.89],cabinet:[509,1777,-2167,.7275,1.451,.865,.97],gas:[375,1662,-2379,.7275,1.451,.865,.97],bench:[711,1998,-1577,.7275,1.451,.865,.97],spare:[331,1585,-2544,.7275,1.451,.865,.97],boards:[0,2330,1680,.6533,2.15,.77,.87],magazineIn:[-202,2498,1522,.6417,2.15,.77,.87],magazineOut:[-25,2241,1731,.6533,2.15,.77,.87],hall:[-206,-1424,407,.7333,1.415,.87,.985]},Zv=[[/^printer\.head/,"printerHead"],[/^(printer\.(frame|stencil|vision)|conveyor\.printer)/,"printerFrame"],[/^printer/,"printer"],[/^placer\.head/,"placerHead"],[/^(placer\.frame|conveyor\.placer)/,"placerFrame"],[/^placer/,"placer"],[/^(stand\.|conveyor\.(exit|out))/,"links"],[/^oven\.belt/,"belt"],[/^oven/,"oven"],[/^aoi\.(gantry|head)/,"aoiHead"],[/^(aoi\.frame|conveyor\.aoi)/,"aoiFrame"],[/^aoi/,"aoi"],[/^rack\.in\.boards/,"magazineIn"],[/^rack\.out\.boards/,"magazineOut"],[/^rack\.in|^loader/,"loader"],[/^rack\.out|^unloader/,"unloader"],[/^board/,"boards"]],Jv=16/60,Kv=.45,tm=i=>i*i*(3-2*i),Tu={},jv=i=>Tu[i]||(Tu[i]=Eu[i]||Eu[(Zv.find(([t])=>t.test(i))||[])[1]]||Eu.hall);function em(i,t){let[e,n,s,r,o,a,l]=jv(i),c,h;if(t<1)c=1-(1-It((t-r)/Jv))**2,h=1-tm(It((t-a)/(l-a)));else{let f=It((t-o)/Kv+1);c=(1-f)**3,h=tm(It((f-.28)/.21))}return[e*c,n*c,s*c,h]}var nm=i=>({t:i,on:i>=.64&&i<2.16,tone:i<1.02||i>2.5?1:oi(i,2.07,2.5,t=>It(t))});var me='"Tessel Mono", Menlo, "DejaVu Sans Mono", Consolas, monospace';var Au={},Lc=(i,t,e,n=16777215)=>{var s;return Au[s=[i,t,e,n]]||(Au[s]=C(n,i,t,e))},Cu=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Dc=class i extends Ks{constructor(t,e,n){super(2048),this.rig=t,this.name=e,this.fixed=n,this.g=new Oe,this.g.name=e,this.pics=new Map,this.kids=[]}get position(){return this.g.position}get rotation(){return this.g.rotation}get visible(){return this.g.visible}set visible(t){this.g.visible=t}pic(t){let e=this.pics.get(t);return e||this.pics.set(t,e=new Ks(64,!0)),e.m=this.m,e.rot=this.rot,e.team=this.team,e}teamOf(t){return this.rig.teamOf(t)}sign(t,e,n,s,r,o,a,{px:l=3,rough:c=.6,metal:h=0,glow:f=0,key:u,id:d=0,bg:g}={}){let x={...Lc(c,h,f),id:d},m=this.pic(this.rig.atlasMat),p=m.card(this.corners(t,e,n,s,r,o),x);return this.rig.wants.push({b:m,q:p,w:Math.max(2,Math.round(e*l)),h:Math.max(2,Math.round(n*l)),draw:a,key:u,bg:g}),this}tile(t,e,n,s,r,o,a,{u:l=0,v:c=0,turn:h=!1,rough:f=t.rough,metal:u=t.metal,glow:d=0,color:g=16777215,id:x=0}={}){let m=l/t.w,p=c/t.h,v=this.pic(t.mat),y=this.corners(e,n,s,r,o,a);return h?v.card([y[1],y[2],y[3],y[0]],{...Lc(f,u,d,g),id:x},[m,p,m+s/t.w,p+n/t.h]):v.card(y,{...Lc(f,u,d,g),id:x},[m,p,m+n/t.w,p+s/t.h]),this}screen(t,e,n,s,r,o,a,{px:l=2,hz:c=8,key:h=a}={}){let f=this.rig.screens.get(h);if(!f){let u=Cu(Math.round(e*l),Math.round(n*l)),d=this.rig.texture(u);f={c:u,t:d,draw:a,hz:c,last:-1,mat:this.rig.look.image(d,{lit:!1})},this.rig.screens.set(h,f)}return this.pic(f.mat).card(this.corners(t,e,n,s,r,o),Lc(.3,0,0)),this}mover(t){let e=new i(this.rig,t,!1);return this.rig.parts.push(e),this.g.add(e.g),this.kids.push(e),e}own(){return this.mat=this.rig.look.solidOwn(),this}show(t){this.mat.own.value=t}build(t){let e=(n,s)=>{if(!n.v)return;let r=n.geometry(),o=new ve(r,s);r.computeBoundingSphere(),o.userData.fixed=this.fixed,o.userData.noShadow=!!this.quiet,o.matrixAutoUpdate=!1,o.name=this.name,this.g.add(o),this.rig.stats.tris+=n.tris,this.rig.stats.meshes++,o.userData.part=this};e(this,this.mat||t.solid);for(let[n,s]of this.pics)e(s,n);if(this.cover?.v){e(this.cover,t.cover);let n=this.g.children.at(-1);n.userData.cover=!0,n.visible=!1,this.rig.covers.push(n)}this.stub?.v&&(e(this.stub,t.solid),this.rig.stubs.push(this.g.children.at(-1))),this.fixed&&(this.g.matrixAutoUpdate=!1),this.P=this.N=this.C=this.S=this.I=this.cover=this.stub=null,this.pics=null}},Uc=class{constructor(t,{half:e=!1}={}){this.look=t,this.half=e,this.parts=[],this.wants=[],this.screens=new Map,this.fns=[],this.covers=[],this.stubs=[],this.teams=[""],this.stats={tris:0,meshes:0},this.atlasCanvas=Cu(2,2),this.atlasTex=this.texture(this.atlasCanvas),this.atlasMat=t.image(this.atlasTex)}texture(t,e=!1){let n=new Do(t);return n.colorSpace=si,n.anisotropy=this.look.low?4:8,n.minFilter=vi,n.magFilter=ke,n.generateMipmaps=!0,e&&(n.wrapS=n.wrapT=wr),n}fixed(t){let e=new Dc(this,t,!0);return this.parts.push(e),this.look.scene.add(e.g),e}mover(t){let e=new Dc(this,t,!1);return this.parts.push(e),this.look.scene.add(e.g),e}pattern({w:t,h:e,px:n=4,draw:s,rough:r=.6,metal:o=0,cut:a=0,both:l=!1}){let c=Cu(Math.max(2,Math.round(t*n)),Math.max(2,Math.round(e*n)));s(c.getContext("2d"),c.width,c.height);let h=this.look.image(this.texture(c,!0),{cut:a,both:l});return{w:t,h:e,rough:r,metal:o,mat:h,shift(f,u){h.shift.set(f/t,u/e)},twin(){let f=h.clone();return f.uniforms={...h.uniforms,uShift:{value:h.shift.clone()}},f.shift=f.uniforms.uShift.value,{...this,mat:f,shift(u,d){f.shift.set(u/t,d/e)}}}}}teamOf(t){let e=this.teams.indexOf(t);if(e<0&&(e=this.teams.push(t)-1,e>=Cc))throw new Error("too many groups");return e}every(t){this.fns.push(t)}add(t){return this.look.scene.add(t),t}pack(){let t=[],e=new Map;for(let u of this.wants){let d=u.key??u,g=e.get(d);g||(e.set(d,g={w:u.w,h:u.h,draw:u.draw,bg:u.bg,use:[]}),t.push(g)),g.use.push(u)}t.sort((u,d)=>d.h-u.h||d.w-u.w);let n=4096,s=6,r=s,o=s,a=0;for(let u of t)r+u.w+s>n&&(r=s,o+=a+s*2,a=0),u.x=r,u.y=o,r+=u.w+s*2,a=Math.max(a,u.h);let l=Math.max(64,o+a+s),c=this.half?.5:1,h=this.atlasCanvas;h.width=n*c,h.height=Math.ceil(l*c);let f=h.getContext("2d");this.stats.atlas=[h.width,h.height];for(let u of t){f.save(),f.scale(c,c),f.beginPath(),f.rect(u.x-s+1,u.y-s+1,u.w+2*s-2,u.h+2*s-2),f.clip(),u.bg&&(f.fillStyle=u.bg,f.fillRect(u.x-s,u.y-s,u.w+2*s,u.h+2*s)),f.translate(u.x,u.y),u.draw(f,u.w,u.h),f.restore();let d=u.x/n,g=(u.x+u.w)/n,x=1-(u.y+u.h)/(h.height/c),m=1-u.y/(h.height/c);for(let p of u.use){let v=p.b.U.a,y=p.q*2;[[d,x],[g,x],[g,m],[d,m]].forEach((_,b)=>{v[y+b*2]=_[0],v[y+b*2+1]=_[1]})}}this.atlasTex.needsUpdate=!0,this.wants=[]}finish(){this.wants.length&&this.pack();for(let t of this.parts)t.build(this.look);return this.look.fixDirty=!0,this}update(t,e=0,n=!1){for(let a of this.fns)a(t,e);let s=this.look,r=!!t.intro.on;r!==!!s.moving&&(s.moving=r,s.showAll.value=r?254:999,this.stubs.forEach(a=>{a.material=r?s.cover:s.solid})),(r||this.was)&&(this.teams.forEach((a,l)=>{let c=s.u.uFly.value[l];r?c.set(...em(a,t.intro.t??t.v)):c.set(0,0,0,1)}),this.was=r,s.fixDirty=!0),s.u.uTone.value=t.intro.tone,s.u.uKnife.value.w=n?0:1;let o=n||r;o!==this.shown&&(this.covers.forEach(a=>{a.visible=o}),this.shown=o,s.fixDirty=!0);for(let a of this.screens.values()){let l=Math.floor(t.v*a.hz);if(l!==a.last){a.last=l;let c=a.c.getContext("2d");c.save(),a.draw(c,a.c.width,a.c.height,t),c.restore(),a.t.needsUpdate=!0}}}dispose(){this.atlasTex.dispose();for(let t of this.screens.values())t.t.dispose()}};var Qo=Math.PI/2,$i=(i,t,e,n,s,r,o=!0)=>Array.from({length:i},(a,l)=>o?[e+(l-(i-1)/2)*t,n,s,r]:[e,n+(l-(i-1)/2)*t,s,r]),jo=(i,t,e)=>[[-i,0,t,e],[i,0,t,e]],js={cap:{w:4,d:2.1,h:1.9,map:"#8f7a62",pads:jo(1.85,1.3,2.2)},res:{w:4,d:2.1,h:1.1,map:"#24272c",pads:jo(1.85,1.3,2.2)},led:{w:4.8,d:3.4,h:2,map:"#dcd3b4",pads:jo(2.2,1.5,3)},sot:{w:5.6,d:4.6,h:2.2,map:"#22262b",pads:[...$i(3,1.9,0,-2.4,1,1.5),...$i(3,1.9,0,2.4,1,1.5)]},tab:{w:7,d:4,h:2.6,map:"#22262b",pads:[[0,-2.7,4.2,1.9],...$i(3,2.3,0,2.7,1.2,1.9)]},can:{w:6.2,d:4.2,h:1.7,map:"#bfc3c9",pads:[[-2.2,-1.5,1.5,1.2],[2.2,-1.5,1.5,1.2],[-2.2,1.5,1.5,1.2],[2.2,1.5,1.5,1.2]]},elko:{w:7.4,d:7.4,h:9.6,map:"#c0c3c8",pads:jo(3.1,3,1.8)},coil:{w:10.4,d:10.4,h:5.2,map:"#575a63",pads:jo(4.1,2.8,4.4)},qfp:{w:14.4,d:14.4,h:2,map:"#262a33",pads:[...$i(16,.8,0,-7.1,.45,1.7),...$i(16,.8,0,7.1,.45,1.7),...$i(16,.8,-7.1,0,1.7,.45,!1),...$i(16,.8,7.1,0,1.7,.45,!1)]},bga:{w:17.2,d:17.2,h:2.4,map:"#3f5e45",pads:Array.from({length:100},(i,t)=>[(t%10-4.5)*1.5,(Math.floor(t/10)-4.5)*1.5,.95,.95])},plug:{w:8.8,d:20.6,h:9.4,map:"#2a2e31",pads:[...$i(12,1.6,-4.3,0,2.6,.8,!1),...$i(12,1.6,4.3,0,2.6,.8,!1)]}},sm=[-34.9,0],rm=[44.8,4.9],Nc=5.5,om=([i,t],e,n,s)=>n==="n"?[i+s*Nc,t-e,0]:n==="s"?[i+s*Nc,t+e,0]:n==="w"?[i-e,t+s*Nc,Qo]:[i+e,t+s*Nc,Qo],Vn=(i,t)=>["cap",...om(sm,14.4,i,t)],Gn=(i,t)=>["cap",...om(rm,15.75,i,t)],Qv=[[[Vn("n",-1),7],[Vn("e",-1),7],[Vn("s",1),8],[Vn("w",1),7],[Vn("n",0),7],[Vn("e",0),8]],[[Vn("s",0),7],[Vn("w",0),7],[Vn("n",1),8],[Vn("e",1),7],[Vn("s",-1),7],[Vn("w",-1),8]],[[Gn("n",-1),7],[Gn("e",-1),7],[Gn("s",1),10],[Gn("w",1),7],[Gn("n",0),7],[Gn("e",0),10]],[[["qfp",...sm,0],21],[["sot",44.8,-51.9,0],15],[["sot",-34.9,-53.9,0],16],[["tab",94.7,44.8,0],14],[["tab",94.7,0,0],14],[["can",4.8,41.8,0],13]],[[Gn("s",0),7],[Gn("w",0),7],[Gn("n",1),10],[Gn("e",1),7],[Gn("s",-1),7],[Gn("w",-1),10]],[-31.9,-26.4,-20.9].flatMap((i,t)=>[-4,1.6].map((e,n)=>[["res",e,i,Qo],[2,3,4][(t*2+n)%3]])),[...[-79.9,-73.8,-67.8,-61.9,-55.8].map((i,t)=>[["res",i,65.9,0],t===3?5:2]),[["res",93.6,69.8,0],4]],[[["res",105.4,69.8,0],4],[["led",93.6,61.9,0],11],[["led",105.4,61.9,0],11],[["cap",74.5,30,Qo],9],[["cap",74.5,-31.8,Qo],9],[["cap",109.5,20.1,0],8]],[[["cap",109.5,-33.9,0],8],[["bga",...rm,0],22],[["coil",95.5,-57.8,0],18],[["elko",-94.8,51.9,0],19],[["elko",-94.8,-51.9,0],19],[["plug",-99.8,0,0],23]]],ty={cap:"C",res:"R",led:"D",sot:"U",tab:"Q",can:"Y",elko:"C",coil:"L",qfp:"U",bga:"U",plug:"J"},im={},ey=i=>{let t=ty[i];return t+(i==="bga"?2:(im[t]=(im[t]||0)+1)+(i==="sot"?1:0))},vn=Qv.flatMap((i,t)=>i.map(([[e,n,s,r],o],a)=>{let l=js[e],c=Math.round(Math.cos(r)),h=Math.round(Math.sin(r));return{id:ey(e),kind:e,map:l.map,x:n,z:s,rot:r,w:l.w,d:l.d,h:l.h,pass:t,noz:a,lane:o,pads:l.pads.map(([f,u,d,g])=>[n+f*c+u*h,s-f*h+u*c,c?d:g,c?g:d])}})),am=[[-113.6,-73.8],[113.6,-73.8],[-113.6,73.8],[113.6,73.8]];var Yr=25,ia=.1536;var Du=1930/60,Bc=Jo.pitch/Du,ta=Jo.zones*Bc,$r=[150,165,180,190,200,235,255,50],ny=217,Uu=9.5,pm=(()=>{let i=[25];return $r.forEach((t,e)=>i.push(t+(i[e]-t)*Math.exp(-Bc/Uu))),i})(),na=i=>{if(i<=0)return 25;let t=Math.min(7,Math.floor(i/Bc));return $r[t]+(pm[t]-$r[t])*Math.exp(-(i-t*Bc)/Uu)},RE=pm[7],kc=ta,iy=7.2+ia,mm=22.8,Nu=iy+50,Ru=Nu+ta,gm=i=>Jo.x0+(i-Nu)*Du,sy=54.3+ia,Iu=56.6,ry=[[mm,wc],[24.7,Wr],[29.83,Wr],[31.28,_n],[sy,_n],[Iu,gm(Iu)]];function oy(i){return i<Iu?ai(i,ry,Ko):i<Ru?gm(i):i<Ru+1.4?pe(Jo.x1,bu,1-(1-(i-Ru)/1.4)**2):ai(i,[[155.2,bu],[156.9,Ec+60]],Ko)}var Pu=6.2+ia,Oc=1.5,Vc=22,Fc=13.5,Zr=(()=>{let i=[0,8,8,8,8,0,8,8,8,8,8,0,12,12,12,12,0,12,12,0,24,32,32,0,0],t={0:19.08,8:19.08,12:25.08,24:37.1,32:45.17},e={8:.585,12:.602,24:.613,32:.641},n=-4811.75;return i.map((s,r)=>{let o=r===0||r===24?25.08:t[s],a={n:r+1,x:n+o/2,w:o,tape:s,px:n+2.4+(o-7.25)*(e[s]||.5)};return n+=o,a})})(),Gc=990.2,lm=404;var Jr={x:-4513,z:-306},cm=i=>(i-2.5)*Vc,zc=i=>.23+.07*i,Lu=i=>.94+.105*i,xm=[],ea=[Jr.x,Jr.z];for(let i=0;i<9;i++){let t=vn.filter(n=>n.pass===i).sort((n,s)=>n.noz-s.noz),e=[[0,...ea]];t.forEach((n,s)=>{let r=Zr[n.lane-1].px+6.1-cm(n.noz);e.push([zc(s)-.022,r,lm],[zc(s)+.02,r,lm])}),e.push([.74,_n+261.2,246.4],[.86,_n+401,246.4,!0]),t.forEach((n,s)=>{let r=_n+n.x-cm(n.noz);e.push([Lu(s)-.028,r,n.z],[Lu(s)+.024,r,n.z]),ea=[r,n.z]}),e.push([Oc,...ea]),xm.push({w:e,six:t})}var ay=[[0,...ea],[.046,...ea],[.599,Jr.x,Jr.z]],hm=(i,t)=>{let e=1;for(;e<i.length-1&&t>=i[e][0];)e++;let n=i[e-1],s=i[e],r=It((t-n[0])/(s[0]-n[0])),o=s[3]?r:Yi(r);return[pe(n[1],s[1],o),pe(n[2],s[2],o)]};var um=i=>{let t=Math.floor(i/4);return[-90+60*(t%2?3-i%4:i%4),-50+50*t]},Qs=14.567+ia,qr=.23333,fm=.0363,dm=[-162,-118],ly=[[0,"LOAD"],[.167,"READY"],[2.667,"PRINT"],[5.167,"FEEDERS"],[7.667,"PLACE"],[10.167,"VISION"],[12.667,"REFLOW"],[15.167,"INSPECT"],[17.667,"LINE"],[22.667,"LOAD"]],cy={LOAD:"The next bare board is pushed out of the magazine and carried into the printer.",READY:"Ready: bare boards wait in the magazine, the oven is up to temperature and its belt is running.",PRINT:"The board is lifted against the stencil; one stroke of the blade fills every opening with paste.",FEEDERS:"Each feeder steps its tape one pocket a pick; the head takes six parts in one pass along the bank.",PLACE:"Six nozzles pick, fly over the camera and set each part down on its paste, nine passes a board.",VISION:"Over the upward camera every part is seen from below, and its offset and turn are corrected.",REFLOW:"Eight zones of hot air carry the board past 217 \xB0C for 13.7 s; the paste melts into joints.",INSPECT:"Cameras look straight down and at an angle, field by field, at every part and every joint.",LINE:"One board a loop: printed, placed, soldered, inspected and stacked, four at a time in the oven."},hy={PRINT:1,FEEDERS:2,PLACE:3,VISION:4,REFLOW:5,INSPECT:6},uy={PRINT:["squeegee"],FEEDERS:["placed"],PLACE:["placed","rate"],VISION:["rate"],REFLOW:["peak","oven"],INSPECT:["inspected"],LINE:["placed","peak","inspected"]};function Fu(i){i=bi(i,Yr);let t={v:i,phase:ly.filter(b=>i>=b[0]).pop()[1]};t.intro=nm(i);let e=i-ia,n=Yi((e-3.3)/.9),s=e>=3.3&&e<4.2,r=s?62+3*Math.sin(6*Math.PI*(e-3.3)):0;t.printer={lift:ai(e,[[3.04,0],[3.3,1],[4.24,1],[4.6,0]]),stroke:e>12?1-oi(e,22.8,23.7):n,down:ai(e,[[3.08,0],[3.28,1],[4.2,1],[4.4,0]]),force:r,cam:ai(e,[[2.5,0],[2.62,1],[2.95,1],[3.06,0]]),camX:ai(e,[[2.58,-1],[2.98,1]]),busy:e>=2.5&&e<4.82};let o=t.placer={pass:0,stage:"HOME",x:Jr.x,z:Jr.z,noz:Array.from({length:6},()=>({down:0,part:null,rot:0,z:0})),flash:0,six:[],clamp:ai(e,[[6.02,0],[6.18,1],[54.1-50,0]].slice(0,2))};e<4.2&&(o.clamp=1-oi(e,4.02,4.2));let a=i-Pu,l=e<4.3?54:a<0?0:54;if(a>=0&&a<Fc){let b=Math.floor(a/Oc),M=a-b*Oc,{w:A,six:P}=xm[b];o.pass=b+1,o.six=P,l=b*6,[o.x,o.z]=hm(A,M),o.stage=M<.6?"PICK":M<.85?"VISION":"PLACE",o.flash=ai(M,[[.66,0],[.72,1],[.86,1],[.93,0]]),P.forEach((w,E)=>{let D=o.noz[w.noz],O=zc(E),z=Lu(E),G=(rt,W)=>Yi(1-Math.abs(M-rt)/W);D.part=M>O&&M<z?w:null,M>=z&&l++;let q=G(O,.0245),X=G(z,.0245);D.down=Math.max(q,X),D.drop=q>X?27.8:Gc-qi-.15-w.h,D.rot=oi(M,.74,.85)*w.rot})}else a>=Fc&&a<Fc+.62&&([o.x,o.z]=hm(ay,a-Fc),o.stage="RETURN");t.placed=l,t.feeders={step:Zr.map(()=>0),active:[],hot:Zr.map(()=>0)},t.picks=0,vn.forEach(b=>{let M=Pu+b.pass*Oc+zc(b.noz),A=b.lane-1;t.feeders.step[A]+=oi(i,M+.02,M+.1),i>M+.045&&t.picks++,t.feeders.hot[A]=Math.max(t.feeders.hot[A],i>M-.03?Math.exp(-Math.max(0,i-M)/.25):0),o.pass===b.pass+1&&t.feeders.active.push(b.lane)}),t.boards=[];for(let b=0;b<7;b++){let M=i+b*Yr;if(M<mm||M>157)continue;let A=M-Nu,P=A>=0&&A<ta,w=A<0?25:P?na(A):25+(na(ta-1e-6)-25)*Math.exp(-(A-ta)/Uu);t.boards.push({k:b,q:M,x:oy(M),y:qi,z:0,lift:M>25&&M<30?t.printer.lift:0,paste:M>29.36?1:M>28.45?n:0,placed:M<Yr+Pu?0:M<50?l:54,T:w,molten:P&&w>ny,solder:A>0?oi(A,57,60):0,tau:P?A:null})}let c=t.boards.filter(b=>b.tau!==null).sort((b,M)=>M.tau-b.tau);t.oven={boards:c,lead:c[0].tau,peak:Math.max(...c.map(b=>b.T)),belt:i*Du,molten:c.filter(b=>b.molten).length};let h=(i-Qs)/qr,f=(i-fm-Qs)/qr,u=It(Math.floor((i-Qs)/qr),0,12),d=It(Math.floor(f),0,11),g=um(d),x=um(Math.max(0,d-1)),m=d?Yi((f-d)*qr/.1):1,p=h>=0&&h<12,v=ai(i-fm,[[14,0],[Qs,1],[Qs+12*qr,1],[18.2,0]]);t.aoi={field:i<13.167?12:u,on:p,scan:i>=14.04&&i<17.7,age:i-Qs-u*qr,x:pe(dm[0],pe(x[0],g[0],m),v),z:pe(dm[1],pe(x[1],g[1],m),v),light:Math.floor(h*4)&3},t.loader={push:ai(i,[[22.6,0],[23.4,1],[24.2,0]]),left:7,step:oi(i,24.3,24.9)},t.unloader={step:oi(i,6.95,7.6)*(1-oi(i,8,8.4)),stack:8};let y=Math.round(Math.abs(220*(1-2*n))),_=e<6.2?0:o.pass||9;return t.stats={squeegee:Math.round(r),placed:l,rate:e>=6.2&&e<19.7?14.4:0,peak:Math.round(t.oven.peak),oven:c.length,inspected:i<13.167?100:Math.round(u/12*100)},t.step=hy[t.phase]||0,t.hot=uy[t.phase]||[],t.caption=cy[t.phase],t.status={LOAD:()=>"LOAD \xB7 next bare board \xB7 7 left in view",READY:()=>"READY \xB7 oven at temperature \xB7 belt running",PRINT:()=>"PRINT \xB7 "+(e<3.05?"vision \xB7 aligning board to stencil":e<3.3?"board up to the stencil":s?`blade ${Math.round(r)} N \xB7 stroke ${y} mm`:"board separating"),FEEDERS:()=>`FEEDERS \xB7 ${t.picks} picks so far \xB7 18 lanes in use`,PLACE:()=>`PLACE \xB7 pass ${o.pass}/9 \xB7 ${l}/54 parts on the board`,VISION:()=>`VISION \xB7 pass ${o.pass}/9 \xB7 6 parts seen in flight`,REFLOW:()=>"REFLOW \xB7 peak 243.2 \xB0C \xB7 13.7 s above 217 \xB0C",INSPECT:()=>`INSPECT \xB7 field ${Math.min(12,u+1)}/12 \xB7 ${t.stats.inspected} % of the board`,LINE:()=>`LINE \xB7 ${l}/54 placed \xB7 ${c.length} boards in the oven`}[t.phase](),t.panel={cycle:_||"-",note:e>=4.3&&e<6.2?"WAITING FOR THE PRINTED BOARD":e>=6.2&&e<19.7?"14.4 kcph \xB7 6 NOZZLES \xB7 1.5 s A PASS":"54 PARTS \xB7 9 PASSES \xB7 13.5 s",lamps:{PRINT:t.printer.busy?[!0,s?Math.round(r)+" N":"VISION"]:[!1,"IDLE"],PLACE:o.pass?[!0,"PASS "+o.pass]:[!1,"IDLE"],REFLOW:[!0,Math.round(t.oven.peak)+" \xB0C"],INSPECT:p||u&&u<12&&i>13.167?[!0,`FIELD ${Math.min(12,u+1)}/12`]:[!1,i>13.167&&i<Qs?"IDLE":"PASS"]}},t}var fy=25;var dy=(i,t)=>i.reduce((e,n)=>e*t+n,0),py=(i,t)=>i.slice(0,-1).reduce((e,n,s)=>e*t+n*(i.length-1-s),0),_m=(i,t)=>{let e=It(t);return dy(i,e)+(t===e||i.length<2?0:py(i,e)*(t-e))},Ou=[["READY",[-3099.4,783,34.8],24,[31.9837],[17647.87],-9,2.5],["PRINT",[-6229.7,976.2,19.6],43.836,[.3575,-1.3332,5.3177,-8.0107,20.0705],[3.15,-68,264.54,-338.03,1803.29],3.1,5],["FEEDERS",[-4540.7,947.2,397.4],33.863,[-.7469,1.8415,-4.926,.2396,24.0013],[-49.46,371.67,-465.91,9.73,1684.22],5.5,7.5],["PLACE",[-4629.2,1029.6,181.1],37.788,[-1.7571,-4.5412,9.0775,-6.3627,15.993],[1.76,-37.05,-90.77,2.28,1557.76],8,10],["VISION",[-4191.7,988.3,244.9],21.844,[-.2436,-.8442,5.9326,-8.4518,-9.9541],[-1.98,-27.98,131.1,-172.7,903.6],10.5,12.5],["REFLOW",[-1378.5,1052.2,-36.8],19.963,[-.7516,8.9022,-12.0785,.3216,5.9646],[27.79,-128.9,-166.73,5.7,3302.18],13,15],["INSPECT",[-1.3,1129.2,-1.4],30.017,[.1735,6.8732,-10.6375,0,27.9927],[4.08,-66.72,248.74,-316.28,1627.5],15.5,17.35],["LINE",[-3217,792.1,52.7],24.999,[-.1309,.6591,-3.3571,.124,39.9955],[-181.72,2405.77,-3260.89,25.78,16875.03],18.25,22.36],["LOAD",[-3099.4,783,34.8],24,[31.9837],[17647.87],23.86,99]].map(([i,t,e,n,s,r,o])=>({name:i,at:t,el:e,az:n,dist:s,lo:r,hi:o})),vm=[[2.5,.6],[5,.5],[7.5,.5],[10,.5],[12.5,.5],[15,.5],[17.35,.9],[22.37,1.5]],Bu=(i,t)=>{let e=i.az.length>1?(t-i.lo)/(i.hi-i.lo):0;return{at:i.at,el:i.el,az:_m(i.az,e),dist:_m(i.dist,e)}},zu=(i,t,e)=>({at:i.at.map((n,s)=>pe(n,t.at[s],e)),el:pe(i.el,t.el,e),az:pe(i.az,t.az,e),dist:Math.exp(pe(Math.log(i.dist),Math.log(t.dist),e))});function sa(i){i=bi(i,fy);let t=0;if(vm.forEach((o,a)=>{i>=o[0]&&(t=a+1)}),!t)return Bu(Ou[0],i);let[e,n]=vm[t-1],s=Yi((i-e)/n),r=Bu(Ou[t],i);return s>=1?r:zu(Bu(Ou[t-1],i),r,s)}function ym(i,t){let e=t.az*Math.PI/180,n=t.el*Math.PI/180,s=Math.cos(n);return i.position.set(t.at[0]+t.dist*Math.sin(e)*s,t.at[1]+t.dist*Math.sin(n),t.at[2]+t.dist*Math.cos(e)*s),i.up.set(0,1,0),i.lookAt(t.at[0],t.at[1],t.at[2]),i.near=t.dist*.12,i.far=t.dist*2.2+9e3,i}var my=[[-7560,-6860,0,1520,-520,640],[-6850,-5670,0,890,-660,660],[-6850,-5670,0,1720,-660,-180],[-5350,-3690,0,890,-800,660],[-5350,-3690,0,1620,-800,-440],[-3420,-380,0,960,-640,700],[-3420,-380,0,1700,-640,80],[-470,470,0,900,-560,560],[-470,470,0,1750,-560,-200],[560,1240,0,1240,-520,560],[-6300,-5e3,0,2300,-2300,-1500],[-3300,-1500,0,2300,-2300,-1300],[-500,1700,0,1700,-2500,-1300]],Hc={el:[2.5,86],dist:[620,27e3],at:[[-7700,1500],[120,1500],[-1500,1e3]]},ku=i=>{let t=i.az*Math.PI/180,e=i.el*Math.PI/180,n=Math.cos(e);return[i.at[0]+i.dist*Math.sin(t)*n,i.at[1]+i.dist*Math.sin(e),i.at[2]+i.dist*Math.cos(t)*n]},gy=([i,t,e])=>my.some(n=>i>n[0]&&i<n[1]&&t>n[2]&&t<n[3]&&e>n[4]&&e<n[5]),Mm=(i,t)=>t+bi(i-t+180,360)-180,Kr=i=>({az:i.az,el:i.el,dist:i.dist,at:[...i.at]}),Wc=class{constructor(t,{onHold:e,onKey:n}){this.el=t,this.owner="tour",this.now=sa(0),this.goal=Kr(this.now),this.fly=null,this.hold=e,this.key=n,this.pts=new Map,this.spin=[0,0],this.moved=!0,this.used=!1;let s=(r,o,a)=>t.addEventListener(r,o,a);s("pointerdown",r=>this.down(r)),s("pointermove",r=>this.drag(r));for(let r of["pointerup","pointercancel","lostpointercapture"])s(r,o=>this.up(o));s("wheel",r=>this.wheel(r),{passive:!1}),s("contextmenu",r=>r.preventDefault()),s("dblclick",()=>this.key("0")),s("keydown",r=>this.keys(r)),s("blur",()=>{this.used=!1});for(let r of["gesturestart","gesturechange"])s(r,o=>o.preventDefault())}take(){this.owner!=="hand"&&(this.owner="hand",this.fly=null,this.goal=Kr(this.now),this.hold()),this.used=!0}go(t,e,n=1.5){this.owner=t,this.spin=[0,0],this.fly={from:Kr(this.now),k:0,time:n},e&&(this.goal=Kr(e),this.goal.az=Mm(e.az,this.now.az))}down(t){t.pointerType==="mouse"&&t.button===1&&t.preventDefault(),this.el.setPointerCapture?.(t.pointerId),this.pts.set(t.pointerId,[t.clientX,t.clientY]),this.pan=t.button===2||t.button===1||t.shiftKey||t.ctrlKey||t.metaKey,this.spin=[0,0],this.el.classList.add("held"),this.el.focus?.({preventScroll:!0}),this.used=!0,this.far=0}drag(t){let e=this.pts.get(t.pointerId);if(!e)return;let n=t.clientX-e[0],s=t.clientY-e[1];if(!n&&!s)return;if(this.pts.size===1){if(this.far+=Math.hypot(n,s),this.owner!=="hand"&&this.far<3)return;e[0]=t.clientX,e[1]=t.clientY,this.take(),this.pan?this.slide(n,s):this.turn(n,s,t.timeStamp);return}let r=[...this.pts].find(([f])=>f!==t.pointerId)[1],o=Math.hypot(e[0]-r[0],e[1]-r[1]),a=Math.atan2(e[1]-r[1],e[0]-r[0]);e[0]=t.clientX,e[1]=t.clientY;let l=Math.hypot(e[0]-r[0],e[1]-r[1]),c=Math.atan2(e[1]-r[1],e[0]-r[0]);this.take(),o>8&&l>8&&this.zoom(o/l,(e[0]+r[0])/2,(e[1]+r[1])/2),this.slide(n/2,s/2);let h=bi(c-a+Math.PI,2*Math.PI)-Math.PI;Math.abs(h)<.5&&(this.goal.az+=h*40)}up(t){this.pts.delete(t.pointerId),this.pts.size||(this.el.classList.remove("held"),this.last&&t.timeStamp-this.last>60&&(this.spin=[0,0]))}turn(t,e,n=0){let s=250/Math.max(360,this.el.clientWidth),r=-t*s,o=e*s;this.goal.az+=r,this.goal.el+=o;let a=Math.max(8,n-(this.last||0));this.last=n,this.spin=[pe(this.spin[0],r/a,.5),pe(this.spin[1],o/a,.5)],this.fix()}slide(t,e){let n=this.goal,s=n.az*Math.PI/180,r=n.el*Math.PI/180,o=n.dist*2*Math.tan(this.half||.157)/this.el.clientHeight,a=-t*o,l=e*o;n.at[0]+=a*Math.cos(s)-l*Math.sin(s)*Math.sin(r),n.at[2]+=-a*Math.sin(s)-l*Math.cos(s)*Math.sin(r),n.at[1]+=l*Math.cos(r),this.fix()}zoom(t,e,n){let s=this.goal,r=It(s.dist*t,...Hc.dist),o=this.el.getBoundingClientRect(),a=1-r/s.dist;if(e!==void 0){let l=e-o.left-o.width/2,c=n-o.top-o.height/2;this.slide(-l*a,-c*a)}s.dist=r,this.fix()}wheel(t){if(!this.used&&!this.always)return;t.preventDefault(),this.take();let e=t.deltaY*(t.deltaMode===1?18:t.deltaMode===2?400:1);if(t.shiftKey&&!t.ctrlKey)return this.slide(-(t.deltaX||e),0);this.zoom(Math.exp(It(e,-160,160)*(t.ctrlKey?.009:.0017)),t.clientX,t.clientY)}keys(t){let e=t.key,n={ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,24],ArrowDown:[0,-24]}[e];if(n)return t.preventDefault(),this.take(),t.shiftKey?this.slide(n[0]*2,n[1]*2):this.turn(-n[0],n[1]);(e==="+"||e==="="||e==="-")&&(t.preventDefault(),this.take(),this.zoom(e==="-"?1.15:.87))}fix(){let t=this.goal;t.el=It(t.el,...Hc.el),t.dist=It(t.dist,...Hc.dist),Hc.at.forEach(([e,n],s)=>{t.at[s]=It(t.at[s],e,n)});for(let e=0;e<90&&(gy(ku(t))||ku(t)[1]<90);e++)ku(t)[1]<90?t.el=Math.min(60,t.el+.6):t.dist*=1.03}step(t,e){if(this.owner==="hand"){if(!this.pts.size&&Math.hypot(...this.spin)>.002){let c=t*1e3;this.goal.az+=this.spin[0]*c,this.goal.el+=this.spin[1]*c;let h=Math.exp(-t*5);this.spin=[this.spin[0]*h,this.spin[1]*h],this.fix()}let r=1-Math.exp(-t*16),o=this.now,a=this.goal,l=[o.az,o.el,o.dist,...o.at];return o.az=pe(o.az,a.az,r),o.el=pe(o.el,a.el,r),o.dist=Math.exp(pe(Math.log(o.dist),Math.log(a.dist),r)),o.at=o.at.map((c,h)=>pe(c,a.at[h],r)),this.moved=Math.abs(l[0]-o.az)>.002||Math.abs(l[1]-o.el)>.002||Math.abs(l[2]/o.dist-1)>1e-5||o.at.some((c,h)=>Math.abs(c-l[3+h])>.02),o}let n=this.owner==="tour"?sa(e):this.goal,s=this.fly;return s?(s.k=Math.min(1,s.k+t/s.time),n={...Kr(n),az:Mm(n.az,s.from.az)},this.now=zu(s.from,n,Ko(s.k)),s.k>=1&&(this.fly=null),this.moved=!0):(this.now=Kr(n),this.moved=this.owner==="tour"),this.now}};function Vu(i){let t=i.fixed("ground"),e=1467,n=-1700,s=-8170,r=1522,o=i.pattern({w:420,h:420,px:.75,rough:.82,draw(a,l,c){let h=19,f=()=>(h=h*16807%2147483647)/2147483647,u=a.createImageData(l,c),d=u.data;for(let g=0;g<l*c;g++){let x=Math.round((f()+f()-1)*7),m=g*4;d[m]=234+x,d[m+1]=236+x,d[m+2]=233+x,d[m+3]=255}a.putImageData(u,0,0)}});t.span(s,r,-15,0,n,e,J.floor),t.tile(o,"Y",r-s,e-n,(s+r)/2,.08,(n+e)/2);for(let a of[1133,1340])t.plate("Y",9378,48,-3320,.6,a,J.line);for(let a=0;a<8;a++)t.cyl(17,1.4,-7571+a*1200,0,975,C(9277585,.6),{seg:14})}function xs(i,t,e,n,s,{body:r=.51,line:o=.218,leg:a=.17,gap:l=.27}={}){i.save(),i.translate(t,e),i.scale(n,n),i.strokeStyle=i.fillStyle=s,i.lineWidth=o,i.beginPath(),i.roundRect(-r,-r,2*r,2*r,o*.8),i.stroke(),i.beginPath(),i.arc(-r*.4,-r*.4,r*.26,0,7),i.fill(),i.lineWidth=a,i.beginPath();for(let c of[-l,0,l])for(let h of[-1,1])i.moveTo(c,h*(r+.05)),i.lineTo(c,h),i.moveTo(h*(r+.05),c),i.lineTo(h,c);i.stroke(),i.restore()}var Lt={panel:J.white,plinth:C(qt(11119530),.6),seam:C(qt(9408912),.7),slot:C(qt(5067608),.7),vent:C(qt(10461858),.6),handle:C(qt(6580848),.4),foot:C(3094336,.5),screw:C(qt(9145741),.5),plate:C(qt(9212050),.5),glassGreen:C(10476714,.3),glassAmber:C(qt(14859142),.3),glassRed:C(qt(14393500),.3),glowGreen:C(5236851,.3,0,1.25),cap:C(5397091,.5),pole:C(qt(9145745),.45)};function Dn(i,t,e,n=62){i.lathe([[0,0],[33,0],[35,5],[33,13],[21,28],[13,36],[11,42],[0,42]],t,0,e,Lt.foot,{seg:18}),i.cyl(6,n-40,t,41,e,Lt.foot,{seg:8})}function Zi(i,t,e,n,s=300,r=82,o="Z"){let a=Math.round((s-26)/15);i.sign(o,s,r,t,e,n,(l,c,h)=>{l.fillStyle="#c9cccb",l.fillRect(0,0,c,h);let f=c/s;l.fillStyle="#b4b7b7",l.fillRect(0,h-3*f,c,3*f);for(let u=0;u<a;u++){let d=(13+u*(s-26)/a+3.4)*f;l.fillStyle="#565c60",l.fillRect(d,13*f,7.6*f,h-26*f),l.fillStyle="#7d8386",l.fillRect(d,13*f,1.8*f,h-26*f)}},{px:1.6,key:`vent${s}x${r}`,bg:"#c9cccb"})}function tr(i,t,e,n,s=64){i.box(12,s,9,t,e,n+13,Lt.handle,4),i.box(8,8,10,t,e-s*.32,n+5,Lt.handle),i.box(8,8,10,t,e+s*.32,n+5,Lt.handle)}function ra(i,t,e,n,s,r,{t:o=7,screws:a=!0}={}){if(i.span(t,e,n,s,r-2,r+o,Lt.panel,3.2),a)for(let l of[t+17,e-17])for(let c of[n+17,s-17])i.cyl(3.6,1.6,l,c,r+o,Lt.screw,{axis:"z",seg:8})}function Sm(i,t,e,n,s,r,o,{size:a=.42,bg:l="#a9adae",ink:c="#5d6266",left:h=!0}={}){i.sign("Z",s,r,t,e,n,(f,u,d)=>{f.fillStyle=l,f.fillRect(0,0,u,d),f.fillStyle=c,f.font=`600 ${d*a}px ${me}`,f.textBaseline="middle",f.textAlign=h?"left":"center",f.fillText(o,h?d*.35:u/2,d*.53,u-d*.5)},{px:2.4})}function wi(i,t,e,n,{pole:s=150,lit:r=!0}={}){i.cyl(7.5,s,t,e,n,Lt.pole,{seg:16});let o=e+s,a=50;i.cyl(20,10,t,o-4,n,Lt.cap,{seg:28,c:1.5}),i.cyl(18.5,a,t,o+5,n,r?Lt.glowGreen:Lt.glassGreen,{seg:28}),i.cyl(18.5,a-1,t,o+a+6,n,Lt.glassAmber,{seg:28}),i.cyl(18.5,a-1,t,o+2*a+6,n,Lt.glassRed,{seg:28});for(let l of[1,2])i.cyl(17.6,1,t,o+l*a+5,n,Lt.cap,{seg:28});i.cyl(20,22,t,o+3*a+5,n,Lt.cap,{seg:28,c:2.5})}var ee={ink:"#edf5fd",label:"#79a7dd",pale:"#b8ecfa",amber:"#ffb53f",green:"#18ff5c",busy:"#18ff5c",idle:"#7ea5d3",box:"#032236"},on=(i,t,e,n,s,r,o="left",a=400)=>{i.textAlign=o,i.font=`${a} ${s}px ${me}`,i.fillStyle=r,i.fillText(t,e,n)};function _s(i,t,e,n,s,r,{gap:o="#041826",head:a="#062539"}={}){let l=t/1e3;return i.scale(l,l),i.fillStyle=o,i.fillRect(0,0,1e3,e/l),i.fillStyle=a,i.fillRect(0,0,1e3,78),i.textBaseline="alphabetic",xs(i,45,38,22.5,ee.ink),on(i,n,88,49,33.3,ee.ink,"left",700),on(i,s,934.5,46,25.4,r?ee.busy:ee.idle,"right",700),i.beginPath(),i.arc(961,37,14,0,7),i.fill(),e/l}function Gu(i,t,e,n,s,r,o,a,l,{box:c=ee.box,end:h=80,low:f=s*.26,top:u=38}={}){i.fillStyle=c,i.fillRect(t,e,n,s),on(i,r,t+18,e+u,24,ee.label),on(i,a,t+n-h+7.5,e+s-f-4.5,24,ee.label),on(i,o,t+n-h,e+s-f,64,l,"right",700)}var Xc=(i,t,e)=>{let n=100.5,s=t-158.4;e.forEach((r,o)=>{let a=s*[.325,.326,.349][o];Gu(i,633,n,345,a,...r),n+=a+16.7})};function qc(i,t,e,n,s,r){let o=n/240,a=s/160;vn.forEach((l,c)=>{let h=r(l,c);if(!h)return;let[f,u]=l.rot?[l.d,l.w]:[l.w,l.d],d=Math.max(5,f*o),g=Math.max(5,u*a);i.fillStyle=h,i.fillRect(t+(l.x+120)*o-d/2,e+(l.z+80)*a-g/2,d,g)})}function vs(i,{x:t,y:e,z:n,w:s,h:r,ry:o,tilt:a,draw:l,arm:c,pole:h,bezel:f,metal:u,neck:d=50,neckX:g=0,...x}){let m=Math.PI/180,[p,v,y]=h;i.span(...c,u,Math.min(6,(c[3]-c[2])*.12)),i.cyl(y,e-c[3]-30,p,c[3]-1,v,u,{seg:36}),i.at(t,e,n,_=>{_.box(s+29,r+28,20,0,0,-10.2,f,6.5),_.box(d,85,26,g,-r/2-2,-23,f,6),_.screen("Z",s,r,0,0,.3,l,x)},a*m,o*m)}var Ei={in:86.4,out:108.4,y0:910.4,y1:960.4,c:2.5},oa={z0:82,z1:88.2,y0:960.7,y1:964.4,c:.8},aa={z0:75.9,z1:83.3,up:Yp,down:922.8,t:3},Yc={z0:75,y0:914.5,y1:921.7,c:3},li={r:12.2,y:934.4,z:74,off:13},er={w:19,y0:892,y1:910.6,z:114,c:3},Hn={w:14,d:12.4,y0:963.6,y1:981.8,z:99.5,c:2},xy=41,_y=120,bm=444.5,vy={printer:{x0:-6848,x1:-5732.5,ties:[],eyes:[]},a:{x0:-5732.5,x1:-5288,ties:[52,171.5,291,410],eyes:[63.5,bm-63]},placer:{x0:-5288,x1:-3732.5,ties:[56.6,442.6,828,1214.6],eyes:[72,907.5,1475],screw:[37.3,935.5]},b:{x0:-3732.5,x1:-3288,ties:[52,171.5,291,410],eyes:[63.5,bm-63]},exit:{x0:-504,x1:-384.5,ties:[60],eyes:[],thin:.6},aoi:{x0:-400.5,x1:400,ties:[57.1,253.1,449.1,645.1],eyes:[61.4,530.3],screw:[40,938.2]},out:{x0:392,x1:524,ties:[60],eyes:[],thin:.6}},Wu=C(12831441,.85,1),yy=C(11186616,.47,1),My=C(11448509,.85,1),Sy=C(9608619,.85,1),by=C(13816528,.7,1),wm=C(qt(4279124),.5),wy=J.black,Ey=J.black,Ty=C(qt(6975609),.5),Em=C(7929682,.35,0,2.8);function Hu(i,t,e,n,s,r,o,a,l){let c=[[n+a,r],[s-a,r],[s,r+a],[s,o-a],[s-a,o],[n+a,o],[n,o-a],[n,r+a]],h=d=>c.map(g=>[d,g[1],g[0]]),f=h(t),u=h(e);i.face(f,l),i.face([...u].reverse(),l);for(let d=0;d<8;d++){let g=(d+1)%8;i.face([f[d],u[d],u[g],f[g]],d%2&&l===Wu?yy:l)}}function nr(i,{x0:t,x1:e,ties:n,eyes:s,thin:r=0,screw:[o,a]=[xy,935.8]}){for(let l of[1,-1]){let c=(h,f)=>l>0?[h,f]:[-f,-h];Hu(i,t,e,...c(Ei.in+r,Ei.out-r),Ei.y0+r,Ei.y1-r,Ei.c,Wu),Hu(i,t,e,...c(oa.z0+r,oa.z1-r),oa.y0,oa.y1-r,oa.c,Wu),Hu(i,t,e,...c(Yc.z0+r,Ei.in+1),Yc.y0+r,Yc.y1-r,Yc.c,My);for(let h of[aa.up,aa.down])i.span(t+li.off,e-li.off,h-aa.t,h,...c(aa.z0,aa.z1),wy);for(let h of[t+li.off,e-li.off])i.cyl(li.r,2,h,li.y,l>0?li.z:-li.z-2,wm,{axis:"z",seg:32}),i.cyl(11,Ei.in-li.z-2,h,li.y,l>0?li.z+2:-Ei.in,wm,{axis:"z",seg:24});for(let h=t+o;h<e-20;h+=_y)i.cyl(2.7,.8,h,a,l>0?Ei.out:-Ei.out-.8,by,{axis:"z",seg:14});for(let h of s)i.box(Hn.w,Hn.y1-Hn.y0,Hn.d,t+h,(Hn.y0+Hn.y1)/2,l*Hn.z,Ey,Hn.c),l>0?i.box(3.1,3.1,1.4,t+h-.4,978.1,Hn.z+Hn.d/2+.5,Em):i.box(3.2,1.2,3.2,t+h-.4,Hn.y1+.2,-Hn.z,Em)}for(let l of n)i.span(t+l-er.w/2,t+l+er.w/2,er.y0,er.y1,-er.z,er.z,Sy,er.c)}function Ay(i){i.cyl(20,74,370,955,-190,Ty,{axis:"z",seg:28,c:2}),i.span(334,396,894,919,-112,-76,J.dark,4),i.span(-1,9,882,893,-126,126,C(10133672,.5),1)}var Cy=C(qt(10791861),.45),Ry=C(qt(14671312),.5),Py=C(8885151,.5);function Tm(i,t){i.span(t-36,t+36,40,62,-240,240,J.pale,4),i.span(t-30,t+30.7,60,812,-30,29,Cy,6.5);for(let e of[-200,200])i.lathe([[0,0],[38,0],[41,5],[40,20],[30,28],[0,28]],t,0,e,J.black,{seg:28}),i.cyl(7,92,t,27,e,Lt.pole,{seg:14}),i.cyl(13,9,t,62,e,Lt.pole,{seg:6});i.span(t-49.7,t+49.7,806.3,867.4,-103.5,56.2,Ry,6.9),i.cyl(6,224,t,876.6,-112.5,Py,{axis:"z",seg:28,c:.6}),i.sign("Z",79,18.8,t,836.8,56.7,(e,n,s)=>{let r=n/79;e.scale(r,r),e.fillStyle="#e3dec8",e.fillRect(0,0,79,18.8),e.strokeStyle="#6b6a62",e.lineWidth=.55,e.strokeRect(.28,.28,78.44,18.24),e.fillStyle="#3b4a5e",e.fillRect(1.7,1.9,3.5,15),e.textBaseline="alphabetic",e.fillStyle="#353a42",e.font=`700 5.95px ${me}`,e.fillText("CONVEYOR",7.3,7.7),e.fillStyle="#a19f92",e.font=`400 4px ${me}`,e.fillText("SMEMA \xB7 950 mm",7.3,14)},{px:9,key:"standplate"})}function Xu(i){let t=i.fixed("conveyor"),e=vy;t.group("conveyor.printer",n=>nr(n,e.printer)),t.group("stand.a",n=>{nr(n,e.a),Tm(n,(e.a.x0+e.a.x1)/2+1.5)}),t.group("conveyor.placer",n=>nr(n,e.placer)),t.group("stand.b",n=>{nr(n,e.b),Tm(n,(e.b.x0+e.b.x1)/2+1.5)}),t.group("conveyor.exit",n=>nr(n,e.exit)),t.group("conveyor.aoi",n=>{nr(n,e.aoi),Ay(n)}),t.group("conveyor.out",n=>nr(n,e.out))}var se={edge:C(1858105,.5),under:C(2059074,.5),tin:C(13026752,.35,.4),black:C(2303532,.5),top:C(1974567,.42),cap:C(12422493,.55),led:C(15787711,.4),dome:C(16050600,.25,0,.12),can:C(13225426,.3,.4),alu:C(11119540,.35,.3),coil:C(4936027,.5),fr4:C(3495229,.5),dot:C(9146518,.5),plug:C(1908774,.5),brass:C(12157732,.4,.4)},la=(i,t,e,n,s,r,o=!0)=>Array.from({length:i},(a,l)=>o?[e+(l-(i-1)/2)*t,n,s,r]:[e,n+(l-(i-1)/2)*t,s,r]),ca=(i,t,e)=>[[-i,0,t,e],[i,0,t,e]],Iy={cap:ca(1.4,1.15,1.9),res:ca(1.5,1.1,1.8),led:ca(1.5,1.1,2),elko:ca(2.7,2.7,1.9),coil:ca(4.1,2.6,4.4),can:js.can.pads,sot:js.sot.pads,bga:js.bga.pads,plug:js.plug.pads,tab:[[0,-3,3.2,1.9],...la(3,2.3,0,3,1,1.7)],qfp:[...la(16,.8,0,-7,.45,1.9),...la(16,.8,0,7,.45,1.9),...la(16,.8,-7,0,1.9,.45,!1),...la(16,.8,7,0,1.9,.45,!1)]},$c=vn.map(i=>{let t=Math.round(Math.cos(i.rot)),e=Math.round(Math.sin(i.rot));return{p:i,pads:Iy[i.kind].map(([n,s,r,o])=>[i.x+n*t+s*e,i.z-n*e+s*t,t?r:o,t?o:r])}}),qu=[[110.7,-69.8],[-112,69.8]],Ly=[[.29,-90,57,-55.5,60.5,-55.6,-57.6,87,-57.6],[.27,1.8,-51.2,1.8,65.2],[.18,29,-51.8,29.6,64],[.13,45.3,-48.4,45.9,-12.4],[.26,45.3,21,44.7,60.8],[.4,-34.5,-48.2,-34.2,-19.8],[.28,-32.6,20.4,-37.2,31.3,-48.5,53.9],[.24,-40.6,-26,111.2,-25.7],[.28,-90.6,.3,-48.8,0],[.26,-89.4,-48.6,-41.2,-24.8,-17.7,10.8,58.2,51.4],[.28,3.1,17,58.2,42],[.33,-31.8,-51.8,-4.8,-27,7.4,-20.6,26.5,-18.5,37.6,-9.6],[.23,74.8,-31,50.2,-11],[.3,110,-33.2,53.5,-3.3],[.11,84.9,-51,36.8,-25.2,2.4,-24.6],[.22,-36.8,44.4,-2.9,25.8],[.1,-43,53.3,12.9,31.5],[.24,-61,58,-53.2,16.2,-47.1,11.8],[.13,-87.5,46.5,-57.6,21,-51.7,12.5],[.16,-80.6,4.2,-79.4,54.2],[.12,-86.2,52.6,-49,51.7],[.18,-100.6,-41.3,-98.5,-14.3],[.15,-99.4,11,-98.8,49.2],[.19,-94.3,-44,-93.1,23.7],[.38,60,5,75.9,5.6,75.6,28.6],[.2,60.8,-3.2,62,63],[.16,96.6,-49.6,96.3,-2.8],[.14,95.5,6.2,95.5,39.2],[.16,110.1,-31,110.4,19.2],[.12,106.2,12.7,106.5,38.6],[.3,7.6,42.6,40.7,42.9],[.1,-19.9,19.2,-19.9,63],[.13,-34.8,18.2,-34.5,63.2],[.11,59.6,15,91.4,1.8],[.11,65.6,14,71.2,30.5],[.07,-83.8,-51.4,33.1,-51.4],[.14,-89.4,-13.9,-41.8,-14.2],[.13,-93,-21,-39.2,-20.1],[.2,8,-21.6,28.7,-19.8],[.08,-94.8,21.5,-7.6,21.2],[.21,-93,1.4,-54.4,1.1],[.14,-53.1,60.8,1.6,28.5],[.13,-52.1,58.6,11.1,33.1],[.12,-21.6,10,60,53.1],[.31,-3.7,-20.6,-3.4,-4.5],[.17,52.3,-10.4,72.6,-32.3],[.2,-18.5,.2,28.5,.5],[.18,-19,3,28.8,19],[.17,-18,-13,27.8,10],[.16,-19.2,-10,28,-10],[.16,-18,-5,27.2,14],[.12,-18.5,6.5,28,6],[.1,-41.2,-15.5,52.8,21.5],[.09,-39.8,-16,37,21.8],[.09,-27.2,15.5,27.5,8.5],[.08,-18.8,-15.2,28.8,14.2],[.07,-18.8,9.2,28.5,-4],[.07,-17.8,-3,28.8,14.5],[.07,-18.5,2,27.5,1],[.08,-26.8,-16,28.8,-8.8],[.08,-18.8,9.8,27.2,23.8],[.06,-36,-15.5,43.8,21.5],[.06,-19,4,27.2,16.2],[.06,-19,-1.8,27.2,0],[.06,-17.8,-7,27.2,23],[.06,-19.2,15.5,28.8,15],[.06,-17.8,11.8,27.5,11],[.06,-26.2,-15.5,27.2,-4.2],[.06,-19.2,-13,28,12]];function Dy(i,t,e){let n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=t/kn.w,o=(u,d,g,x)=>{i.fillStyle=x,i.beginPath(),i.arc(u,d,g,0,7),i.fill()};i.save(),i.scale(r,r),i.translate(kn.w/2,kn.d/2),i.fillStyle="#23774b",i.fillRect(-120,-80,240,160),i.fillStyle="#2a8154",i.fillRect(60,35,53,35),i.lineWidth=1.3,i.lineJoin="round",Ly.forEach(([u,...d],g)=>{let x=g>=46?Math.min(.32,Math.max(.19,u*2.1)):Math.min(.45,u*1.32);i.strokeStyle=`rgba(116,204,154,${x.toFixed(2)})`,i.beginPath();for(let m=0;m<d.length;m+=2)m?i.lineTo(d[m],d[m+1]):i.moveTo(d[m],d[m+1]);i.stroke()});for(let u=0;u<90;u++)o((s()-.5)*226,(s()-.5)*146,.75,"rgba(120,205,156,.2)");let a=["#c98a4e","#a39a8c","#c9cbca"][e],l=e===2?"#9fb3a5":"#b8824c";for(let{p:u,pads:d}of $c){let g=u.kind==="bga"?.2:.14;i.fillStyle=l;for(let[x,m,p,v]of d)i.fillRect(x-p/2-g,m-v/2-g,p+2*g,v+2*g);i.fillStyle=a;for(let[x,m,p,v]of d)i.fillRect(x-p/2,m-v/2,p,v)}let c="#d9ebdf";i.lineWidth=.5,i.textBaseline="middle",i.textAlign="center";let h=(u,d,g,x=3)=>{i.fillStyle=c,i.font=`700 ${x}px ${me}`,i.fillText(u,d,g)};for(let u of vn){let d=u.w/2+1.5,g=u.d/2+1.5,x=u.w>5;x&&(i.strokeStyle="rgba(217,235,223,.8)",i.strokeRect(u.x-d,u.z-g,2*d,2*g),u.w>10&&o(u.x-d+.5,u.z-g+.5,.9,c)),u.kind==="plug"?h(u.id,u.x+d+2.4,u.z):x?h(u.id,u.x,u.z+g+1.7):u.kind==="res"&&Math.abs(u.x)<10?h(u.id,u.x+3.5,u.z,2.6):u.kind==="cap"&&u.x>100?h(u.id,u.x,u.z+2.3,2.5):u.kind==="cap"&&u.x>70?h(u.id,u.x+4.1,u.z,2.6):u.kind!=="cap"&&h(u.id,u.x,u.z-2.7,2.6)}i.fillStyle=c,i.textAlign="left";let f=(u,d,g,x,m)=>{i.save(),i.font=`700 ${m}px ${me}`,i.translate(d,x),i.scale((g-d)/i.measureText(u).width,1),i.fillText(u,0,0),i.restore()};f("TL-020 CONTROL \xB7 REV B",-68.5,-25.3,75.4,3.4),f("TESSEL 20",-42,-25.3,64.8,2.9);for(let u=0;u<7;u++)for(let d=0;d<7;d++)(u%6===0||u<3&&d<3||u>3&&(d<3||d>4)||s()<.55)&&i.fillRect(87.4+u*1.26,-76.4+d*1.26,1.28,1.28);for(let[u,d]of am)o(u,d,2.6,"#d0a93f"),o(u,d,1.35,"#1a201c");for(let[u,d]of qu)o(u,d,1.9,"#1d6a40"),o(u,d,1.1,"#d9b341");o(-107.6,-71.6,2.9,c),o(-107.6,-71.6,1.5,"#1d6a40"),o(-107.6,-71.6,.5,c),i.restore()}var Uy={cap:{w:3.7,d:1.9,h:1.6},res:{w:3.7,d:1.9,h:1}};function Yu(i,t,e=0){let n={...js[t],...Uy[t]},s=a=>e?{...a,id:e}:a,r=(a,l,c,h,f,u,d,g)=>i.box(a,l,c,h,f,u,s(d),g),o=n.h;if(t==="cap"||t==="res"){r(n.w-1.5,o-.1,n.d-.1,0,o/2,0,t==="cap"?se.cap:se.black);for(let a of[-1,1])r(.8,o,n.d,a*(n.w/2-.4),o/2,0,se.tin)}else if(t==="led"){r(n.w-1,o*.6,n.d,0,o*.3,0,se.led),r(2.5,o*.4,2.5,0,o*.8,0,se.dome,.4);for(let a of[-1,1])r(.7,o*.5,n.d-.6,a*(n.w/2-.3),o*.25,0,se.tin)}else if(t==="sot"){r(5.4,o-.3,3.2,0,o/2+.15,0,se.black,.3);for(let a of[-1,1])for(let l=-1;l<2;l++)r(.8,.4,1.2,l*1.9,.3,a*2.1,se.tin)}else if(t==="tab"){r(6.8,o-.2,3.6,0,o/2+.1,0,se.black,.4),r(3.6,.4,1.4,0,.3,-2.3,se.tin);for(let a=-1;a<2;a++)r(1,.4,1.4,a*2.3,.3,2.3,se.tin)}else if(t==="can")r(n.w,.6,n.d,0,.3,0,se.led),r(n.w-.5,o-.6,n.d-.5,0,.6+(o-.6)/2,0,se.can,.3);else if(t==="elko"){i.prism([[-3.7,-3.7],[2.5,-3.7],[3.7,-2.5],[3.7,2.5],[2.5,3.7],[-3.7,3.7]],1.7,0,.1,0,s(se.black)),i.lathe([[3.15,1.8],[3.15,2.5],[2.95,2.8],[3.15,3.1],[3.15,9.2],[2.8,9.6],[0,9.6]],0,0,0,s(se.alu),{seg:22}),i.prism([[-2.6,0],[-1.84,1.84],[0,2.6],[1.84,1.84],[2.6,0],[1.84,-1.84],[0,-2.6],[-1.84,-1.84]],.15,0,9.55,0,s(se.top));for(let a of[-1,1])r(1.2,.3,1,a*4,.2,0,se.tin)}else if(t==="coil"){r(n.w-.4,o-.3,n.d-.4,0,o/2+.15,0,se.coil,.7);for(let a of[-1,1])r(.7,o*.55,4,a*(n.w/2-.1),o*.28,0,se.tin)}else if(t==="qfp"){r(13.8,o-.3,13.8,0,o/2+.15,0,se.top,.35),i.cyl(.55,.06,-5.4,o,5.4,s(se.dot),{seg:10});for(let a of[-1,1])for(let l=0;l<16;l++){let c=(l-7.5)*.8;r(.4,.25,1.4,c,.45,a*7.4,se.tin),r(1.4,.25,.4,a*7.4,.45,c,se.tin)}}else if(t==="bga")r(n.w,.9,n.d,0,.75,0,se.fr4),r(15.6,o-1.2,15.6,0,1.2+(o-1.2)/2,0,se.top,.3),i.cyl(.6,.06,-6.4,o,6.4,s(se.dot),{seg:10});else if(t==="plug"){r(n.w,o-.2,n.d,0,o/2+.1,0,se.plug,.9),r(4.2,.12,16.2,0,o-.02,0,se.brass);for(let a=0;a<12;a++){let l=(a-5.5)*1.6;r(9.9,.3,.7,0,.3,l,se.tin)}}return i}function $u(i,t=0,e=6){let{w:n,d:s,t:r}=kn;return i.box(n,r,s,0,-r/2,0,se.edge),i.plate("y",n-.4,s-.4,0,-r-.02,0,se.under),i.sign("Y",n,s,0,.03,0,(o,a)=>Dy(o,a,t),{px:e,key:"pcb"+t,rough:.36,bg:"#23774b"}),i}function Zu(i){let t=Array.from({length:7},(e,n)=>{let s=i.mover("board."+n),r=[0,1,2].map(a=>{let l=s.mover("board.face."+a);return l.group("board."+n,c=>$u(c,a)),l}),o=s.mover("board.parts").own();return o.group("board."+n,a=>vn.forEach((l,c)=>a.at(l.x,.12,l.z,h=>Yu(h,l.kind,c+1),0,l.rot))),{m:s,look:r,p:o}});i.every(e=>{t.forEach((n,s)=>{let r=e.boards.find(a=>a.k===s);if(n.m.visible=!!r,!r)return;n.m.position.set(r.x,r.y+.8+r.lift*(i.lift-.8),r.z);let o=r.solder>.5?2:r.paste>.5?1:0;n.look.forEach((a,l)=>{a.visible=l===o}),n.p.visible=r.placed>0,n.p.show(r.placed)})}),i.lift??(i.lift=24)}var Ny=Wr===-6290?31:0,Zc=Wr+Ny,Am=$p,ys=528,ir=600,an=872,ci=1580,Ye=16,Jc=900,Fy=-200,Oy=420,By=[422,-46,-492],zy=220,jc=13,ky=24,Ot={frame:C(11779781,.6,.9),foil:C(11121589,.6,.9),mesh:C(15196617,.55,0,.12),slate:C(8555929,.5,.9),dim:C(5003105,.5,.08),strip:C(2041648,.45),rail:C(4608864,.5,.1),guide:C(13224135,.5,.9),groove:C(6117980,.5),slider:C(8160400,.5,.9),post:C(12042184,.5),clamp:C(2304821,.42),pin:C(12896718,.3,1),beam:C(15527406,.5),motor:C(15328987,.5),cap:C(2830906,.45),box:C(13226458,.5),rod:C(13223877,.6,.6,.1),core:C(8556955,.5,.9),blade:C(13817050,.5,1,.7),bar:C(10333114,.45),back:C(12110299,.55,.9),tube:C(14478315,.3),paper:C(15723488,.7),plate:C(9082786,.5,.9),lip:C(15303784,.7),shaft:C(11122368,.35,1),eye:C(4609124,.45),tray:C(4871524,.5),trayIn:C(3554634,.6),bezel:C(3358797,.45),arm:C(9081757,.5),orange:J.cut},Kc={...Ot.lip,id:255};function Vy(i){let t=ir+6;i.span(-ys,ys,100,852,-ir-4,t,Lt.panel,5),ra(i,-ys+12,-5,128,838,t),ra(i,5,ys-12,128,838,t);for(let e of[-35,35])tr(i,e,512,t+7,72);for(let e of[-254,254])Zi(i,e,187,t+8,300,87);for(let e of[-448,448])for(let n of[505,-505])Dn(i,e,n,100);i.sign("Z",220,58,-270,490,t+7.22,(e,n,s)=>{e.fillStyle="#f1f1ef",e.fillRect(0,0,n,s);let r=n*.16,o=s*.5,a=s*.21,l=r+a*1.05;((_c)=>{if(typeof Path2D==='undefined')return;const _s=(a*2.15)/836.7;_c.save();_c.translate(l,o);_c.scale(_s,_s);_c.translate(-502.45,-490.85);const _pa=_c.globalAlpha;_c.fillStyle="#2d353b";_c.globalAlpha=_pa*0.44;_c.fill(new Path2D('M915.1 474.5L914.1 456.9L912.7 442.8L908.5 414.9L905.7 401.1L901.5 384.0L893.3 357.0L887.2 340.4L881.8 327.4L874.4 311.4L868 298.8L861.1 286.4L852 271.4L836 248.1L825.2 234.2L814.1 221.0L752 254.0L762.1 264.7L769.8 273.6L779.1 285.1L786.1 294.6L799.1 314.3L805.1 324.4L812.1 337.4L818.5 350.7L823.2 361.5L828.5 375.3L832.4 386.4L835.8 397.7L839.6 412.0L844.3 435.1L846.7 452.6L848.3 470.3L848.9 487.9L848.7 502.7L847.6 520.4L845.6 537.9L843.3 552.5L839.6 569.8L835 586.9L829.5 603.7L823.2 620.3L817.2 633.8L809.3 649.6L800.6 665.0L791.1 679.9L781.1 694.0L833 733.0L842.2 720.5L852 705.8L861.1 690.7L869.6 675.3L877.4 659.5L884.5 643.3L890.9 626.9L896.6 610.2L901.5 593.2L905.7 576.1L909.2 558.8L911.8 541.4L913.8 523.8L914.8 509.8L915.3 492.1Z'));_c.globalAlpha=_pa;_c.fill(new Path2D('M637.4 189.2L735.1 138.4L719.3 128.9L700 118.4L680.2 108.9L659.9 100.5L639.2 93.1L618.1 86.9L596.8 81.7L575.1 77.7L553.4 74.9L531.5 73.1L509.5 72.5L487.5 73.1L465.6 74.8L443.8 77.7L422.2 81.7L400.8 86.8L379.8 93.0L355.6 101.7L335.4 110.3L312.4 121.6L290.2 134.3L271.7 146.3L251 161.4L234.1 175.4L217.9 190.2L200 208.6L183.2 228.0L169.8 245.4L155.4 266.6L144.1 285.4L133.8 304.8L123 328.1L115 348.6L109.1 365.9L103.9 383.5L98.8 404.8L94.8 426.4L91.9 448.2L90.4 466.5L89.6 488.4L89.8 506.8L91.2 528.7L93.2 546.9L96.6 568.6L101.1 590.1L106.8 611.3L112.4 628.8L120.1 649.4L128.8 669.5L136.9 685.9L147.6 705.2L157.2 720.7L169.6 738.9L183 756.3L197.3 773.0L209.8 786.4L222.9 799.1L239.4 813.7L256.6 827.4L271.4 838.1L289.9 850.1L308.9 861.1L325.2 869.5L345.2 878.6L362.2 885.4L379.5 891.4L397 896.7L414.7 901.2L436.3 905.6L454.4 908.4L457.6 908.8L477 909.2L489.6 908.4L502.3 906.4L515 903.4L528.2 899.1L540.5 894.1L552.2 888.1L563.4 881.2L574.4 873.2L582.9 865.9L590.7 858.1L597.6 849.9L603.9 840.9L608.9 832.2L613.1 822.9L616 813.5L617.7 804.7L618.2 798.1L618.1 791.7L616 777.4L616 547.0L617.2 542.8L618.4 541.3L622.4 539.7L625.3 539.4L629.3 540.4L635.2 542.9L643.1 547.2L654.6 554.0L662 559.0L671.3 566.6L682 578.0L692.2 591.1L698 601.0L701.7 610.9L706.4 631.1L708.5 643.4L709.1 652.3L708.7 664.2L707 679.0L704.8 690.0L700 709.0L713.4 689.3L721.5 674.9L725.4 666.6L728 660.0L732.1 645.8L734.2 635.9L735.7 626.1L737 606.6L736.5 587.6L735.4 579.3L733.3 569.6L728.6 553.6L723.3 538.9L718.4 527.6L710.2 511.8L705.7 505.1L694 490.0L639.6 423.1L625.6 404.5L620.4 395.8L617.4 386.3L616.3 380.0L616 372.0L576 372.0L576 717.8L575.6 721.0L574.6 723.9L572.7 726.8L570.2 729.1L567.2 730.8L563.9 731.6L560.3 731.7L551.1 730.0L541.9 729.0L525.5 728.8L516.5 729.5L506.6 731.0L497.4 732.9L487.6 735.5L477.8 738.8L468.3 742.7L459 747.1L449.4 752.4L441.4 757.5L433.3 763.4L415.8 778.6L412 781.1L408 783.1L400.5 785.5L392.6 786.4L384.8 785.8L377.2 783.5L363.6 777.0L348.9 769.1L336.5 761.6L322.7 752.3L311.1 743.6L298.3 733.0L287.5 723.2L275.8 711.5L266 700.7L255.2 687.7L245.3 674.3L237.3 662.2L228.7 648.0L221.8 635.2L214.7 620.2L209 606.7L203.4 591.2L199.1 577.3L194.9 561.2L191.9 546.9L189.3 530.6L187.8 516.1L186.7 499.2L186.6 482.6L187.2 468.0L188.6 451.4L190.6 437.1L193.6 420.7L196.9 406.6L201.5 390.6L206.2 376.9L212.3 361.4L218.2 348.1L225.9 333.1L234.2 318.7L242.1 306.4L252 292.6L262.3 279.6L271.9 268.7L283.5 256.7L294 246.8L306.9 235.8L320.1 225.6L332.1 217.3L346.5 208.4L361 200.3L374.1 193.9L389.3 187.2L402.9 182.1L419 176.9L435.1 172.6L449.3 169.5L466 166.7L482.5 164.8L497.1 163.8L513.7 163.6L528.2 164.0L545.1 165.3L561.6 167.5L575.9 170.1L592 173.8L606.1 177.8L621.8 183.1Z'));_c.restore();})(e),e.fillStyle="#3d464d",e.font=`700 ${Math.round(s*.35)}px Inter, "Helvetica Neue", Arial, sans-serif`,e.textAlign="left",e.textBaseline="middle";let c=l+a*1.45;e.fillText("C A N T U S",c,o-s*.02),e.fillStyle="#6c757c",e.font=`600 ${Math.round(s*.125)}px ${me}`,e.fillText("ENGINEERING \xB7 E6",c+2,o+s*.24)},{px:5,rough:.55,metal:0,key:"cantus_printer_door",bg:"#f1f1ef"}),i.sign("Z",340,46,-101,802,t+8,(e,n,s)=>{e.fillStyle="#8b8f91",e.fillRect(0,0,n,s),e.fillStyle="#74787a",e.fillRect(0,s*.9,n,s*.1),e.fillStyle="#3f4548",e.font=`600 ${s*.42}px ${me}`,e.textBaseline="middle",e.fillText("TESSEL 20",s*.5,s*.5)},{px:2,key:"printerplate"}),i.box(44,44,8,-432,779,t+10,C(16168494,.45),2),i.lathe([[0,0],[11,0],[11,12],[17,14],[18,20],[13,26],[0,27]],-432,779,t+14,C(14692898,.35,0,.25),{axis:"z",seg:16}),i.span(-ys-9,ys+9,852,an,-ir-8,ir+8,J.pale,3),i.span(225,516,790,802,t+2,750,Ot.tray,5),i.span(238,503,801,802.6,t+14,737,Ot.trayIn)}function Gy(i){let t=ys,e=ys-Ye,n=ir,s=-ir,r=120,o=1050;i.section(Jc,Fy,a=>{for(let l of[-1,1]){let c=(h,f,u,d)=>a.span(Math.min(l*e,l*t),Math.max(l*e,l*t),h,f,u,d,J.white);c(an,ci-Ye,s,-r),c(an,ci-Ye,r,n),c(o,ci-Ye,-r,r),c(an,Jc-1,-r,r);for(let h of[e+1.6,t-1.6])a.span(l*h-1.6,l*h+1.6,Jc-1,Jc+3,-r,r,J.white)}a.span(-e,e,an,ci-Ye,s,s+Ye,J.white),a.span(-t,t,ci-Ye,ci,s,n,J.white),a.span(-e,e,an,960,n-Ye,n,J.white),a.span(-e,e,1440,ci-Ye,n-Ye,n,J.white);for(let l of[-1,1])a.span(Math.min(l*e,l*430),Math.max(l*e,l*430),960,1440,n-Ye,n,J.white);a.span(-430,430,960,1440,n-11,n-6,C(5595757,.15)),a.span(-60,60,976,990,n-6,n+16,Lt.handle,4),a.span(-207,207,ci,ci+102,-317,-83,J.pale,4)});for(let a of[-1,1])i.span(a*(t-Ye/2)-Ye/2-.7,a*(t-Ye/2)+Ye/2+.7,an,an+1.4,s-.7,n+.7,Kc),i.span(a*t-.8,a*t+.8,an,ci-2,s-.8,s+.9,Kc);i.span(-e,e,an,an+1.4,s-.7,s+Ye+.7,Kc),i.span(-e,e,an,an+1.4,n-Ye-.7,n+.7,Kc),wi(i,464,ci,-560,{pole:172})}function Hy(i){for(let t of[-1,1]){for(let n of By)i.box(40,1190-an,40,t*Oy,(1190+an)/2,n,Ot.post,5);let e=t*418;i.span(e-15,e+15,1190,1212,-590,447,Ot.rail,4),i.span(e-8,e+8,1212,1218,-577,433,Ot.guide,.8),i.span(e-4.5,e+4.5,1218,1221,-577,433,Ot.groove),i.span(e-6,e+6,1221,1230,-577,433,Ot.guide,1),i.span(Math.min(t*436.7,t*444.2),Math.max(t*436.7,t*444.2),1204,1208,-590,436,Ot.strip),i.span(Math.min(t*313,t*363),Math.max(t*313,t*363),966,992,-463,463,Ot.slate,3),i.box(44,14,30,t*383,979,422,Ot.dim,2);for(let n of[180,-180])i.box(40,30,50,t*320,1010.5,n,Ot.clamp,4),i.cyl(8,32.5,t>0?337:-369.5,1010.5,n,Ot.pin,{axis:"x",seg:20,c:1})}i.span(-250,250,962,988,-352,-324,Ot.slate,2),i.span(-230,230,988,990.4,-346.6,-330,Ot.strip);for(let[t,e,n]of[[948,-408,28],[962,-474,22]])i.cyl(n,474,-237,t,e,Ot.paper,{axis:"x",seg:28}),i.cyl(7,512,-256,t,e,Ot.shaft,{axis:"x",seg:14});for(let t of[-1,1])i.span(t*259-6,t*259+6,905,979,-541,-375,Ot.plate,1.5);i.tube([[230,958,-372],[300,950,-352],[362,932,-364],[378,892,-497]],5.8,J.blue,{b:8,seg:12})}function Wy(i){let s=Am;i.span(-304,304,s,s+28,273.5,306,Ot.frame,.6),i.span(-304,304,s,s+28,-306,-273.5,Ot.frame,.6);for(let l of[-1,1])i.span(Math.min(l*273.5,l*304),Math.max(l*273.5,l*304),s,s+28,-273.5-2,273.5+2,Ot.frame,.6);i.plate("Y",2*273.5,2*273.5,0,s-.3,0,Ot.mesh),i.plate("y",2*273.5,2*273.5,0,s-.9,0,Ot.mesh),i.plate("Y",420,420,0,s,0,Ot.foil);let r="#1c2630",o="#"+[...Ot.foil.c].map(l=>l.toString(16).padStart(2,"0")).join(""),a={rough:Ot.foil.r/255,metal:Ot.foil.m/255,bg:o};i.sign("Y",246,166,0,s+.15,.6,(l,c,h)=>{let f=c/246;l.fillStyle=o,l.fillRect(0,0,c,h),l.translate(c/2,h/2),l.scale(f,f),l.strokeStyle="#5c6266",l.lineWidth=.7,l.strokeRect(-kn.w/2,-kn.d/2,kn.w,kn.d),l.fillStyle=r;for(let{pads:u}of $c)for(let[d,g,x,m]of u)l.fillRect(d-x/2,g-m/2,x,m);l.fillStyle="#3a454e";for(let[u,d]of qu)l.beginPath(),l.arc(u,d,1.9,0,7),l.fill()},{px:5,...a}),i.sign("Y",184,14,-102,s+.15,193.5,(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.fillStyle=r,l.font=`700 ${h*.56}px ${me}`,l.textBaseline="middle";let f="TL-020 CONTROL \xB7 TOP \xB7 120 \xB5m \xB7 LASER CUT",u=c*181.5/184/l.measureText(f).width;l.translate(c*.006,h/2),l.scale(u,1),l.fillText(f,0,0)},{px:5,...a}),i.sign("Y",28,28,176.7,s+.15,191.3,(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.translate(c/2,h/2),xs(l,0,0,c/25.4*10.5,r,{body:.6,line:.21,gap:.343})},{px:5,...a})}function Xy(i){let t=i.mover("printer beam");t.group("printer.head",s=>{s.span(-456,456,1225,1260,57,150,Ot.beam,1),s.cyl(27,142,244,1260,92,Ot.motor,{seg:32}),s.cyl(29.5,22,244,1402,92,Ot.cap,{seg:32,c:3});for(let r of[-1,1])s.span(r*419-25,r*419+25,1197,1227,54,154.4,Ot.slider,5)}),t.group("printer.head",s=>{s.span(-198,198,1098,1218,63,149,Ot.box,8),s.box(60,10,60,0,1221,104,Ot.core);for(let r of[-138,138])s.cyl(11,40,r,1062,137,Ot.rod,{seg:20});s.span(-158,158,1034,1100,86,98,Ot.back,1.5),s.span(-30,34,1038,1100,96,110,Ot.core,4),s.tube([[253,1226,150],[247,1160,160],[169,1040,145]],4,Ot.tube,{b:5,seg:12})});let e=t.mover("printer blade"),n=Math.PI/6;return e.group("printer.head",s=>{s.at(0,1031.4-jc,144,r=>{r.box(308,28,14,0,0,0,Ot.bar,1.2);for(let o of[-100,0,100])r.lathe([[0,3],[1.6,2.6],[2.8,1.2],[3.1,0]].reverse(),o,0,7,J.chrome,{axis:"z",seg:12,smooth:!0})},n),s.at(0,Am+26,87.5,r=>r.box(298,60,2.6,0,0,0,Ot.blade),-n),s.span(-30,30,1044-jc,1106-jc,128,146,Ot.core,1.5)}),{m:t,h:e}}var qy={gap:"#0d1a26",head:"#122438"},Yy={box:"#102236",end:83,low:43.6,top:45},Ju;function $y(i,t,e){return["#29435f","#97a8c8"].map(n=>{let s=document.createElement("canvas");s.width=i*e,s.height=t*e;let r=s.getContext("2d");r.scale(e*i/260,e*t/180),r.translate(130,90),r.fillStyle=n;for(let{p:o,pads:a}of $c)for(let[l,c,h,f]of o.kind==="bga"?[[o.x,o.z,o.w,o.d]]:a){let u=Math.max(h,1.3),d=Math.max(f,1.3);r.fillRect(l-u/2,c-d/2,u,d)}return s})}function Zy(i,t,e,n){let s=n.printer,r=_s(i,t,e,"PRINT \xB7 TESSEL 20",s.busy?"PRINTING":"READY",s.busy,qy),o=n.v<12?s.stroke:0,a=n.v>4.2&&n.v<6;[["SQUEEGEE",String(Math.round(s.force)),"N",ee.amber],["STENCIL","120","\xB5m",ee.pale],["BOARD",s.busy?"IN":a?"PRINTED":"\u2014","",ee.pale]].forEach((x,m)=>Gu(i,21+m*323.8,99,310.4,168,...x,Yy));let l=38,c=282,h=493,f=r-13-c;i.fillStyle="#122434",i.fillRect(21,279,958,r-289),i.fillStyle="#1d364c",i.fillRect(l,c,h,f),Ju||(Ju=$y(h,f,2));let u=c+f/2+(o*2-1)*108/180*f,d=s.busy||a?Math.max(0,Math.min(f,u-c)):0;i.drawImage(Ju[0],l,c,h,f),d>0&&i.drawImage(Ju[1],0,0,h*2,d*2,l,c,h,d),s.busy&&u<r&&(i.fillStyle="#7f9bb8",i.fillRect(l-13,u-3,h+22,6));let g=(x,m,p,v)=>{on(i,m,544.5,343+x*106.5,24,ee.label),on(i,p,544.5,383+x*106.5,24,v,"left",700)};g(0,"FIDUCIALS",s.busy&&s.cam>0&&s.lift<.02?"SEARCHING":s.busy||a?"3/3 FOUND":"\u2014",s.busy||a?ee.green:ee.label),g(1,"STROKE",s.force>0?Math.round(o*100)+" %":"IDLE",ee.ink),g(2,"SEPARATION",s.busy&&o>=1&&s.lift<1?"2 mm/s":"\u2014",ee.label)}var Jy={x:452.7,y:1311.9,z:704.1,w:258,h:168,ry:-20.2,tilt:-5.4,draw:Zy,px:4,hz:10,key:"printer",arm:[428.5,476.5,1067.5,1104.5,ir,713],pole:[465,655,12],bezel:Ot.bezel,metal:Ot.arm};function Ku(i){i.fixed("printer").at(Zc,0,0,o=>{o.group("printer.base",Vy),o.group("printer.hood",Gy),o.group("printer.frame",Hy),o.group("printer.stencil",Wy),o.group("printer.screen",a=>vs(a,Jy))});let e=i.mover("printer lift");e.group("printer.frame",o=>{o.span(-150,150,884,900,-62,62,Ot.slate,3);for(let a of[-80,0,80])o.span(a-14,a+14,900,qi-kn.t-.4,-58,58,Ot.frame,2)});let n=i.mover("printer camera");n.group("printer.vision",o=>{o.box(74,26,68,0,983,-379,Ot.eye,5),o.cyl(13,1.2,0,996,-379,C(16777215,.4,0,.3),{seg:20})});let{m:s,h:r}=Xy(i);i.handles=i.handles||{},i.handles.printerBeam=s,i.handles.printerBlade=r,i.every(o=>{let a=o.printer,l=i.override||{},c=l.squeegeeZ!==void 0?l.squeegeeZ:-zy*(o.v<12?a.stroke:0);s.position.set(Zc,0,c),r.position.y=jc*(1-a.down),e.position.set(Zc,-ky*(1-a.lift),0),n.position.set(Zc+8+(a.cam>.02?90*(a.camX-1):0),0,0)})}var of=Zr.map(i=>Math.round(i.w)*.9965),Ky=of.reduce((i,t)=>i+t,0),jy=-4213.6,Qc=Zr.map((i,t)=>{let e=of[t],n=jy-Ky+of.slice(0,t).reduce((s,r)=>s+r,0);return{x0:n,x1:n+e,x:n+e/2,w:e,t:i.tape}}),ju=872,ln=960,Qu=1e3,Cm=969,tf=930,ef=940,Rm=850,Pm=884,jr=360,sr=398,Im=620,Qr=678.7,th=706,Lm=825,ha=844.5,nf=621,rr=3.99,sf=399.5,to={x0:-4841,x1:-4185,z0:575,z1:994,y:126,post:39,front:731,back:857,zf:966,zb:644},Wn={y:742,low:655,z:914,drop:832,small:90,big:164,full:.82,wall:2},Qy=C(8094600,.5),eh=C(6055538,.5),t2=C(3818834,.5),Dm=C(1711912,.45),e2=C(8817298,.5),n2=C(14866359,.65),i2=C(2567736,.55),s2=C(15787722,.6),r2=C(14673130,.35),o2=C(9202188,.45,.1),a2=C(15252002,.35,.1),eo=C(qt(11054260,"front"),.45),rf=C(13817306,.5),l2=C(qt(3496839,"side"),.45),Um=C(2435118,.45),c2=C(14209206,.7);function h2(i,t){let[s,r]={12:[.585,2.5],18:[.602,3.4],30:[.613,5.6],38:[.641,7.3]}[Math.round(t)]||[.6,3],o=s*t;return i.pattern({w:t,h:rr*6,px:8,rough:.55,draw(a,l,c){let h=l/t,f=c/(rr*6),u=(d,g,x,m,p)=>{a.beginPath(),a.roundRect(d*h,g*f,x*h,m*f,p*h),a.fill()};a.fillStyle="#f0e6ca",a.fillRect(0,0,l,c),a.fillStyle="#ebe1c8",a.fillRect(.345*t*h,0,.562*t*h,c);for(let d=0;d<6;d++){let g=(d+.5)*rr,x=.345*t,m=.907*t;a.fillStyle="#e7dcbe",u(.068*t,g-.8,.144*t,1.6,.8),a.fillStyle="#e2d8bd",u(x+.2,g-1.2,m-x-.4,2.4,.35),a.fillStyle="#ebe1d2",u(o-r/2-.05*t,g-1.3,r+.1*t,2.6,.2),a.fillStyle="#7d776a",u(o-r/2,g-.8,r,1.6,.2),a.fillStyle="#8b8577",u(o-r/2+.12,g-.1,r-.24,.7,.12)}}})}function af(i){let t=i.fixed("feeders"),e={},n=[];t.group("feeders",r=>Qc.forEach((o,a)=>{let l=o.x0+1.45,c=o.x1-1.45,h=o.x0+2.4,f=o.x1-4.4,u=f-h,d=m=>-m;if(r.prism([[d(jr+1),ju],[d(jr+1),ln-3],[d(th+6),ln-3],[d(th+6),tf],[d(Lm),tf],[d(Lm),Rm],[d(nf),Rm],[d(nf),ju]],c-l,l,0,0,eh,{axis:"x"}),r.span(c-.6,c+.1,ju,ln-4,sr-30,nf-1,e2),r.prism([[l+.6,d(sr)],[c-.7,d(sr)],[c-.7,d(jr+2)],[c-2.7,d(jr)],[l+1.8,d(jr)],[l+.6,d(jr+1.2)]],3.6,0,ln-3,0,Qy),r.span(f+.3,c,ln-3.2,ln+.2,sr,Im,eh,.4),r.span(f+.3,c,ln-3.2,ln-.6,Im,Qr,eh),r.span(l,c,ln-3.2,ln-.4,Qr,th+6,eh,.4),r.span(o.x0+.8,o.x1-.8,tf,Cm,th,ha-19,t2,1.2),r.box(11.6,Qu-ef,19.5,o.x,(Qu+ef)/2,ha-9.75,Dm,1.2),r.span(o.x0,o.x1,ef,Cm-3,ha-19,ha-9,Dm),r.box(5.4,4,5.6,o.x,Qu+2,ha-6,o.t?J.ledGreen:r2,.8),r.span(h,f,ln-3.2,ln-.05,sr-1,Qr,o.t?s2:i2),!o.t)return;e[o.t]||(e[o.t]=h2(i,u),e[o.t].mat.uniforms.tMap.value.anisotropy=1.5);let g=e[o.t].twin(),x=(.5-(Qr-sf)/rr%1)*rr;n[a]=g,o.p=g,o.tw=u,o.tx=(h+f)/2,r.tile(g,"Y",u,Qr-sr,o.tx,ln,(Qr+sr)/2,{v:x}),r.lathe([[0,0],[5.8,0],[6.4,.6],[6.4,1.8],[5.8,2.4],[0,2.4]],l+1.6,ln-3,sf+14.8,o2,{seg:18,axis:"x"});for(let m of[12.4,16.4,20.4])r.cyl(1.25,1.8,l+2.8,ln+.1,sf+m,a2,{seg:12,c:.45})})),t.group("trolley",r=>{let{x0:o,x1:a,z0:l,z1:c,y:h,zf:f,zb:u,post:d}=to,g=d/2,x=o+g+1,m=a-g-3;r.span(o,a,h-26,h,l,c,eo,3),r.span(o+16,a-16,h-4,h+1.5,l+16,c-16,J.white,1);for(let p of[o+39,a-37])for(let v of[u,f])r.cyl(32,28,p-14,36,v,J.black,{axis:"x",seg:22,c:7}),r.box(40,34,40,p,h-42,v,J.black,8);for(let p of[x,m])r.span(p-g,p+g,h,to.front,f-g,f+g,eo,4),r.span(p-g,p+g,h,to.back,u-g,u+g,eo,4);r.span(x+g,m-g,to.back-27,to.back-9,u-10,u+10,eo,3),r.tube([[-4723,572,922],[-4723,572,1046],[-4310,572,1046],[-4310,572,922]],7.5,eo,{b:12,seg:12});for(let p of Qc)r.box(4,16,14,p.x,to.back-3,u,eo,1);for(let p of[Wn.y,Wn.low])r.cyl(5.5,a-o,o,p,Wn.z,J.chrome,{axis:"x",seg:14});Qc.forEach(p=>{let v=p.big=p.t&&p.x>-4460,y=p.t?p.tw:p.w-7,_=p.tx??p.x-1.2,b=v?770:796,M=p.t?n2:J.dark,A=v?3:p.t===12?24:32,P=Wn.drop,w=[_,Pm,P],E=[_,b,P+A],D=[_,Pm+24,P-14],O=(z,G,q)=>[[G[0]-y/2,G[1],G[2]+q],[G[0]+y/2,G[1],G[2]+q],[z[0]+y/2,z[1],z[2]+q],[z[0]-y/2,z[1],z[2]+q]];for(let[z,G]of[[D,w],[w,E]]){let q=O(z,G,0),X=O(z,G,-1);r.face(X.reverse(),M),r.face(q,M)}})});let s=[];Qc.forEach((r,o)=>{let a=r.big,l=a?r.t===12?157:Wn.big:Wn.small,c=r.x0+2,h=r.w-4,f=r.t?[rf,rf,l2,rf,Um][o%5]:Um,u=a?Wn.low:Wn.y,d=l*Wn.full,g=Wn.wall,x=(p,v,y)=>p.group("trolley",_=>{for(let b of[c,c+h-g])_.lathe([[0,0],[l-.6,0],[l,.6],[l,g-.6],[l-.6,g],[0,g]],b,v,y,f,{axis:"x",seg:a?56:44});_.lathe([[d,0],[d,h-2*g]],c+g,v,y,c2,{axis:"x",seg:a?40:32})});if(!a)return x(t,u,Wn.z);let m=i.mover("reel");m.position.set(0,u,Wn.z),x(m,0,0),s.push([m,o,d])}),i.every(r=>{let o=r.feeders.step;n.forEach((a,l)=>a.shift(0,-o[l]*rr));for(let[a,l,c]of s)a.rotation.x=-o[l]*rr/c})}var Ai=868,Ue=400,cn=550,lf=16,Ji=1550,u2=[898,-220],cf={x:308.1,front:350,back:-450},Ti={w:29.9,y0:1276.3,y1:1326.2,z0:-500,z1:395.5},f2={x:350,y0:1336,y1:1397,z0:-118,z1:-59},Ms=(i,t={})=>({f:i,s:[t.low??i,t.lr??t.low??i,t.side??i,t.tr??i,t.top??i,t.tl??i,t.side??i,t.ll??t.low??i],spark:t.spark}),Nm=Ms(C(13095386),{side:C(13291733),top:C(14213610),tr:C(13818853),tl:C(13818853)}),d2=Ms(C(12434877),{side:C(13026763),top:C(9408659),tr:C(8158341)}),p2=Ms(C(12039089),{low:C(14868445),top:C(8158345),tr:C(9210770),spark:C(15132910)}),Om=Ms(C(7042689),{top:C(7634314),spark:C(14213355)}),m2=C(400940,.65,1),hf=C(1189685,.65,1),g2=C(qt(3818834,"front"),.45),Fm=C(1317410,.3),x2=C(15527663,.8),nh=C(14213610,.5),_2=C(3880771,.5),gT=Ms(C(9212819),{top:C(7765893),tr:C(5857900),side:C(8752012),spark:C(13686238,.3,1)}),uf=C(11569792,.8),v2=Ms(C(13883620),{top:J.pale,tr:J.pale,tl:J.pale});function yn(i,t,e,n,s,r,o,a,l){let c=i.v,h=i.I.n,f=(v,y,_,b,M)=>[[v+M,_],[y-M,_],[y,_+M],[y,b-M],[y-M,b],[v+M,b],[v,b-M],[v,_+M]],u=a.s||Array(8).fill(a),d=a.f||a,g=f(t+l,e-l,n+l,s-l,l*.41421),x=f(t,e,n,s,l),m=(v,y)=>v.map(_=>[_[0],_[1],y]),p=[m(g,o),m(x,o-l),m(x,r+l),m(g,r)];i.face(p[0],d),i.face([...p[3]].reverse(),d);for(let v=0;v<8;v++){let y=(v+1)%8;for(let _=0;_<3;_++)i.face([p[_+1][v],p[_+1][y],p[_][y],p[_][v]],v===3&&!_&&a.spark||u[v])}i.knife&&!i.busy&&i.carve(c,h)}var y2=C(qt(8817033),.5),ff=(i,t,e,n,s=70)=>i.box(12,s,10,t,e,n+4,y2,3);function df(i,t,e,n,s,r,o=3,a=4.5){let l=r+o,c=s-a,h=Lt.panel;i.face([[t,n,l],[e,n,l],[e,c,l],[t,c,l]],h),i.face([[t,c,l],[e,c,l],[e,s,r],[t,s,r]],h),i.face([[e,n,l],[e,n,r],[e,s,r],[e,c,l]],h),i.face([[t,n,r],[t,n,l],[t,c,l],[t,s,r]],h)}function pf(i,t,e,n,s,r,{n:o=15,pitch:a=14.7,sh:l=53,dx:c=4}={}){i.sign("Z",s,r,t,e,n,(h,f,u)=>{let d=f/s;h.fillStyle="#c2c4c4",h.fillRect(0,0,f,u),h.fillStyle="#afb2b3",h.fillRect(0,u-2.5*d,f,2.5*d);for(let g=0;g<o;g++)h.fillStyle="#767b7f",h.fillRect((s/2+c+(g-(o-1)/2)*a-a*.325)*d,u/2-l/2*d,a*.65*d,l*d)},{px:1.6,key:`grille${s}x${r}`,bg:"#c2c4c4"})}function mf(i,t,e,n,s,r){i.sign("Z",s,r,t,e,n,(o,a,l)=>{o.fillStyle="#8d9295",o.fillRect(0,0,a,l),xs(o,l*.5,l*.48,l*.29,"#3f4548"),o.fillStyle="#3f4548",o.font=`600 ${l*.38}px ${me}`,o.textBaseline="middle",o.fillText("TESSEL 20",l,l*.5)},{px:2.2,key:`badge${s}`})}function M2(i){yn(i,-Ue,Ue,95,Ai-15,-cn,cn,Lt.panel,8),yn(i,8-Ue,Ue-8,Ai-17,Ai,8-cn,cn-8,v2,2);for(let t of[-1,1]){df(i,t<0?-376:.4,t<0?-.4:376,99,811,cn),ff(i,t*34,508,cn+3,66),pf(i,t*193,177,cn+3.4,238,101),i.cyl(4,1,t*355,781,cn+3,Lt.vent,{axis:"z",seg:8});for(let e of[-473,473])Dn(i,t*321,e,95)}mf(i,0,788,cn+3.8,196,50)}function S2(i){i.section(...u2,r=>{let o=cn,a=-cn,l=lf;yn(r,-Ue,Ue,Ji-32,Ji,a,o,J.white,8),r.span(-Ue,l-Ue,Ai,Ji-31,a,o,J.white),r.span(Ue-l,Ue,Ai,Ji-31,a,o,J.white),r.span(l-Ue,Ue-l,Ai,Ji-31,a,a+l,J.white),r.span(l-Ue,Ue-l,Ai,960,o-l,o,J.white),r.span(l-Ue,Ue-l,1420,Ji-31,o-l,o,J.white),r.span(l-Ue,-300,960,1420,o-l,o,J.white),r.span(300,Ue-l,960,1420,o-l,o,J.white),yn(r,-148,148,Ji,Ji+70,-317,120,Ms(J.white,{top:J.pale}),6)});let t=Ue-lf,e=cn-lf,n=Ai,s=Ai+2;i.span(-t,t,n,s,-e,.6-e,uf);for(let r of[-1,1])i.span(...[r*t,r*(t-.6)].sort((o,a)=>o-a),n,s,-e,e,uf),i.span(...[r*Ue,r*(Ue+.5)].sort((o,a)=>o-a),n,s,-cn,cn,uf);wi(i,344,Ji,-498,{pole:172})}function b2(i){for(let t of[-1,1]){let e=t*cf.x;for(let n of[cf.front,cf.back])yn(i,e-25,e+25,Ai,Ti.y0,n-25,n+25,Nm,5);yn(i,e-Ti.w,e+Ti.w,Ti.y0,Ti.y1,Ti.z0,Ti.z1,Nm,6),yn(i,e-9.2,e+9.2,Ti.y1-2,1338.4,Ti.z0+10,Ti.z1-10,d2,2.1)}}function w2(i){let{x:t,y0:e,y1:n,z0:s,z1:r}=f2,o=4;yn(i,-t,t,e,n,s,r,Ms(m2,{low:C(2629678)}),o);for(let a=-14;a<=13;a++){let l=12+25*a,c=l+5.6,h=r+.3,f=n+.3;i.face([[l,e+o,h],[c,e+o,h],[c,n-o,h],[l,n-o,h]],hf),i.face([[l,n-o,h],[c,n-o,h],[c,f,r-o],[l,f,r-o]],hf),i.face([[l,f,r-o],[c,f,r-o],[c,f,s+o],[l,f,s+o]],hf)}yn(i,-327,327,1364,1377,r-3,r+9.3,p2,3);for(let a of[-1,1])yn(i,a*306.5-30,a*306.5+30,1332,1356,-126,-51,Om,4)}function E2(i){yn(i,-48,48,1306,1398,-51,-31,Om,6),yn(i,-39,40,1221,1379.5,-31,41.5,J.white,7.5),i.cyl(24,44,0,1179,0,Fm,{seg:32});let t={seg:48,smooth:!0};i.lathe([[80,1139],[81.5,1139]],0,0,0,nh,{seg:48}),i.lathe([[81.5,1139],[81.2,1146],[79.8,1156],[76.6,1167],[70.6,1180],[62.4,1191]],0,0,0,nh,t),i.lathe([[62.4,1191],[30,1205]],0,0,0,nh,{seg:48}),i.lathe([[30,1205],[30,1203],[61,1188.5],[75,1165],[80,1139]],0,0,0,nh,t);for(let e of[-1,1])for(let n of[-1,1])i.at(e*57.5,1236.2,n*57.5,s=>{s.cyl(12.1,21,0,0,0,Fm,{seg:24}),s.cyl(13.9,49.7,0,19.2,0,x2,{seg:24})},.619,Math.atan2(e,n));i.tube([[-1,1377,-2],[-1,1404,-17],[-1,1421,-46],[-1,1410,-76],[-1,1392,-84]],6,_2,{b:16,seg:12,arc:4})}function T2(i,t,e,n){let{field:s,scan:r}=n.aoi,o=_s(i,t,e,"INSPECT \xB7 TESSEL 20",r?"SCANNING":"PASS",r),a=42,l=198.5,c=549,h=o-62.5-l,f=c/4,u=h/3;i.fillStyle=ee.box,i.fillRect(21,99,588,o-123),i.fillStyle="#054723",i.fillRect(a,l,c,h);for(let[d,g,x]of[[!1,"#1e6e46",3],[!0,"#22f158",4.4]])for(let m=0;m<12;m++)if(m<s===d){let p=Math.floor(m/4),v=p%2?3-m%4:m%4;i.strokeStyle=g,i.lineWidth=x,i.globalAlpha=d&&m===s-1&&n.aoi.age<.3?.55+1.5*Math.max(0,n.aoi.age):1,i.strokeRect(a+v*f+4,l+p*u+4,f-8,u-8),i.globalAlpha=1}qc(i,a,l,c,h,()=>"#b5f1fb"),Xc(i,o,[["FIELDS",String(s),"/12",ee.pale],["JOINTS",String(Math.round(612*s/12)),"",ee.pale],["DEFECTS","0","",ee.green]])}var A2={x:-280,y:1333,z:673.7,w:300.5,h:190.5,ry:16.7,tilt:-5.2,draw:T2,px:2.6,hz:15,key:"aoi",arm:[-313.7,-253.7,1048.5,1098.5,cn,692.6],pole:[-301.5,599.2,13],bezel:g2,metal:C(9278872,.5)};function gf(i){let t=i.fixed("aoi");t.group("aoi.base",M2),t.group("aoi.hood",S2),t.group("aoi.frame",b2),t.group("aoi.screen",s=>vs(s,A2));let e=i.mover("aoi.gantry"),n=e.mover("aoi.head");e.group("aoi.gantry",w2),n.group("aoi.head",E2),i.handles=i.handles||{},i.handles.aoiGantry=e,i.handles.aoiHead=n,i.every(s=>{let r=i.override||{};e.position.z=r.aoiZ!==void 0?r.aoiZ:s.aoi.z,n.position.x=(r.aoiX!==void 0?r.aoiX:s.aoi.x)-2.8})}var Ne=880,ua=-5290,fa=-3730.6,Ki=-721.5,Mn=629,xf=10,C2=ua,R2=fa,Xn=1533,no=36,Ss=16,P2=Ne-2,Bm=-484,_f=-5221.5,vf=-3798.5,I2=[497,0,-592],zm={x:-4181.5,z:243.5,top:951},L2=C(13457966,.7),Bt={post:C(qt(11120054,"front"),.45),beam:C(14015202,.52),beamTop:C(10923189,.58),rail:C(9804449,.55,.05),groove:C(8291211,.6),strip:C(3226439,.5),navy:C(4608866,.45),stop:C(2831424,.5),steel:J.steelgrey,slate:C(qt(5988971),.5),plate:C(9344411,.5),camera:C(3687506,.45),camLeft:C(9475228,.48),camBevel:C(6515831,.46),light:C(13883874,.45),ivory:C(16579055,.55,0,.1),cap:C(10131093,.8),ring:C(16185594,.35,0,.35),lit:C(13293020,.65,0,.65),glow1:C(6517636,.55,0,.18),glow2:C(7174794,.55,0,.2),glow3:C(9214118,.55,0,.25),glow4:C(7108742,.5,0,.15),lens:C(2303535,.3),glass:C(4608863,.3),bezel:C(qt(4016213),.45),arm:C(9278872,.5),dot:C(15922421,.4),trough:C(8160398,.58),bracket:C(3818575,.5),groove2:C(2765115,.5),rim:C(5661038,.4),joint:C(11569792,.8),edge:C(9803930,.5,0,1.73)};function D2(i){i.span(ua+12,fa+2,109,Ne-18,-690,432,Lt.panel,8),i.span(ua+16,fa-1,60,109,-686,429,Lt.plinth,3);let e=508,n=-4511;for(let s of[-1,0,1]){let r=n+s*e;ra(i,r-e/2+5,r+e/2-5,120,830,432,{screws:!1}),s&&tr(i,r+e/2-32,526,439,66),Zi(i,r+5,186,440,306,86)}i.lathe([[0,0],[11,0],[11,13],[18,15],[19,21],[14,27],[0,28]],-3803,780,439,C(12853306,.35,0,.12),{axis:"z",seg:20}),i.span(-5225,-3776,Ne,905,401,422.3,Bt.navy,3);for(let s of[-5192,-3836])Dn(i,s,517,112),Dn(i,s,-640,62)}function U2(i){let t=C2,e=R2,n=t+Ss,s=e-Ss,r=120,o=902,a=1012;i.span(ua+xf,fa-xf,Ne-27,Ne,Ki,Mn,J.pale,2);for(let c of[-1,1]){let h=c<0?ua:fa,f=h-c*xf,u=Ne-.2,d=[[f,u,Mn],[h,u-3,Mn],[h,u-3,Ki],[f,u,Ki]];i.face(c<0?d.reverse():d,Bt.edge),i.span(Math.min(h,f),Math.max(h,f),Ne-27,u-3.1,Ki,Mn,J.pale)}i.section(P2,Bm,c=>{for(let[h,f]of[[t,n],[s,e]])c.span(h,f,Ne-1.6,Xn-no+3,Ki,-r,J.white,2.5),c.span(h,f,Ne,Xn-no,r,Mn,J.white),c.span(h,f,a,Xn-no,-r,r,J.white),c.span(h,f,Ne,o,-r,r,J.white),c.span(h+1,f-1,o,a,-r,1.5-r,J.cut);c.span(n,s,Ne,Xn-no,Ki,Ki+Ss,J.white),c.span(t,e,Xn-no,Xn,Ki,Mn,J.white,3),c.span(n,s,1432,Xn-no,Mn-Ss,Mn,J.white),c.span(n,s,1016,1060,Mn-Ss,Mn,J.white);for(let[h,f]of[[n,-5218],[-3812,s]])c.span(h,f,1060,1432,Mn-Ss,Mn,J.white),c.span(h,h===n?n+22:s,Ne,1016,Mn-Ss,Mn,J.white);for(let h of[-4983,-4142]){c.span(h-197,h+197,Xn,Xn+66,-471,-77,J.pale,4);for(let f=0;f<20;f++)c.span(h-172+f*16,h-164+f*16,Xn+16,Xn+46,-77.5,-75.5,Lt.slot)}},L2);let l=Ki+Ss;i.span(n,s,Ne,Ne+1.8,l,l+.6,Bt.joint);for(let[c,h]of[[n,n+.6],[s-.6,s]])i.span(c,h,Ne,Ne+1.8,l,Bm,Bt.joint);wi(i,-3796,Xn,-652)}function N2(i){for(let t of[-1,1]){let e=t<0?_f:vf,n=(r,o)=>t<0?[e+r,e+o]:[e-o,e-r],s=(r,o,a,l,c,h,f,u)=>{let[d,g]=n(r,o);i.span(d,g,a,l,c,h,f,u)};for(let r of I2)i.box(58,1236-Ne,58,e,(1236+Ne)/2,r,Bt.post,7);s(-34.5,34.5,1234,1292,-640,566,Bt.beam,8),s(-30,30,1291.2,1292.3,-636,562,Bt.beamTop),i.span(e-20,e,1291,1310,-636,560,Bt.rail,1),s(-24,24,1300,1330,560,590,Bt.stop,7),s(-24,24,1300,1330,-662,-632,Bt.stop,7)}i.span(-3742,-3704,1308,1315,-615,537,Bt.trough);for(let t of[-560,0,500])i.span(-3764,-3710,1272,1308,t-12,t+12,Bt.beam,2)}function F2(i){i.span(-5008.5,-4850,876.8,942.5,212.4,272.5,Bt.slate,4.6),i.span(-5016,-4846.1,941.1,952.3,205.5,276,Bt.plate,2.2);for(let t=0;t<6;t++)for(let e of[221.6,253.8]){let n=-4997.4+t*26.03;i.lathe([[0,0],[4.3,0],[2.9,11]],n,952,e,Bt.ivory,{seg:20}),i.cyl(6.5,8,n,962.4,e,Bt.cap,{seg:24,c:.8})}}function O2(i){let{x:t,z:e,top:n}=zm;yn(i,t-44.5,t+45,877.6,n,e-40.3,e+40,{f:Bt.camera,s:[Bt.camera,Bt.camera,Bt.camera,Bt.camera,Bt.camera,Bt.camBevel,Bt.camLeft,Bt.camLeft]},5.8),i.cyl(34,.7,t,n,e,Bt.groove2,{seg:48}),i.pipe(20,30.9,1,t,n,e,Bt.ring,{seg:56}),i.cyl(20,.3,t,n+.7,e,Bt.lens,{seg:40}),i.lathe([[17,0],[16.4,.7],[15,.9],[13.8,.5]],t,n+1,e,Bt.rim,{seg:40,smooth:!0}),i.lathe([[14,0],[10,.8],[5,1.3],[0,1.5]],t,n+1,e,Bt.glass,{seg:36,smooth:!0})}var B2={cap:"1206 capacitor",res:"1206 resistor",led:"1210 LED",sot:"SOT-23 regulator",tab:"SOT-89 transistor",can:"crystal",elko:"electrolytic",coil:"power inductor",qfp:"LQFP-64 controller",bga:"BGA-100 processor",plug:"board connector"};function z2(i,t,e,n){let s=n.placer,r=n.placed,o=_s(i,t,e,"PLACE \xB7 TESSEL 20","HEAD "+(s.pass?s.stage:"HOME"),!!s.pass),a=42,l=196,c=549,h=o-64-l;i.fillStyle="#032236",i.fillRect(21,99,588,o-123),on(i,"BOARD TL-020 \xB7 TOP",a,153,24,ee.label),i.fillStyle="#054020",i.fillRect(a,l,c,h),i.strokeStyle="#1e6e44",i.lineWidth=2.6,i.strokeRect(a+1.3,l+1.3,c-2.6,h-2.6),qc(i,a,l,c,h,(f,u)=>u<r?"#b5f1fb":s.pass&&f.pass===s.pass-1?ee.amber:"#1e6e46"),on(i,s.pass&&r<54?`NEXT ${vn[r].id} \xB7 ${B2[vn[r].kind]}`:`${r} OF 54 PLACED`,a,o+.5,27.3,ee.ink,"left",700),Xc(i,o,[["PLACED",String(r),"/54",ee.pale],["RATE",n.stats.rate?"14.4":"0.0","kcph",ee.amber],["PASS",s.pass?String(s.pass):"\u2014","/9",ee.pale]])}var k2={x:-3847.7,y:1369.5,z:739.3,w:344,h:227,ry:-16.7,tilt:-5.4,draw:z2,px:3.2,hz:12,key:"placer",arm:[-3879.4,-3819.2,1082,1131.8,599,757],pole:[-3834.3,691.1,14],bezel:Bt.bezel,metal:Bt.arm};function yf(i){let t=i.fixed("placer");t.group("placer.base",D2),t.group("placer.hood",o=>{U2(o),vs(o,k2)}),t.group("placer.frame",o=>{N2(o),F2(o),O2(o)});let e=i.fixed("placer strips");e.quiet=!0,e.group("placer.frame",o=>{for(let[a,l]of[[_f+33,_f+57],[vf-57,vf-33]])o.span(a,l,1282,1302,-636,549,Bt.strip,4)});let n=i.mover("placer flash");n.group("placer.frame",o=>{let{x:a,z:l,top:c}=zm;o.pipe(19.8,31,.8,a,c+.5,l,Bt.lit,{seg:56}),o.span(a-38.3,a+38.3,c-.5,c+.15,l-33.8,l+33.8,Bt.glow1),o.cyl(34,.74,a,c,l,Bt.glow2,{seg:48}),o.pipe(16.6,20,.9,a,c+.5,l,Bt.glow3,{seg:48}),o.lathe([[14,0],[10,.8],[5,1.3],[0,1.5]],a,c+1.15,l,Bt.glow4,{seg:36,smooth:!0})});let s=[-1,1].map(o=>{let a=i.mover("placer clamp");return a.group("placer.frame",l=>{l.box(300,7.4,6.8,_n,966.6,o*79.4,Bt.slate,.9)}),a}),r=i.mover("placer lift");r.group("placer.frame",o=>{o.span(_n-116,_n+116,912,922,-64,64,Bt.slate,2);for(let a=-3;a<4;a++)for(let l of[-46,0,46])o.cyl(4,qi-1.9-922,_n+a*32,922,l,Bt.navy,{seg:10})}),t.group("placer.frame",o=>{o.span(-3838,-3738,884,904,-114,-52,J.dark,4),o.span(_n-5.4,_n+6.8,Ne,Ne+6,-118.5,118.5,Bt.steel,2.4),o.cyl(17,34,_n,Ne+4,0,Bt.slate,{seg:24}),o.span(-4389.6,-4386,922,951.6,-8.5,62,Bt.navy,.8)}),i.every(o=>{let a=o.placer.clamp;s.forEach((l,c)=>{l.position.set(0,9*(1-a),(c?1:-1)*9*(1-a))}),r.position.y=-14*(1-a),n.visible=o.placer.flash>.25})}var da=-5240,pa=-3800,Ce=-80,ma=-174,or={fixed:-5004,arm:8,hold:-89.8,lo:1418.5,hi:1501,k:550},ar={fixed:-596,arm:-118,hold:-3722,lo:1321.5,hi:1387.5,k:702.5},Vm=21,Mf=12.4,ji=(i,t=.5,e=0)=>C(qt(i,"front"),t,e),Yt={alu:C(12172482,.5),low:ji(9408142,.5),belt:ji(1910577,.5),gap:C(857631,.6),strip:ji(9474193,.5),cover:C(2042163,.5),trough:C(10396585,.55),lid:C(11514551,.5),block:C(1910320,.45),foot:C(6121329,.5),chain:C(2699580,.5),plate:ji(5989228,.5),arm:ji(6251885,.5),screw:C(14080734,.35,.1),body:C(15790323,.5),bodySide:C(qt(11711155,"side"),.5),cap:J.pale,capFront:ji(10792372,.45),capSide:C(qt(10396074,"side"),.45),seam:C(9409947,.6),motor:C(1450797,.5),shaft:C(11776949,.55),cam:ji(3358025,.5),camSide:C(qt(3358025),.2),lens:C(2502972,.4),stem:C(12831184,.4),rod:ji(9802641,.42),collar:ji(5660008,.5),tip:C(16249827,.45)};function km(i,t,e,n,s,r){let o=(n.hi-n.lo)/2,a=(n.hi+n.lo)/2,l=Mf/2,c=Vm,h=8,f=s==="x",u=(m,p)=>{let v=t.mover(e+m);return v.group(r,y=>f?y.box(1,Mf,c,.5,0,0,Yt.chain):y.box(c,Mf,1,0,0,.5,Yt.chain)),v},d=u(" low"),g=u(" high"),x=t.mover(e+" bend");return x.group(r,m=>{let p=(v,y)=>{let _=-Math.PI/2+y/h*Math.PI;return[v*Math.cos(_),v*Math.sin(_)]};for(let v=0;v<h;v++){let y=[p(o-l,v),p(o+l,v),p(o+l,v+1),p(o-l,v+1)];f?m.prism(y,c,0,0,-c/2,Yt.chain,{axis:"z"}):m.prism(y.map(([_,b])=>[-_,b]).reverse(),c,-c/2,0,0,Yt.chain,{axis:"x"})}}),m=>{let p=(m+n.fixed)/2+n.k,v=(y,_,b)=>{f?(y.position.set(_,b,n.hold),y.g.scale.x=p-_):(y.position.set(n.hold,b,_),y.g.scale.z=p-_)};v(d,n.fixed,n.lo),v(g,m,n.hi),f?x.position.set(p,a,n.hold):x.position.set(n.hold,a,p)}}function Sf(i){let t=(d,g="front")=>"#"+qt(d,g).toString(16).padStart(6,"0"),e=(d,g,x,m)=>i.pattern({w:d,h:g,px:9,rough:.5,draw:(p,v,y)=>{for(let[_,b,M]of x)p.fillStyle=t(M),p.fillRect(0,y-b/g*y,v,(b-_)/g*y+1);m?.(p,v,y)}}),n=e(2.725,27.2,[[0,5.8,9408917],[5.8,17.6,9605779],[17.6,18.6,10132125],[18.6,27.2,8882316]],(d,g,x)=>{d.fillStyle=t(4145738),d.fillRect(g*.25,x*.7867647058823529,g*.5,x)}),s=e(8,20.8,[[0,9.8,9671571],[9.8,11.8,10066332],[11.8,20.8,9079438]]),r=i.pattern({w:25.47,h:20,px:6,rough:.95,draw:(d,g,x)=>{d.fillStyle=t(201503),d.fillRect(0,0,g,x);for(let[m,p]of[[.25,.82],[.75,.18]]){d.save(),d.translate(m*g,p*x),d.scale(g*.17,x*.62);let v=d.createRadialGradient(0,0,0,0,0,1);v.addColorStop(0,t(1253420)),v.addColorStop(1,t(201503)+"00"),d.fillStyle=v,d.fillRect(-1,-1,2,2),d.restore()}}}),o=i.pattern({w:25.28,h:20,px:6,rough:.5,draw:(d,g,x)=>{let m=g/25.28;d.fillStyle=t(1318960),d.fillRect(0,0,g,x);let p=(v,y,_,b)=>{let M=d.createLinearGradient((v-y/2)*m,0,(v+y/2)*m,0);M.addColorStop(0,t(b)),M.addColorStop(.25,t(_)),M.addColorStop(.75,t(_)),M.addColorStop(1,t(b)),d.fillStyle=M,d.fillRect((v-y/2)*m,x*.03,y*m,x*.94)};p(6.32,7.4,2175038,1713971),p(18.96,13.2,2107959,1976373)}}),a=i.pattern({w:20.6,h:4.4,px:8,rough:.5,draw:(d,g,x)=>{d.fillStyle="#cfd2d6",d.fillRect(0,0,g,x),d.fillStyle="#81848a",d.fillRect(g*.42,0,g*.16,x)}}),l=i.mover("placer beam");l.group("placer.head",d=>{let g=[da+27,pa-43],x=g[1]-g[0],m=(g[0]+g[1])/2;d.span(da+8,pa-30,1289.6,1394,ma,Ce-15,Yt.alu,2),d.span(...g,1289.4,1316.6,Ce-15,Ce-1.1,Yt.low),d.span(...g,1316.6,1328.6,Ce-15,Ce,Yt.belt,.5),d.span(...g,1356.1,1376.9,Ce-15,Ce-1.1,Yt.low),d.span(...g,1376.9,1379,Ce-15,Ce-1.3,Yt.gap),d.span(...g,1379,1398.8,Ce-15,Ce-2.1,Yt.gap),d.tile(n,"Z",x,27.2,m,1303,Ce-1),d.tile(r,"Z",x,29.1,m,1341.55,Ce-14.8,{v:-1.6}),d.tile(s,"Z",x,20.8,m,1366.5,Ce-1),d.tile(o,"Z",x,19.8,m,1388.9,Ce-2,{u:18.66}),d.span(-5118,-3908,1393,1402.2,Ce-62,Ce-2.2,Yt.lid),d.tile(a,"Y",1210,4.4,-4513,1402.3,Ce-4.2,{u:7.65}),d.span(da,da+38,1330,1397,ma-1,Ce-3,Yt.block,5),d.span(da,-5118,1386,1397.4,ma-1,Ce-3,Yt.block,3),d.span(-3866,pa,1332,1397,ma-1,Ce-3,Yt.block,7),d.span(-3908,pa,1386,1397.4,ma-1,Ce-3,Yt.block,3);for(let[p,v,y]of[[-5248,-5194,-5224],[-3856,-3794,-3808]])d.span(p,v,1310.4,1318,-146,-80,Yt.foot,2),d.box(32,15,38,y,1303,-116,Yt.block,3);d.span(pa-6,ar.hold+12,ar.hi-18,ar.hi-7,ar.arm-34,ar.arm+18,Yt.foot,2),d.span(or.fixed-14,or.fixed+2,1402,1425,or.hold-12,or.hold+12,Yt.block,2)});let c=l.mover("placer head");c.group("placer.head",d=>{let g=(x,m,p)=>[[-x,-m+p],[-x+p,-m],[x-p,-m],[x,-m+p],[x,m-p],[x-p,m],[-x+p,m],[-x,m-p]];d.prism(g(99.5,63.5,10),12,0,1353.5,-52,Yt.plate,{axis:"z"}),d.cyl(3.4,2,90,1405,-40,Yt.screw,{axis:"z",seg:12}),d.span(-68,68,1297,1392,Ce+1,-52,Yt.block,2),d.span(-70,70,1168,1320,-40.5,-36,Yt.seam),d.span(-17,14,1410,1508,-52,-44,Yt.arm,1.5),d.span(-17,14,1491,1508,or.hold-Vm/2,-44,Yt.arm,1.5),d.box(170,197.5,80,0,1226.75,0,Yt.body,10.5),d.plate("X",59,176,85.05,1226,0,Yt.bodySide),d.box(174,30,85.5,0,1340.6,0,Yt.cap,7.3),d.plate("Z",159.4,15.4,0,1340.6,42.8,Yt.capFront),d.plate("X",70.9,15.4,87.05,1340.6,0,Yt.capSide);for(let x=0;x<6;x++){let m=(x-2.5)*Vc;d.cyl(7.7,29,m,1355.6,0,Yt.motor,{seg:24,c:.35}),d.cyl(4.75,11,m,1384.6,0,Yt.shaft,{seg:20})}d.sign("Z",98.3,27.8,-.4,1255.7,40.4,(x,m,p)=>{let v=m/98.3,y=(_,b,M,A,P,w)=>{x.font=`${A}px ${me}`,x.fillStyle=P,x.fillText(_,b*v,M*v,w*v)};x.fillStyle="#fbf9ea",x.fillRect(0,0,m,p),x.strokeStyle="#b9b7a8",x.lineWidth=.7*v,x.strokeRect(.35*v,.35*v,m-.7*v,p-.7*v),x.fillStyle="#1478ec",x.fillRect(2.6*v,2.6*v,4.6*v,p-5.2*v),x.textBaseline="alphabetic",y("HEAD 1",10.8,12.4,`700 ${8.8*v}`,"#4d5862",41),y("6 NOZZLES \xB7 0.02 mm",11.2,22.2,`400 ${5.9*v}`,"#a9aaa2",71)},{px:10,rough:.6}),d.box(40,90.8,40,115.7,1217.4,-8,Yt.cam,6),d.plate("X",28,78.8,135.75,1217.4,-8,Yt.camSide),d.cyl(3.5,14,84,1190,-26,Yt.cam,{axis:"x",seg:12}),d.cyl(6.7,4.4,115,1028,-8,Yt.lens,{seg:28,c:.8})});let h=km(i,l,"chain x",or,"x","placer.head"),f=km(i,i,"chain z",ar,"z","placer.frame"),u=Array.from({length:6},(d,g)=>{let x=c.mover("nozzle "+g);x.group("placer.head",p=>{p.cyl(2.7,160,0,1008,0,Yt.rod,{seg:16}),p.cyl(5.4,11.3,0,1000.4,0,Yt.collar,{seg:24,c:.5}),p.lathe([[0,0],[3.1,0],[2,10.6]],0,Gc,0,Yt.tip,{seg:20})});let m=vn.filter(p=>p.noz===g).map(p=>{let v=x.mover("part "+p.id);return v.group("placer.head",y=>Yu(y,p.kind)),v.position.set(0,Gc-p.h*.55,0),{p,q:v}});return{m:x,held:m}});i.handles=i.handles||{},i.handles.placerBeam=l,i.handles.placerHead=c,i.every(d=>{let g=d.placer,x=i.override||{},m=x.gantryZ!==void 0?x.gantryZ:g.z,p=x.headX!==void 0?x.headX:g.x;l.position.z=m,c.position.x=p,h(p+or.arm),f(m+ar.arm),u.forEach((v,y)=>{let _=g.noz[y];v.m.position.set((y-2.5)*Vc,-(_.drop||0)*_.down,0);for(let{p:b,q:M}of v.held)M.visible=_.part===b,M.rotation.y=_.rot})})}var[,,bf,Un]=Tc.oven,wn=-3301,bs=-509,Gm=552.5,V2=929,Sn=52,G2=-3285;var qe=-586,bn=Gm,ih=45,Es=950,Ze=1414.5,$e=1353.5,sh=1324.5,io=748.8,H2=567,W2={x0:-3299,w:461.6,z:567},lr=325,Qi=i=>-3036.5+lr*i,so=i=>-3199+lr*i,Be={w:296,y0:1001,y1:1172.5,t:7.4,z0:-457},hi={x:-2.5,y:899,z0:-457,z1:371,floor:810},qn=-47,ws=979,Ci={z0:-145,z1:142,floor:911,step:930,top:986},ga={w:36.2,h:12.7,n:8,a:15.4,b:5.4},Pi=C(5709834,.9,0,5),wf={rim:C(15626047,.7),slab:C(15032619,.7),wall:C(14310183,.7)},Nt={wool:C(15854036,.75),trough:C(15722706,.75,0,.12),plate:C(12107457,.35,1),top:C(10660790,.75,1),side:C(13291725,.7,.9),roof:C(15395821,.5),pipe:C(10133925,.45,.1),shaft:C(14078668,.45),hub:C(4608608,.5),coil:C(14697478,.6,0,.2),coilCut:C(16078351,.6,0,.4),vane:C(11846081,.72),rail:C(11909050,.65,1),foot:C(12832214,.45),tie:J.slate,shelf:C(14409964,.5),navy:C(206396,.35),sill:C(4804703,.5),block:C(5069157,.5),bezel:C(4279390,.42),neck:C(3489356,.5),arm:C(10002596,.4,.9),motor:C(15329508,.36),lid:C(4016468,.45),edge:C(4857877,.9,0,4),dusk:C(4593926,.9,0,5),leftCool:C(15791868,.55,0,.075),leftCab:C(14474973,.55)},X2=[["#57343f","#57343f","#5a343f","#7b383f","#7b383f","#cf4649","#cf4649","#3f4653"],["#633840","#633840","#683a40","#9a4238","#9f4236","#dc4a34","#dc4a34","#3f4653"]],q2="#3d3d44",Y2="#969b9f",Hm=[0,0,12079135,13128222,13455901,14504986,14504986,0];function $2(i){let{x0:t,w:e,z:n}=W2,s=6,r=Gm,o=h=>t+(h+.5)*e;i.span(wn,bs,104,io-12,qe,r,Lt.panel,4),i.plate("x",r-qe-8,io-12-104-8,wn-.2,(104+io-12)/2,(qe+r)/2,Nt.leftCab),i.span(wn-9,bs+7,io-12.8,io,qe,H2,Nt.shelf,2);for(let h=0;h<s;h++){let f=t+h*e;i.span(f+5,f+e-5,108,713,r-2,n,Lt.panel,3)}for(let h of[1,3,5])for(let f of[-1,1])i.box(9,70,9,t+h*e+f*34,458,n+7,Lt.handle,3);for(let h=0;h<s;h++)Zi(i,o(h),171,n+.8,284,88);for(let h=0;h<5;h++)for(let f of[500,-500])Dn(i,-3196+h*650,f,104);let a=-3206,l=652.5,c=692;i.span(a,a+8*lr,l,c,n-1,n+14,Nt.sill,.8);for(let h=0;h<8;h++)i.sign("Z",lr,c-l-1.4,a+lr*(h+.5),(l+c)/2,n+14.3,(f,u,d)=>{let g=u/lr,x=(p,v,y,_,b,M)=>{f.save(),f.translate(v*g,d*.5+y*g*.365),f.scale(_,1),f.font=`${M} ${y*g}px ${me}`,f.fillStyle=b,f.fillText(p,0,0),f.restore()};f.fillStyle="#02263c",f.fillRect(0,0,u,d),f.fillStyle="#021b2c",f.fillRect(0,0,10.5*g,d),f.fillRect(u-10.5*g,0,10.5*g,d),f.textBaseline="alphabetic",x("Z"+(h+1),27,15,2.22,"#5b7b96",600);let m=String($r[h]);x(m+"\xB0",145.6+(3-m.length)*34.6,25,2.31,h===7?"#7fd0ff":"#ffa733",700)},{px:2.6,glow:.35,rough:.5});i.sign("Z",246,64,-2160,455,n+.22,(h,f,u)=>{h.fillStyle="#f1f1ef",h.fillRect(0,0,f,u);let d=f*.16,g=u*.5,x=u*.21,m=d+x*1.05;((_c)=>{if(typeof Path2D==='undefined')return;const _s=(x*2.15)/836.7;_c.save();_c.translate(m,g);_c.scale(_s,_s);_c.translate(-502.45,-490.85);const _pa=_c.globalAlpha;_c.fillStyle="#2d353b";_c.globalAlpha=_pa*0.44;_c.fill(new Path2D('M915.1 474.5L914.1 456.9L912.7 442.8L908.5 414.9L905.7 401.1L901.5 384.0L893.3 357.0L887.2 340.4L881.8 327.4L874.4 311.4L868 298.8L861.1 286.4L852 271.4L836 248.1L825.2 234.2L814.1 221.0L752 254.0L762.1 264.7L769.8 273.6L779.1 285.1L786.1 294.6L799.1 314.3L805.1 324.4L812.1 337.4L818.5 350.7L823.2 361.5L828.5 375.3L832.4 386.4L835.8 397.7L839.6 412.0L844.3 435.1L846.7 452.6L848.3 470.3L848.9 487.9L848.7 502.7L847.6 520.4L845.6 537.9L843.3 552.5L839.6 569.8L835 586.9L829.5 603.7L823.2 620.3L817.2 633.8L809.3 649.6L800.6 665.0L791.1 679.9L781.1 694.0L833 733.0L842.2 720.5L852 705.8L861.1 690.7L869.6 675.3L877.4 659.5L884.5 643.3L890.9 626.9L896.6 610.2L901.5 593.2L905.7 576.1L909.2 558.8L911.8 541.4L913.8 523.8L914.8 509.8L915.3 492.1Z'));_c.globalAlpha=_pa;_c.fill(new Path2D('M637.4 189.2L735.1 138.4L719.3 128.9L700 118.4L680.2 108.9L659.9 100.5L639.2 93.1L618.1 86.9L596.8 81.7L575.1 77.7L553.4 74.9L531.5 73.1L509.5 72.5L487.5 73.1L465.6 74.8L443.8 77.7L422.2 81.7L400.8 86.8L379.8 93.0L355.6 101.7L335.4 110.3L312.4 121.6L290.2 134.3L271.7 146.3L251 161.4L234.1 175.4L217.9 190.2L200 208.6L183.2 228.0L169.8 245.4L155.4 266.6L144.1 285.4L133.8 304.8L123 328.1L115 348.6L109.1 365.9L103.9 383.5L98.8 404.8L94.8 426.4L91.9 448.2L90.4 466.5L89.6 488.4L89.8 506.8L91.2 528.7L93.2 546.9L96.6 568.6L101.1 590.1L106.8 611.3L112.4 628.8L120.1 649.4L128.8 669.5L136.9 685.9L147.6 705.2L157.2 720.7L169.6 738.9L183 756.3L197.3 773.0L209.8 786.4L222.9 799.1L239.4 813.7L256.6 827.4L271.4 838.1L289.9 850.1L308.9 861.1L325.2 869.5L345.2 878.6L362.2 885.4L379.5 891.4L397 896.7L414.7 901.2L436.3 905.6L454.4 908.4L457.6 908.8L477 909.2L489.6 908.4L502.3 906.4L515 903.4L528.2 899.1L540.5 894.1L552.2 888.1L563.4 881.2L574.4 873.2L582.9 865.9L590.7 858.1L597.6 849.9L603.9 840.9L608.9 832.2L613.1 822.9L616 813.5L617.7 804.7L618.2 798.1L618.1 791.7L616 777.4L616 547.0L617.2 542.8L618.4 541.3L622.4 539.7L625.3 539.4L629.3 540.4L635.2 542.9L643.1 547.2L654.6 554.0L662 559.0L671.3 566.6L682 578.0L692.2 591.1L698 601.0L701.7 610.9L706.4 631.1L708.5 643.4L709.1 652.3L708.7 664.2L707 679.0L704.8 690.0L700 709.0L713.4 689.3L721.5 674.9L725.4 666.6L728 660.0L732.1 645.8L734.2 635.9L735.7 626.1L737 606.6L736.5 587.6L735.4 579.3L733.3 569.6L728.6 553.6L723.3 538.9L718.4 527.6L710.2 511.8L705.7 505.1L694 490.0L639.6 423.1L625.6 404.5L620.4 395.8L617.4 386.3L616.3 380.0L616 372.0L576 372.0L576 717.8L575.6 721.0L574.6 723.9L572.7 726.8L570.2 729.1L567.2 730.8L563.9 731.6L560.3 731.7L551.1 730.0L541.9 729.0L525.5 728.8L516.5 729.5L506.6 731.0L497.4 732.9L487.6 735.5L477.8 738.8L468.3 742.7L459 747.1L449.4 752.4L441.4 757.5L433.3 763.4L415.8 778.6L412 781.1L408 783.1L400.5 785.5L392.6 786.4L384.8 785.8L377.2 783.5L363.6 777.0L348.9 769.1L336.5 761.6L322.7 752.3L311.1 743.6L298.3 733.0L287.5 723.2L275.8 711.5L266 700.7L255.2 687.7L245.3 674.3L237.3 662.2L228.7 648.0L221.8 635.2L214.7 620.2L209 606.7L203.4 591.2L199.1 577.3L194.9 561.2L191.9 546.9L189.3 530.6L187.8 516.1L186.7 499.2L186.6 482.6L187.2 468.0L188.6 451.4L190.6 437.1L193.6 420.7L196.9 406.6L201.5 390.6L206.2 376.9L212.3 361.4L218.2 348.1L225.9 333.1L234.2 318.7L242.1 306.4L252 292.6L262.3 279.6L271.9 268.7L283.5 256.7L294 246.8L306.9 235.8L320.1 225.6L332.1 217.3L346.5 208.4L361 200.3L374.1 193.9L389.3 187.2L402.9 182.1L419 176.9L435.1 172.6L449.3 169.5L466 166.7L482.5 164.8L497.1 163.8L513.7 163.6L528.2 164.0L545.1 165.3L561.6 167.5L575.9 170.1L592 173.8L606.1 177.8L621.8 183.1Z'));_c.restore();})(h),h.fillStyle="#3d464d",h.font=`700 ${Math.round(u*.35)}px Inter, "Helvetica Neue", Arial, sans-serif`,h.textAlign="left",h.textBaseline="middle";let p=m+x*1.45;h.fillText("C A N T U S",p,g-u*.02),h.fillStyle="#6c757c",h.font=`600 ${Math.round(u*.125)}px ${me}`,h.fillText("ENGINEERING \xB7 E6",p+2,g+u*.24)},{px:5,rough:.55,metal:0,key:"cantus_oven_door",bg:"#f1f1ef"}),i.sign("Z",401,58.4,-2962.5,596,n+.6,(h,f,u)=>{h.fillStyle="#8b8f91",h.fillRect(0,0,f,u),h.fillStyle="#74787a",h.fillRect(0,u*.92,f,u*.08),xs(h,u*.5,u*.48,u*.27,"#3f4548"),h.fillStyle="#3f4548",h.font=`600 ${u*.34}px ${me}`,h.textBaseline="middle",h.fillText("TESSEL 20",u*.95,u*.5)},{px:2,key:"ovenplate"}),i.box(52,52,8,-575,672,n+3,C(16298789,.45),2),i.lathe([[0,0],[12,0],[12,12],[19,14],[20.5,20],[15,27],[0,28]],-575,672,n+7,C(14686216,.35,0,.25),{axis:"z",seg:18})}function Z2(i){let{z0:t,z1:e,floor:n,step:s}=Ci,r=io-1;i.section(V2,Un,o=>{o.span(wn,bs,r,Es+8,bn-Sn,bn,Lt.panel),o.span(wn,bs,r,Es+8,qe,qe+26,Lt.panel);for(let[a,l,c]of[[wn,wn+Sn,Nt.leftCool],[bs-Sn,bs,Lt.panel]])o.span(a,l,r,n,qe+26,bn-Sn,c),o.span(a,l,n,Es+8,e,bn-Sn,c),o.span(a,l,n,Es+8,qe+26,t,c)},wf.rim);for(let o of[1,-1]){let a=o>0?wn:bs,l=(c,h,f,u,d)=>i.span(Math.min(a+o*c,a+o*h),Math.max(a+o*c,a+o*h),f,u,t,e,d);l(1,18,n-1,n+.6,J.white),l(18,Sn-2,n,s,J.white),l(17.4,18,n,s-.6,Pi),l(Sn-2,Sn-.5,n,s-.6,Pi)}i.span(wn+Sn,bs-Sn,742,772,qe+26,bn-Sn,Nt.wool)}function J2(i,t){let e=Qi(t)+hi.x,n=e-Be.w/2,s=e+Be.w/2,{y:r,z0:o,z1:a,floor:l}=hi;i.span(n,s,r-8.5,r,o,a,Nt.plate,2);for(let c of[n+.5,s-7.5])i.span(c,c+7,772,r-8.5,o,a-9,Nt.side,2);i.span(n+7.5,s-7.5,772,l,o,a+60,Nt.trough),i.span(n+7.5,s-7.5,l,r-8.5,o,o+7,Nt.side)}var ro=G2-20,Ri=-503;function K2(i){i.section(bf,Un,t=>{t.span(ro,Ri,$e,Ze,qe,bn,Nt.roof,8)},wf.slab),i.section(bf,Un,t=>{t.span(ro,Ri,Es+8,$e,bn-ih,bn,J.white),t.span(ro,Ri,Es+8,$e,qe,qe+26,J.white);for(let[e,n,s]of[[wn,-3250.6,1],[Ri,-543.5,-1]]){let r=(c,h,f,u,d,g,x)=>t.span(Math.min(c+s*h,c+s*f),Math.max(c+s*h,c+s*f),u,$e,d,g,x),{z0:o,z1:a,top:l}=Ci;for(let[c,h,f]of[[Es+8,qe,o],[l,o,a],[Es+8,a,bn]])r(e,0,.6,c,h,f,s>0?Nt.leftCool:J.white),r(e,.6,1,Math.max(ws,c),Math.max(h,qe+26),Math.min(f,bn-ih),Pi),r(n,-.6,0,Math.max(ws,c),Math.max(h,qe+26),Math.min(f,bn-ih),J.white),r(n,-1,-.6,Math.max(ws,c),Math.max(h,qe+26),Math.min(f,bn-ih),Pi);t.span(Math.min(e,n)+1,Math.max(e,n)-1,Ci.step,l+1.4,o-1,o,Pi),t.span(Math.min(e,n)+4,Math.max(e,n)-4,ws,$e,-560,-558,Pi)}t.span(wn-2.2,Ri+2,967,ws,-584,540,J.pale,3);for(let e=0;e<8;e++)t.prism(qp(17.6,$e-993,3.8,3),1080,so(e)-1,($e+993)/2,-560,Nt.wool,{axis:"z"});for(let e=0;e<8;e++){let n=Qi(e);t.prism([[-149,30],[-149,4],[-148,1.2],[-145,0],[145,0],[148,1.2],[149,4],[149,30]],1078,n,sh,-558,Nt.wool,{axis:"z"});let{w:s,y0:r,y1:o,t:a,z0:l}=Be,c=n-s/2,h=n+s/2;t.span(c,h,o-a,o,l,-l,Nt.top,4),t.span(c,c+a,r+a,o-a,l,-l,Nt.side),t.span(h-a,h,r+a,o-a,l,-l,Nt.side),t.span(c,h,r,r+a,l,-l,Nt.plate),t.span(c+a,h-a,r+a,o-a,l,l+a,Nt.side),t.span(c+a,h-a,r+a,o-a,-l-a,-l,Nt.side)}},wf.wall),i.span(wn+50,-548,ws,$e,-561,-556,Lt.panel);for(let[t,e]of[[wn+.6,-3251.2],[-543,Ri-.6]])i.span(t,e,Ci.top,Ci.top+.8,Ci.z0,Un-.4,J.white),i.span(t,e,Ci.top-.4,Ci.top+1.6,Ci.z0-4,Ci.z0,Pi);for(let t=0;t<8;t++)if(Hm[t])for(let e=0;e<ga.n;e++)i.plate("Z",13.5,Be.t-.6,Qi(t)+hi.x+(e-3.5)*ga.w,Be.y0+Be.t/2,Un+.25,j2[t])}var j2=Hm.map(i=>Q2(i));function Q2(i){let t=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,e=n=>Math.round(255*(n<=.0031308?n*12.92:1.055*n**.4166666666666667-.055));return C([16,8,0].reduce((n,s)=>n|e(t(i>>s&255)/5.45)<<s,0),.9,0,5)}function tM(i,t){let e=Qi(t),n=t<7;i.cyl(9,$e-1088,e,1088,qn,Nt.shaft,{seg:18}),i.lathe([[0,1090],[17,1090],[27.5,1099],[29.5,1104],[29.5,1110],[27,1113],[0,1113]],e,0,qn,Nt.hub,{seg:28});for(let s=0;s<12;s++)i.at(e,0,qn,r=>{r.box(3.4,48,62,0,1082,59,Nt.vane),n&&(r.box(3.5,.8,62,0,1106.3,59,Nt.edge),r.box(3.5,48.7,.8,0,1082,90.3,Nt.edge))},0,s*Math.PI/6);for(let s=0;s<6;s++)i.at(e,0,qn,r=>r.box(8.5,56,8.5,0,1068,16,Nt.hub,1),0,(s+.25)*Math.PI/3);if(n)i.section(bf,Un,s=>{for(let r of[1098,1072,1047])s.torus(105.7,5.8,e,r,qn,Nt.coil,{seg:52,sides:10})},Nt.coilCut);else{for(let s of[21,-48,-117])i.span(e-140,e+137,1047,1097.6,s-3,s,Pi),i.span(e-140,e+137,1097.6,1098.4,s-3,s,Pi);i.span(e-Be.w/2+Be.t,e+Be.w/2-Be.t,1090,Be.y1-Be.t,-128,-126,Pi),i.cyl(11,sh-ws,e-77,ws,-545,J.blue,{seg:14})}i.cyl(67,10,e,Ze,qn+1,Nt.foot,{seg:32,c:1.5}),i.cyl(57,116,e,Ze+9,qn+1,Nt.motor,{seg:32,c:4});for(let s=0;s<8;s++)i.at(e,0,qn+1,r=>{r.box(17,104,7.6,64,Ze+66,0,Nt.motor,1.6)},0,s*Math.PI/4);i.cyl(40,24,e,Ze+125,qn+1,Nt.lid,{seg:26,c:4}),i.box(36,38,26,e+60,Ze+43,qn-58,J.black,4)}function eM(i){for(let[t,e]of[[-3097,-358],[-799,-354]])i.span(t-100,t+100,Ze,Ze+8,e-100,e+100,J.pale,2),i.cyl(68,2040-Ze-8,t,Ze+8,e,Nt.pipe,{seg:32}),i.lathe([[68,0],[80,3],[80,53],[68,56]],t,1812,e,Nt.pipe,{seg:32}),i.cyl(60,1,t,2040,e,C(7633276,.7),{seg:28});i.span(-3115,-560,Ze,Ze+44,-575,-502,Nt.shelf,3),wi(i,-584,Ze,-508,{pole:160})}function nM(i,t){let e=ro+6,n=Ri+4,s=n-e,r=(e+n)/2;for(let l of[1,-1]){let c=(h,f,u,d,g,x=0)=>t.span(e,n,h,f,...l>0?[u,d]:[-d,-u],g,x);c(924,950,85,99.5,Nt.rail,1),c(952,961,55,63,Nt.rail,1),c(930,944,72,85,J.dark)}for(let l=0;l<6;l++)t.box(18,19,24,-3195+l*449,912,93,Nt.block,2.5);let o=19.8,a=i.pattern({w:o,h:9.65,px:10,rough:.5,draw:(l,c,h)=>{l.fillStyle="#232931",l.fillRect(0,0,c,h),l.strokeStyle="#69737a",l.lineWidth=c*.078,l.beginPath(),l.moveTo(c/2,0),l.lineTo(c/2,h),l.stroke(),l.strokeStyle="#7b848a",l.lineWidth=h*.19,l.beginPath();for(let f=-1;f<=41;f++)l.lineTo(f/40*c,h*(.5+.11*Math.sin(f/20*Math.PI)));l.stroke()}});t.tile(a,"Y",s-6,158,r,948.3,0),t.span(e+3,n-3,944,948,-79,79,J.black),i.every(l=>a.shift(-(l.oven.belt%o),0))}function iM(i,t){let{w:e,h:n,n:s}=ga,r=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,o=c=>Math.round(255*Math.min(1,c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055)),a=(c,h)=>parseInt(c.slice(h,h+2),16),l=c=>"rgb("+[1,3,5].map((h,f)=>o(r(a(c,h))/r(a(Y2,h))*r(Nt.plate.c[f])))+")";for(let c=0;c<8;c++){let[h,f]=X2.map((m,p)=>i.pattern({w:e,h:n,px:7,rough:.35,metal:1,draw:(v,y,_)=>{let b=y/e,M=v.createRadialGradient(0,0,0,0,0,1),A=c>4?.7:.5;for(let[P,w]of[[0,m[c]],[A,m[c]],[1,q2]])M.addColorStop(P,l(w));v.fillStyle=`rgb(${Nt.plate.c.map(P=>p?o(r(P)*.73):P)})`,v.fillRect(0,0,y,_),v.translate(y/2,_/2),v.scale(ga.a/2*b,ga.b/2*b),v.fillStyle=M,v.beginPath(),v.arc(0,0,1,0,7),v.fill()}})),u=Qi(c)+hi.x,d=hi.z1-2,g=Be.y0+Be.t+.4,x=Be.z0+Be.t;t.group("oven.tub",m=>m.tile(h,"Y",e*s,d-hi.z0,u,hi.y+.2,(hi.z0+d)/2,{})),t.group("oven.hood",m=>m.tile(f,"Y",Be.w-2*Be.t,Un-x-1,Qi(c),g,(Un-1+x)/2,{u:e*s/2-(Be.w/2-Be.t)-hi.x}))}}function sM(i,t,e,n){let s=_s(i,t,e,"REFLOW \xB7 TESSEL 20",n.oven.boards.length+" BOARDS",!0),r=89.3,o=878.6,a=h=>550.5-h*1.6,l=h=>r+h/kc*o,c=h=>r+(h+.5)*o/8;i.fillStyle="#072338",i.fillRect(21,99,958,s-123),i.fillStyle="#08283e";for(let h=1;h<8;h+=2)i.fillRect(r+h*o/8,99,o/8,a(25)-85);for(let h of[250,217,100])on(i,h,82,a(h)+13,22,ee.label,"right");for(let h=0;h<8;h++)on(i,"Z"+(h+1),c(h),552.5,22,ee.label,"center"),on(i,$r[h],c(h),583.5,22,ee.label,"center");i.strokeStyle="#55768c",i.lineWidth=2.4,i.setLineDash([6,5]),i.beginPath(),i.moveTo(r,a(217)),i.lineTo(r+o,a(217)),i.stroke(),i.setLineDash([]),i.strokeStyle="#ee9533",i.lineWidth=6.4,i.lineJoin="round",i.beginPath();for(let h=0;h<=kc;h+=.4){let f=Math.min(h,kc-.001);h?i.lineTo(l(f),a(na(f))):i.moveTo(l(f),a(na(f)))}i.stroke();for(let h of n.oven.boards)for(let[f,u]of[[12.6,"#fff"],[6,"#ee9533"]])i.fillStyle=u,i.beginPath(),i.arc(l(h.tau),a(h.T),f,0,7),i.fill()}var rM={x:-701.1,y:1202.5,z:683,w:300.5,h:190.5,ry:-14.5,tilt:-5.8,draw:sM,px:3.4,hz:8,key:"oven",arm:[-732.6,-672.6,903,953,541,696],pole:[-706,593,13],bezel:Nt.bezel,metal:Nt.arm,neckX:6.5};function oM(i){let t=i.look.u.uCam.value,e=[0,0,0],n=o=>{if(t.lengthSq())return[t.x,t.y,t.z];let a=sa(o),l=a.az*Math.PI/180,c=a.el*Math.PI/180,h=Math.cos(c);return[a.at[0]+a.dist*Math.sin(l)*h,a.at[1]+a.dist*Math.sin(c),a.at[2]+a.dist*Math.cos(l)*h]},s=Array.from({length:8},(o,a)=>[1,0].map(l=>{let c=i.mover("oven shaft");return c.group("oven.hood",h=>{h.span(-8.5,8.5,0,1,0,.6,Nt.shaft)}),[c,Qi(a),l]})).flat(),r=i.mover("oven dusk");r.group("oven.hood",o=>{o.plate("Z",Ri-ro-8,Ze-$e-1,(ro+Ri)/2,(Ze+$e)/2-.5,Un+.2,Nt.dusk);for(let a=0;a<8;a++)o.plate("Z",296,$e-sh,Qi(a),($e+sh)/2,Un+.2,Nt.dusk)}),i.every(o=>{let[a,l,c]=n(o.v),h=!o.intro.on,f=(Un-qn)/(c-qn),u=h&&c>Un+200&&c<9e3,d=$e+(l-$e)*f;r.visible=h&&c>9500;for(let[g,x,m]of s)(g.visible=u&&d<Ze-1&&d>$e&&(m||l<2600))&&(g.position.set(x+(a-x)*f,m?d:$e-2.4,Un+.1),g.g.scale.y=m?Ze-d:2.2)})}function Ef(i){let t=i.fixed("oven");if(t.group("oven.base",$2),t.group("oven.tub",e=>{Z2(e),e.span(-3190,Ri-36,800,803,-72,72,J.black),e.span(wn+Sn,so(0)-11,771,773,qe+26,bn-Sn,J.pale);for(let n=0;n<8;n++)J2(e,n),e.span(so(n)-9.5,so(n)+8.5,772,895.5,qe+26,bn-Sn,Nt.wool,1.5),n&&e.span(so(n)-14.5,so(n)+12.5,772,880,hi.z0,hi.z1-25,Nt.wool)}),t.group("oven.hood",e=>{K2(e);for(let n=0;n<8;n++)tM(e,n);eM(e)}),t.group("oven.belt",e=>nM(i,e)),iM(i,t),t.group("oven.screen",e=>vs(e,rM)),oM(i),i.look.specks){let e=i.look.specks(112,`float k = floor(i*112.), z = mod(k, 8.), a = fract(uTime*(.5+.4*rnd(k+3.)) + rnd(k*7.7)); bool low = rnd(k*3.1) > .7; p = vec3(${Qi(0).toFixed(1)} + z*${lr}. + (rnd(k*5.3)-.5)*286., low ? mix(914., 943., a) : mix(1003., 957., a), (rnd(k*9.1)-.5)*144.); col = z > 6.5 ? vec3(.30,.55,.95) : mix(vec3(.95,.50,.22), vec3(1.,.30,.10), z/6.); size = 5.2; alpha = .8*smoothstep(0.,.35,a)*smoothstep(1.,.85,a);`,{},{slim:2.4});e.name="hot air",i.add(e),i.air=e,i.every(n=>{e.visible=!n.intro.on&&n.intro.tone>.98})}}var aM=294,En=-420,lM=-311,cM=307,oo=582,Tf=1342,cr=1371,Af=588,hM={y0:781,y1:1050,f:8},uM={win:[-163,132],lcd:[-182,1219,127],vent:-14,plate:-10,lamps:[160,190.5],pull:258,tower:-286,hatch:-1},fM={win:[-154.5,148],lcd:[180,1218,131],vent:-5,plate:-3,lamps:[-231,-199],pull:258,tower:238,hatch:1},Cf=C(qt(13619928),.5),dM=C(15987956,.5),pM=C(11844034,.6),mM=C(11017256,.4,0,.1),gM=C(5988971,.5);function Wm(i,t,e,n){let s=i.fixed(t),r=e+lM,o=e+cM,a=aM,l=12,[c,h]=n.win.map(f=>e+f);s.group(t,f=>{f.span(r,o,62,oo,En,a,Lt.panel,7),df(f,r+14,o-14,66,555,a),pf(f,e+n.vent,136,a+3.4,366,88,{n:17,pitch:19.9,sh:48,dx:0}),ff(f,e+n.pull,369,a+3),mf(f,e+n.plate,oo-52,a+3.8,160,38),f.cyl(4,1,r+32,540,a+3,Lt.vent,{axis:"z",seg:8});for(let u of[r+82,o-42])for(let d of[a+5,En+50])Dn(f,u,d);f.cyl(12,7,e+n.lamps[0],463,a+3,J.ledGreen,{axis:"z",seg:16}),f.cyl(9,7,e+n.lamps[1],462,a+3,mM,{axis:"z",seg:14})}),s.group(t,f=>{let{y0:u,y1:d,f:g}=hM,x=Tf-16,m=(..._)=>f.span(..._,Lt.panel);m(r,o,oo,u,a-l,a),m(r,o,d,x,a-l,a),m(r,c,u,d,a-l,a),m(h,o,u,d,a-l,a);for(let[_,b,M]of[[r,r+l,n.hatch<0],[o-l,o,n.hatch>0]])M?(m(_,b,oo,880,En,a-l),m(_,b,996,x,En,a-l),m(_,b,880,996,En,-180),m(_,b,880,996,60,a-l)):m(_,b,oo,x,En,a-l);m(r+l,o-l,oo,x,En,En+l),f.span(e-n.hatch*-277-(n.hatch>0?40:0),e-n.hatch*-277+(n.hatch>0?0:40),Af,1300,-156,-116,gM,3),f.span(r,o,x,Tf,En,a,Lt.panel,5),f.span(r+5,o-3,Tf-1,cr,En+4,a-4,Lt.panel,7),f.span(r+19,o-19,cr-2,cr+.4,En+19,a-19,pM),f.span(r+21.5,o-21.5,cr-2,cr+1.4,En+21.5,a-21.5,J.pale),f.span(r+l,o-l,Af-6,Af,En+l,a-l,J.white);for(let[_,b,M,A,P]of[[c-g,h+g,d,d+g,Cf],[c-g,h+g,u-g,u,dM],[c-g,c,u,d,Cf],[h,h+g,u,d,Cf]])f.span(_,b,M,A,a-14,a+2,P,1);let[p,v,y]=n.lcd;f.box(y,92,12,e+p,v,a+3,C(1713971,.4),4),f.screen("Z",y-11,80,e+p,v,a+9.4,(_,b,M)=>{let A=M/80;_.fillStyle="#02202b",_.fillRect(0,0,b,M),_.textBaseline="middle",_.font=`700 ${17*A}px ${me}`,_.fillStyle="#c4d2d6",_.fillText(n.hatch<0?"LOAD":"STACK",7*A,20*A),_.fillStyle="#4bef86",_.fillText(n.hatch<0?"7 LEFT":"8 IN",7*A,43*A)},{px:2,hz:1,key:t+"lcd"}),f.box(78,80,78,e-40,cr+41,-290,J.black,6),wi(f,e+n.tower,cr,En+20)})}var Rf=C(qt(7042176),.5),xM=C(725531,.6),Xm=40,qm=703;function Ym(i,t,e,n,s,r){let o=i.mover(t),a=(e+n)/2;o.group(t,l=>{for(let c of[-1,1]){let h=c*104,f=h+c*13;l.span(e,n,680,1012,h-12,h+12,Rf,2);for(let u=0;u<8;u++)l.box(n-e-99,18.5,1.4,a,qm+u*Xm,f,xM)}l.span(e,n,668,682,-118,118,Rf,2),l.span(e,n,1006,1020,-118,118,Rf,2),l.span(e-14,n+14,652,669,-132,132,J.steelgrey,3)});for(let l=0;l<s;l++)o.group(t+".boards",c=>c.at(a,qm+4+l*Xm,0,h=>$u(h,r)));return o}function Pf(i){Wm(i,"loader",wc,uM),Wm(i,"unloader",Ec,fM);let t=Ym(i,"rack.in",-7249,-6960,7,0),e=Ym(i,"rack.out",685,1010,8,2),n=i.mover("pusher");n.group("loader",r=>{r.cyl(8,150,-7413,958,0,J.chrome,{axis:"x",seg:18}),r.box(10,26,60,-7261,958,0,J.black,2)}),i.fixed("pusher.box").group("loader",r=>r.box(150,60,74,-7480,958,0,J.dark,4)),i.every(r=>{t.position.y=-6*r.loader.step,e.position.y=-6*r.unloader.step,n.position.x=96*r.loader.push})}var Ii=C(qt(11054260,"front"),.45),_M=C(13294054,.6),vM=C(11383740,.24,.95),yM=C(10134190,.2,1),If=C(10133669,.4,.6),MM=C(qt(9409172),.6),SM=C(qt(7304053),.7),Lf=C(3358282,.5),xa=C(15659248,.5),$m=C(3358797,.5),bM=C(13225168,.55),wM=C(10396585,.6),EM=C(14867659,.7),Zm=(i,t,e,n,s,r,o,a)=>{i.box(s+10,r+10,6,t,e,n+2,C(1854003,.4),2),i.sign("Z",s,r,t,e,n+5.2,(l,c,h)=>{l.fillStyle="#0b4327",l.fillRect(0,0,c,h),l.fillStyle="#7ff0a4",l.textBaseline="middle",l.font=`700 ${h*.44}px ${me}`,l.fillText(o,h*.22,h*.52),l.textAlign="right",l.fillStyle="#c9f7d8",l.fillText(a,c-h*.22,h*.52)},{px:2.2,glow:.12})};function Jm(i,t,e,n,s,r){i.span(t,e,62,r,n,s,Lt.panel,6),i.span(t-1,e+1,62,74,n+4,s+1.2,Lt.seam),i.span(t+12,e-12,92,r-16,s-2,s+4,Lt.panel,2);for(let o of[t+62,e-62])for(let a of[n+56,s-46])Dn(i,o,a)}var TM=(i,t,e)=>{i.lathe([[0,0],[86,0],[94,8],[94,1328]],t,0,e,vM,{seg:40,smooth:!0});let n=14,s=[[94,1328]];for(let r=1;r<=n;r++){let o=r/n*Math.PI/2;s.push([94*Math.cos(o),1328+90*Math.sin(o)])}i.lathe(s,t,0,e,yM,{seg:48,smooth:!0})};function Df(i){let t=i.fixed("props");t.group("cabinet",e=>{Jm(e,-6470,-5606,-1440,-945,1804),Zm(e,-6070,1724,-940.5,152,44,"LINE 20","24.1"),Zi(e,-6040,190,-940.4,420,92),tr(e,-5662,1010,-941,92)}),t.group("gas",e=>{Jm(e,-2693,-2116,-1437,-963,1502),Zm(e,-2345,1196,-958.5,156,58,"N2","99.99"),Zi(e,-2446,392,-958.4,390,82),tr(e,-2168,860,-959,80),Sm(e,-2424,1004,-958.4,200,32,"NITROGEN 0.4 MPa",{bg:"#ece8d6",size:.46}),e.box(16,58,8,-2556,1212,-956,Ii,2);for(let n of[-1955,-1742])TM(e,n,-1184);e.tube([[-2285,1502,-1160],[-2285,1632,-1160],[-2285,1632,-660],[-2923,1632,-660],[-2923,1424,-660]],10.5,If,{b:[0,34,40,132],seg:14,arc:8}),e.cyl(21,10,-2285,1502,-1160,If,{seg:20,c:2}),e.cyl(21,10,-2923,1424,-660,If,{seg:20,c:2})}),t.group("bench",e=>{e.span(-368,676,836,868,-1496,-896,J.white,4),e.span(-352,660,867,870,-1480,-914,_M,1);for(let f of[-324,632])for(let u of[-1450,-938])e.span(f-23,f+23,14,838,u-23,u+23,Ii,4),e.span(f-27,f+27,0,15,u-27,u+27,Lt.foot,3);let l=-362,c=681,h=1388;e.span(l,c,868,h,-1502,-1492,SM),e.span(l,c,h-22,h,-1504,-1480,Ii,2);for(let f of[l,c-22])e.span(f,f+22,868,h-20,-1504,-1480,Ii,2);for(let f=l+40;f<c-34;f+=26)e.box(15,h-868-26,7,f,(h+868)/2-10,-1489,MM,1.5);e.box(196,9,236,-92,874,-1206,Lf,3),e.cyl(15,330,-92,876,-1300,Ii,{seg:20}),e.box(54,40,72,-92,1094,-1282,Ii,5),e.at(-92,1104,-1216,f=>{f.box(88,104,96,0,0,0,xa,14),f.lathe([[0,-104],[30,-104],[34,-98],[38,-62],[38,-50],[0,-50]],0,0,6,J.black,{seg:28}),f.torus(43,5,0,-84,6,xa,{seg:28,sides:8,axis:"y"});for(let u of[-1,1])f.cyl(9,20,u*44-(u>0?0:20),-14,0,J.black,{axis:"x",seg:16,c:2}),f.at(u*25,44,6,d=>{d.cyl(17,56,0,0,0,xa,{seg:20}),d.cyl(20,34,0,54,0,J.black,{seg:20,c:4})},.42)}),e.span(292,476,872,954,-1494,-1296,Lf,6),e.sign("Z",96,38,356,916,-1295.2,(f,u,d)=>{f.fillStyle="#0d2a1a",f.fillRect(0,0,u,d),f.fillStyle="#59f08a",f.font=`700 ${d*.7}px ${me}`,f.textAlign="center",f.textBaseline="middle",f.fillText("350\xB0C",u/2,d*.54)},{px:2,glow:.3}),e.cyl(11,10,440,914,-1297,J.black,{axis:"z",seg:20,c:2});for(let f of[424,440,456])e.cyl(3,3,f,888,-1297,J.ledAmber,{axis:"z",seg:10});e.box(60,14,74,470,877,-1172,Lf,4),e.torus(21,3,470,920,-1160,J.chrome,{seg:24,sides:8,axis:"z"}),e.cyl(3,40,470,880,-1160,J.chrome,{seg:8}),e.at(470,920,-1160,f=>{f.lathe([[0,-54],[2.4,-50],[4.5,-20],[9,-16],[11,12],[8,74],[0,78]],0,0,0,J.chrome,{seg:16}),f.cyl(11,62,0,14,0,J.black,{seg:16,c:3})},1.1),e.tube([[470,956,-1090],[470,928,-1040],[380,876,-1040],[352,876,-1180],[352,892,-1294]],4,J.black,{b:[0,24,26,30],seg:8,arc:5})}),t.group("spare",e=>{e.span(-4790,-3920,84,108,-1470,-885,Ii,2),e.span(-4766,-3944,104,110,-1446,-909,xa,1);for(let f of[-4750,-3960])for(let u of[-1430,-925]){e.cyl(29,22,f-11,29,u,J.black,{axis:"x",seg:20,c:4}),e.box(30,6,34,f,72,u,J.black,2),e.cyl(9,20,f,70,u,J.black,{seg:12});for(let d of[-1,1])e.box(3,46,22,f+d*14,50,u,J.black,1)}for(let f of[-4772,-3938])e.span(f-17,f+17,106,1104,-921,-887,Ii,4),e.span(f-13,f+13,806,834,-1372,-915,Ii,3);let a=-4766,l=-3924,c=28,h=(l-a)/c;e.span(a,l,832,944,-1372,-930,$m,2);for(let f=0;f<c;f++){let u=a+(f+.5)*h;e.span(u-h/2+2,u+h/2-2,940,972-(f%7===3?8:0),-1392,-918,f%9===4?J.slate:$m,2.5),e.box(h-8,15,20,u,962,-912,J.black,2)}e.span(-4786,-3924,974,1002,-1010,-972,xa,3);for(let f of[-4772,-3938])e.box(40,30,40,f,1118,-904,J.black,5);e.cyl(9,840,-4775,268,-1160,J.chrome,{axis:"x",seg:14});for(let f of[-4772,-3938])e.span(f-6,f+6,254,282,-1160,-905,Ii,1);for(let f=0;f<11;f++){let u=-4764+f*73;for(let d of[0,34])e.lathe([[14,0],[104,0],[106,1.4],[104,3],[14,3]],u+d,268,-1160,f%4===2?wM:bM,{axis:"x",seg:40});e.cyl(74-f%3*9,31,u+3,268,-1160,EM,{axis:"x",seg:32})}})}window.__CANTUS_NATIVE_BRAND=!0;var Q=i=>document.getElementById(i),fi=Q("view"),t0=Q("stage-wrap"),Km=Q("ce-drawer"),co=Q("part-callout"),Je={all:{at:[-3180,860,40],az:-24,el:22,dist:14200},1:{at:[-6259,1020,80],az:-22,el:24,dist:3400},2:{at:[-4510,960,320],az:-18,el:24,dist:3e3},3:{at:[-4510,1220,20],az:-24,el:22,dist:3300},4:{at:[-4185,960,240],az:-28,el:26,dist:1900},5:{at:[-1900,1020,40],az:-16,el:20,dist:4600},6:{at:[0,1050,40],az:-22,el:24,dist:2800},7:{at:[-7250,960,40],az:-26,el:22,dist:3400},8:{at:[790,960,40],az:24,el:22,dist:3400}},oh={printer:{name:"S1 120 \xB5m \u6FC0\u5149\u94A2\u7F51\u5370\u5237\u673A",min:[-6787,100,-604],max:[-5731,1682,620],cam:Je[1]},feeders:{name:"S2 25 \u6599\u9053\u7535\u52A8\u4F9B\u6599\u53F0\u8F66",min:[-4830,60,340],max:[-4190,1010,740],cam:Je[2]},placer:{name:"S3 6 \u5438\u5634\u9AD8\u901F\u9F99\u95E8\u8D34\u7247\u673A",min:[-5290,100,-721],max:[-3730,1600,629],cam:Je[3]},camera:{name:"S4 \u98DE\u62CD\u5BF9\u4F4D\u5143\u4EF6\u76F8\u673A",min:[-4245,875,190],max:[-4120,985,300],cam:Je[4]},oven:{name:"S5 8 \u6E29\u533A\u6C2E\u6C14\u70ED\u98CE\u56DE\u6D41\u710A\u7089",min:[-3301,104,-586],max:[-503,1545,570],cam:Je[5]},aoi:{name:"S6 5 \u76F8\u673A 12 \u89C6\u573A\u8FDC\u5FC3 AOI",min:[-400,95,-550],max:[400,1620,550],cam:Je[6]}};function AM(i,t){if(!t)return[0,0,0,1];let e=t;return i.includes("hood")?[0,720*e,-140*e,1]:i.includes("head")?[0,420*e,180*e,1]:i.includes("gantry")?[0,340*e,-80*e,1]:i.includes("feeder")?[0,80*e,580*e,1]:i.includes("screen")?[0,180*e,360*e,1]:i.includes("inside")?[0,380*e,160*e,1]:i.includes("frame")?[0,180*e,0,1]:i.includes("loader")?[-480*e,60*e,0,1]:i.includes("unloader")?[480*e,60*e,0,1]:i.includes("props")?[0,90*e,-320*e,1]:[0,0,0,1]}var I={v:8.1,play:!0,mode:"orbit",explodePct:0,sectionAxis:"z",sectionPct:58,sectionActive:!1,hoodCutaway:!0,avatar:!1,bvhProxy:!1,cloud:"none",cncVis:!1,asmStations:8,selectedPart:null,wholePose:{tx:0,ty:0,tz:0,rx:0,ry:0},params:{beam_height_mm:122,belt_speed_m_min:1.05,z7_setpoint_c:270,stencil_thick_um:120,squeegee_force_n:62},joints:{gantryZ:null,headX:null,squeegeeZ:null,aoiX:null},kpi:{cph:14.4,peakBga:243.3,tal:46.5,tipUm:16.5,sf:181.4,f1:230.1,teQfp:89.8,aoiPass:!0,reflowPass:!0},live:!1,simBundle:null,mfgBundle:null,skelData:null},lo,Ie,ce,ui,he,$n,ts,Nn,Di,Li,es,di,As,ah=[],jm=[],Uf=null,_a=1,va=1,be=!0,Nf=0;function rh(i){i=It(i,0,1);let t=It(1.5-Math.abs(4*i-3),0,1),e=It(1.5-Math.abs(4*i-2),0,1),n=It(1.5-Math.abs(4*i-1),0,1);return new Kt(t,e,n)}function Ts(i,t,e,n){if(!i||!i.length)return 0;let s=[...i].sort((r,o)=>r[t]-o[t]);if(n<=s[0][t])return s[0][e];if(n>=s[s.length-1][t])return s[s.length-1][e];for(let r=1;r<s.length;r++)if(n<=s[r][t]){let o=(n-s[r-1][t])/Math.max(s[r][t]-s[r-1][t],1e-9);return pe(s[r-1][e],s[r][e],o)}return s[s.length-1][e]}function ya(){let i=I.simBundle,t=I.params;if(!i)return;let e=i.gantry.height_sweep,n=Ts(e,"beam_height_mm","tip_deflection_um",t.beam_height_mm),s=Ts(e,"beam_height_mm","estop_sf",t.beam_height_mm),r=Ts(e,"beam_height_mm","f1_hz",t.beam_height_mm),o=12.582*(t.beam_height_mm/122),a=i.reflow.belt_sweep,l=i.reflow.z7_sweep,c=Ts(a,"belt_speed_m_min","peak_bga_c",t.belt_speed_m_min),h=Ts(a,"belt_speed_m_min","tal_217c_bga_s",t.belt_speed_m_min),f=Ts(l,"z7_setpoint_c","peak_bga_c",t.z7_setpoint_c)-i.headline.reflow_peak_bga_c,u=Ts(l,"z7_setpoint_c","tal_217c_bga_s",t.z7_setpoint_c)-i.headline.reflow_tal_s,d=c+f,g=Math.max(0,h+u),x=d>=240&&d<=248.5&&g>=30&&g<=90,m=i.solder_aoi.solder_sweep,p=Ts(m,"stencil_um","te_qfp64_pct",t.stencil_thick_um),v=1-Math.abs(t.squeegee_force_n-62)*.0012,y=It(p*v,70,99);if(I.kpi={cph:+(14.4*It(t.beam_height_mm/122,.9,1.05)).toFixed(1),peakBga:+d.toFixed(1),tal:+g.toFixed(1),tipUm:+n.toFixed(1),sf:+s.toFixed(1),f1:+r.toFixed(1),beamMass:+o.toFixed(2),teQfp:+y.toFixed(1),reflowPass:x,gantryPass:n<=25&&s>=2.5&&r>=100,tePass:y>=88,aoiPass:!0},ce?.handles?.placerBeam){let b=t.beam_height_mm/122;ce.handles.placerBeam.g.scale.y=b,ce.handles.placerBeam.g.position.y=(1-b)*1342}Q("kpi-cph").textContent=`${I.kpi.cph.toFixed(1)} kcph`,Q("kpi-peak").textContent=`${I.kpi.peakBga.toFixed(1)} \xB0C`,Q("kpi-peak").style.color=x?"var(--ce-ok)":"var(--ce-warn)",Q("kpi-aoi").textContent=`100% \xB7 ${i.headline.bvh_clashes} \u7A7F\u6A21`,Q("pm-gantry").innerHTML=`${I.kpi.beamMass.toFixed(2)} kg \xB7 <span class="${I.kpi.gantryPass?"ce-badge-ok":"ce-badge-danger"}">${I.kpi.tipUm} \xB5m</span>`,Q("pm-sf").innerHTML=`${I.kpi.sf} \xB7 ${I.kpi.f1} Hz`,Q("pm-reflow").innerHTML=`<span class="${x?"ce-badge-ok":"ce-badge-warn"}">${I.kpi.peakBga} \xB0C \xB7 ${I.kpi.tal} s</span>`,Q("pm-te").innerHTML=`<span class="${I.kpi.tePass?"ce-badge-ok":"ce-badge-warn"}">${I.kpi.teQfp}% \xB7 ${I.kpi.tePass?"PASS":"WARN"}</span>`;let _=Q("sim-alarm");if(x&&I.kpi.gantryPass&&I.kpi.tePass)_.style.color="var(--ce-ok)",_.textContent=`\u2713 \u5168\u95E8\u9650\u901A\u8FC7\uFF1ABGA ${I.kpi.peakBga}\xB0C / TAL ${I.kpi.tal}s \xB7 \u6320\u5EA6 ${I.kpi.tipUm}\xB5m \xB7 SF ${I.kpi.sf}`;else{let b=[];x||b.push(`\u56DE\u6D41\u7A97\u53E3\u544A\u8B66 (${I.kpi.peakBga}\xB0C / TAL ${I.kpi.tal}s)`),I.kpi.gantryPass||b.push(`\u9F99\u95E8\u6320\u5EA6\u8D85 25\xB5m (${I.kpi.tipUm}\xB5m)`),I.kpi.tePass||b.push(`\u94A2\u7F51\u8F6C\u79FB\u7387\u504F\u4F4E (${I.kpi.teQfp}%)`),_.style.color="var(--ce-warn)",_.textContent="\u26A0 "+b.join(" \xB7 ")}CM(),PM(),be=!0}function CM(){let i=Q("svg-reflow"),t=I.simBundle;if(!i||!t)return;let e=t.reflow.iter1.history,n=t.reflow.iter2.history,s=310,r=135,o=28,a=300,l=12,c=114,h=Math.max(n.t_s[n.t_s.length-1],160),f=y=>o+y/h*(a-o),u=y=>c-(y-20)/260*(c-l),d=(y,_,b=1,M=1)=>y.map((A,P)=>`${f(A*M).toFixed(1)},${u(25+(_[P]-25)*b).toFixed(1)}`).join(" "),g=1.05/I.params.belt_speed_m_min,x=(I.kpi.peakBga-25)/Math.max(t.headline.reflow_peak_bga_c-25,1),m=u(217).toFixed(1),p=u(240).toFixed(1),v=u(248).toFixed(1);i.innerHTML=`
    <rect x="${o}" y="${v}" width="${a-o}" height="${(u(240)-u(248)).toFixed(1)}" fill="rgba(34,197,94,0.16)"/>
    <line x1="${o}" y1="${m}" x2="${a}" y2="${m}" stroke="#f59e0b" stroke-width="0.9" stroke-dasharray="3,2"/>
    <text x="${o+3}" y="${(+m-3).toFixed(1)}" fill="#f59e0b" font-size="8" font-family="monospace">SAC305 217\xB0C</text>
    <polyline fill="none" stroke="#ef4444" stroke-width="1.2" stroke-dasharray="3,2" points="${d(e.t_s,e.t_bga_c)}"/>
    <polyline fill="none" stroke="#38bdf8" stroke-width="1.3" opacity="0.6" points="${d(n.t_s,n.t_bga_c)}"/>
    <polyline fill="none" stroke="#0fb59b" stroke-width="2.1" points="${d(n.t_s,n.t_bga_c,x,g)}"/>
    <text x="${o}" y="${r-4}" fill="#8ea59f" font-size="8" font-family="monospace">0s</text>
    <text x="${a-24}" y="${r-4}" fill="#8ea59f" font-size="8" font-family="monospace">${Math.round(h)}s</text>
    <text x="3" y="${u(240)+3}" fill="#8ea59f" font-size="8" font-family="monospace">240</text>
    <text x="3" y="${u(120)+3}" fill="#8ea59f" font-size="8" font-family="monospace">120</text>
    <text x="${a-120}" y="11" fill="#0fb59b" font-size="8.2" font-family="sans-serif">\u2501 \u5F53\u524D ${I.kpi.peakBga}\xB0C</text>
    <text x="${a-52}" y="11" fill="#ef4444" font-size="8.2" font-family="sans-serif">\u2504 Iter1</text>
  `}function ao(i){return i.traverse(t=>{t.userData.overlay=!0,t.userData.noShadow=!0,t.raycast=()=>{}}),i}function RM(){ts=new Oe,ts.name="cantus_overlays",$n.add(ts),Nn=new Oe,Nn.visible=!1;let i=new ti({color:1029531,transparent:!0,opacity:.95}),t=new In({color:6220500}),e=new Dr(26,12,10),n=I.skelData;if(n){for(let M of n.bones){let A=new Ae().setFromPoints([new N(...M.from),new N(...M.to)]),P=new fs(A,i);P.userData.boneLabel=M.label,Nn.add(P)}for(let M of n.joints){let A=new ve(e,t);A.position.set(...M.origin_mm),A.userData.jointId=M.id,Nn.add(A);let[P,w,E]=M.axis,D=new Ae().setFromPoints([new N(...M.origin_mm),new N(M.origin_mm[0]+P*140,M.origin_mm[1]+w*140,M.origin_mm[2]+E*140)]);Nn.add(new fs(D,new ti({color:16096779})))}}ts.add(ao(Nn)),Di=new Oe,Di.visible=!1;let s=new ti({color:3718648,transparent:!0,opacity:.65});if(n)for(let M of n.static_proxies){let[A,P,w,E,D,O]=M.aabb,z=new zs(new zn(E-A,D-P,O-w)),G=new Bs(z,s);G.position.set((A+E)/2,(P+D)/2,(w+O)/2),Di.add(G)}ts.add(ao(Di)),Li=new Oe;let r=new Oe;r.name="cloud_thermal",r.visible=!1,ah=[];let o=I.simBundle?.reflow?.iter2?.gas_x_m||[],a=I.simBundle?.reflow?.iter2?.gas_t_c||[],l=32;for(let M=0;M<l;M++){let A=(M+.5)/l,P=-3196+A*2600,w=Math.min(a.length-1,Math.floor(A*a.length)),E=a[w]??180,D=It((E-45)/230,0,1),O=new In({color:rh(D),transparent:!0,opacity:.42,side:Pe,depthWrite:!1}),z=new ve(new zn(78,120,440),O);z.position.set(P,975,-10),z.userData.baseT=E,r.add(z),ah.push(z)}Li.add(r);let c=new Oe;c.name="cloud_fea",c.visible=!1;let h=I.simBundle?.gantry?.iter2?.beam_profile||[];jm=[];let f=Math.max(12,h.length);for(let M=0;M<f;M++){let A=h[M]||{x_mm:-720+(M+.5)*(1440/f),vm_mpa:.5},P=It(A.vm_mpa/1.55,0,1),w=new In({color:rh(P),transparent:!0,opacity:.72,depthWrite:!1}),E=new ve(new zn(1440/f-2,128,118),w);E.position.set(-4520+A.x_mm,1342,-127),c.add(E),jm.push(E)}Li.add(c);let u=new Oe;u.name="cloud_warpage",u.visible=!1;let d=new Vs(240,160,24,16);d.rotateX(-Math.PI/2);let g=d.attributes.position,x=new Float32Array(g.count*3);for(let M=0;M<g.count;M++){let A=g.getX(M)/120,P=g.getZ(M)/80,w=18.2*(1-P*P)*(.65+.35*Math.cos(A*Math.PI*.5));g.setY(M,w);let E=rh(It(w/18.5,0,1));x[M*3]=E.r,x[M*3+1]=E.g,x[M*3+2]=E.b}d.setAttribute("color",new De(x,3)),Uf=new ve(d,new In({vertexColors:!0,side:Pe,transparent:!0,opacity:.82})),Uf.position.set(0,962,0),u.add(Uf),Li.add(u);let m=new Oe;m.name="cloud_aoi",m.visible=!1;let p=new In({color:1029531,transparent:!0,opacity:.22,side:Pe,depthWrite:!1,blending:zo}),v=new ve(new Ir(92,230,4,1,!0),p);v.position.set(0,1065,0),v.rotation.y=Math.PI/4,m.add(v);for(let[M,A]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let P=new ve(new Ir(46,210,16,1,!0),new In({color:3718648,transparent:!0,opacity:.18,side:Pe,depthWrite:!1}));P.position.set(M*48,1070,A*48),P.rotation.set(A*.45,0,-M*.45),m.add(P)}Li.add(m),ts.add(ao(Li)),es=new Oe,es.visible=!1;let y=[];for(let M=0;M<9;M++){let A=-164+M*10,P=M%2===0?-5240:-3800,w=M%2===0?-3800:-5240;y.push(new N(P,1418,A),new N(w,1418,A))}es.add(new fs(new Ae().setFromPoints(y),new ti({color:2278750})));let _=new Dr(6,8,8),b=new In({color:16096779});for(let M=0;M<24;M++){let A=new ve(_,b);A.position.set(-5200+M*60,1408,-80),es.add(A)}ts.add(ao(es)),di=new Bs(new zs(new zn(1,1,1)),new ti({color:1029531,transparent:!0,opacity:.85})),di.visible=!1,ts.add(ao(di)),As=new Bs(new zs(new zn(1,1,1)),new ti({color:1029531})),As.visible=!1,ts.add(ao(As))}function PM(){if(!ah.length)return;let i=I.params.z7_setpoint_c/270;for(let t of ah){let e=(t.userData.baseT||180)*i;t.material.color.copy(rh(It((e-45)/230,0,1)))}}function uo(){if(!Ie)return;if(!I.sectionActive||I.sectionAxis==="hood"){Ie.u.uClip.value.set(0,0,0,0),di.visible=!1,Ie.solid.side=0,be=!0;return}let i=I.sectionPct/100;if(Ie.solid.side=Pe,I.sectionAxis==="z"){let t=pe(-700,750,i);Ie.u.uClip.value.set(0,0,1,-t),di.scale.set(9200,1850,2),di.position.set(-3100,925,t)}else if(I.sectionAxis==="x"){let t=pe(-7600,1300,i);Ie.u.uClip.value.set(1,0,0,-t),di.scale.set(2,1850,1800),di.position.set(t,925,0)}else{let t=pe(150,1700,i);Ie.u.uClip.value.set(0,1,0,-t),di.scale.set(9200,2,1800),di.position.set(-3100,t,0)}di.visible=!0,be=!0}function Bf(i){I.cloud=i,Li&&Li.children.forEach(n=>{n.visible=n.name==="cloud_"+i}),document.querySelectorAll("[data-cloud]").forEach(n=>n.classList.toggle("active",n.dataset.cloud===i));let t=Q("cloud-legend"),e={thermal:["\u56DE\u6D41\u710A\u70ED\u98CE\u6E29\u573A (\xB0C \xB7 OpenFOAM)","linear-gradient(90deg,#1d4ed8,#06b6d4,#22c55e,#f59e0b,#ef4444)","48\xB0C","160\xB0C",`${I.params.z7_setpoint_c}\xB0C`],fea:["\u9F99\u95E8\u52A8\u6001\u5E94\u529B (MPa \xB7 CalculiX C3D10)","linear-gradient(90deg,#1d4ed8,#06b6d4,#22c55e,#f59e0b,#ef4444)","0.0","0.76","1.52 MPa"],warpage:["PCB \u710A\u540E\u70ED\u7FD8\u66F2 40\xD7 (mm \xB7 C3D20R)","linear-gradient(90deg,#1d4ed8,#06b6d4,#22c55e,#f59e0b,#ef4444)","0.00","0.11","0.23 mm"],aoi:["AOI 5 \u76F8\u673A\u8FDC\u5FC3\u666F\u6DF1 (f/8 \xB7 2.6 mm)","linear-gradient(90deg,#0fb59b,#38bdf8)","FOV 65mm","MTF 0.45","DOF 2.6mm"]};if(e[i]){let[n,s,r,o,a]=e[i];Q("cl-title").textContent=n,Q("cl-grad").style.background=s,Q("cl-min").textContent=r,Q("cl-mid").textContent=o,Q("cl-max").textContent=a,t.classList.add("show")}else t.classList.remove("show");be=!0}function zf(i,t=!0){if(I.selectedPart=i,document.querySelectorAll("[data-part]").forEach(c=>c.classList.toggle("active",c.dataset.part===i)),!i||!oh[i]){As&&(As.visible=!1),co.style.display="none",be=!0;return}let e=oh[i],[n,s,r]=e.min,[o,a,l]=e.max;As.scale.set(o-n+24,a-s+24,l-r+24),As.position.set((n+o)/2,(s+a)/2,(r+l)/2),As.visible=!0,co.textContent=e.name,co.style.display="block",t&&he&&he.go("station",e.cam,1),be=!0}function Cs(i){if(["orbit","whole6dof","partdrag","explode","section","avatar"].includes(i)){if(i==="avatar"){I.avatar=!I.avatar,Nn&&(Nn.visible=I.avatar),Q("btn-skel-toggle").textContent=`\u9AA8\u67B6\u7EBF\u67B6 ${I.avatar?"\u5F00":"\u5173"}`,Q("btn-skel-toggle").classList.toggle("active",I.avatar),document.querySelector('[data-mode="avatar"]').classList.toggle("active",I.avatar),document.querySelector('[data-mode="avatar"]').setAttribute("aria-pressed",String(I.avatar)),be=!0;return}I.mode=i,document.querySelectorAll('.ce-mode-btn:not([data-mode="avatar"])').forEach(t=>{let e=t.dataset.mode===i;t.classList.toggle("active",e),t.setAttribute("aria-pressed",String(e))}),Q("sub-explode").classList.toggle("show",i==="explode"),Q("sub-section").classList.toggle("show",i==="section"),fi.classList.toggle("drag-mode",i==="partdrag"||i==="whole6dof"),i==="section"?(I.sectionActive=!0,uo()):i==="orbit"&&I.sectionActive&&I.sectionAxis==="hood"&&uo(),be=!0}}function kf(i){I.explodePct=It(Math.round(i),0,100),Q("sl-explode").value=String(I.explodePct),Q("val-explode").textContent=`${I.explodePct}%`,be=!0}function Qm(i){Q("nl-receipt-txt").textContent=i,Q("nl-receipt").classList.add("show")}function Vf(){I.play=!0,I.v=8.1,I.mode="orbit",I.explodePct=0,I.sectionActive=!1,I.sectionAxis="z",I.sectionPct=58,I.hoodCutaway=!0,I.avatar=!1,I.bvhProxy=!1,I.cncVis=!1,I.asmStations=8,I.wholePose={tx:0,ty:0,tz:0,rx:0,ry:0},I.joints={gantryZ:null,headX:null,squeegeeZ:null,aoiX:null},I.params={beam_height_mm:122,belt_speed_m_min:1.05,z7_setpoint_c:270,stencil_thick_um:120,squeegee_force_n:62},ce&&(ce.override={}),$n&&($n.position.set(0,0,0),$n.rotation.set(0,0,0)),Nn&&(Nn.visible=!1),Di&&(Di.visible=!1),es&&(es.visible=!1),Bf("none"),zf(null,!1),kf(0),uo(),Cs("orbit"),document.querySelector('[data-mode="avatar"]').classList.remove("active"),document.querySelector('[data-mode="avatar"]').setAttribute("aria-pressed","false"),Q("btn-skel-toggle").textContent="\u9AA8\u67B6\u7EBF\u67B6 \u5173",Q("btn-skel-toggle").classList.remove("active"),Q("btn-bvh-toggle").textContent="BVH \u5305\u7EDC \u5173",Q("btn-bvh-toggle").classList.remove("active"),Q("btn-cnc-vis").textContent="\u9F99\u95E8 CNC \u5200\u8DEF \u5173",Q("btn-cnc-vis").classList.remove("active"),Q("btn-play").textContent="\u6682\u505C",Q("btn-play").classList.add("active"),Q("sl-asm").value="8",Q("v-asm").textContent="8 / 8 \u5DE5\u4F4D",Ma(),Sa(),ya(),he&&he.go("all",Je.all,.9),be=!0}function Ma(){Q("p-bh").value=String(I.params.beam_height_mm),Q("pv-bh").textContent=`${I.params.beam_height_mm} mm`,Q("p-bs").value=String(I.params.belt_speed_m_min),Q("pv-bs").textContent=`${I.params.belt_speed_m_min.toFixed(2)} m/min`,Q("p-z7").value=String(I.params.z7_setpoint_c),Q("pv-z7").textContent=`${I.params.z7_setpoint_c} \xB0C`,Q("p-st").value=String(I.params.stencil_thick_um),Q("pv-st").textContent=`${I.params.stencil_thick_um} \xB5m`,Q("p-sf").value=String(I.params.squeegee_force_n),Q("pv-sf").textContent=`${I.params.squeegee_force_n} N`}function Sa(){Q("v-j-gz").textContent=I.joints.gantryZ===null?"\u81EA\u52A8\u5FAA\u73AF":`${Math.round(I.joints.gantryZ)} mm`,Q("v-j-hx").textContent=I.joints.headX===null?"\u81EA\u52A8\u5FAA\u73AF":`${Math.round(I.joints.headX)} mm`,Q("v-j-sq").textContent=I.joints.squeegeeZ===null?"\u81EA\u52A8\u5FAA\u73AF":`${Math.round(I.joints.squeegeeZ)} mm`,Q("v-j-ax").textContent=I.joints.aoiX===null?"\u81EA\u52A8\u5FAA\u73AF":`${Math.round(I.joints.aoiX)} mm`,I.joints.gantryZ!==null&&(Q("j-gz").value=String(Math.round(I.joints.gantryZ))),I.joints.headX!==null&&(Q("j-hx").value=String(Math.round(I.joints.headX))),I.joints.squeegeeZ!==null&&(Q("j-sq").value=String(Math.round(I.joints.squeegeeZ))),I.joints.aoiX!==null&&(Q("j-ax").value=String(Math.round(I.joints.aoiX)))}function Yn(i={}){if(i.reset)return Vf(),ho();if(i.mode&&Cs(i.mode),typeof i.explode=="number"&&(Cs("explode"),kf(i.explode)),i.section&&(I.sectionActive=!0,i.section.axis&&(I.sectionAxis=i.section.axis),typeof i.section.pct=="number"&&(I.sectionPct=It(i.section.pct,0,100)),Q("sl-sec").value=String(I.sectionPct),Q("val-sec").textContent=`${I.sectionPct}%`,document.querySelectorAll(".ce-axis-btn").forEach(t=>t.classList.toggle("active",t.dataset.axis===I.sectionAxis)),Cs("section"),uo()),i.cloud&&Bf(i.cloud),typeof i.avatar=="boolean"&&i.avatar!==I.avatar&&Cs("avatar"),typeof i.bvhProxy=="boolean"&&(I.bvhProxy=i.bvhProxy,Di&&(Di.visible=I.bvhProxy),Q("btn-bvh-toggle").textContent=`BVH \u5305\u7EDC ${I.bvhProxy?"\u5F00":"\u5173"}`,Q("btn-bvh-toggle").classList.toggle("active",I.bvhProxy)),i.params&&(Object.assign(I.params,i.params),Ma(),ya()),i.joint){ce.override=ce.override||{};for(let[t,e]of Object.entries(i.joint))I.joints[t]=e,ce.override[t]=e;Sa()}return i.camera&&Je[i.camera]&&he&&he.go("station",Je[i.camera],.85),typeof i.t=="number"&&(I.v=bi(i.t,Yr)),be=!0,ho()}function Ff(i){let t=String(i||"").trim();if(!t)return{ok:!1,action:"empty",summary:"\u8BF7\u8F93\u5165\u4E2D\u6587\u5DE5\u7A0B\u6307\u4EE4",state:ho()};if(/复原|重置|恢复默认|还原/.test(t)){Vf();let r="\u5DF2\u4E00\u952E\u590D\u539F 8 \u5DE5\u4F4D\u9ED8\u8BA4\u89C6\u89D2\u3001Iter 2 \u4F18\u5316\u53C2\u6570\u4E0E\u95ED\u73AF\u81EA\u52A8\u8282\u62CD";return Qm(r),{ok:!0,action:"reset",summary:r,state:ho()}}let e=!1,n=[];if(/回流|温场|243|热风|云图.*热|CFD/i.test(t)&&(/剖开|剖切/.test(t)?(Yn({section:{axis:"z",pct:55},cloud:"thermal",camera:5}),n.push("Z \u5411\u5256\u5F00\u56DE\u6D41\u710A\u7089\u5E76\u53E0\u52A0 OpenFOAM 243.3\xB0C \u70ED\u98CE\u6E29\u573A\u4E91\u56FE")):(Yn({cloud:"thermal",camera:5}),n.push("\u5F00\u542F\u56DE\u6D41\u710A\u7089 OpenFOAM \u70ED\u98CE\u6E29\u573A\u4E91\u56FE")),e=!0),/爆炸|拆解|展开/.test(t)){let r=t.match(/(\d+(?:\.\d+)?)\s*%/),o=r?It(parseFloat(r[1]),0,100):65;Yn({explode:o,camera:/供料|贴片|龙门/.test(t)?3:"all"}),n.push(`\u5C55\u5F00 8 \u5DE5\u4F4D\u4E0E\u8D34\u7247\u9F99\u95E8/\u4F9B\u6599\u5668\u7206\u70B8\u62C6\u89E3\u81F3 ${o}%`),e=!0}if(/应力|FEA|龙门.*云图|挠度/i.test(t)&&(Yn({cloud:"fea",camera:3}),n.push(`\u5207\u6362 CalculiX C3D10 \u9F99\u95E8\u52A8\u6001\u5E94\u529B\u4E91\u56FE\uFF08\u5CF0\u503C 1.52 MPa \xB7 SF ${I.kpi.sf}\uFF09`),e=!0),/翘曲|变形|warpage/i.test(t)&&(Yn({cloud:"warpage",camera:6}),n.push("\u5207\u6362 CalculiX C3D20R \u76EE\u6807\u677F\u710A\u540E\u70ED\u7FD8\u66F2 40\xD7 \u653E\u5927\u4E91\u56FE\uFF080.228 mm / 0.079%\uFF09"),e=!0),/AOI|光学|景深|MTF/i.test(t)&&(Yn({cloud:"aoi",camera:6}),n.push("\u5F00\u542F 5 \u76F8\u673A 12 \u89C6\u573A\u8FDC\u5FC3 AOI \u5149\u5B66\u666F\u6DF1\u5149\u9525\uFF08MTF 0.453 \xB7 DOF 2.60 mm\uFF09"),e=!0),/骨架|Avatar|干涉|碰撞/i.test(t)&&(Yn({avatar:!0,bvhProxy:!0,t:8.5,camera:3}),n.push("\u5F00\u542F 18-DoF \u901A\u7528\u9AA8\u67B6 Avatar \u4E0E BVH \u78B0\u649E\u5305\u7EDC\uFF08702 \u5E27\u5B9E\u6D4B 0 \u7A7F\u6A21\uFF09"),e=!0),/炉带|带速|速度/.test(t)){let r=t.match(/(\d+(?:\.\d+)?)/);if(r){let o=It(parseFloat(r[1]),.95,1.93);Yn({params:{belt_speed_m_min:o},cloud:"thermal",camera:5}),n.push(`\u7089\u5E26\u901F\u5EA6\u8C03\u81F3 ${o.toFixed(2)} m/min\uFF0COpenFOAM \u5B9E\u65F6\u91CD\u7B97 BGA \u5CF0\u6E29 ${I.kpi.peakBga}\xB0C \xB7 TAL ${I.kpi.tal}s`),e=!0}}if(/横梁.*高度|截面高度/.test(t)){let r=t.match(/(\d+(?:\.\d+)?)/);if(r){let o=It(Math.round(parseFloat(r[1])),84,140);Yn({params:{beam_height_mm:o},cloud:"fea",camera:3}),n.push(`\u9F99\u95E8\u6A2A\u6881\u622A\u9762\u9AD8\u5EA6\u66F4\u65B0\u4E3A ${o} mm\uFF0C\u6320\u5EA6\u91CD\u7B97 ${I.kpi.tipUm} \xB5m \xB7 f1 ${I.kpi.f1} Hz`),e=!0}}if(/贴片头|吸嘴.*移|移动/.test(t)){let r=t.match(/(\d+(?:\.\d+)?)/),o=(r?parseFloat(r[1]):120)*(/左/.test(t)?-1:1),a=I.joints.headX??-4510,l=It(a+o,-5080,-3940);Yn({mode:"partdrag",joint:{headX:l},camera:3}),n.push(`\u8D34\u7247\u5934 X \u8F74\u76F8\u5BF9\u589E\u91CF ${o>0?"+":""}${o} mm \u2192 ${Math.round(l)} mm`),e=!0}if(!e&&/剖切|剖面|切开/.test(t)){let r=/X|横/.test(t)?"x":/Y|水平|顶/.test(t)?"y":"z";Yn({section:{axis:r,pct:55}}),n.push(`\u5F00\u542F\u5B9E\u65F6 ${r.toUpperCase()} \u5411\u5256\u5207\u5E73\u9762`),e=!0}let s=e?n.join("\uFF1B"):`\u672A\u8BC6\u522B\u6307\u4EE4\u201C${t}\u201D\uFF0C\u8BD5\u8BD5\u201C\u5256\u5F00\u56DE\u6D41\u710A\u7089\u67E5\u770B 243 \u5EA6\u70ED\u98CE\u6E29\u573A\u4E91\u56FE\u201D\u6216\u201C\u7206\u70B8 65%\u201D`;return Qm(s),{ok:e,action:e?"executed":"unmatched",summary:s,state:ho()}}function ho(){return{slug:"tessel-20",track:"E6",live:I.live,nativeBrand:!!window.__CANTUS_NATIVE_BRAND,mode:I.mode,explodePct:I.explodePct,section:{active:I.sectionActive,axis:I.sectionAxis,pct:I.sectionPct},avatar:I.avatar,bvhProxy:I.bvhProxy,cloud:I.cloud,cncVis:I.cncVis,selectedPart:I.selectedPart,wholePose:{...I.wholePose},joints:{...I.joints},params:{...I.params},kpi:{...I.kpi},camera:he?{...he.now,at:[...he.now.at]}:null}}var ze=null;function IM(){fi.addEventListener("pointerdown",t=>{if(I.mode!=="partdrag"&&I.mode!=="whole6dof")return;if(t.stopImmediatePropagation(),fi.setPointerCapture?.(t.pointerId),fi.classList.add("held"),I.mode==="whole6dof"){ze={type:"whole",x0:t.clientX,y0:t.clientY,p0:{...I.wholePose},pan:t.button===2||t.shiftKey};return}let e=fi.getBoundingClientRect(),n=(t.clientX-e.left)/e.width*2-1,s=-((t.clientY-e.top)/e.height)*2+1,r=[{key:"placer",pos:new N(I.joints.headX??-4510,1280,I.joints.gantryZ??0)},{key:"printer",pos:new N(-6259,1180,I.joints.squeegeeZ??-110)},{key:"aoi",pos:new N(I.joints.aoiX??0,1260,0)}],o=r[0],a=1e9;for(let c of r){let h=c.pos.clone().project(ui),f=Math.hypot(h.x-n,h.y-s);f<a&&(a=f,o=c)}zf(o.key,!1);let l=Fu(I.v);ce.override=ce.override||{},o.key==="placer"?(I.joints.headX===null&&(I.joints.headX=l.placer.x),I.joints.gantryZ===null&&(I.joints.gantryZ=l.placer.z)):o.key==="printer"?I.joints.squeegeeZ===null&&(I.joints.squeegeeZ=-110):o.key==="aoi"&&I.joints.aoiX===null&&(I.joints.aoiX=l.aoi.x),ze={type:"part",part:o.key,x0:t.clientX,y0:t.clientY,j0:{...I.joints}}},!0),fi.addEventListener("pointermove",t=>{if(!ze)return;t.stopImmediatePropagation();let e=t.clientX-ze.x0,n=t.clientY-ze.y0;if(ze.type==="whole"){ze.pan?(I.wholePose.tx=It(ze.p0.tx+e*6,-1800,1800),I.wholePose.ty=It(ze.p0.ty-n*6,-600,1200)):(I.wholePose.ry=It(ze.p0.ry+e*.004,-1.2,1.2),I.wholePose.rx=It(ze.p0.rx+n*.003,-.45,.45)),$n.position.set(I.wholePose.tx,I.wholePose.ty,I.wholePose.tz),$n.rotation.set(I.wholePose.rx,I.wholePose.ry,0),be=!0;return}ze.part==="placer"?(I.joints.headX=It(ze.j0.headX+e*4.5,-5080,-3940),I.joints.gantryZ=It(ze.j0.gantryZ+n*3.5,-420,420),ce.override.headX=I.joints.headX,ce.override.gantryZ=I.joints.gantryZ):ze.part==="printer"?(I.joints.squeegeeZ=It(ze.j0.squeegeeZ+n*1.8,-220,0),ce.override.squeegeeZ=I.joints.squeegeeZ):ze.part==="aoi"&&(I.joints.aoiX=It(ze.j0.aoiX+e*1.6,-160,120),ce.override.aoiX=I.joints.aoiX),Sa(),be=!0},!0);let i=t=>{ze&&(t.stopImmediatePropagation(),ze=null,fi.classList.remove("held"))};fi.addEventListener("pointerup",i,!0),fi.addEventListener("pointercancel",i,!0)}function Of(){let i=t0.getBoundingClientRect();if(_a=Math.max(1,i.width),va=Math.max(1,i.height),Ie){let t=Math.min(window.devicePixelRatio||1,2);lo.setPixelRatio(1),lo.setSize(Math.round(_a*t),Math.round(va*t),!1),Ie.size(lo.domElement.width,lo.domElement.height)}be=!0}function ba(i,t=!1){if(I.play){let c=I.params.belt_speed_m_min/1.05;I.v=bi(I.v+i*It(c,.75,1.5),Yr),Q("sl-loop").value=I.v.toFixed(2),Q("val-loop").textContent=`${I.v.toFixed(1)}s`}let e=he.step(i,I.v);if(!I.play&&!he.moved&&!be&&!t)return;be=!1;let n=Fu(I.v);n.intro={on:!1,tone:1},ce.update(n,i,!I.hoodCutaway);let s=I.explodePct/100;ce.teams.forEach((c,h)=>{let[f,u,d,g]=AM(c,s);Ie.u.uFly.value[h].set(f,u,d,g)}),s>0?(Ie.moving=!0,Ie.fixDirty=!0):Ie.moving&&(Ie.moving=!1,Ie.fixDirty=!0);let r=I.joints.gantryZ!==null?I.joints.gantryZ:n.placer.z,o=I.joints.headX!==null?I.joints.headX:n.placer.x;if(Li){let c=Li.getObjectByName("cloud_fea");c&&(c.position.z=r)}Nn&&Nn.visible&&Nn.children.forEach(c=>{c.userData.jointId==="j_gantry_y"&&(c.position.z=r),c.userData.jointId==="j_head_x"&&c.position.set(o,1227,r)});let a=_a/va,l=Math.tan(11.5*Math.PI/180)*(a<1.2?1.2/a:1);if(ym(ui,e),ui.fov=Math.atan(l)*360/Math.PI,ui.aspect=a,ui.near=20,ui.far=9e4,ui.updateProjectionMatrix(),ui.updateMatrixWorld(),he.half=Math.atan(l),I.selectedPart&&oh[I.selectedPart]&&co.style.display==="block"){let c=oh[I.selectedPart],h=new N((c.min[0]+c.max[0])/2,c.max[1]+90,(c.min[2]+c.max[2])/2).project(ui),f=(h.x*.5+.5)*_a,u=(-h.y*.5+.5)*va+48;co.style.left=`${It(f,80,_a-180)}px`,co.style.top=`${It(u,64,va-100)}px`}Ie.render(ui,{dist:e.dist,at:e.at,edge:0})}function e0(i){requestAnimationFrame(e0);let t=Math.min(.05,Math.max(0,(i-Nf)/1e3));Nf=i,ba(t)}function LM(){let i=I.mfgBundle;if(!i)return;let t=Q("dl-list");t.innerHTML="";for(let n of i.downloads||[]){let s=document.createElement("a");s.className="ce-dl-item",s.href=`./${n.href||n.file}`,s.download=n.filename||n.name||"",s.innerHTML=`
      <div class="ce-dl-meta">
        <div class="ce-dl-title">${n.title||n.label}</div>
        <div class="ce-dl-desc">${n.desc||n.description}</div>
      </div>
      <div class="ce-dl-tag">${n.badge||n.format}<br/>${n.size_human||""}</div>
    `,t.appendChild(s)}Q("bom-tot").textContent=Number(i.bom_total_mass_kg||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});let e=n=>{let s=(n||"").trim().toLowerCase(),r=(i.bom||[]).filter(o=>!s||`${o.station} ${o.part_no} ${o.name} ${o.material}`.toLowerCase().includes(s));Q("bom-body").innerHTML=r.map(o=>`<tr><td>${o.station}</td><td>${o.name}</td><td class="num">${Number(o.total_kg).toFixed(2)}</td></tr>`).join("")};e(""),Q("bom-search").addEventListener("input",n=>e(n.target.value))}function DM(){window.innerWidth<=820&&(Km.classList.add("collapsed"),Q("btn-drawer").setAttribute("aria-expanded","false")),Q("btn-drawer").addEventListener("click",()=>{let n=Km.classList.toggle("collapsed");Q("btn-drawer").setAttribute("aria-expanded",String(!n))}),Q("btn-reset").addEventListener("click",()=>Vf()),document.querySelectorAll(".ce-tab").forEach(n=>{n.addEventListener("click",()=>{document.querySelectorAll(".ce-tab").forEach(s=>{s.classList.toggle("active",s===n),s.setAttribute("aria-selected",String(s===n))}),document.querySelectorAll(".ce-tab-pane").forEach(s=>s.classList.toggle("active",s.dataset.pane===n.dataset.tab))})}),document.querySelectorAll(".ce-mode-btn").forEach(n=>n.addEventListener("click",()=>Cs(n.dataset.mode))),Q("sl-explode").addEventListener("input",n=>kf(parseFloat(n.target.value))),document.querySelectorAll(".ce-axis-btn").forEach(n=>{n.addEventListener("click",()=>{I.sectionAxis=n.dataset.axis,document.querySelectorAll(".ce-axis-btn").forEach(s=>s.classList.toggle("active",s===n)),I.sectionAxis==="hood"&&(I.hoodCutaway=!I.hoodCutaway),I.sectionActive=!0,uo()})}),Q("sl-sec").addEventListener("input",n=>{I.sectionPct=parseFloat(n.target.value),Q("val-sec").textContent=`${Math.round(I.sectionPct)}%`,I.sectionActive=!0,uo()}),Q("nl-form").addEventListener("submit",n=>{n.preventDefault(),Ff(Q("nl-input").value)}),document.querySelectorAll(".ce-chip").forEach(n=>{n.addEventListener("click",()=>{Q("nl-input").value=n.dataset.nl,Ff(n.dataset.nl)})}),Q("nl-receipt-close").addEventListener("click",()=>Q("nl-receipt").classList.remove("show")),Q("btn-play").addEventListener("click",()=>{I.play=!I.play,Q("btn-play").textContent=I.play?"\u6682\u505C":"\u64AD\u653E",Q("btn-play").classList.toggle("active",I.play)}),Q("sl-loop").addEventListener("input",n=>{I.play=!1,Q("btn-play").textContent="\u64AD\u653E",Q("btn-play").classList.remove("active"),I.v=parseFloat(n.target.value),Q("val-loop").textContent=`${I.v.toFixed(1)}s`,be=!0}),document.querySelectorAll("[data-cam]").forEach(n=>{n.addEventListener("click",()=>{let s=Je[n.dataset.cam]||Je.all;he&&he.go("station",s,.85)})});let i=(n,s)=>{Q(n).addEventListener("input",r=>{ce.override=ce.override||{},I.joints[s]=parseFloat(r.target.value),ce.override[s]=I.joints[s],Sa(),be=!0})};i("j-gz","gantryZ"),i("j-hx","headX"),i("j-sq","squeegeeZ"),i("j-ax","aoiX"),Q("btn-j-auto").addEventListener("click",()=>{I.joints={gantryZ:null,headX:null,squeegeeZ:null,aoiX:null},ce&&(ce.override={}),Sa(),be=!0}),Q("btn-skel-toggle").addEventListener("click",()=>Cs("avatar")),Q("btn-bvh-toggle").addEventListener("click",()=>{I.bvhProxy=!I.bvhProxy,Di&&(Di.visible=I.bvhProxy),Q("btn-bvh-toggle").textContent=`BVH \u5305\u7EDC ${I.bvhProxy?"\u5F00":"\u5173"}`,Q("btn-bvh-toggle").classList.toggle("active",I.bvhProxy),be=!0}),document.querySelectorAll("[data-part]").forEach(n=>{n.addEventListener("click",()=>zf(I.selectedPart===n.dataset.part?null:n.dataset.part,!0))});let t=(n,s)=>{Q(n).addEventListener("input",r=>{I.params[s]=parseFloat(r.target.value),Ma(),ya()})};t("p-bh","beam_height_mm"),t("p-bs","belt_speed_m_min"),t("p-z7","z7_setpoint_c"),t("p-st","stencil_thick_um"),t("p-sf","squeegee_force_n"),Q("btn-param-reset").addEventListener("click",()=>{I.params={beam_height_mm:122,belt_speed_m_min:1.05,z7_setpoint_c:270,stencil_thick_um:120,squeegee_force_n:62},Ma(),ya()}),document.querySelectorAll("[data-cloud]").forEach(n=>n.addEventListener("click",()=>Bf(n.dataset.cloud)));let e=["loader","printer","feeders","placer","oven","aoi","unloader","props"];Q("sl-asm").addEventListener("input",n=>{I.asmStations=parseInt(n.target.value,10),Q("v-asm").textContent=`${I.asmStations} / 8 \u5DE5\u4F4D`;let s=new Set(e.slice(0,I.asmStations));if(ce){for(let r of ce.parts){let o=r.name.toLowerCase(),a=e.find(l=>o.includes(l));a&&(r.visible=s.has(a))}Ie.fixDirty=!0,be=!0}}),Q("btn-cnc-vis").addEventListener("click",()=>{I.cncVis=!I.cncVis,es&&(es.visible=I.cncVis),Q("btn-cnc-vis").textContent=`\u9F99\u95E8 CNC \u5200\u8DEF ${I.cncVis?"\u5F00":"\u5173"}`,Q("btn-cnc-vis").classList.toggle("active",I.cncVis),I.cncVis&&he&&he.go("station",Je[3],.8),be=!0})}function UM(i="oven",t=0,e=1){let r={at:i==="printer"?[-6529,490,613]:[-2160,455,567],az:t,el:4,dist:(i==="printer"?920:980)*e};return I.play=!1,he.take(),he.now={...r,at:[...r.at]},he.goal={...r,at:[...r.at]},be=!0,ba(0,!0),r}window.CANTUS_ENG={execNaturalLanguage:Ff,applyControlSignal:Yn,getLiveState:ho,setMode:Cs,focusBrandMacro:UM,setCleanCover(i){document.body.classList.toggle("clean-cover",!!i),Of(),ba(0,!0)},setPose(i){he.take(),he.now={...i,at:[...i.at]},he.goal={...i,at:[...i.at]},be=!0,ba(0,!0)}};async function NM(){let[i,t,e]=await Promise.all([fetch("./data/sim_bundle.json").then(o=>o.json()).catch(()=>null),fetch("./data/mfg_bundle.json").then(o=>o.json()).catch(()=>null),fetch("./data/avatar_skeleton.json").then(o=>o.json()).catch(()=>null)]);I.simBundle=i,I.mfgBundle=t,I.skelData=e,lo=new Mc({canvas:fi,antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),ui=new tn,Ie=new Ac(lo,{low:window.innerWidth<=820}),$n=new Oe,$n.name="tessel20_line_root",Ie.scene.add($n);let n=Ie.scene,s=Object.create(Ie);s.scene=$n,ce=new Uc(s,{half:!1}),ce.look=Ie,ce.override={};let r=[Vu,Xu,Ku,af,yf,Sf,Ef,gf,Pf,Df,Zu];for(let o of r)o(ce);ce.finish(),n.children.includes($n)||n.add($n),he=new Wc(fi,{onHold:()=>{},onKey:o=>{o==="0"&&he.go("all",Je.all,.8)}}),he.always=!0,he.now={...Je.all,at:[...Je.all.at]},he.goal={...Je.all,at:[...Je.all.at]},he.owner="all",RM(),IM(),DM(),LM(),Ma(),ya(),new ResizeObserver(Of).observe(t0),Of(),I.live=!0,ba(0,!0),Nf=performance.now(),requestAnimationFrame(e0)}NM();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
