/* Tessel 20 1.0.0 · drawn with three.js (MIT) */
var td=0,Rh=1,ed=2;var Ih=1,nd=2,li=3,qn=0,nn=1,Je=2,$n=0,oi=1,Ph=2,Lh=3,Dh=4,id=5,ji=100,sd=101,rd=102,od=103,ad=104,ld=200,cd=201,hd=202,ud=203,za=204,ka=205,fd=206,dd=207,pd=208,md=209,gd=210,xd=211,_d=212,vd=213,yd=214,ll=0,cl=1,hl=2,Ts=3,ul=4,fl=5,dl=6,pl=7,Nh=0,Md=1,Sd=2,Di=0,bd=1,wd=2,Ed=3,Td=4,Ad=5,Cd=6,Rd=7;var Uh=300,Ls=301,Ds=302,ml=303,gl=304,Lo=306,Mr=1e3,Qi=1001,Va=1002,tn=1003,Id=1004;var Do=1005;var De=1006,xl=1007;var ci=1008;var pn=1009,Fh=1010,Oh=1011,Rr=1012,_l=1013,Zn=1014,hi=1015,Ir=1016,vl=1017,yl=1018,Pr=1020,Bh=35902,zh=35899,kh=1021,Vh=1022,mn=1023,Sr=1026,Lr=1027,Dr=1028,Ml=1029,Hh=1030,Sl=1031;var bl=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,wl=35840,El=35841,Tl=35842,Al=35843,Cl=36196,Rl=37492,Il=37496,Pl=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,$l=36283,Zl=36284,Jl=36285,Kl=36286;var ho=2300,Ha=2301,Ba=2302,vh=2400,yh=2401,Mh=2402;var Pd=3200,Ld=3201;var Dd=0,Nd=1,Jn="",Tn="srgb",As="srgb-linear",uo="linear",ue="srgb";var Es=7680;var Sh=519,Ud=512,Fd=513,Od=514,Bo=515,Bd=516,zd=517,kd=518,Vd=519,bh=35044;var Nr="300 es",Xn=2e3,fo=2001;var Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,Ga=180/Math.PI;function zo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function e0(n,t){return(n%t+t)%t}function Kc(n,t,e){return(1-e)*n+e*t}function so(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Li=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let S=Math.sqrt(v),w=Math.atan2(S,p*y);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let _=a*y;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qc.copy(this).projectOnVector(t),this.sub(Qc)}reflect(t){return this.sub(Qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new k,Lf=new Li,Xt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],_=s[7],S=s[2],w=s[5],I=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*v+l*w,r[6]=o*p+a*_+l*I,r[1]=c*x+h*y+u*S,r[4]=c*g+h*v+u*w,r[7]=c*p+h*_+u*I,r[2]=f*x+d*y+m*S,r[5]=f*g+d*v+m*w,r[8]=f*p+d*_+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jc.makeScale(t,e)),this}rotate(t){return this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Xt;function Gh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hd(){let n=po("canvas");return n.style.display="block",n}var Df={};function br(n){n in Df||(Df[n]=!0,console.warn(n))}function Gd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n0(){let n={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[As]:{primaries:t,whitePoint:i,transfer:uo,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var ee=n0();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var lr,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=po("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ii(e[i]/255)*255):e[i]=Ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i0=0,wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=zo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(th(s[o].image)):r.push(th(s[o]))}else r=th(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s0=0,eh=new k,un=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=De,o=ci,a=mn,l=pn,c=n.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=zo(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(eh).x}get height(){return this.source.getSize(eh).y}get depth(){return this.source.getSize(eh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Uh;un.DEFAULT_ANISOTROPY=1;var ce=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,S=(p+1)/2,w=(h+f)/4,I=(u+x)/4,L=(m+g)/4;return v>_&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=I/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=L/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=I/r,s=L/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new un(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Xa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mo=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),xa.subVectors(this.max,ro),cr.subVectors(t.a,ro),hr.subVectors(t.b,ro),ur.subVectors(t.c,ro),Xi.subVectors(hr,cr),qi.subVectors(ur,hr),Ms.subVectors(cr,ur);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-Ms.z,Ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,Ms.z,0,-Ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-Ms.y,Ms.x,0];return!nh(e,cr,hr,ur,xa)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,cr,hr,ur,xa))?!1:(_a.crossVectors(Xi,qi),e=[_a.x,_a.y,_a.z],nh(e,cr,hr,ur,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,ga=new ts,cr=new k,hr=new k,ur=new k,Xi=new k,qi=new k,Ms=new k,ro=new k,xa=new k,_a=new k,Ss=new k;function nh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ss.fromArray(n,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var r0=new ts,oo=new k,ih=new k,Cs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):r0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(ih)),this.expandByPoint(oo.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ei=new k,sh=new k,va=new k,Yi=new k,rh=new k,ya=new k,oh=new k,go=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=Yi.dot(this.direction),l=-Yi.dot(va),c=Yi.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sh).addScaledVector(va,f),d}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){rh.subVectors(e,t),ya.subVectors(i,t),oh.crossVectors(rh,ya);let o=this.direction.dot(oh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);let l=a*this.direction.dot(ya.crossVectors(Yi,ya));if(l<0)return null;let c=a*this.direction.dot(rh.cross(Yi));if(c<0||l+c>o)return null;let h=-a*Yi.dot(oh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o0,t,a0)}lookAt(t,e,i){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),$i.crossVectors(i,wn),$i.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),$i.crossVectors(i,wn)),$i.normalize(),Ma.crossVectors(wn,$i),s[0]=$i.x,s[4]=Ma.x,s[8]=wn.x,s[1]=$i.y,s[5]=Ma.y,s[9]=wn.y,s[2]=$i.z,s[6]=Ma.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],_=i[11],S=i[15],w=s[0],I=s[4],L=s[8],E=s[12],T=s[1],C=s[5],U=s[9],O=s[13],z=s[2],X=s[6],W=s[10],nt=s[14],q=s[3],ct=s[7],gt=s[11],wt=s[15];return r[0]=o*w+a*T+l*z+c*q,r[4]=o*I+a*C+l*X+c*ct,r[8]=o*L+a*U+l*W+c*gt,r[12]=o*E+a*O+l*nt+c*wt,r[1]=h*w+u*T+f*z+d*q,r[5]=h*I+u*C+f*X+d*ct,r[9]=h*L+u*U+f*W+d*gt,r[13]=h*E+u*O+f*nt+d*wt,r[2]=m*w+x*T+g*z+p*q,r[6]=m*I+x*C+g*X+p*ct,r[10]=m*L+x*U+g*W+p*gt,r[14]=m*E+x*O+g*nt+p*wt,r[3]=y*w+v*T+_*z+S*q,r[7]=y*I+v*C+_*X+S*ct,r[11]=y*L+v*U+_*W+S*gt,r[15]=y*E+v*O+_*nt+S*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,S=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,w=e*y+i*v+s*_+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=y*I,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*I,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*I,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*I,t[4]=v*I,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*I,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*I,t[8]=_*I,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*p-e*u*p)*I,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*I,t[12]=S*I,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*I,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*I,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,v=l*h,_=l*u,S=i.x,w=i.y,I=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+v)*I,s[9]=(g-y)*I,s[10]=(1-(f+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let c=1/r,h=1/o,u=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===fo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new k,Gn=new le,o0=new k(0,0,0),a0=new k(1,1,1),$i=new k,Ma=new k,wn=new k,Ff=new le,Of=new Li,ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ff,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},l0=0,Bf=new k,dr=new Li,Ti=new le,Sa=new k,ao=new k,c0=new k,h0=new Li,zf=new k(1,0,0),kf=new k(0,1,0),Vf=new k(0,0,1),Hf={type:"added"},u0={type:"removed"},pr={type:"childadded",child:null},ah={type:"childremoved",child:null},An=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ai,i=new Li,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Xt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return Bf.copy(t).applyQuaternion(this.quaternion),this.position.add(Bf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(ao,Sa,this.up):Ti.lookAt(Sa,ao,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(Ti),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hf),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u0),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hf),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,c0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,h0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new k(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new k,Ai=new k,lh=new k,Ci=new k,mr=new k,gr=new k,Gf=new k,ch=new k,hh=new k,uh=new k,fh=new ce,dh=new ce,ph=new ce,Ki=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),Ai.subVectors(i,e),lh.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(Ai),l=Wn.dot(lh),c=Ai.dot(Ai),h=Ai.dot(lh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(o,Ci.y),l.addScaledVector(a,Ci.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,i),ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fh,r.x),o.addScaledVector(dh,r.y),o.addScaledVector(ph,r.z),o}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),Ai.subVectors(t,e),Wn.cross(Ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Wn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mr.subVectors(s,i),gr.subVectors(r,i),ch.subVectors(t,i);let l=mr.dot(ch),c=gr.dot(ch);if(l<=0&&c<=0)return e.copy(i);hh.subVectors(t,s);let h=mr.dot(hh),u=gr.dot(hh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(mr,o);uh.subVectors(t,r);let d=mr.dot(uh),m=gr.dot(uh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(gr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Gf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Gf,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},ba={h:0,s:0,l:0};function mh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=e0(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=mh(o,r,t+1/3),this.g=mh(o,r,t),this.b=mh(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let i=Wd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ee.workingToColorSpace($e.copy(this),t),Math.round(te($e.r*255,0,255))*65536+Math.round(te($e.g*255,0,255))*256+Math.round(te($e.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Tn){ee.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Zi),this.setHSL(Zi.h+t,Zi.s+e,Zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zi),t.getHSL(ba);let i=Kc(Zi.h,ba.h,e),s=Kc(Zi.s,ba.s,e),r=Kc(Zi.l,ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new se;se.NAMES=Wd;var f0=0,es=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=zo(),this.name="",this.type="Material",this.blending=oi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==za&&(i.blendSrc=this.blendSrc),this.blendDst!==ka&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_o=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new k,wa=new Jt,d0=0,_e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=so(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=hn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=so(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=so(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=so(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=so(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bh&&(t.usage=this.usage),t}};var vo=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yo=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},p0=0,Nn=new le,gh=new An,xr=new k,En=new ts,lo=new ts,ze=new k,en=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=zo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?yo:vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return gh.lookAt(t),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ri(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(En.min,lo.min),En.expandByPoint(ze),ze.addVectors(En.max,lo.max),En.expandByPoint(ze)):(En.expandByPoint(lo.min),En.expandByPoint(lo.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(xr.fromBufferAttribute(t,c),ze.add(xr)),s=Math.max(s,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<i.count;L++)a[L]=new k,l[L]=new k;let c=new k,h=new k,u=new k,f=new Jt,d=new Jt,m=new Jt,x=new k,g=new k;function p(L,E,T){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[L].add(x),a[E].add(x),a[T].add(x),l[L].add(g),l[E].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,E=y.length;L<E;++L){let T=y[L],C=T.start,U=T.count;for(let O=C,z=C+U;O<z;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new k,_=new k,S=new k,w=new k;function I(L){S.fromBufferAttribute(s,L),w.copy(S);let E=a[L];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(w,E);let C=_.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,C)}for(let L=0,E=y.length;L<E;++L){let T=y[L],C=T.start,U=T.count;for(let O=C,z=C+U;O<z;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new le,bs=new go,Ea=new Cs,Xf=new k,Ta=new k,Aa=new k,Ca=new k,xh=new k,Ra=new k,qf=new k,Ia=new k,He=class extends An{constructor(t=new en,e=new _o){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xh.fromBufferAttribute(u,t),o?Ra.addScaledVector(xh,h):Ra.addScaledVector(xh.sub(e),h))}e.add(Ra)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ea.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ea,Xf)===null||bs.origin.distanceToSquared(Xf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let w=a.getX(_),I=a.getX(_+1),L=a.getX(_+2);s=Pa(this,p,t,i,c,h,u,w,I,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);s=Pa(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let w=_,I=_+1,L=_+2;s=Pa(this,p,t,i,c,h,u,w,I,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,_=g+2;s=Pa(this,o,t,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function m0(n,t,e,i,s,r,o,a){let l;if(t.side===nn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===qn,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:n}}function Pa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ta),n.getVertexPosition(l,Aa),n.getVertexPosition(c,Ca);let h=m0(n,t,e,i,Ta,Aa,Ca,qf);if(h){let u=new k;Ki.getBarycoord(qf,Ta,Aa,Ca,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Ki.getNormal(Ta,Aa,Ca,f.normal),h.face=f,h.barycoord=u}return h}var Er=class n extends en{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(u,2));function m(x,g,p,y,v,_,S,w,I,L,E){let T=_/I,C=S/L,U=_/2,O=S/2,z=w/2,X=I+1,W=L+1,nt=0,q=0,ct=new k;for(let gt=0;gt<W;gt++){let wt=gt*C-O;for(let Zt=0;Zt<X;Zt++){let he=Zt*T-U;ct[x]=he*y,ct[g]=wt*v,ct[p]=z,c.push(ct.x,ct.y,ct.z),ct[x]=0,ct[g]=0,ct[p]=w>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Zt/I),u.push(1-gt/L),nt+=1}}for(let gt=0;gt<L;gt++)for(let wt=0;wt<I;wt++){let Zt=f+wt+X*gt,he=f+wt+X*(gt+1),de=f+(wt+1)+X*(gt+1),j=f+(wt+1)+X*gt;l.push(Zt,he,j),l.push(he,de,j),q+=6}a.addGroup(d,q,E),d+=q,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){let t={};for(let e=0;e<n.length;e++){let i=Ns(n[e]);for(let s in i)t[s]=i[s]}return t}function g0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Xd={clone:Ns,merge:Ke},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=_0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Mo=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new k,Yf=new Jt,$f=new Jt,Ze=class extends Mo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Yf,$f),e.subVectors($f,Yf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_r=-90,vr=1,Ya=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(_r,vr,t,e);s.layers=this.layers,this.add(s);let r=new Ze(_r,vr,t,e);r.layers=this.layers,this.add(r);let o=new Ze(_r,vr,t,e);o.layers=this.layers,this.add(o);let a=new Ze(_r,vr,t,e);a.layers=this.layers,this.add(a);let l=new Ze(_r,vr,t,e);l.layers=this.layers,this.add(l);let c=new Ze(_r,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},So=class extends un{constructor(t=[],e=Ls,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Er(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:$n});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=De),new Ya(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ri=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ar=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _h=new k,y0=new k,M0=new Xt,si=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=_h.subVectors(i,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(_h),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M0.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Cs,S0=new Jt(.5,.5),La=new k,bo=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,p-m,S-y).normalize(),s[1].setComponents(c+o,d+h,p+m,S+y).normalize(),s[2].setComponents(c+a,d+u,p+x,S+v).normalize(),s[3].setComponents(c-a,d-u,p-x,S-v).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,S-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,S-_).normalize(),e===Xn)s[5].setComponents(c+l,d+f,p+g,S+_).normalize();else if(e===fo)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=S0.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Za=class extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zf=new le,wh=new go,Da=new Cs,Na=new k,wo=class extends An{constructor(t=new en,e=new Za){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;Zf.copy(s).invert(),wh.copy(t.ray).applyMatrix4(Zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Na.fromBufferAttribute(u,g),Jf(Na,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Na.fromBufferAttribute(u,m),Jf(Na,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jf(n,t,e,i,s,r,o){let a=wh.distanceSqToPoint(n);if(a<e){let l=new k;wh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends un{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends un{constructor(t,e,i=Zn,s,r,o,a=tn,l=tn,c,h=Sr,u=1){if(h!==Sr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},To=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};function b0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=qd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=C0(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ao(r,o,e,a,l,c,0),o}function qd(n,t,e,i,s){let r;if(s===z0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Kf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Kf(o/i|0,n[o],n[o+1],r);return r&&Cr(r,r.next)&&(Ro(r),r=r.next),r}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Cr(e,e.next)||we(e.prev,e,e.next)===0)){if(Ro(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ao(n,t,e,i,s,r,o){if(!n)return;!o&&r&&D0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?E0(n,i,s,r):w0(n)){t.push(l.i,n.i,c.i),Ro(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=T0(Rs(n),t),Ao(n,t,e,i,s,r,2)):o===2&&A0(n,t,e,i,s,r):Ao(Rs(n),t,e,i,s,r,1);break}}}function w0(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&co(s,a,r,l,o,c,m.x,m.y)&&we(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function E0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=Eh(d,m,t,e,i),y=Eh(x,g,t,e,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&co(a,h,l,u,c,f,v.x,v.y)&&we(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&co(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&co(a,h,l,u,c,f,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&co(a,h,l,u,c,f,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function T0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Cr(i,s)&&$d(i,e,e.next,s)&&Co(i,s)&&Co(s,i)&&(t.push(i.i,e.i,s.i),Ro(e),Ro(e.next),e=n=s),e=e.next}while(e!==n);return Rs(e)}function A0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F0(o,a)){let l=Zd(o,a);o=Rs(o,o.next),l=Rs(l,l.next),Ao(o,t,e,i,s,r,0),Ao(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function C0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=qd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(U0(c))}s.sort(R0);for(let r=0;r<s.length;r++)e=I0(s[r],e);return e}function R0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function I0(n,t){let e=P0(n,t);if(!e)return t;let i=Zd(e,n);return Rs(i,i.next),Rs(e,e.next)}function P0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Cr(n,e))return e;do{if(Cr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Yd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Co(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&L0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function L0(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function D0(n,t,e,i){let s=n;do s.z===0&&(s.z=Eh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,N0(s)}function N0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Eh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function U0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Yd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function co(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Yd(n,t,e,i,s,r,o,a)}function F0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!O0(n,t)&&(Co(n,t)&&Co(t,n)&&B0(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Cr(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cr(n,t){return n.x===t.x&&n.y===t.y}function $d(n,t,e,i){let s=Fa(we(n,t,e)),r=Fa(we(n,t,i)),o=Fa(we(e,i,n)),a=Fa(we(e,i,t));return!!(s!==r&&o!==a||s===0&&Ua(n,e,t)||r===0&&Ua(n,i,t)||o===0&&Ua(e,n,i)||a===0&&Ua(e,t,i))}function Ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fa(n){return n>0?1:n<0?-1:0}function O0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Co(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function B0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Zd(n,t){let e=Th(n.i,n.x,n.y),i=Th(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Kf(n,t,e,i){let s=Th(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ro(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Th(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ah=class{static triangulate(t,e,i=2){return b0(t,e,i)}},Yn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qf(t),jf(i,t);let o=t.length;e.forEach(Qf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,jf(i,e[l]);let a=Ah.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function jf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Io=class n extends en{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),S=y+1+c*(p+1),w=y+1+c*p;d.push(v,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new ri(m,3)),this.setAttribute("normal",new ri(x,3)),this.setAttribute("uv",new ri(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ja=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-i;break;case Mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*i-e;break;case Mh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[u+S];return r}},ja=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},tl=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oa(e,this.TimeBufferType),this.values=Oa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oa(t.times,Array),values:Oa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&k0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ha;var is=class extends Cn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ho;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="color";var nl=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="number";var il=class extends Is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Li.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Cn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ho;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Jd=new rl,ol=class{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends Mo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var al=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Xh="\\[\\]\\.:\\/",V0=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",H0="[^"+Xh.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",qh),W0=/(WCOD+)?/.source.replace("WCOD",H0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Y0=new RegExp("^"+G0+W0+X0+q0+"$"),$0=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(t){let e=Y0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ch;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);function Yh(n,t,e,i){let s=Z0(i);switch(e){case kh:return n*t;case Dr:return n*t/s.components*s.byteLength;case Ml:return n*t/s.components*s.byteLength;case Hh:return n*t*2/s.components*s.byteLength;case Sl:return n*t*2/s.components*s.byteLength;case Vh:return n*t*3/s.components*s.byteLength;case mn:return n*t*4/s.components*s.byteLength;case bl:return n*t*4/s.components*s.byteLength;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(n,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Z0(n){switch(n){case pn:case Fh:return{byteLength:1,components:1};case Rr:case Oh:case Ir:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case Zn:case _l:case hi:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function yp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,o1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,x1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,M1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,w1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Q0,alphahash_pars_fragment:j0,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:_g,color_pars_vertex:vg,color_vertex:yg,common:Mg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:bg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:kg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:$g,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:Qg,lights_fragment_end:jg,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:_x,normal_vertex:vx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:wx,opaque_fragment:Ex,packing:Tx,premultiplied_alpha_fragment:Ax,project_vertex:Cx,dithering_fragment:Rx,dithering_pars_fragment:Ix,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Fx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:$x,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:Kx,background_frag:Qx,backgroundCube_vert:jx,backgroundCube_frag:t1,cube_vert:e1,cube_frag:n1,depth_vert:i1,depth_frag:s1,distanceRGBA_vert:r1,distanceRGBA_frag:o1,equirect_vert:a1,equirect_frag:l1,linedashed_vert:c1,linedashed_frag:h1,meshbasic_vert:u1,meshbasic_frag:f1,meshlambert_vert:d1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:x1,meshnormal_frag:_1,meshphong_vert:v1,meshphong_frag:y1,meshphysical_vert:M1,meshphysical_frag:S1,meshtoon_vert:b1,meshtoon_frag:w1,points_vert:E1,points_frag:T1,shadow_vert:A1,shadow_frag:C1,sprite_vert:R1,sprite_frag:I1},ht={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ui={basic:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new se(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ke([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ke([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ke([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new se(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ke([ht.points,ht.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ke([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ke([ht.common,ht.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ke([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ke([ht.sprite,ht.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ke([ht.common,ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ke([ht.lights,ht.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ui.physical={uniforms:Ke([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ql={r:0,b:0,g:0},Us=new ai,P1=new le;function L1(n,t,e,i,s,r,o){let a=new se(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,S=m(v);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===Lo)?(h===void 0&&(h=new He(new Er(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ns(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Us.copy(_.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Us)),h.material.toneMapped=ee.getTransfer(S.colorSpace)!==ue,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new He(new Io(2,2),new dn({name:"BackgroundMaterial",uniforms:Ns(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(S.colorSpace)!==ue,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Ql,Wh(n)),i.buffers.color.setClear(Ql.r,Ql.g,Ql.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:y}}function D1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,C,U,O,z){let X=!1,W=u(O,U,C);r!==W&&(r=W,c(r.object)),X=d(T,O,U,z),X&&m(T,O,U,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(T,C,U,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,C,U){let O=U.wireframe===!0,z=i[T.id];z===void 0&&(z={},i[T.id]=z);let X=z[C.id];X===void 0&&(X={},z[C.id]=X);let W=X[O];return W===void 0&&(W=f(l()),X[O]=W),W}function f(T){let C=[],U=[],O=[];for(let z=0;z<e;z++)C[z]=0,U[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:O,object:T,attributes:{},index:null}}function d(T,C,U,O){let z=r.attributes,X=C.attributes,W=0,nt=U.getAttributes();for(let q in nt)if(nt[q].location>=0){let gt=z[q],wt=X[q];if(wt===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(wt=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(wt=T.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(T,C,U,O){let z={},X=C.attributes,W=0,nt=U.getAttributes();for(let q in nt)if(nt[q].location>=0){let gt=X[q];gt===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(gt=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(gt=T.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),z[q]=wt,W++}r.attributes=z,r.attributesNum=W,r.index=O}function x(){let T=r.newAttributes;for(let C=0,U=T.length;C<U;C++)T[C]=0}function g(T){p(T,0)}function p(T,C){let U=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;U[T]=1,O[T]===0&&(n.enableVertexAttribArray(T),O[T]=1),z[T]!==C&&(n.vertexAttribDivisor(T,C),z[T]=C)}function y(){let T=r.newAttributes,C=r.enabledAttributes;for(let U=0,O=C.length;U<O;U++)C[U]!==T[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function v(T,C,U,O,z,X,W){W===!0?n.vertexAttribIPointer(T,C,U,z,X):n.vertexAttribPointer(T,C,U,O,z,X)}function _(T,C,U,O){x();let z=O.attributes,X=U.getAttributes(),W=C.defaultAttributeValues;for(let nt in X){let q=X[nt];if(q.location>=0){let ct=z[nt];if(ct===void 0&&(nt==="instanceMatrix"&&T.instanceMatrix&&(ct=T.instanceMatrix),nt==="instanceColor"&&T.instanceColor&&(ct=T.instanceColor)),ct!==void 0){let gt=ct.normalized,wt=ct.itemSize,Zt=t.get(ct);if(Zt===void 0)continue;let he=Zt.buffer,de=Zt.type,j=Zt.bytesPerElement,B=de===n.INT||de===n.UNSIGNED_INT||ct.gpuType===_l;if(ct.isInterleavedBufferAttribute){let $=ct.data,at=$.stride,Et=ct.offset;if($.isInstancedInterleavedBuffer){for(let pt=0;pt<q.locationSize;pt++)p(q.location+pt,$.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<q.locationSize;pt++)g(q.location+pt);n.bindBuffer(n.ARRAY_BUFFER,he);for(let pt=0;pt<q.locationSize;pt++)v(q.location+pt,wt/q.locationSize,de,gt,at*j,(Et+wt/q.locationSize*pt)*j,B)}else{if(ct.isInstancedBufferAttribute){for(let $=0;$<q.locationSize;$++)p(q.location+$,ct.meshPerAttribute);T.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let $=0;$<q.locationSize;$++)g(q.location+$);n.bindBuffer(n.ARRAY_BUFFER,he);for(let $=0;$<q.locationSize;$++)v(q.location+$,wt/q.locationSize,de,gt,wt*j,wt/q.locationSize*$*j,B)}}else if(W!==void 0){let gt=W[nt];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(q.location,gt);break;case 3:n.vertexAttrib3fv(q.location,gt);break;case 4:n.vertexAttrib4fv(q.location,gt);break;default:n.vertexAttrib1fv(q.location,gt)}}}}y()}function S(){L();for(let T in i){let C=i[T];for(let U in C){let O=C[U];for(let z in O)h(O[z].object),delete O[z];delete C[U]}delete i[T]}}function w(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let U in C){let O=C[U];for(let z in O)h(O[z].object),delete O[z];delete C[U]}delete i[T.id]}function I(T){for(let C in i){let U=i[C];if(U[T.id]===void 0)continue;let O=U[T.id];for(let z in O)h(O[z].object),delete O[z];delete U[T.id]}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function N1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function U1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==mn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==hi&&!L)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function F1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(m,f,v,d);for(let S=0;S!==v;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function O1(n){let t=new WeakMap;function e(o,a){return a===ml?o.mapping=Ls:a===gl&&(o.mapping=Ds),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ml||a===gl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $a(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Fr=4,Kd=[.125,.215,.35,.446,.526,.582],Bs=20,$h=new Ps,Qd=new se,Zh=null,Jh=0,Kh=0,Qh=!1,Os=(1+Math.sqrt(5))/2,Ur=1/Os,jd=[new k(-Os,Ur,0),new k(Os,Ur,0),new k(-Ur,0,Os),new k(Ur,0,Os),new k(0,Os,-Ur),new k(0,Os,Ur),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],B1=new k,ec=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=B1}=r;Zh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zh,Jh,Kh),this._renderer.xr.enabled=Qh,t.scissorTest=!1,jl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zh=this._renderer.getRenderTarget(),Jh=this._renderer.getActiveCubeFace(),Kh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:De,minFilter:De,generateMipmaps:!1,type:Ir,format:mn,colorSpace:As,depthBuffer:!1},s=tp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z1(r)),this._blurMaterial=k1(r,t,e)}return s}_compileMaterial(t){let e=new He(this._lodPlanes[0],t);this._renderer.compile(e,$h)}_sceneToCubeUV(t,e,i,s,r){let l=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Qd),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new _o({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new He(new Er,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(Qd),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;jl(s,_*S,v>2?S:0,S,S),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ep());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,$h)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jd[(s-r-1)%jd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Bs;g>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bs}`);let p=[],y=0;for(let I=0;I<Bs;++I){let L=I/x,E=Math.exp(-L*L/2);p.push(E),I===0?y+=E:I<g&&(y+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let _=this._sizeLods[s],S=3*_*(s>v-Fr?s-v+Fr:0),w=4*(this._cubeSize-_);jl(e,S,w,3*_,2*_),l.setRenderTarget(e),l.render(u,$h)}};function z1(n){let t=[],e=[],i=[],s=n,r=n-Fr+1+Kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Fr?l=Kd[o-n+Fr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let w=0;w<d;w++){let I=w%3*2/3-1,L=w>2?0:-1,E=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];y.set(E,x*m*w),v.set(f,g*m*w);let T=[w,w,w,w,w,w];_.set(T,p*m*w)}let S=new en;S.setAttribute("position",new _e(y,x)),S.setAttribute("uv",new _e(v,g)),S.setAttribute("faceIndex",new _e(_,p)),t.push(S),s>Fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function tp(n,t,e){let i=new fn(n,t,e);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function k1(n,t,e){let i=new Float32Array(Bs),s=new k(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lu(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function ep(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lu(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function np(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function lu(){return`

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
	`}function V1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ml||l===gl,h=l===Ls||l===Ds;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ec(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ec(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function H1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function G1(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],w=y[v+1],I=y[v+2];f.push(S,w,w,I,I,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,w=v+1,I=v+2;f.push(S,w,w,I,I,S)}}else return;let g=new(Gh(f)?yo:vo)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function W1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function X1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q1(n,t,e){let i=new WeakMap,s=new ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let E=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*u),I=new mo(w,_,S,u);I.type=hi,I.needsUpdate=!0;let L=v*4;for(let T=0;T<u;T++){let C=g[T],U=p[T],O=y[T],z=_*S*4*T;for(let X=0;X<C.count;X++){let W=X*L;d===!0&&(s.fromBufferAttribute(C,X),w[z+W+0]=s.x,w[z+W+1]=s.y,w[z+W+2]=s.z,w[z+W+3]=0),m===!0&&(s.fromBufferAttribute(U,X),w[z+W+4]=s.x,w[z+W+5]=s.y,w[z+W+6]=s.z,w[z+W+7]=0),x===!0&&(s.fromBufferAttribute(O,X),w[z+W+8]=s.x,w[z+W+9]=s.y,w[z+W+10]=s.z,w[z+W+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new Jt(_,S)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Y1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Mp=new un,ip=new ns(1,1),Sp=new mo,bp=new qa,wp=new So,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function Br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ne(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ic(n,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function Q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),Ue(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),Ue(e,i)}}function t_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),Ue(e,i)}}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function r_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ip.compareFunction=Bo,r=ip):r=Mp,e.setTexture2D(t||r,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bp,s)}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||wp,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sp,s)}function d_(n){switch(n){case 5126:return $1;case 35664:return Z1;case 35665:return J1;case 35666:return K1;case 35674:return Q1;case 35675:return j1;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}function p_(n,t){n.uniform1fv(this.addr,t)}function m_(n,t){let e=Br(t,this.size,2);n.uniform2fv(this.addr,e)}function g_(n,t){let e=Br(t,this.size,3);n.uniform3fv(this.addr,e)}function x_(n,t){let e=Br(t,this.size,4);n.uniform4fv(this.addr,e)}function __(n,t){let e=Br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v_(n,t){let e=Br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function y_(n,t){let e=Br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M_(n,t){n.uniform1iv(this.addr,t)}function S_(n,t){n.uniform2iv(this.addr,t)}function b_(n,t){n.uniform3iv(this.addr,t)}function w_(n,t){n.uniform4iv(this.addr,t)}function E_(n,t){n.uniform1uiv(this.addr,t)}function T_(n,t){n.uniform2uiv(this.addr,t)}function A_(n,t){n.uniform3uiv(this.addr,t)}function C_(n,t){n.uniform4uiv(this.addr,t)}function R_(n,t,e){let i=this.cache,s=t.length,r=ic(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mp,r[o])}function I_(n,t,e){let i=this.cache,s=t.length,r=ic(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bp,r[o])}function P_(n,t,e){let i=this.cache,s=t.length,r=ic(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wp,r[o])}function L_(n,t,e){let i=this.cache,s=t.length,r=ic(e,s);Ne(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sp,r[o])}function D_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return __;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return w_;case 5125:return E_;case 36294:return T_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}var tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function cp(n,t){n.seq.push(t),n.map[t.id]=t}function N_(n,t,e){let i=n.name,s=i.length;for(jh.lastIndex=0;;){let r=jh.exec(i),o=jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(e,c===void 0?new tu(a,n,t):new eu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new nu(a),cp(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);N_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function hp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var U_=37297,F_=0;function O_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var up=new Xt;function B_(n){ee._getMatrix(up,ee.workingColorSpace,n);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case uo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O_(n.getShaderSource(t),a)}else return r}function z_(n,t){let e=B_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function k_(n,t){let e;switch(t){case bd:e="Linear";break;case wd:e="Reinhard";break;case Ed:e="Cineon";break;case Td:e="ACESFilmic";break;case Cd:e="AgX";break;case Rd:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new k;function V_(){ee.getLuminanceCoefficients(tc);let n=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function G_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function W_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ko(n){return n!==""}function dp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(X_,Y_)}var q_=new Map;function Y_(n,t){let e=$t[t];if(e===void 0){let i=q_.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}var $_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace($_,Z_)}function Z_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ih?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function K_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function j_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nh:t="ENVMAP_BLENDING_MULTIPLY";break;case Md:t="ENVMAP_BLENDING_MIX";break;case Sd:t="ENVMAP_BLENDING_ADD";break}return t}function tv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ev(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=J_(e),c=K_(e),h=Q_(e),u=j_(e),f=tv(e),d=H_(e),m=G_(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ko).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ko).join(`
`),p.length>0&&(p+=`
`)):(g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),p=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?$t.tonemapping_pars_fragment:"",e.toneMapping!==Di?k_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=iu(o),o=dp(o,e),o=pp(o,e),a=iu(a),a=dp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Nr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+g+o,_=y+p+a,S=hp(s,s.VERTEX_SHADER,v),w=hp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(w)||"",X=U.trim(),W=O.trim(),nt=z.trim(),q=!0,ct=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,w);else{let gt=fp(s,S,"vertex"),wt=fp(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+gt+`
`+wt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||nt==="")&&(ct=!1);ct&&(C.diagnostics={runnable:q,programLog:X,vertexShader:{log:W,prefix:g},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(S),s.deleteShader(w),L=new Or(s,x),E=W_(s,x)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,U_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var nv=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ru(t),e.set(t,i)),i}},ru=class{constructor(t){this.id=nv++,this.code=t,this.usedTimes=0}};function iv(n,t,e,i,s,r,o){let a=new xo,l=new su,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,T,C,U,O){let z=U.fog,X=O.geometry,W=E.isMeshStandardMaterial?U.environment:null,nt=(E.isMeshStandardMaterial?e:t).get(E.envMap||W),q=nt&&nt.mapping===Lo?nt.image.height:null,ct=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wt=gt!==void 0?gt.length:0,Zt=0;X.morphAttributes.position!==void 0&&(Zt=1),X.morphAttributes.normal!==void 0&&(Zt=2),X.morphAttributes.color!==void 0&&(Zt=3);let he,de,j,B;if(ct){let ae=ui[ct];he=ae.vertexShader,de=ae.fragmentShader}else he=E.vertexShader,de=E.fragmentShader,l.update(E),j=l.getVertexShaderID(E),B=l.getFragmentShaderID(E);let $=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),Et=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,Yt=!!E.map,ve=!!E.matcap,P=!!nt,It=!!E.aoMap,Pt=!!E.lightMap,xt=!!E.bumpMap,mt=!!E.normalMap,ne=!!E.displacementMap,yt=!!E.emissiveMap,Gt=!!E.metalnessMap,Be=!!E.roughnessMap,Ce=E.anisotropy>0,R=E.clearcoat>0,M=E.dispersion>0,V=E.iridescence>0,Z=E.sheen>0,Q=E.transmission>0,Y=Ce&&!!E.anisotropyMap,Ct=R&&!!E.clearcoatMap,ot=R&&!!E.clearcoatNormalMap,bt=R&&!!E.clearcoatRoughnessMap,Tt=V&&!!E.iridescenceMap,it=V&&!!E.iridescenceThicknessMap,dt=Z&&!!E.sheenColorMap,Ft=Z&&!!E.sheenRoughnessMap,At=!!E.specularMap,ut=!!E.specularColorMap,qt=!!E.specularIntensityMap,D=Q&&!!E.transmissionMap,st=Q&&!!E.thicknessMap,lt=!!E.gradientMap,vt=!!E.alphaMap,tt=E.alphaTest>0,K=!!E.alphaHash,St=!!E.extensions,Wt=Di;E.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let me={shaderID:ct,shaderType:E.type,shaderName:E.name,vertexShader:he,fragmentShader:de,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:B,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:Et,instancingColor:Et&&O.instanceColor!==null,instancingMorph:Et&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:As,alphaToCoverage:!!E.alphaToCoverage,map:Yt,matcap:ve,envMap:P,envMapMode:P&&nt.mapping,envMapCubeUVHeight:q,aoMap:It,lightMap:Pt,bumpMap:xt,normalMap:mt,displacementMap:f&&ne,emissiveMap:yt,normalMapObjectSpace:mt&&E.normalMapType===Nd,normalMapTangentSpace:mt&&E.normalMapType===Dd,metalnessMap:Gt,roughnessMap:Be,anisotropy:Ce,anisotropyMap:Y,clearcoat:R,clearcoatMap:Ct,clearcoatNormalMap:ot,clearcoatRoughnessMap:bt,dispersion:M,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:dt,sheenRoughnessMap:Ft,specularMap:At,specularColorMap:ut,specularIntensityMap:qt,transmission:Q,transmissionMap:D,thicknessMap:st,gradientMap:lt,opaque:E.transparent===!1&&E.blending===oi&&E.alphaToCoverage===!1,alphaMap:vt,alphaTest:tt,alphaHash:K,combine:E.combine,mapUv:Yt&&x(E.map.channel),aoMapUv:It&&x(E.aoMap.channel),lightMapUv:Pt&&x(E.lightMap.channel),bumpMapUv:xt&&x(E.bumpMap.channel),normalMapUv:mt&&x(E.normalMap.channel),displacementMapUv:ne&&x(E.displacementMap.channel),emissiveMapUv:yt&&x(E.emissiveMap.channel),metalnessMapUv:Gt&&x(E.metalnessMap.channel),roughnessMapUv:Be&&x(E.roughnessMap.channel),anisotropyMapUv:Y&&x(E.anisotropyMap.channel),clearcoatMapUv:Ct&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(E.sheenRoughnessMap.channel),specularMapUv:At&&x(E.specularMap.channel),specularColorMapUv:ut&&x(E.specularColorMap.channel),specularIntensityMapUv:qt&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:st&&x(E.thicknessMap.channel),alphaMapUv:vt&&x(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(mt||Ce),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Yt||vt),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Zt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Yt&&E.map.isVideoTexture===!0&&ee.getTransfer(E.map.colorSpace)===ue,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&ee.getTransfer(E.emissiveMap.colorSpace)===ue,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Je,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:St&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&E.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let C in E.defines)T.push(C),T.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(y(T,E),v(T,E),T.push(n.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function y(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function v(E,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let T=m[E.type],C;if(T){let U=ui[T];C=Xd.clone(U.uniforms)}else C=E.uniforms;return C}function S(E,T){let C;for(let U=0,O=h.length;U<O;U++){let z=h[U];if(z.cacheKey===T){C=z,++C.usedTimes;break}}return C===void 0&&(C=new ev(n,T,E,r),h.push(C)),C}function w(E){if(--E.usedTimes===0){let T=h.indexOf(E);h[T]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:L}}function sv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _p(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||rv),i.length>1&&i.sort(f||xp),s.length>1&&s.sort(f||xp)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ov(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new _p,n.set(i,[o])):s>=r.length?(o=new _p,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new se};break;case"SpotLight":e={position:new k,direction:new k,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function lv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var cv=0;function hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function uv(n){let t=new av,e=lv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new le,o=new le;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,_=0,S=0,w=0,I=0;c.sort(hv);for(let E=0,T=c.length;E<T;E++){let C=c[E],U=C.color,O=C.intensity,z=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],O);I++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let nt=C.shadow,q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,y++}i.directional[d]=W,d++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(U).multiplyScalar(O),W.distance=z,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[x]=W;let nt=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,nt.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=nt.matrix,C.castShadow){let q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(U).multiplyScalar(O),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=W,g++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let nt=C.shadow,q=e.get(C);q.shadowIntensity=nt.intensity,q.shadowBias=nt.bias,q.shadowNormalBias=nt.normalBias,q.shadowRadius=nt.radius,q.shadowMapSize=nt.mapSize,q.shadowCameraNear=nt.camera.near,q.shadowCameraFar=nt.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,v++}i.point[m]=W,m++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(O),W.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==S||L.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+S-w,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,L.directionalLength=d,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=S,L.numLightProbes=I,i.version=cv++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function vp(n){let t=new uv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vp(n),t.set(s,[a])):r>=o.length?(a=new vp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`;function mv(n,t,e){let i=new bo,s=new Jt,r=new Jt,o=new ce,a=new Ja({depthPacking:Ld}),l=new Ka,c={},h=e.maxTextureSize,u={[qn]:nn,[nn]:qn,[Je]:Je},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:dv,fragmentShader:pv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new en;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let p=this.type;this.render=function(w,I,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending($n),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==li&&this.type===li,z=p===li&&this.type!==li;for(let X=0,W=w.length;X<W;X++){let nt=w[X],q=nt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ct=q.getFrameExtents();if(s.multiply(ct),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,q.mapSize.y=r.y)),q.map===null||O===!0||z===!0){let wt=this.type!==li?{minFilter:tn,magFilter:tn}:{};q.map!==null&&q.map.dispose(),q.map=new fn(s.x,s.y,wt),q.map.texture.name=nt.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let gt=q.getViewportCount();for(let wt=0;wt<gt;wt++){let Zt=q.getViewport(wt);o.set(r.x*Zt.x,r.y*Zt.y,r.x*Zt.z,r.y*Zt.w),U.viewport(o),q.updateMatrices(nt,wt),i=q.getFrustum(),_(I,L,q.camera,nt,this.type)}q.isPointLightShadow!==!0&&this.type===li&&y(q,L),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(E,T,C)};function y(w,I){let L=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new fn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,L,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,L,d,x,null)}function v(w,I,L,E){let T=null,C=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)T=C;else if(T=L.isPointLight===!0?l:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let U=T.uuid,O=I.uuid,z=c[U];z===void 0&&(z={},c[U]=z);let X=z[O];X===void 0&&(X=T.clone(),z[O]=X,I.addEventListener("dispose",S)),T=X}if(T.visible=I.visible,T.wireframe=I.wireframe,E===li?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:u[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=n.properties.get(T);U.light=L}return T}function _(w,I,L,E,T){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===li)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let O=t.update(w),z=w.material;if(Array.isArray(z)){let X=O.groups;for(let W=0,nt=X.length;W<nt;W++){let q=X[W],ct=z[q.materialIndex];if(ct&&ct.visible){let gt=v(w,ct,E,T);w.onBeforeShadow(n,w,I,L,O,gt,q),n.renderBufferDirect(L,null,O,gt,w,q),w.onAfterShadow(n,w,I,L,O,gt,q)}}}else if(z.visible){let X=v(w,z,E,T);w.onBeforeShadow(n,w,I,L,O,X,null),n.renderBufferDirect(L,null,O,X,w,null),w.onAfterShadow(n,w,I,L,O,X,null)}}let U=w.children;for(let O=0,z=U.length;O<z;O++)_(U[O],I,L,E,T)}function S(w){w.target.removeEventListener("dispose",S);for(let L in c){let E=c[L],T=w.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var gv={[ll]:cl,[hl]:dl,[ul]:pl,[Ts]:fl,[cl]:ll,[dl]:hl,[pl]:ul,[fl]:Ts};function xv(n,t){function e(){let D=!1,st=new ce,lt=null,vt=new ce(0,0,0,0);return{setMask:function(tt){lt!==tt&&!D&&(n.colorMask(tt,tt,tt,tt),lt=tt)},setLocked:function(tt){D=tt},setClear:function(tt,K,St,Wt,me){me===!0&&(tt*=Wt,K*=Wt,St*=Wt),st.set(tt,K,St,Wt),vt.equals(st)===!1&&(n.clearColor(tt,K,St,Wt),vt.copy(st))},reset:function(){D=!1,lt=null,vt.set(-1,0,0,0)}}}function i(){let D=!1,st=!1,lt=null,vt=null,tt=null;return{setReversed:function(K){if(st!==K){let St=t.get("EXT_clip_control");K?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),st=K;let Wt=tt;tt=null,this.setClear(Wt)}},getReversed:function(){return st},setTest:function(K){K?$(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(K){lt!==K&&!D&&(n.depthMask(K),lt=K)},setFunc:function(K){if(st&&(K=gv[K]),vt!==K){switch(K){case ll:n.depthFunc(n.NEVER);break;case cl:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case ul:n.depthFunc(n.EQUAL);break;case fl:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=K}},setLocked:function(K){D=K},setClear:function(K){tt!==K&&(st&&(K=1-K),n.clearDepth(K),tt=K)},reset:function(){D=!1,lt=null,vt=null,tt=null,st=!1}}}function s(){let D=!1,st=null,lt=null,vt=null,tt=null,K=null,St=null,Wt=null,me=null;return{setTest:function(ae){D||(ae?$(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(ae){st!==ae&&!D&&(n.stencilMask(ae),st=ae)},setFunc:function(ae,bi,ii){(lt!==ae||vt!==bi||tt!==ii)&&(n.stencilFunc(ae,bi,ii),lt=ae,vt=bi,tt=ii)},setOp:function(ae,bi,ii){(K!==ae||St!==bi||Wt!==ii)&&(n.stencilOp(ae,bi,ii),K=ae,St=bi,Wt=ii)},setLocked:function(ae){D=ae},setClear:function(ae){me!==ae&&(n.clearStencil(ae),me=ae)},reset:function(){D=!1,st=null,lt=null,vt=null,tt=null,K=null,St=null,Wt=null,me=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,w=null,I=new se(0,0,0),L=0,E=!1,T=null,C=null,U=null,O=null,z=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=nt>=1):q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=nt>=2);let ct=null,gt={},wt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),he=new ce().fromArray(wt),de=new ce().fromArray(Zt);function j(D,st,lt,vt){let tt=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<lt;St++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(st+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return K}let B={};B[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Ts),xt(!1),mt(Rh),$(n.CULL_FACE),It($n);function $(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function at(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Et(D,st){return u[D]!==st?(n.bindFramebuffer(D,st),u[D]=st,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function pt(D,st){let lt=d,vt=!1;if(D){lt=f.get(st),lt===void 0&&(lt=[],f.set(st,lt));let tt=D.textures;if(lt.length!==tt.length||lt[0]!==n.COLOR_ATTACHMENT0){for(let K=0,St=tt.length;K<St;K++)lt[K]=n.COLOR_ATTACHMENT0+K;lt.length=tt.length,vt=!0}}else lt[0]!==n.BACK&&(lt[0]=n.BACK,vt=!0);vt&&n.drawBuffers(lt)}function Yt(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let ve={[ji]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};ve[od]=n.MIN,ve[ad]=n.MAX;let P={[ld]:n.ZERO,[cd]:n.ONE,[hd]:n.SRC_COLOR,[za]:n.SRC_ALPHA,[gd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[fd]:n.DST_ALPHA,[ud]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[dd]:n.ONE_MINUS_DST_ALPHA,[xd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function It(D,st,lt,vt,tt,K,St,Wt,me,ae){if(D===$n){x===!0&&(at(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),D!==id){if(D!==g||ae!==E){if((p!==ji||_!==ji)&&(n.blendEquation(n.FUNC_ADD),p=ji,_=ji),ae)switch(D){case oi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.ONE,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Lh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,S=null,w=null,I.set(0,0,0),L=0,g=D,E=ae}return}tt=tt||st,K=K||lt,St=St||vt,(st!==p||tt!==_)&&(n.blendEquationSeparate(ve[st],ve[tt]),p=st,_=tt),(lt!==y||vt!==v||K!==S||St!==w)&&(n.blendFuncSeparate(P[lt],P[vt],P[K],P[St]),y=lt,v=vt,S=K,w=St),(Wt.equals(I)===!1||me!==L)&&(n.blendColor(Wt.r,Wt.g,Wt.b,me),I.copy(Wt),L=me),g=D,E=!1}function Pt(D,st){D.side===Je?at(n.CULL_FACE):$(n.CULL_FACE);let lt=D.side===nn;st&&(lt=!lt),xt(lt),D.blending===oi&&D.transparent===!1?It($n):It(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;a.setTest(vt),vt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function xt(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function mt(D){D!==td?($(n.CULL_FACE),D!==C&&(D===Rh?n.cullFace(n.BACK):D===ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),C=D}function ne(D){D!==U&&(W&&n.lineWidth(D),U=D)}function yt(D,st,lt){D?($(n.POLYGON_OFFSET_FILL),(O!==st||z!==lt)&&(n.polygonOffset(st,lt),O=st,z=lt)):at(n.POLYGON_OFFSET_FILL)}function Gt(D){D?$(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Be(D){D===void 0&&(D=n.TEXTURE0+X-1),ct!==D&&(n.activeTexture(D),ct=D)}function Ce(D,st,lt){lt===void 0&&(ct===null?lt=n.TEXTURE0+X-1:lt=ct);let vt=gt[lt];vt===void 0&&(vt={type:void 0,texture:void 0},gt[lt]=vt),(vt.type!==D||vt.texture!==st)&&(ct!==lt&&(n.activeTexture(lt),ct=lt),n.bindTexture(D,st||B[D]),vt.type=D,vt.texture=st)}function R(){let D=gt[ct];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(D){he.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),he.copy(D))}function Ft(D){de.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function At(D,st){let lt=c.get(st);lt===void 0&&(lt=new WeakMap,c.set(st,lt));let vt=lt.get(D);vt===void 0&&(vt=n.getUniformBlockIndex(st,D.name),lt.set(D,vt))}function ut(D,st){let vt=c.get(st).get(D);l.get(st)!==vt&&(n.uniformBlockBinding(st,vt,D.__bindingPointIndex),l.set(st,vt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,gt={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,v=null,_=null,S=null,w=null,I=new se(0,0,0),L=0,E=!1,T=null,C=null,U=null,O=null,z=null,he.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:at,bindFramebuffer:Et,drawBuffers:pt,useProgram:Yt,setBlending:It,setMaterial:Pt,setFlipSided:xt,setCullFace:mt,setLineWidth:ne,setPolygonOffset:yt,setScissorTest:Gt,activeTexture:Be,bindTexture:Ce,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:Tt,texImage3D:it,updateUBOMapping:At,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:bt,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ct,scissor:dt,viewport:Ft,reset:qt}}function _v(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return d?new OffscreenCanvas(R,M):po("canvas")}function x(R,M,V){let Z=1,Q=Ce(R);if((Q.width>V||Q.height>V)&&(Z=V/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*Q.width),Ct=Math.floor(Z*Q.height);u===void 0&&(u=m(Y,Ct));let ot=M?m(Y,Ct):u;return ot.width=Y,ot.height=Ct,ot.getContext("2d").drawImage(R,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Ct+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,M,V,Z,Q=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=M;if(M===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),M===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),M===n.RGBA){let Ct=Q?uo:ee.getTransfer(Z);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=Ct===ue?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,M){let V;return R?M===null||M===Zn||M===Pr?V=n.DEPTH24_STENCIL8:M===hi?V=n.DEPTH32F_STENCIL8:M===Rr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===Pr?V=n.DEPTH_COMPONENT24:M===hi?V=n.DEPTH_COMPONENT32F:M===Rr&&(V=n.DEPTH_COMPONENT16),V}function S(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==De?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function w(R){let M=R.target;M.removeEventListener("dispose",w),L(M),M.isVideoTexture&&h.delete(M)}function I(R){let M=R.target;M.removeEventListener("dispose",I),T(M)}function L(R){let M=i.get(R);if(M.__webglInit===void 0)return;let V=R.source,Z=f.get(V);if(Z){let Q=Z[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(R),Object.keys(Z).length===0&&f.delete(V)}i.remove(R)}function E(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let V=R.source,Z=f.get(V);delete Z[M.__cacheKey],o.memory.textures--}function T(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let Q=0;Q<M.__webglFramebuffer[Z].length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Z][Q]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=R.textures;for(let Z=0,Q=V.length;Z<Q;Z++){let Y=i.get(V[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(R)}let C=0;function U(){C=0}function O(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function X(R,M){let V=i.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(V,R,M);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function W(R,M){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){B(V,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function nt(R,M){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){B(V,R,M);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function q(R,M){let V=i.get(R);if(R.version>0&&V.__version!==R.version){$(V,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let ct={[Mr]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Va]:n.MIRRORED_REPEAT},gt={[tn]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[De]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},wt={[Ud]:n.NEVER,[Vd]:n.ALWAYS,[Fd]:n.LESS,[Bo]:n.LEQUAL,[Od]:n.EQUAL,[kd]:n.GEQUAL,[Bd]:n.GREATER,[zd]:n.NOTEQUAL};function Zt(R,M){if(M.type===hi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===De||M.magFilter===xl||M.magFilter===Do||M.magFilter===ci||M.minFilter===De||M.minFilter===xl||M.minFilter===Do||M.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ct[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ct[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ct[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,gt[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,wt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==Do&&M.minFilter!==ci||M.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function he(R,M){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",w));let Z=M.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let Y=z(M);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[Y].usedTimes++;let Ct=Q[R.__cacheKey];Ct!==void 0&&(Q[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&E(M)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return V}function de(R,M,V){return Math.floor(Math.floor(R/V)/M)}function j(R,M,V,Z){let Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,Z,M.data);else{Y.sort((it,dt)=>it.start-dt.start);let Ct=0;for(let it=1;it<Y.length;it++){let dt=Y[Ct],Ft=Y[it],At=dt.start+dt.count,ut=de(Ft.start,M.width,4),qt=de(dt.start,M.width,4);Ft.start<=At+1&&ut===qt&&de(Ft.start+Ft.count-1,M.width,4)===ut?dt.count=Math.max(dt.count,Ft.start+Ft.count-dt.start):(++Ct,Y[Ct]=Ft)}Y.length=Ct+1;let ot=n.getParameter(n.UNPACK_ROW_LENGTH),bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let it=0,dt=Y.length;it<dt;it++){let Ft=Y[it],At=Math.floor(Ft.start/4),ut=Math.ceil(Ft.count/4),qt=At%M.width,D=Math.floor(At/M.width),st=ut,lt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,qt,D,st,lt,V,Z,M.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function B(R,M,V){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let Q=he(R,M),Y=M.source;e.bindTexture(Z,R.__webglTexture,n.TEXTURE0+V);let Ct=i.get(Y);if(Y.version!==Ct.__version||Q===!0){e.activeTexture(n.TEXTURE0+V);let ot=ee.getPrimaries(ee.workingColorSpace),bt=M.colorSpace===Jn?null:ee.getPrimaries(M.colorSpace),Tt=M.colorSpace===Jn||ot===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=x(M.image,!1,s.maxTextureSize);it=Be(M,it);let dt=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),At=v(M.internalFormat,dt,Ft,M.colorSpace,M.isVideoTexture);Zt(Z,M);let ut,qt=M.mipmaps,D=M.isVideoTexture!==!0,st=Ct.__version===void 0||Q===!0,lt=Y.dataReady,vt=S(M,it);if(M.isDepthTexture)At=_(M.format===Lr,M.type),st&&(D?e.texStorage2D(n.TEXTURE_2D,1,At,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,At,it.width,it.height,0,dt,Ft,null));else if(M.isDataTexture)if(qt.length>0){D&&st&&e.texStorage2D(n.TEXTURE_2D,vt,At,qt[0].width,qt[0].height);for(let tt=0,K=qt.length;tt<K;tt++)ut=qt[tt],D?lt&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,tt,At,ut.width,ut.height,0,dt,Ft,ut.data);M.generateMipmaps=!1}else D?(st&&e.texStorage2D(n.TEXTURE_2D,vt,At,it.width,it.height),lt&&j(M,it,dt,Ft)):e.texImage2D(n.TEXTURE_2D,0,At,it.width,it.height,0,dt,Ft,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,At,qt[0].width,qt[0].height,it.depth);for(let tt=0,K=qt.length;tt<K;tt++)if(ut=qt[tt],M.format!==mn)if(dt!==null)if(D){if(lt)if(M.layerUpdates.size>0){let St=Yh(ut.width,ut.height,M.format,M.type);for(let Wt of M.layerUpdates){let me=ut.data.subarray(Wt*St/ut.data.BYTES_PER_ELEMENT,(Wt+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Wt,ut.width,ut.height,1,dt,me)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,dt,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,At,ut.width,ut.height,it.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,dt,Ft,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,At,ut.width,ut.height,it.depth,0,dt,Ft,ut.data)}else{D&&st&&e.texStorage2D(n.TEXTURE_2D,vt,At,qt[0].width,qt[0].height);for(let tt=0,K=qt.length;tt<K;tt++)ut=qt[tt],M.format!==mn?dt!==null?D?lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,At,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?lt&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,Ft,ut.data):e.texImage2D(n.TEXTURE_2D,tt,At,ut.width,ut.height,0,dt,Ft,ut.data)}else if(M.isDataArrayTexture)if(D){if(st&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,At,it.width,it.height,it.depth),lt)if(M.layerUpdates.size>0){let tt=Yh(it.width,it.height,M.format,M.type);for(let K of M.layerUpdates){let St=it.data.subarray(K*tt/it.data.BYTES_PER_ELEMENT,(K+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,dt,Ft,St)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(M.isData3DTexture)D?(st&&e.texStorage3D(n.TEXTURE_3D,vt,At,it.width,it.height,it.depth),lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Ft,it.data)):e.texImage3D(n.TEXTURE_3D,0,At,it.width,it.height,it.depth,0,dt,Ft,it.data);else if(M.isFramebufferTexture){if(st)if(D)e.texStorage2D(n.TEXTURE_2D,vt,At,it.width,it.height);else{let tt=it.width,K=it.height;for(let St=0;St<vt;St++)e.texImage2D(n.TEXTURE_2D,St,At,tt,K,0,dt,Ft,null),tt>>=1,K>>=1}}else if(qt.length>0){if(D&&st){let tt=Ce(qt[0]);e.texStorage2D(n.TEXTURE_2D,vt,At,tt.width,tt.height)}for(let tt=0,K=qt.length;tt<K;tt++)ut=qt[tt],D?lt&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,dt,Ft,ut):e.texImage2D(n.TEXTURE_2D,tt,At,dt,Ft,ut);M.generateMipmaps=!1}else if(D){if(st){let tt=Ce(it);e.texStorage2D(n.TEXTURE_2D,vt,At,tt.width,tt.height)}lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Ft,it)}else e.texImage2D(n.TEXTURE_2D,0,At,dt,Ft,it);g(M)&&p(Z),Ct.__version=Y.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function $(R,M,V){if(M.image.length!==6)return;let Z=he(R,M),Q=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let Y=i.get(Q);if(Q.version!==Y.__version||Z===!0){e.activeTexture(n.TEXTURE0+V);let Ct=ee.getPrimaries(ee.workingColorSpace),ot=M.colorSpace===Jn?null:ee.getPrimaries(M.colorSpace),bt=M.colorSpace===Jn||Ct===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Tt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!Tt&&!it?dt[K]=x(M.image[K],!0,s.maxCubemapSize):dt[K]=it?M.image[K].image:M.image[K],dt[K]=Be(M,dt[K]);let Ft=dt[0],At=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),qt=v(M.internalFormat,At,ut,M.colorSpace),D=M.isVideoTexture!==!0,st=Y.__version===void 0||Z===!0,lt=Q.dataReady,vt=S(M,Ft);Zt(n.TEXTURE_CUBE_MAP,M);let tt;if(Tt){D&&st&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,qt,Ft.width,Ft.height);for(let K=0;K<6;K++){tt=dt[K].mipmaps;for(let St=0;St<tt.length;St++){let Wt=tt[St];M.format!==mn?At!==null?D?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,Wt.width,Wt.height,At,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,qt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,0,0,Wt.width,Wt.height,At,ut,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St,qt,Wt.width,Wt.height,0,At,ut,Wt.data)}}}else{if(tt=M.mipmaps,D&&st){tt.length>0&&vt++;let K=Ce(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,qt,K.width,K.height)}for(let K=0;K<6;K++)if(it){D?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,At,ut,dt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,dt[K].width,dt[K].height,0,At,ut,dt[K].data);for(let St=0;St<tt.length;St++){let me=tt[St].image[K].image;D?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,me.width,me.height,At,ut,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,qt,me.width,me.height,0,At,ut,me.data)}}else{D?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At,ut,dt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,At,ut,dt[K]);for(let St=0;St<tt.length;St++){let Wt=tt[St];D?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,0,0,At,ut,Wt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,St+1,qt,At,ut,Wt.image[K])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function at(R,M,V,Z,Q,Y){let Ct=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),bt=v(V.internalFormat,Ct,ot,V.colorSpace),Tt=i.get(M),it=i.get(V);if(it.__renderTarget=M,!Tt.__hasExternalTextures){let dt=Math.max(1,M.width>>Y),Ft=Math.max(1,M.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,bt,dt,Ft,M.depth,0,Ct,ot,null):e.texImage2D(Q,Y,bt,dt,Ft,0,Ct,ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,Q,it.__webglTexture,0,ne(M)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,Q,it.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(R,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let Z=M.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,Y=_(M.stencilBuffer,Q),Ct=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=ne(M);yt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,Y,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,R)}else{let Z=M.textures;for(let Q=0;Q<Z.length;Q++){let Y=Z[Q],Ct=r.convert(Y.format,Y.colorSpace),ot=r.convert(Y.type),bt=v(Y.internalFormat,Ct,ot,Y.colorSpace),Tt=ne(M);V&&yt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,bt,M.width,M.height):yt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,bt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,bt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let Q=Z.__webglTexture,Y=ne(M);if(M.depthTexture.format===Sr)yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(M.depthTexture.format===Lr)yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Yt(R){let M=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=Z}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?pt(M.__webglFramebuffer[0],R):pt(M.__webglFramebuffer,R)}else if(V){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),Et(M.__webglDepthbuffer[Z],R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Et(M.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,M,V){let Z=i.get(R);M!==void 0&&at(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Yt(R)}function P(R){let M=R.texture,V=i.get(R),Z=i.get(M);R.addEventListener("dispose",I);let Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Ct=Q.length>1;if(Ct||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ot]=[];for(let bt=0;bt<M.mipmaps.length;bt++)V.__webglFramebuffer[ot][bt]=n.createFramebuffer()}else V.__webglFramebuffer[ot]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)V.__webglFramebuffer[ot]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ot=0,bt=Q.length;ot<bt;ot++){let Tt=i.get(Q[ot]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){let bt=Q[ot];V.__webglColorRenderbuffer[ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ot]);let Tt=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),dt=v(bt.internalFormat,Tt,it,bt.colorSpace,R.isXRRenderTarget===!0),Ft=ne(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,dt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,V.__webglColorRenderbuffer[ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)at(V.__webglFramebuffer[ot][bt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt);else at(V.__webglFramebuffer[ot],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ot=0,bt=Q.length;ot<bt;ot++){let Tt=Q[ot],it=i.get(Tt),dt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(dt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),Zt(dt,Tt),at(V.__webglFramebuffer,R,Tt,n.COLOR_ATTACHMENT0+ot,dt,0),g(Tt)&&p(dt)}e.unbindTexture()}else{let ot=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Zt(ot,M),M.mipmaps&&M.mipmaps.length>0)for(let bt=0;bt<M.mipmaps.length;bt++)at(V.__webglFramebuffer[bt],R,M,n.COLOR_ATTACHMENT0,ot,bt);else at(V.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,ot,0);g(M)&&p(ot),e.unbindTexture()}R.depthBuffer&&Yt(R)}function It(R){let M=R.textures;for(let V=0,Z=M.length;V<Z;V++){let Q=M[V];if(g(Q)){let Y=y(R),Ct=i.get(Q).__webglTexture;e.bindTexture(Y,Ct),p(Y),e.unbindTexture()}}}let Pt=[],xt=[];function mt(R){if(R.samples>0){if(yt(R)===!1){let M=R.textures,V=R.width,Z=R.height,Q=n.COLOR_BUFFER_BIT,Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(R),ot=M.length>1;if(ot)for(let Tt=0;Tt<M.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let bt=R.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<M.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let it=i.get(M[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,n.NEAREST),l===!0&&(Pt.length=0,xt.length=0,Pt.push(n.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Pt.push(Y),xt.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ot)for(let Tt=0;Tt<M.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let it=i.get(M[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ne(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Be(R,M){let V=R.colorSpace,Z=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==As&&V!==Jn&&(ee.getTransfer(V)===ue?(Z!==mn||Q!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=q,this.rebindTextures=ve,this.setupRenderTarget=P,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=yt}function vv(n,t){function e(i,s=Jn){let r,o=ee.getTransfer(s);if(i===pn)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===Zn)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===kh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===mn)return n.RGBA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Dr)return n.RED;if(i===Ml)return n.RED_INTEGER;if(i===Hh)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===bl)return n.RGBA_INTEGER;if(i===No||i===Uo||i===Fo||i===Oo)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===El||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Rl||i===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Rl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vl||i===Hl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xl||i===ql||i===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Zl||i===Jl||i===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new To(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Io(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new ou,p={},y=e.getContextAttributes(),v=null,_=null,S=[],w=[],I=new Jt,L=null,E=new Ze;E.viewport=new ce;let T=new Ze;T.viewport=new ce;let C=[E,T],U=new al,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=S[B];return $===void 0&&($=new Tr,S[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=S[B];return $===void 0&&($=new Tr,S[B]=$),$.getGripSpace()},this.getHand=function(B){let $=S[B];return $===void 0&&($=new Tr,S[B]=$),$.getHandSpace()};function X(B){let $=w.indexOf(B.inputSource);if($===-1)return;let at=S[$];at!==void 0&&(at.update(B.inputSource,B.frame,c||o),at.dispatchEvent({type:B.type,data:B.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let B=0;B<S.length;B++){let $=w[B];$!==null&&(w[B]=null,S[B].disconnect($))}O=null,z=null,g.reset();for(let B in p)delete p[B];t.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,j.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,Et=null,pt=null;y.depth&&(pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=y.stencil?Lr:Sr,Et=y.stencil?Pr:Zn);let Yt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new fn(f.textureWidth,f.textureHeight,{format:mn,type:pn,depthTexture:new ns(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fn(d.framebufferWidth,d.framebufferHeight,{format:mn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(B){for(let $=0;$<B.removed.length;$++){let at=B.removed[$],Et=w.indexOf(at);Et>=0&&(w[Et]=null,S[Et].disconnect(at))}for(let $=0;$<B.added.length;$++){let at=B.added[$],Et=w.indexOf(at);if(Et===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=w.length){w.push(at),Et=Yt;break}else if(w[Yt]===null){w[Yt]=at,Et=Yt;break}if(Et===-1)break}let pt=S[Et];pt&&pt.connect(at)}}let q=new k,ct=new k;function gt(B,$,at){q.setFromMatrixPosition($.matrixWorld),ct.setFromMatrixPosition(at.matrixWorld);let Et=q.distanceTo(ct),pt=$.projectionMatrix.elements,Yt=at.projectionMatrix.elements,ve=pt[14]/(pt[10]-1),P=pt[14]/(pt[10]+1),It=(pt[9]+1)/pt[5],Pt=(pt[9]-1)/pt[5],xt=(pt[8]-1)/pt[0],mt=(Yt[8]+1)/Yt[0],ne=ve*xt,yt=ve*mt,Gt=Et/(-xt+mt),Be=Gt*-xt;if($.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Be),B.translateZ(Gt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),pt[10]===-1)B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ce=ve+Gt,R=P+Gt,M=ne-Be,V=yt+(Et-Be),Z=It*P/R*Ce,Q=Pt*P/R*Ce;B.projectionMatrix.makePerspective(M,V,Z,Q,Ce,R),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function wt(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let $=B.near,at=B.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(at=g.depthFar)),U.near=T.near=E.near=$,U.far=T.far=E.far=at,(O!==U.near||z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,z=U.far),U.layers.mask=B.layers.mask|6,E.layers.mask=U.layers.mask&3,T.layers.mask=U.layers.mask&5;let Et=B.parent,pt=U.cameras;wt(U,Et);for(let Yt=0;Yt<pt.length;Yt++)wt(pt[Yt],Et);pt.length===2?gt(U,E,T):U.projectionMatrix.copy(E.projectionMatrix),Zt(B,U,Et)};function Zt(B,$,at){at===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(at.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ga*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(B){return p[B]};let he=null;function de(B,$){if(h=$.getViewerPose(c||o),m=$,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Et=!1;at.length!==U.cameras.length&&(U.cameras.length=0,Et=!0);for(let P=0;P<at.length;P++){let It=at[P],Pt=null;if(d!==null)Pt=d.getViewport(It);else{let mt=u.getViewSubImage(f,It);Pt=mt.viewport,P===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let xt=C[P];xt===void 0&&(xt=new Ze,xt.layers.enable(P),xt.viewport=new ce,C[P]=xt),xt.matrix.fromArray(It.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(It.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),P===0&&(U.matrix.copy(xt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Et===!0&&U.cameras.push(xt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let P=u.getDepthInformation(at[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let P=0;P<at.length;P++){let It=at[P].camera;if(It){let Pt=p[It];Pt||(Pt=new To,p[It]=Pt);let xt=u.getCameraImage(It);Pt.sourceTexture=xt}}}}for(let at=0;at<S.length;at++){let Et=w[at],pt=S[at];Et!==null&&pt!==void 0&&pt.update(Et,$,c||o)}he&&he(B,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),m=null}let j=new yp;j.setAnimationLoop(de),this.setAnimationLoop=function(B){he=B},this.dispose=function(){}}},Fs=new ai,Sv=new le;function bv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Wh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Fs.copy(_),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),g.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(Fs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(m(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),S=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,I=_.length;w<I;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,T=L.length;E<T;E++){let C=L[E];if(d(C,w,E,S)===!0){let U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value],z=0;for(let X=0;X<O.length;X++){let W=O[X],nt=x(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,U+z,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,z),z+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,S){let w=y.value,I=v+"_"+_;if(S[I]===void 0)return typeof w=="number"||typeof w=="boolean"?S[I]=w:S[I]=w.clone(),!0;{let L=S[I];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return S[I]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function m(y){let v=y.uniforms,_=0,S=16;for(let I=0,L=v.length;I<L;I++){let E=Array.isArray(v[I])?v[I]:[v[I]];for(let T=0,C=E.length;T<C;T++){let U=E[T],O=Array.isArray(U.value)?U.value:[U.value];for(let z=0,X=O.length;z<X;z++){let W=O[z],nt=x(W),q=_%S,ct=q%nt.boundary,gt=q+ct;_+=ct,gt!==0&&S-gt<nt.storage&&(_+=S-gt),U.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=nt.storage}}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nc=class{constructor(t={}){let{canvas:e=Hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Tn;let w=0,I=0,L=null,E=-1,T=null,C=new ce,U=new ce,O=null,z=new se(0),X=0,W=e.width,nt=e.height,q=1,ct=null,gt=null,wt=new ce(0,0,W,nt),Zt=new ce(0,0,W,nt),he=!1,de=new bo,j=!1,B=!1,$=new le,at=new k,Et=new ce,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ve(){return L===null?q:1}let P=i;function It(b,N){return e.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),P===null){let N="webgl2";if(P=It(N,b),P===null)throw It(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Pt,xt,mt,ne,yt,Gt,Be,Ce,R,M,V,Z,Q,Y,Ct,ot,bt,Tt,it,dt,Ft,At,ut,qt;function D(){Pt=new H1(P),Pt.init(),At=new vv(P,Pt),xt=new U1(P,Pt,t,At),mt=new xv(P,Pt),xt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),ne=new X1(P),yt=new sv,Gt=new _v(P,Pt,mt,yt,xt,At,ne),Be=new O1(_),Ce=new V1(_),R=new K0(P),ut=new D1(P,R),M=new G1(P,R,ne,ut),V=new Y1(P,M,R,ne),it=new q1(P,xt,Gt),ot=new F1(yt),Z=new iv(_,Be,Ce,Pt,xt,ut,ot),Q=new bv(_,yt),Y=new ov,Ct=new fv(Pt),Tt=new L1(_,Be,Ce,mt,V,d,l),bt=new mv(_,V,xt),qt=new wv(P,ne,xt,mt),dt=new N1(P,Pt,ne),Ft=new W1(P,Pt,ne),ne.programs=Z.programs,_.capabilities=xt,_.extensions=Pt,_.properties=yt,_.renderLists=Y,_.shadowMap=bt,_.state=mt,_.info=ne}D();let st=new au(_,P);this.xr=st,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(W,nt,!1))},this.getSize=function(b){return b.set(W,nt)},this.setSize=function(b,N,H=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,nt=N,e.width=Math.floor(b*q),e.height=Math.floor(N*q),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(W*q,nt*q).floor()},this.setDrawingBufferSize=function(b,N,H){W=b,nt=N,q=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(wt)},this.setViewport=function(b,N,H,G){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,N,H,G),mt.viewport(C.copy(wt).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Zt)},this.setScissor=function(b,N,H,G){b.isVector4?Zt.set(b.x,b.y,b.z,b.w):Zt.set(b,N,H,G),mt.scissor(U.copy(Zt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(b){mt.setScissorTest(he=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){gt=b},this.getClearColor=function(b){return b.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,H=!0){let G=0;if(b){let F=!1;if(L!==null){let et=L.texture.format;F=et===bl||et===Sl||et===Ml}if(F){let et=L.texture.type,ft=et===pn||et===Zn||et===Rr||et===Pr||et===vl||et===yl,Mt=Tt.getClearColor(),_t=Tt.getClearAlpha(),Ut=Mt.r,Bt=Mt.g,Lt=Mt.b;ft?(m[0]=Ut,m[1]=Bt,m[2]=Lt,m[3]=_t,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=Ut,x[1]=Bt,x[2]=Lt,x[3]=_t,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}N&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Tt.dispose(),Y.dispose(),Ct.dispose(),yt.dispose(),Be.dispose(),Ce.dispose(),V.dispose(),ut.dispose(),qt.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",ii),st.removeEventListener("sessionend",Tf),vs.stop()};function lt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let b=ne.autoReset,N=bt.enabled,H=bt.autoUpdate,G=bt.needsUpdate,F=bt.type;D(),ne.autoReset=b,bt.enabled=N,bt.autoUpdate=H,bt.needsUpdate=G,bt.type=F}function tt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function K(b){let N=b.target;N.removeEventListener("dispose",K),St(N)}function St(b){Wt(b),yt.remove(b)}function Wt(b){let N=yt.get(b).programs;N!==void 0&&(N.forEach(function(H){Z.releaseProgram(H)}),b.isShaderMaterial&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,G,F,et){N===null&&(N=pt);let ft=F.isMesh&&F.matrixWorld.determinant()<0,Mt=Zm(b,N,H,G,F);mt.setMaterial(G,ft);let _t=H.index,Ut=1;if(G.wireframe===!0){if(_t=M.getWireframeAttribute(H),_t===void 0)return;Ut=2}let Bt=H.drawRange,Lt=H.attributes.position,jt=Bt.start*Ut,fe=(Bt.start+Bt.count)*Ut;et!==null&&(jt=Math.max(jt,et.start*Ut),fe=Math.min(fe,(et.start+et.count)*Ut)),_t!==null?(jt=Math.max(jt,0),fe=Math.min(fe,_t.count)):Lt!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,Lt.count));let Ae=fe-jt;if(Ae<0||Ae===1/0)return;ut.setup(F,G,Mt,H,_t);let ge,pe=dt;if(_t!==null&&(ge=R.get(_t),pe=Ft,pe.setIndex(ge)),F.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*ve()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(F.isLine){let Nt=G.linewidth;Nt===void 0&&(Nt=1),mt.setLineWidth(Nt*ve()),F.isLineSegments?pe.setMode(P.LINES):F.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else F.isPoints?pe.setMode(P.POINTS):F.isSprite&&pe.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))pe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Nt=F._multiDrawStarts,Se=F._multiDrawCounts,ie=F._multiDrawCount,Sn=_t?R.get(_t).bytesPerElement:1,ar=yt.get(G).currentProgram.getUniforms();for(let bn=0;bn<ie;bn++)ar.setValue(P,"_gl_DrawID",bn),pe.render(Nt[bn]/Sn,Se[bn])}else if(F.isInstancedMesh)pe.renderInstances(jt,Ae,F.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Se=Math.min(H.instanceCount,Nt);pe.renderInstances(jt,Ae,Se)}else pe.render(jt,Ae)};function me(b,N,H){b.transparent===!0&&b.side===Je&&b.forceSinglePass===!1?(b.side=nn,b.needsUpdate=!0,ma(b,N,H),b.side=qn,b.needsUpdate=!0,ma(b,N,H),b.side=Je):ma(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),p=Ct.get(H),p.init(N),v.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let Mt=et[ft];me(Mt,H,F),G.add(Mt)}else me(et,H,F),G.add(et)}),p=v.pop(),G},this.compileAsync=function(b,N,H=null){let G=this.compile(b,N,H);return new Promise(F=>{function et(){if(G.forEach(function(ft){yt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){F(b);return}setTimeout(et,10)}Pt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ae=null;function bi(b){ae&&ae(b)}function ii(){vs.stop()}function Tf(){vs.start()}let vs=new yp;vs.setAnimationLoop(bi),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(b){ae=b,st.setAnimationLoop(b),b===null?vs.stop():vs.start()},st.addEventListener("sessionstart",ii),st.addEventListener("sessionend",Tf),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,L),p=Ct.get(b,v.length),p.init(N),v.push(p),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),de.setFromProjectionMatrix($,Xn,N.reversedDepth),B=this.localClippingEnabled,j=ot.init(this.clippingPlanes,B),g=Y.get(b,y.length),g.init(),y.push(g),st.enabled===!0&&st.isPresenting===!0){let et=_.xr.getDepthSensingMesh();et!==null&&$c(et,N,-1/0,_.sortObjects)}$c(b,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ct,gt),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(g,b),this.info.render.frame++,j===!0&&ot.beginShadows();let H=p.state.shadowsArray;bt.render(H,b,N),j===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let et=N.cameras;if(F.length>0)for(let ft=0,Mt=et.length;ft<Mt;ft++){let _t=et[ft];Cf(G,F,b,_t)}Yt&&Tt.render(b);for(let ft=0,Mt=et.length;ft<Mt;ft++){let _t=et[ft];Af(g,b,_t,_t.viewport)}}else F.length>0&&Cf(G,F,b,N),Yt&&Tt.render(b),Af(g,b,N);L!==null&&I===0&&(Gt.updateMultisampleRenderTarget(L),Gt.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(_,b,N),ut.resetDefaultState(),E=-1,T=null,v.pop(),v.length>0?(p=v[v.length-1],j===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function $c(b,N,H,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||de.intersectsSprite(b)){G&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let ft=V.update(b),Mt=b.material;Mt.visible&&g.push(b,ft,Mt,H,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||de.intersectsObject(b))){let ft=V.update(b),Mt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Et.copy(ft.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(Mt)){let _t=ft.groups;for(let Ut=0,Bt=_t.length;Ut<Bt;Ut++){let Lt=_t[Ut],jt=Mt[Lt.materialIndex];jt&&jt.visible&&g.push(b,ft,jt,H,Et.z,Lt)}}else Mt.visible&&g.push(b,ft,Mt,H,Et.z,null)}}let et=b.children;for(let ft=0,Mt=et.length;ft<Mt;ft++)$c(et[ft],N,H,G)}function Af(b,N,H,G){let F=b.opaque,et=b.transmissive,ft=b.transparent;p.setupLightsView(H),j===!0&&ot.setGlobalState(_.clippingPlanes,H),G&&mt.viewport(C.copy(G)),F.length>0&&pa(F,N,H),et.length>0&&pa(et,N,H),ft.length>0&&pa(ft,N,H),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Cf(b,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new fn(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Ir:pn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let et=p.state.transmissionRenderTarget[G.id],ft=G.viewport||C;et.setSize(ft.z*_.transmissionResolutionScale,ft.w*_.transmissionResolutionScale);let Mt=_.getRenderTarget(),_t=_.getActiveCubeFace(),Ut=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(z),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Tt.render(H);let Bt=_.toneMapping;_.toneMapping=Di;let Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),j===!0&&ot.setGlobalState(_.clippingPlanes,G),pa(b,H,G),Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let fe=0,Ae=N.length;fe<Ae;fe++){let ge=N[fe],pe=ge.object,Nt=ge.geometry,Se=ge.material,ie=ge.group;if(Se.side===Je&&pe.layers.test(G.layers)){let Sn=Se.side;Se.side=nn,Se.needsUpdate=!0,Rf(pe,H,G,Nt,Se,ie),Se.side=Sn,Se.needsUpdate=!0,jt=!0}}jt===!0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et))}_.setRenderTarget(Mt,_t,Ut),_.setClearColor(z,X),Lt!==void 0&&(G.viewport=Lt),_.toneMapping=Bt}function pa(b,N,H){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=b.length;F<et;F++){let ft=b[F],Mt=ft.object,_t=ft.geometry,Ut=ft.group,Bt=ft.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),Mt.layers.test(H.layers)&&Rf(Mt,N,H,_t,Bt,Ut)}}function Rf(b,N,H,G,F,et){b.onBeforeRender(_,N,H,G,F,et),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,N,H,G,b,et),F.transparent===!0&&F.side===Je&&F.forceSinglePass===!1?(F.side=nn,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,b,et),F.side=qn,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,b,et),F.side=Je):_.renderBufferDirect(H,N,G,F,b,et),b.onAfterRender(_,N,H,G,F,et)}function ma(b,N,H){N.isScene!==!0&&(N=pt);let G=yt.get(b),F=p.state.lights,et=p.state.shadowsArray,ft=F.state.version,Mt=Z.getParameters(b,F.state,et,N,H),_t=Z.getProgramCacheKey(Mt),Ut=G.programs;G.environment=b.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(b.isMeshStandardMaterial?Ce:Be).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",K),Ut=new Map,G.programs=Ut);let Bt=Ut.get(_t);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===ft)return Pf(b,Mt),Bt}else Mt.uniforms=Z.getUniforms(b),b.onBeforeCompile(Mt,_),Bt=Z.acquireProgram(Mt,_t),Ut.set(_t,Bt),G.uniforms=Mt.uniforms;let Lt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=ot.uniform),Pf(b,Mt),G.needsLights=Km(b),G.lightsStateVersion=ft,G.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function If(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Or.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Pf(b,N){let H=yt.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Zm(b,N,H,G,F){N.isScene!==!0&&(N=pt),Gt.resetTextureUnits();let et=N.fog,ft=G.isMeshStandardMaterial?N.environment:null,Mt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:As,_t=(G.isMeshStandardMaterial?Ce:Be).get(G.envMap||ft),Ut=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Bt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!H.morphAttributes.position,jt=!!H.morphAttributes.normal,fe=!!H.morphAttributes.color,Ae=Di;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=ge!==void 0?ge.length:0,Nt=yt.get(G),Se=p.state.lights;if(j===!0&&(B===!0||b!==T)){let je=b===T&&G.id===E;ot.setState(G,b,je)}let ie=!1;G.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Se.state.version||Nt.outputColorSpace!==Mt||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==_t||G.fog===!0&&Nt.fog!==et||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ut||Nt.vertexTangents!==Bt||Nt.morphTargets!==Lt||Nt.morphNormals!==jt||Nt.morphColors!==fe||Nt.toneMapping!==Ae||Nt.morphTargetsCount!==pe)&&(ie=!0):(ie=!0,Nt.__version=G.version);let Sn=Nt.currentProgram;ie===!0&&(Sn=ma(G,N,F));let ar=!1,bn=!1,io=!1,be=Sn.getUniforms(),Ln=Nt.uniforms;if(mt.useProgram(Sn.program)&&(ar=!0,bn=!0,io=!0),G.id!==E&&(E=G.id,bn=!0),ar||T!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),be.setValue(P,"projectionMatrix",b.projectionMatrix),be.setValue(P,"viewMatrix",b.matrixWorldInverse);let cn=be.map.cameraPosition;cn!==void 0&&cn.setValue(P,at.setFromMatrixPosition(b.matrixWorld)),xt.logarithmicDepthBuffer&&be.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),T!==b&&(T=b,bn=!0,io=!0)}if(F.isSkinnedMesh){be.setOptional(P,F,"bindMatrix"),be.setOptional(P,F,"bindMatrixInverse");let je=F.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),be.setValue(P,"boneTexture",je.boneTexture,Gt))}F.isBatchedMesh&&(be.setOptional(P,F,"batchingTexture"),be.setValue(P,"batchingTexture",F._matricesTexture,Gt),be.setOptional(P,F,"batchingIdTexture"),be.setValue(P,"batchingIdTexture",F._indirectTexture,Gt),be.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&be.setValue(P,"batchingColorTexture",F._colorsTexture,Gt));let Dn=H.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&it.update(F,H,Sn),(bn||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,be.setValue(P,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ln.envMap.value=_t,Ln.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ln.envMapIntensity.value=N.environmentIntensity),bn&&(be.setValue(P,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&Jm(Ln,io),et&&G.fog===!0&&Q.refreshFogUniforms(Ln,et),Q.refreshMaterialUniforms(Ln,G,q,nt,p.state.transmissionRenderTarget[b.id]),Or.upload(P,If(Nt),Ln,Gt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Or.upload(P,If(Nt),Ln,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(P,"center",F.center),be.setValue(P,"modelViewMatrix",F.modelViewMatrix),be.setValue(P,"normalMatrix",F.normalMatrix),be.setValue(P,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let je=G.uniformsGroups;for(let cn=0,Zc=je.length;cn<Zc;cn++){let ys=je[cn];qt.update(ys,Sn),qt.bind(ys,Sn)}}return Sn}function Jm(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Km(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,N,H){let G=yt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),yt.get(b.texture).__webglTexture=N,yt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let H=yt.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};let Qm=P.createFramebuffer();this.setRenderTarget=function(b,N=0,H=0){L=b,w=N,I=H;let G=!0,F=null,et=!1,ft=!1;if(b){let _t=yt.get(b);if(_t.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(_t.__webglFramebuffer===void 0)Gt.setupRenderTarget(b);else if(_t.__hasExternalTextures)Gt.rebindTextures(b,yt.get(b.texture).__webglTexture,yt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Lt=b.depthTexture;if(_t.__boundDepthTexture!==Lt){if(Lt!==null&&yt.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(b)}}let Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ft=!0);let Bt=yt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Bt[N])?F=Bt[N][H]:F=Bt[N],et=!0):b.samples>0&&Gt.useMultisampledRTT(b)===!1?F=yt.get(b).__webglMultisampledFramebuffer:Array.isArray(Bt)?F=Bt[H]:F=Bt,C.copy(b.viewport),U.copy(b.scissor),O=b.scissorTest}else C.copy(wt).multiplyScalar(q).floor(),U.copy(Zt).multiplyScalar(q).floor(),O=he;if(H!==0&&(F=Qm),mt.bindFramebuffer(P.FRAMEBUFFER,F)&&G&&mt.drawBuffers(b,F),mt.viewport(C),mt.scissor(U),mt.setScissorTest(O),et){let _t=yt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,H)}else if(ft){let _t=N;for(let Ut=0;Ut<b.textures.length;Ut++){let Bt=yt.get(b.textures[Ut]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,H,_t)}}else if(b!==null&&H!==0){let _t=yt.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_t.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(b,N,H,G,F,et,ft,Mt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t){mt.bindFramebuffer(P.FRAMEBUFFER,_t);try{let Ut=b.textures[Mt],Bt=Ut.format,Lt=Ut.type;if(!xt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&H>=0&&H<=b.height-F&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(N,H,G,F,At.convert(Bt),At.convert(Lt),et))}finally{let Ut=L!==null?yt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,G,F,et,ft,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=yt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(_t=_t[ft]),_t)if(N>=0&&N<=b.width-G&&H>=0&&H<=b.height-F){mt.bindFramebuffer(P.FRAMEBUFFER,_t);let Ut=b.textures[Mt],Bt=Ut.format,Lt=Ut.type;if(!xt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Mt),P.readPixels(N,H,G,F,At.convert(Bt),At.convert(Lt),0);let fe=L!==null?yt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,fe);let Ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gd(P,Ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(jt),P.deleteSync(Ae),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,H=0){let G=Math.pow(2,-H),F=Math.floor(b.image.width*G),et=Math.floor(b.image.height*G),ft=N!==null?N.x:0,Mt=N!==null?N.y:0;Gt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,ft,Mt,F,et),mt.unbindTexture()};let jm=P.createFramebuffer(),t0=P.createFramebuffer();this.copyTextureToTexture=function(b,N,H=null,G=null,F=0,et=null){et===null&&(F!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ft,Mt,_t,Ut,Bt,Lt,jt,fe,Ae,ge=b.isCompressedTexture?b.mipmaps[et]:b.image;if(H!==null)ft=H.max.x-H.min.x,Mt=H.max.y-H.min.y,_t=H.isBox3?H.max.z-H.min.z:1,Ut=H.min.x,Bt=H.min.y,Lt=H.isBox3?H.min.z:0;else{let Dn=Math.pow(2,-F);ft=Math.floor(ge.width*Dn),Mt=Math.floor(ge.height*Dn),b.isDataArrayTexture?_t=ge.depth:b.isData3DTexture?_t=Math.floor(ge.depth*Dn):_t=1,Ut=0,Bt=0,Lt=0}G!==null?(jt=G.x,fe=G.y,Ae=G.z):(jt=0,fe=0,Ae=0);let pe=At.convert(N.format),Nt=At.convert(N.type),Se;N.isData3DTexture?(Gt.setTexture3D(N,0),Se=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Se=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Se=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let ie=P.getParameter(P.UNPACK_ROW_LENGTH),Sn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ar=P.getParameter(P.UNPACK_SKIP_PIXELS),bn=P.getParameter(P.UNPACK_SKIP_ROWS),io=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ge.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ut),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Lt);let be=b.isDataArrayTexture||b.isData3DTexture,Ln=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let Dn=yt.get(b),je=yt.get(N),cn=yt.get(Dn.__renderTarget),Zc=yt.get(je.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let ys=0;ys<_t;ys++)be&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(b).__webglTexture,F,Lt+ys),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,et,Ae+ys)),P.blitFramebuffer(Ut,Bt,ft,Mt,jt,fe,ft,Mt,P.DEPTH_BUFFER_BIT,P.NEAREST);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||yt.has(b)){let Dn=yt.get(b),je=yt.get(N);mt.bindFramebuffer(P.READ_FRAMEBUFFER,jm),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,t0);for(let cn=0;cn<_t;cn++)be?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dn.__webglTexture,F,Lt+cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dn.__webglTexture,F),Ln?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,et,Ae+cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,et),F!==0?P.blitFramebuffer(Ut,Bt,ft,Mt,jt,fe,ft,Mt,P.COLOR_BUFFER_BIT,P.NEAREST):Ln?P.copyTexSubImage3D(Se,et,jt,fe,Ae+cn,Ut,Bt,ft,Mt):P.copyTexSubImage2D(Se,et,jt,fe,Ut,Bt,ft,Mt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ln?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Se,et,jt,fe,Ae,ft,Mt,_t,pe,Nt,ge.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Se,et,jt,fe,Ae,ft,Mt,_t,pe,ge.data):P.texSubImage3D(Se,et,jt,fe,Ae,ft,Mt,_t,pe,Nt,ge):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,jt,fe,ft,Mt,pe,Nt,ge.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,jt,fe,ge.width,ge.height,pe,ge.data):P.texSubImage2D(P.TEXTURE_2D,et,jt,fe,ft,Mt,pe,Nt,ge);P.pixelStorei(P.UNPACK_ROW_LENGTH,ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Sn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ar),P.pixelStorei(P.UNPACK_SKIP_ROWS,bn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,io),et===0&&N.generateMipmaps&&P.generateMipmap(Se),mt.unbindTexture()},this.initRenderTarget=function(b){yt.get(b).__webglFramebuffer===void 0&&Gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Gt.setTextureCube(b,0):b.isData3DTexture?Gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Gt.setTexture2DArray(b,0):Gt.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){w=0,I=0,L=null,mt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var rs=class{constructor(t,e){this.a=new t(e),this.n=0}need(t){if(this.n+t<=this.a.length)return;let e=new this.a.constructor(Math.max(this.a.length*2,this.n+t));e.set(this.a.subarray(0,this.n)),this.a=e}get view(){return this.a.slice(0,this.n)}},Ev=n=>[n>>16&255,n>>8&255,n&255],A=(n,t=.6,e=0,i=0)=>({c:Ev(n),r:t*255|0,m:e*255|0,g:Math.min(255,i*51|0)}),fi=new k,sc=new k,zs=class n{constructor(t=4096,e=!1){this.U=e?new rs(Float32Array,t*2):null,this.uv=[0,0],this.P=new rs(Float32Array,t*3),this.N=new rs(Int8Array,t*4),this.C=new rs(Uint8Array,t*4),this.S=new rs(Uint8Array,t*4),this.I=new rs(Uint32Array,t*6),this.v=0,this.m=new le,this.stack=[],this.rot=!1,this.team=0,this.k=1,this.knife=null,this.cover=null,this.stub=null,this.busy=!1}group(t,e){let i=this.team;return this.team=this.teamOf?this.teamOf(t):0,e(this),this.team=i,this}section(t,e,i,s=Tv){let r=this.knife;return this.knife={y:t+.0037,z:e+.0041,cap:s},i(this),this.knife=r,this}at(t,e,i,s,r=0,o=0,a=0){let l=this.m,c=this.rot,h=new le().makeTranslation(t,e,i);return(r||o||a)&&(o&&h.multiply(new le().makeRotationY(o)),r&&h.multiply(new le().makeRotationX(r)),a&&h.multiply(new le().makeRotationZ(a))),this.m=l.clone().multiply(h),this.rot=c||!!(r||o||a),s(this),this.m=l,this.rot=c,this}vert(t,e,i,s,r,o,a){let l=this.m.elements,c=l[0]*t+l[4]*e+l[8]*i+l[12],h=l[1]*t+l[5]*e+l[9]*i+l[13],u=l[2]*t+l[6]*e+l[10]*i+l[14],f=s,d=r,m=o;this.rot&&(f=l[0]*s+l[4]*r+l[8]*o,d=l[1]*s+l[5]*r+l[9]*o,m=l[2]*s+l[6]*r+l[10]*o);let{P:x,N:g,C:p,S:y}=this;return x.need(3),g.need(4),p.need(4),y.need(4),x.a[x.n++]=c,x.a[x.n++]=h,x.a[x.n++]=u,g.a[g.n]=f*127,g.a[g.n+1]=d*127,g.a[g.n+2]=m*127,g.n+=4,p.a[p.n++]=a.c[0],p.a[p.n++]=a.c[1],p.a[p.n++]=a.c[2],p.a[p.n++]=this.team,y.a[y.n++]=a.r,y.a[y.n++]=a.m,y.a[y.n++]=a.g,y.a[y.n++]=a.id||0,this.U&&(this.U.need(2),this.U.a[this.U.n++]=this.uv[0],this.U.a[this.U.n++]=this.uv[1]),this.v++}tri(t,e,i){let s=this.I;s.need(3),s.a[s.n++]=t,s.a[s.n++]=e,s.a[s.n++]=i}face(t,e){let i=t.length,s=t[0],r=t[1],o=t[2];fi.set(r[0]-s[0],r[1]-s[1],r[2]-s[2]),sc.set(o[0]-s[0],o[1]-s[1],o[2]-s[2]),fi.cross(sc).normalize();let a=this.v;for(let l of t)this.vert(l[0],l[1],l[2],fi.x,fi.y,fi.z,e);for(let l=1;l<i-1;l++)this.tri(a,a+l,a+l+1)}box(t,e,i,s,r,o,a,l=0){let c=t/2,h=e/2,u=i/2;this.k&&l>0&&(l=Math.min(l,c*.9,h*.9,u*.9));let f=(g,p,y)=>[s+g,r+p,o+y];if(!l)return this.face([f(-c,-h,u),f(c,-h,u),f(c,h,u),f(-c,h,u)],a),this.face([f(c,-h,-u),f(-c,-h,-u),f(-c,h,-u),f(c,h,-u)],a),this.face([f(c,-h,u),f(c,-h,-u),f(c,h,-u),f(c,h,u)],a),this.face([f(-c,-h,-u),f(-c,-h,u),f(-c,h,u),f(-c,h,-u)],a),this.face([f(-c,h,u),f(c,h,u),f(c,h,-u),f(-c,h,-u)],a),this.face([f(-c,-h,-u),f(c,-h,-u),f(c,-h,u),f(-c,-h,u)],a),this;let d=c-l,m=h-l,x=u-l;this.face([f(-d,-m,u),f(d,-m,u),f(d,m,u),f(-d,m,u)],a),this.face([f(d,-m,-u),f(-d,-m,-u),f(-d,m,-u),f(d,m,-u)],a),this.face([f(c,-m,x),f(c,-m,-x),f(c,m,-x),f(c,m,x)],a),this.face([f(-c,-m,-x),f(-c,-m,x),f(-c,m,x),f(-c,m,-x)],a),this.face([f(-d,h,x),f(d,h,x),f(d,h,-x),f(-d,h,-x)],a),this.face([f(-d,-h,-x),f(d,-h,-x),f(d,-h,x),f(-d,-h,x)],a),this.face([f(-d,m,u),f(d,m,u),f(d,h,x),f(-d,h,x)],a),this.face([f(-d,h,-x),f(d,h,-x),f(d,m,-u),f(-d,m,-u)],a),this.face([f(-d,-h,x),f(d,-h,x),f(d,-m,u),f(-d,-m,u)],a),this.face([f(-d,-m,-u),f(d,-m,-u),f(d,-h,-x),f(-d,-h,-x)],a),this.face([f(d,-m,u),f(c,-m,x),f(c,m,x),f(d,m,u)],a),this.face([f(-c,-m,x),f(-d,-m,u),f(-d,m,u),f(-c,m,x)],a),this.face([f(c,-m,-x),f(d,-m,-u),f(d,m,-u),f(c,m,-x)],a),this.face([f(-d,-m,-u),f(-c,-m,-x),f(-c,m,-x),f(-d,m,-u)],a),this.face([f(c,m,x),f(c,m,-x),f(d,h,-x),f(d,h,x)],a),this.face([f(-d,h,x),f(-d,h,-x),f(-c,m,-x),f(-c,m,x)],a),this.face([f(d,-h,x),f(d,-h,-x),f(c,-m,-x),f(c,-m,x)],a),this.face([f(-c,-m,x),f(-c,-m,-x),f(-d,-h,-x),f(-d,-h,x)],a);for(let g of[1,-1])for(let p of[1,-1])for(let y of[1,-1]){let v=[f(g*c,p*m,y*x),f(g*d,p*h,y*x),f(g*d,p*m,y*u)];this.face(g*p*y>0?v:[v[0],v[2],v[1]],a)}return this}span(t,e,i,s,r,o,a,l=0){return this.box(e-t,s-i,o-r,(t+e)/2,(i+s)/2,(r+o)/2,a,l)}corners(t,e,i,s,r,o){let a=e/2,l=i/2,c=(h,u,f)=>[s+h,r+u,o+f];return{Z:()=>[c(-a,-l,0),c(a,-l,0),c(a,l,0),c(-a,l,0)],z:()=>[c(a,-l,0),c(-a,-l,0),c(-a,l,0),c(a,l,0)],X:()=>[c(0,-l,a),c(0,-l,-a),c(0,l,-a),c(0,l,a)],x:()=>[c(0,-l,-a),c(0,-l,a),c(0,l,a),c(0,l,-a)],Y:()=>[c(-a,0,l),c(a,0,l),c(a,0,-l),c(-a,0,-l)],y:()=>[c(-a,0,-l),c(a,0,-l),c(a,0,l),c(-a,0,l)]}[t]()}plate(t,e,i,s,r,o,a){return this.face(this.corners(t,e,i,s,r,o),a),this}card(t,e,[i,s,r,o]=[0,0,1,1]){let[a,l,,c]=t;fi.set(l[0]-a[0],l[1]-a[1],l[2]-a[2]),sc.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]),fi.cross(sc).normalize();let h=this.v,u=[[i,s],[r,s],[r,o],[i,o]];return t.forEach((f,d)=>{this.uv=u[d],this.vert(f[0],f[1],f[2],fi.x,fi.y,fi.z,e)}),this.tri(h,h+1,h+2),this.tri(h,h+2,h+3),h}lathe(t,e,i,s,r,{seg:o=24,axis:a="y",a0:l=0,a1:c=Math.PI*2,smooth:h=!1}={}){let u=a==="y"?(x,g,p,y)=>[e+x*y,i+g,s+x*p]:a==="x"?(x,g,p,y)=>[e+g,i+x*p,s+x*y]:(x,g,p,y)=>[e+x*p,i+x*y,s+g],f=a==="y"?(x,g,p,y)=>[x*y,g,x*p]:a==="x"?(x,g,p,y)=>[g,x*p,x*y]:(x,g,p,y)=>[x*p,x*y,g],d=t.map((x,g)=>!h||g===t.length-1?null:0),m=(x,g)=>{let p=t[g][0]-t[x][0],y=t[g][1]-t[x][1],v=Math.hypot(p,y)||1;return[y/v,-p/v]};for(let x=0;x<t.length-1;x++){let g=m(x,x+1),p=g,y=g;if(h){if(x>0){let w=m(x-1,x);p=[w[0]+g[0],w[1]+g[1]]}if(x<t.length-2){let w=m(x+1,x+2);y=[w[0]+g[0],w[1]+g[1]]}let _=Math.hypot(...p)||1,S=Math.hypot(...y)||1;p=[p[0]/_,p[1]/_],y=[y[0]/S,y[1]/S]}let v=this.v;for(let _=0;_<=o;_++){let S=l+(c-l)*_/o,w=Math.cos(S),I=Math.sin(S),L=u(t[x][0],t[x][1],w,I),E=u(t[x+1][0],t[x+1][1],w,I),T=f(p[0],p[1],w,I),C=f(y[0],y[1],w,I);this.vert(L[0],L[1],L[2],T[0],T[1],T[2],r),this.vert(E[0],E[1],E[2],C[0],C[1],C[2],r)}for(let _=0;_<o;_++){let S=v+_*2,w=t[x][0]<1e-6,I=t[x+1][0]<1e-6;w||this.tri(S,S+2,S+1),I||this.tri(S+1,S+2,S+3)}}return this}cyl(t,e,i,s,r,o,a={}){let l=a.c||0,c=a.r2??t,h=l?[[0,0],[t-l,0],[t,l],[c,e-l],[c-l,e],[0,e]]:[[0,0],[t,0],[c,e],[0,e]];return this.lathe(h,i,s,r,o,{seg:20,...a})}pipe(t,e,i,s,r,o,a,l={}){return this.lathe([[t,0],[e,0],[e,i],[t,i],[t,0]],s,r,o,a,{seg:28,...l})}torus(t,e,i,s,r,o,{seg:a=40,sides:l=10,axis:c="y",a0:h=0,a1:u=Math.PI*2}={}){let f=[];for(let x=0;x<=l;x++){let g=-Math.PI/2+x/l*Math.PI*2;f.push([t+e*Math.cos(g),e*Math.sin(g)])}let d=this.v,m=c==="y"?(x,g,p,y)=>[x*y,g,x*p]:c==="x"?(x,g,p,y)=>[g,x*p,x*y]:(x,g,p,y)=>[x*p,x*y,g];for(let x=0;x<=a;x++){let g=h+(u-h)*x/a,p=Math.cos(g),y=Math.sin(g);for(let v=0;v<=l;v++){let _=m(f[v][0],f[v][1],p,y),S=m((f[v][0]-t)/e,f[v][1]/e,p,y);this.vert(i+_[0],s+_[1],r+_[2],S[0],S[1],S[2],o)}}for(let x=0;x<a;x++)for(let g=0;g<l;g++){let p=d+x*(l+1)+g,y=p+l+1;this.tri(p,y,p+1),this.tri(p+1,y,y+1)}return this}tube(t,e,i,{b:s=0,seg:r=10,arc:o=6,caps:a=!0}={}){let l=t.map(d=>new k(...d)),c=[l[0].clone()];for(let d=1;d<l.length-1;d++){let m=Array.isArray(s)?s[Math.min(d,s.length-1)]:s,x=l[d-1].clone().sub(l[d]),g=l[d+1].clone().sub(l[d]),p=x.length(),y=g.length();x.divideScalar(p),g.divideScalar(y);let v=Math.acos(Math.max(-1,Math.min(1,x.dot(g)))),_=Math.min(m/Math.tan(v/2),p*.49,y*.49);if(!m||v>3.13){c.push(l[d].clone());continue}let S=_*Math.tan(v/2),w=x.clone().add(g).normalize(),I=l[d].clone().addScaledVector(w,S/Math.sin(v/2)),L=l[d].clone().addScaledVector(x,_).sub(I),E=l[d].clone().addScaledVector(g,_).sub(I),T=Math.PI-v,C=L.clone().cross(E).normalize();for(let U=0;U<=o;U++)c.push(I.clone().add(L.clone().applyAxisAngle(C,T*U/o)))}c.push(l[l.length-1].clone());let h=c.map((d,m)=>{let x=c[Math.max(0,m-1)];return c[Math.min(c.length-1,m+1)].clone().sub(x).normalize()}),u=Math.abs(h[0].y)<.9?new k(0,1,0):new k(1,0,0);u.sub(h[0].clone().multiplyScalar(u.dot(h[0]))).normalize();let f=this.v;c.forEach((d,m)=>{u.sub(h[m].clone().multiplyScalar(u.dot(h[m]))).normalize();let x=h[m].clone().cross(u),g=m>0&&m<c.length-1&&!s?1/Math.max(.5,h[m].dot(c[m+1].clone().sub(d).normalize())):1;for(let p=0;p<=r;p++){let y=p/r*Math.PI*2,v=Math.cos(y),_=Math.sin(y),S=u.x*v+x.x*_,w=u.y*v+x.y*_,I=u.z*v+x.z*_;this.vert(d.x+S*e*g,d.y+w*e*g,d.z+I*e*g,S,w,I,i)}});for(let d=0;d<c.length-1;d++)for(let m=0;m<r;m++){let x=f+d*(r+1)+m,g=x+r+1;this.tri(x,x+1,g),this.tri(x+1,g+1,g)}if(a)for(let[d,m]of[[0,-1],[c.length-1,1]]){let x=c[d],g=h[d],p=f+d*(r+1),y=this.vert(x.x,x.y,x.z,g.x*m,g.y*m,g.z*m,i),v=this.v;for(let _=0;_<=r;_++){let S=(p+_)*3,w=this.P.a,I=null;this.raw(w[S],w[S+1],w[S+2],g.x*m,g.y*m,g.z*m,i)}for(let _=0;_<r;_++)m>0?this.tri(y,v+_,v+_+1):this.tri(y,v+_+1,v+_)}return this}raw(t,e,i,s,r,o,a){let l=this.m,c=this.rot,h=l.elements,u=s,f=r,d=o;c&&(u=h[0]*s+h[4]*r+h[8]*o,f=h[1]*s+h[5]*r+h[9]*o,d=h[2]*s+h[6]*r+h[10]*o),this.m=Ep,this.rot=!1;let m=this.vert(t,e,i,u,f,d,a);return this.m=l,this.rot=c,m}prism(t,e,i,s,r,o,{axis:a="y",holes:l=[],side:c=o}={}){let h=a==="y"?(p,y,v)=>[i+p,s+v,r-y]:a==="x"?(p,y,v)=>[i+v,s+y,r-p]:(p,y,v)=>[i+p,s+y,r+v],u=t.map(p=>new Jt(p[0],p[1])),f=l.map(p=>p.map(y=>new Jt(y[0],y[1])));Yn.isClockWise(u)&&u.reverse();for(let p of f)Yn.isClockWise(p)||p.reverse();let d=Yn.triangulateShape(u,f),m=u.concat(...f),x=h(0,0,1).map((p,y)=>p-h(0,0,0)[y]),g=this.v;for(let p of m){let y=h(p.x,p.y,e);this.vert(y[0],y[1],y[2],x[0],x[1],x[2],o)}for(let p of d)this.tri(g+p[0],g+p[1],g+p[2]);g=this.v;for(let p of m){let y=h(p.x,p.y,0);this.vert(y[0],y[1],y[2],-x[0],-x[1],-x[2],o)}for(let p of d)this.tri(g+p[0],g+p[2],g+p[1]);for(let p of[u,...f])for(let y=0;y<p.length;y++){let v=p[y],_=p[(y+1)%p.length];this.face([h(v.x,v.y,0),h(_.x,_.y,0),h(_.x,_.y,e),h(v.x,v.y,e)],c)}return this}carve(t,e){let{P:i,N:s,C:r,S:o,I:a}=this,{y:l,z:c,cap:h}=this.knife,u=this.stub||=new n(1024),f=!1,d=!1;u.team=this.team;for(let _=t;_<this.v;_++)i.a[_*3+1]>l&&(f=!0),i.a[_*3+2]>c&&(d=!0);if(!f||!d){let _=u.v-t;for(let[S,w,I]of[[i,u.P,3],[s,u.N,4],[r,u.C,4],[o,u.S,4]]){let L=S.n-t*I;w.need(L),w.a.set(S.a.subarray(t*I,S.n),w.n),w.n+=L,S.n=t*I}u.I.need(a.n-e);for(let S=e;S<a.n;S++)u.I.a[u.I.n++]=a.a[S]+_;a.n=e,u.v+=this.v-t,this.v=t;return}let m=[];for(let _=e;_<a.n;_+=3)m.push([0,1,2].map(S=>{let w=a.a[_+S];return[i.a[w*3],i.a[w*3+1],i.a[w*3+2],s.a[w*4]/127,s.a[w*4+1]/127,s.a[w*4+2]/127]}));let x=t,g={c:[r.a[x*4],r.a[x*4+1],r.a[x*4+2]],r:o.a[x*4],m:o.a[x*4+1],g:o.a[x*4+2],id:o.a[x*4+3]},p=this.cover||=new n(1024);p.team=this.team;let y={...h,id:255};this.v=t,i.n=t*3,s.n=r.n=o.n=t*4,a.n=e,p.m=u.m=Ep,p.rot=u.rot=!1;let v=(_,S,w)=>{if(S.length<3)return;let I=_.v;for(let L of S)_.vert(L[0],L[1],L[2],L[3],L[4],L[5],w);for(let L=1;L<S.length-1;L++)_.tri(I,I+L,I+L+1)};for(let _ of m){let S=_.filter(L=>L[1]>l).length,w=_.filter(L=>L[2]>c).length;if(!S||!w){v(u,_,g);continue}if(S===3&&w===3){v(p,_,g);continue}v(u,Vo(_,1,l,-1),g);let I=Vo(_,1,l,1);v(u,Vo(I,2,c,-1),g),v(p,Vo(I,2,c,1),g)}for(let[_,S,w,I]of[[1,l,2,c],[2,c,1,l]])for(let L of Av(m,_,S)){let E=_===1?[0,1,0]:[0,0,1],T=Vo(L.map(X=>[...X,...E]),w,I,1);if(T.length<3)continue;let[C,U,O]=T;(_===1?(U[2]-C[2])*(O[0]-C[0])-(U[0]-C[0])*(O[2]-C[2]):(U[0]-C[0])*(O[1]-C[1])-(U[1]-C[1])*(O[0]-C[0]))<0&&T.reverse(),v(u,T,y)}}get tris(){return this.I.n/3}geometry(){let t=new en;return t.setAttribute("position",new _e(this.P.view,3)),t.setAttribute("normal",new _e(this.N.view,4,!0)),t.setAttribute("color",new _e(this.C.view,4,!0)),t.setAttribute("pbr",new _e(this.S.view,4,!0)),this.U&&t.setAttribute("uv",new _e(this.U.view,2)),t.setIndex(new _e(this.I.view,1)),t}},Ep=new le,Tv=A(15493680,.7);for(let n of["box","lathe","prism","tube","torus"]){let t=zs.prototype[n];zs.prototype[n]=function(...e){if(!this.knife||this.busy)return t.apply(this,e);let i=this.v,s=this.I.n;return this.busy=!0,t.apply(this,e),this.busy=!1,this.carve(i,s),this}}function Vo(n,t,e,i){let s=[];for(let r=0;r<n.length;r++){let o=n[r],a=n[(r+1)%n.length],l=(o[t]-e)*i,c=(a[t]-e)*i;if(l>=0&&s.push(o),l>=0!=c>=0){let h=l/(l-c);s.push(o.map((u,f)=>u+(a[f]-u)*h))}}return s}function Av(n,t,e){let i=[];for(let f of n){let d=[];for(let m=0;m<3;m++){let x=f[m],g=f[(m+1)%3],p=x[t]-e,y=g[t]-e;if(p>0!=y>0){let v=p/(p-y);d.push([0,1,2].map(_=>x[_]+(g[_]-x[_])*v))}}d.length===2&&Math.hypot(...d[0].map((m,x)=>m-d[1][x]))>1e-4&&i.push(d)}let[s,r]=t===1?[0,2]:[0,1],o=[],a=(f,d)=>Math.abs(f[s]-d[s])+Math.abs(f[r]-d[r]);for(;i.length;){let f=[...i.pop()];for(;;){let d=f.at(-1),m=.06,x=-1,g=0;if(i.forEach((y,v)=>{for(let _ of[0,1]){let S=a(y[_],d);S<m&&(m=S,x=v,g=_)}}),x<0)break;let p=i.splice(x,1)[0];f.push(p[1-g])}a(f[0],f.at(-1))<.06&&f.pop(),f.length>2&&o.push(f.map(d=>new Jt(d[s],d[r])))}let l=f=>Math.abs(Yn.area(f)),c=(f,d)=>{let m=!1;for(let x=0,g=d.length-1;x<d.length;g=x++)d[x].y>f.y!=d[g].y>f.y&&f.x<(d[g].x-d[x].x)*(f.y-d[x].y)/(d[g].y-d[x].y)+d[x].x&&(m=!m);return m};o.sort((f,d)=>l(d)-l(f));let h=o.map((f,d)=>o.slice(0,d).filter(m=>c(f[0],m)).length),u=[];return o.forEach((f,d)=>{if(h[d]%2||l(f)<.001)return;let m=o.filter((g,p)=>p>d&&h[p]===h[d]+1&&c(g[0],f));Yn.isClockWise(f)&&f.reverse();for(let g of m)Yn.isClockWise(g)||g.reverse();let x=f.concat(...m);for(let g of Yn.triangulateShape(f,m))u.push(g.map(p=>t===1?[x[p].x,e,x[p].y]:[x[p].x,x[p].y,e]))}),u}var Tp=(n,t,e,i=5,s=0,r=0)=>{let o=[],a=n/2-e,l=t/2-e;for(let[c,h,u]of[[a,l,0],[-a,l,1],[-a,-l,2],[a,-l,3]])for(let f=0;f<=i;f++){let d=(u+f/i)*Math.PI/2;o.push([s+c+e*Math.cos(d),r+h+e*Math.sin(d)])}return o};var Ni=950,Ge={w:240,d:160,t:1.6},Ap=Ni-Ge.t;var zr=-6259,Cp=Ni+26.5,Qe=-4510,Ui={x0:-3196,x1:-596,zones:8,pitch:325,cut:60},cu=0,rc=-7250,oc=790,ac={printer:[-6819,-5699,900,-200],placer:[-5420,-3700,878,-484],oven:[-3320,-480,950,60],aoi:[-430,430,898,-220]},Cv={top:1,front:.644,side:.574,shade:.355,topShade:.6},Rv=n=>(n/=255)<=.04045?n/12.92:((n+.055)/1.055)**2.4,Iv=n=>Math.round(255*Math.min(1,Math.max(0,n<=.0031308?n*12.92:1.055*n**(1/2.4)-.055))),Kt=(n,t="front")=>[16,8,0].reduce((e,i)=>e|Iv(Rv(n>>i&255)/Cv[t])<<i,0),J={white:A(15856111,.55),ivory:A(15920339,.5),pale:A(14213868,.45),grey:A(11120051,.55),steelgrey:A(12239044,.6,.95),slate:A(5661296,.5,.1),dark:A(2831424,.5),black:A(1383202,.45),chrome:A(15001320,.22,1),gold:A(14723386,.35,.6),cut:A(15493680,.7),cutdim:A(15762767,.7),floor:A(15396073,.8),line:A(16180886,.8),blue:A(3112918,.45),green:A(2063692,.4),red:A(13777454,.4),ledGreen:A(5046074,.4,0,3.2),ledAmber:A(16753722,.4,0,1.2),ledRed:A(16730682,.4,0,1.2)};var ke={sun:[4,7,5],sunShare:.3985,sky:.6015,side:.347,soft:1.2,grain:2.4,ao:.62,aoFar:230,aoNear:34,clay:15855852,box:{min:[-7900,-16,-1750],max:[1560,2300,1520]},wide:{min:[-11500,-1900,-5200],max:[5200,5600,4600]},ground:.134},cc=96,Kn=`
precision highp float; precision highp int; precision highp sampler2DShadow;
uniform vec3 uSun, uCam; uniform vec4 uLight; uniform vec3 uClay; uniform float uTone, uTime;
float hash12(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056,.00583715)))); }
vec3 toLin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045, c)); }
vec3 toOut(vec3 c){ c = clamp(c, 0., 1.); return mix(c*12.92, 1.055*pow(c, vec3(1./2.4))-.055, step(.0031308, c)); }
`,hc=`
uniform float uShow; uniform vec4 uFly[${cc}];
vec4 fly(){ return uFly[int(color.a*255.+.5)]; }`,uc=`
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
`,fc="in vec4 color, pbr;",hu=Kn+fc+hc+`
out vec3 vW, vN; out vec4 vC, vS; out float vHere, vGone;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); vHere = f.w; vGone = f.x; w.xyz += f.xyz;
  float id = floor(pbr.w*255.+.5); if(id > uShow) w.xyz = vec3(0., -1e5, 0.);
  vW = w.xyz; vN = mat3(modelMatrix)*normal; vC = vec4(toLin(color.rgb), 1.); vS = vec4(pbr.xyz*vec3(1.,1.,5.), pbr.w);
  gl_Position = projectionMatrix*viewMatrix*w;
}`,Rp=Kn+uc+`
in vec3 vW, vN; in vec4 vC, vS; in float vHere; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  vec3 n = normalize(vN); float t = tone(vW.x);
  vec3 c = shade(mix(uClay, vC.rgb, t), mix(.9, max(vS.x,.06), t), vS.y*t, vS.z*t, vW, n);
  frag = vec4(toOut(c), 1.);
}`,Lp=`
uniform vec4 uKnife; uniform vec4 uCuts[4]; in vec3 vW; in float vHere, vGone;
vec4 knife(){ vec4 k = vec4(0.); float x = vW.x-vGone; if(uKnife.w > .5) for(int i=0;i<4;i++) if(x > uCuts[i].x && x < uCuts[i].y) k = uCuts[i]; return k; }
bool cut(vec4 k){ return (k.x != 0. || k.y != 0.) && vW.y > k.z && vW.z > k.w; }`,Pv=Kn+uc+Lp+`
in vec3 vN; in vec4 vC, vS; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  vec4 k = knife(); if(cut(k)) discard;
  float t = tone(vW.x);
  if(!gl_FrontFacing){ vec3 d = vW-uCam; float a = d.y < 0. ? (k.z-uCam.y)/d.y : 9., b = d.z < 0. ? (k.w-uCam.z)/d.z : 9.; frag = vec4(toOut(shade(mix(uClay, toLin(vec3(.925,.416,.188)), t), .6, 0., 0., vW, a < b ? vec3(0.,1.,0.) : vec3(0.,0.,1.))), 1.); return; }
  frag = vec4(toOut(shade(mix(uClay, vC.rgb, t), mix(.9, max(vS.x,.06), t), vS.y*t, vS.z*t, vW, normalize(vN))), 1.);
}`,Lv=Kn+fc+hc+`
uniform vec2 uShift; out vec3 vW, vN; out vec4 vC, vS; out vec2 vUv; out float vHere;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); vHere = f.w; w.xyz += f.xyz;
  float id = floor(pbr.w*255.+.5); if(id > uShow) w.xyz = vec3(0., -1e5, 0.);
  vW = w.xyz; vN = mat3(modelMatrix)*normal; vC = vec4(toLin(color.rgb), 1.); vS = vec4(pbr.xyz*vec3(1.,1.,5.), pbr.w); vUv = uv + uShift;
  gl_Position = projectionMatrix*viewMatrix*w;
}`,Dv=Kn+uc+`
uniform sampler2D tMap; uniform float uLit, uCut; in vec3 vW, vN; in vec4 vC, vS; in vec2 vUv; in float vHere; out vec4 frag;
void main(){
  if(vHere < 1. && grain() >= vHere) discard;
  vec4 m = texture(tMap, vUv); if(m.a < uCut) discard;
  vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n; float t = tone(vW.x); vec3 a = toLin(m.rgb)*vC.rgb;
  vec3 c = uLit > .5 ? shade(mix(uClay, a, t), mix(.9, vS.x, t), vS.y*t, vS.z*t, vW, n)
                     : mix(shade(uClay, .9, 0., 0., vW, n), a, t);
  frag = vec4(toOut(c), 1.);
}`,Ip=Kn+fc+hc+`
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); w.xyz += f.xyz; float id = floor(pbr.w*255.+.5);
  if(id > uShow || f.w < .5) w.xyz = vec3(0.,-1e5,0.); gl_Position = projectionMatrix*viewMatrix*w; }`,Pp="precision mediump float; out vec4 frag; void main(){ frag = vec4(1.); }",Nv=Kn+fc+hc+`
out vec3 vW; out float vHere, vGone;
void main(){
  vec4 f = fly(), w = modelMatrix*vec4(position, 1.); w.xyz += f.xyz; vW = w.xyz; vHere = f.w; vGone = f.x; float id = floor(pbr.w*255.+.5);
  if(id > uShow || f.w < .5) w.xyz = vec3(0.,-1e5,0.); gl_Position = projectionMatrix*viewMatrix*w; }`,Uv=Kn+Lp+"out vec4 frag; void main(){ if(cut(knife())) discard; frag = vec4(1.); }",Fv=Kn+"out vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",Ov=Kn+uc+"uniform float uDark; in vec3 vW; out vec4 frag; void main(){ float a = uDark*(1.-shadow(vW, vec3(0.,1.,0.))); if(a < .002) discard; frag = vec4(0., 0., 0., a); }",Bv="out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Dp=`
precision highp float; uniform highp sampler2D tDepth; uniform vec2 uNF; uniform vec4 uProj; in vec2 vUv; out vec4 frag;
float far(vec2 u){ float d = textureLod(tDepth, u, 0.).r; return d >= 1. ? 1e9 : uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 at(vec2 u){ float z = far(u); return vec3((u*uProj.xy+uProj.zw)*z, -z); }`,zv=Dp+`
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
}`,kv=Dp+`
uniform sampler2D tAo; uniform vec2 uStep;
void main(){
  float z = far(vUv); if(z > 1e8){ frag = vec4(1.); return; }
  float s = texture(tAo, vUv).r*.3, w = .3;
  for(int i=1;i<4;i++) for(int j=-1;j<2;j+=2){ vec2 q = vUv+uStep*float(i*j)*1.35; float g = (i==1?.22:i==2?.12:.05)*exp(-abs(far(q)-z)/(z*.006+1.)); s += textureLod(tAo,q,0.).r*g; w += g; }
  frag = vec4(s/w);
}`,Vv=`
precision highp float; uniform sampler2D tScene, tAo; uniform float uAo, uEdge; uniform vec4 uRect; uniform vec2 uView; in vec2 vUv; out vec4 frag;
void main(){
  vec4 c = texture(tScene, vUv); float a = texture(tAo, vUv).r; c.rgb *= mix(1., a, uAo);
  vec2 q = uRect.xy+vec2(vUv.x,1.-vUv.y)*uRect.zw, m = min(q, 1.-q)*uView;         // distance to the frame in CSS px of the original
  float e = smoothstep(0., 47., m.x)*smoothstep(0., 47., m.y); c *= mix(1., e, uEdge); frag = c;
}`,kr=new k,lc=class{constructor(t,{low:e=!1}={}){this.r=t,this.low=e;let i=new k(...ke.sun).normalize();t.autoClear=!1,t.setClearColor(0,0),t.sortObjects=!0;let s=r=>new k(...[16,8,0].map(o=>{let a=(r>>o&255)/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4}));this.u={uSun:{value:i},uCam:{value:new k},uClay:{value:s(ke.clay)},uFly:{value:Array.from({length:cc},()=>new ce(0,0,0,1))},uKnife:{value:new ce(0,0,0,1)},uCuts:{value:Object.values(ac).map(r=>new ce(...r))},uTone:{value:1},uGrain:{value:1},uTime:{value:0},uLight:{value:new ce(ke.sky,ke.side,ke.sunShare/i.y,.26)},tFix:{value:null},tMove:{value:null},uFixM:{value:new le},uMoveM:{value:new le},uTexel:{value:new ce(0,0,ke.soft,1)},uTexMove:{value:1/1536},uShadowOn:{value:1}},this.showAll={value:999},this.solid=this.mat(hu,Rp,{uShow:this.showAll}),this.cover=this.mat(hu,Pv,{uShow:this.showAll},{side:Je}),this.depth=this.mat(Ip,Pp,{uShow:this.showAll},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Je}),this.cover.twin=this.mat(Nv,Uv,{uShow:this.showAll},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Je}),this.initShadow(),this.initPost(),this.scene=new Ar,this.fixDirty=!0,this.ground()}mat(t,e,i={},s={}){return new dn({glslVersion:Nr,vertexShader:t,fragmentShader:e,uniforms:{...this.u,...i},side:qn,...s})}solidOwn(){let t={value:999},e=this.mat(hu,Rp,{uShow:t});return e.own=t,e.twin=this.mat(Ip,Pp,{uShow:t},{polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3,side:Je}),e}image(t,{lit:e=!0,cut:i=0,both:s=!1}={}){let r={value:new Jt},o=this.mat(Lv,Dv,{tMap:{value:t},uLit:{value:e?1:0},uCut:{value:i},uShift:r,uShow:{value:999}},s?{side:Je}:{});return o.shift=r.value,o}specks(t,e,i={},{slim:s=1}={}){let r=new en,o=new Float32Array(t*3);for(let u=0;u<t;u++)o[u*3]=(u+.5)/t;r.setAttribute("position",new _e(o,3));let a=Kn+`uniform float uPxPerRad, uLeast; out vec4 vC; ${Object.keys(i).map(u=>`uniform ${Array.isArray(i[u].value)?"vec"+i[u].value.length:i[u].value?.isVector3?"vec3":"float"} ${u};`).join("")}
float rnd(float n){ return fract(sin(n*127.1)*43758.5453); }
void main(){ float i = position.x, size = 4., alpha = 1.; vec3 p = vec3(0.), col = vec3(1.); ${e}
  vec4 v = viewMatrix*vec4(p,1.); gl_Position = projectionMatrix*v; float s = size*uPxPerRad/max(1.,-v.z); vC = vec4(toOut(col), alpha*mix(.6, 1., clamp(s/uLeast,0.,1.))*step(1., uTone)); gl_PointSize = max(s, uLeast); }`,l=`precision highp float; in vec4 vC; out vec4 frag; void main(){ vec2 q = gl_PointCoord*2.-1.; q.x *= ${s.toFixed(1)}; float a = vC.a*smoothstep(1., .55, dot(q,q)); if(a < .02) discard; frag = vec4(vC.rgb, a); }`,c=this.mat(a,l,{uPxPerRad:this.pxPerRad,uLeast:this.leastPx,...i},{transparent:!0,depthWrite:!1,blending:oi}),h=new wo(r,c);return h.frustumCulled=!1,h.userData.noShadow=!0,h}ground(){let t=new en,e=ke.box.min[1];t.setAttribute("position",new _e(new Float32Array([-19e3,e,9e3,13e3,e,9e3,13e3,e,-9e3,-19e3,e,-9e3]),3)),t.setIndex([0,1,2,0,2,3]);let i=new He(t,this.mat(Fv,Ov,{uDark:{value:ke.ground}},{transparent:!0,depthWrite:!1,blending:oi}));i.frustumCulled=!1,i.renderOrder=-1,i.matrixAutoUpdate=!1,i.userData.noShadow=i.userData.ground=!0,this.scene.add(i)}initShadow(){let t=this.u.uSun.value,e=new k(1,0,0).addScaledVector(t,-t.x).normalize(),i=t.clone().cross(e).normalize();this.basis={X:e,Y:i,Z:t.clone()};let[s,r]=this.span(ke.box),o=2048,a=Math.min(o,Math.round(o*(r[1]-s[1])/(r[0]-s[0])/64)*64),l=(c,h)=>{let u=new fn(c,h,{format:Dr,type:pn,minFilter:tn,magFilter:tn,generateMipmaps:!1});return u.depthTexture=new ns(c,h,Zn),u.depthTexture.compareFunction=Bo,u.depthTexture.minFilter=u.depthTexture.magFilter=De,u};this.fix=l(o,a),this.move=l(this.low?1024:1536,this.low?1024:1536),this.u.uTexel.value.x=1/o,this.u.uTexel.value.y=1/a,this.u.uTexMove.value=1/this.move.width,this.u.tFix.value=this.fix.depthTexture,this.u.tMove.value=this.move.depthTexture,this.frame(ke.box)}span(t){let e=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9],{X:s,Y:r,Z:o}=this.basis;for(let a=0;a<8;a++)kr.set(a&1?t.min[0]:t.max[0],a&2?t.min[1]:t.max[1],a&4?t.min[2]:t.max[2]),[s,r,o].forEach((l,c)=>{let h=kr.dot(l);e[c]=Math.min(e[c],h),i[c]=Math.max(i[c],h)});return[e,i]}frame(t){let[e,i]=this.span(t);this.framed=t,this.fixCam=this.sunCam(e[0],i[0],e[1],i[1],e[2],i[2],this.u.uFixM.value,this.fixCam),this.depthRange=[e[2],i[2]],this.u.uShadowOn.value=t===ke.box?1:2,this.fixDirty=!0}sunCam(t,e,i,s,r,o,a,l=new Ps){let{X:c,Y:h,Z:u}=this.basis;return l.matrixAutoUpdate=!1,l.matrix.makeBasis(c,h,u).setPosition(kr.copy(u).multiplyScalar(o+10)),l.matrixWorld.copy(l.matrix),l.matrixWorldInverse.copy(l.matrix).invert(),l.left=t,l.right=e,l.bottom=i,l.top=s,l.near=0,l.far=o-r+20,l.updateProjectionMatrix(),l.matrixWorldAutoUpdate=!1,a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),l}cast(t,e,i){let s=this.r,r=new Set(t),o=this.all.filter(l=>!r.has(l)),a=t.map(l=>l.material);o.forEach(l=>{l.visible=!1}),t.forEach(l=>{l.material=l.material.twin||this.depth}),s.setRenderTarget(e),s.clear(!0,!0,!1),s.render(this.scene,i),s.setRenderTarget(null),o.forEach(l=>{l.visible=!0}),t.forEach((l,c)=>{l.material=a[c]})}initPost(){let t=new en;t.setAttribute("position",new _e(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),t.setAttribute("uv",new _e(new Float32Array([0,0,2,0,0,2]),2));let e=(s,r)=>new dn({glslVersion:Nr,vertexShader:Bv,fragmentShader:s,uniforms:r,depthTest:!1,depthWrite:!1,blending:$n}),i=this.p={tDepth:{value:null},uNF:{value:new Jt},uProj:{value:new ce},uPx:{value:new Jt},uRad:{value:40},uScale:{value:1},tAo:{value:null},uStep:{value:new Jt},tScene:{value:null},uAo:{value:ke.ao},uEdge:{value:0},uRect:{value:new ce(0,0,1,1)},uView:{value:new Jt(1080,682)}};this.aoMat=e(zv.replaceAll("TAPS",this.low?"7":"12"),i),this.blurMat=e(kv,i),this.finMat=e(Vv,i),this.quad=new He(t,this.finMat),this.quad.frustumCulled=!1,this.qs=new Ar,this.qs.add(this.quad),this.qc=new Ps(-1,1,1,-1,0,1),this.pxPerRad={value:1},this.leastPx={value:1.4}}size(t,e){if(this.w===t&&this.h===e)return;this.w=t,this.h=e,this.main?.dispose(),this.ao1?.dispose(),this.ao2?.dispose(),this.main=new fn(t,e,{samples:4,format:mn,type:pn,minFilter:De,magFilter:De,generateMipmaps:!1}),this.main.depthTexture=new ns(t,e,Zn);let i=()=>new fn(Math.ceil(t/2),Math.ceil(e/2),{format:Dr,type:pn,minFilter:De,magFilter:De,depthBuffer:!1,generateMipmaps:!1});this.ao1=i(),this.ao2=i()}render(t,{dist:e=5e3,at:i=[0,950,0],edge:s=0,rect:r=[0,0,1,1],target:o=null}={}){let a=this.r,l=this.p;t.updateMatrixWorld(),this.u.uCam.value.setFromMatrixPosition(t.matrixWorld),this.scene.updateMatrixWorld(),this.all=[];let c=[],h=[];this.scene.traverseVisible(_=>{(_.isMesh||_.isPoints)&&(this.all.push(_),_.userData.noShadow||(_.userData.fixed?c:h).push(_))});let u=this.moving?ke.wide:ke.box;u!==this.framed&&this.frame(u),this.fixDirty&&(this.cast(c,this.fix,this.fixCam),this.fixDirty=!1);let{X:f,Y:d}=this.basis,m=Math.min(4900,Math.max(ke.grain*this.move.width,e*.33));kr.set(...i);let x=kr.dot(f),g=kr.dot(d);this.moveCam=this.sunCam(x-m,x+m,g-m,g+m,...this.depthRange,this.u.uMoveM.value,this.moveCam),this.u.uTexel.value.w=Math.max(1,m/900),this.cast(h,this.move,this.moveCam),a.setRenderTarget(this.main),a.clear(),this.pxPerRad.value=this.h*.5*t.projectionMatrix.elements[5],this.leastPx.value=Math.max(1.7,this.h/330),this.u.uGrain.value=Math.max(1,Math.round(this.h/690)),a.render(this.scene,t);let p=t.projectionMatrix.elements;l.uNF.value.set(t.near,t.far),l.uProj.value.set(2/p[0],2/p[5],(p[8]-1)/p[0],(p[9]-1)/p[5]),l.tDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.ao1.width,1/this.ao1.height);let y=Math.min(1,Math.max(0,(e-800)/12e3));l.uRad.value=ke.aoNear+(ke.aoFar-ke.aoNear)*y,l.uScale.value=.5*p[0];let v=(_,S)=>{this.quad.material=_,a.setRenderTarget(S),a.render(this.qs,this.qc)};v(this.aoMat,this.ao1),l.tAo.value=this.ao1.texture,l.uStep.value.set(l.uPx.value.x,0),v(this.blurMat,this.ao2),l.tAo.value=this.ao2.texture,l.uStep.value.set(0,l.uPx.value.y),v(this.blurMat,this.ao1),l.tAo.value=this.ao1.texture,l.tScene.value=this.main.texture,l.uEdge.value=s,l.uRect.value.set(...r),a.setRenderTarget(o),a.clear(),v(this.finMat,o),a.setRenderTarget(null)}dispose(){this.scene.traverse(t=>{t.geometry?.dispose(),t.material&&(t.material.uniforms?.tMap?.value?.dispose(),t.material.dispose())}),[this.fix,this.move,this.main,this.ao1,this.ao2].forEach(t=>{t?.depthTexture?.dispose(),t?.dispose()}),[this.solid,this.depth,this.aoMat,this.blurMat,this.finMat].forEach(t=>t.dispose()),this.quad.geometry.dispose()}};var Ee=(n,t=0,e=1)=>n<t?t:n>e?e:n,ye=(n,t,e)=>n+(t-n)*e,Fi=n=>(n=Ee(n),n*n*(3-2*n)),ks=n=>(n=Ee(n),n*n*n*(n*(n*6-15)+10)),Qn=(n,t,e,i=Fi)=>i((n-t)/(e-t)),jn=(n,t,e=Fi)=>{if(n<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(n<t[i][0])return ye(t[i-1][1],t[i][1],e((n-t[i-1][0])/(t[i][0]-t[i-1][0])));return t[t.length-1][1]};var sn=(n,t)=>(n%t+t)%t;var uu={loader:[-2422,1298,910,.7217,1.514,.83,.935],unloader:[2572,885,848,.66,2.13,.77,.87],printer:[-2013,1782,873,.7117,1.582,.83,.935],printerFrame:[-1162,2555,501,.7083,1.632,.8,.9],printerHead:[-634,2892,-649,.7033,1.636,.8,.9],placer:[-454,-1707,1825,.708,1.702,.81,.935],placerFrame:[522,2340,-684,.695,1.752,.8,.91],placerHead:[709,3522,1421,.685,1.834,.8,.91],feeders:[-830,641,2735,.6925,1.76,.82,.94],trolley:[576,-886,2881,.6883,1.823,.8,.935],links:[-120,-1552,1073,.7167,1.553,.82,.92],oven:[1697,-1689,1703,.6808,1.89,.79,.93],belt:[434,622,-1910,.6817,1.982,.8,.91],aoi:[2270,1603,1324,.6725,1.96,.79,.89],aoiFrame:[1489,2528,-523,.6658,1.992,.79,.89],aoiHead:[889,3171,773,.6617,2.042,.79,.89],cabinet:[509,1777,-2167,.7275,1.451,.865,.97],gas:[375,1662,-2379,.7275,1.451,.865,.97],bench:[711,1998,-1577,.7275,1.451,.865,.97],spare:[331,1585,-2544,.7275,1.451,.865,.97],boards:[0,2330,1680,.6533,2.15,.77,.87],magazineIn:[-202,2498,1522,.6417,2.15,.77,.87],magazineOut:[-25,2241,1731,.6533,2.15,.77,.87],hall:[-206,-1424,407,.7333,1.415,.87,.985]},Hv=[[/^printer\.head/,"printerHead"],[/^(printer\.(frame|stencil|vision)|conveyor\.printer)/,"printerFrame"],[/^printer/,"printer"],[/^placer\.head/,"placerHead"],[/^(placer\.frame|conveyor\.placer)/,"placerFrame"],[/^placer/,"placer"],[/^(stand\.|conveyor\.(exit|out))/,"links"],[/^oven\.belt/,"belt"],[/^oven/,"oven"],[/^aoi\.(gantry|head)/,"aoiHead"],[/^(aoi\.frame|conveyor\.aoi)/,"aoiFrame"],[/^aoi/,"aoi"],[/^rack\.in\.boards/,"magazineIn"],[/^rack\.out\.boards/,"magazineOut"],[/^rack\.in|^loader/,"loader"],[/^rack\.out|^unloader/,"unloader"],[/^board/,"boards"]],Gv=16/60,Wv=.45,Np=n=>n*n*(3-2*n),Xv={},qv=n=>Xv[n]||=uu[n]||uu[(Hv.find(([t])=>t.test(n))||[])[1]]||uu.hall;function Up(n,t){let[e,i,s,r,o,a,l]=qv(n),c,h;if(t<1)c=1-(1-Ee((t-r)/Gv))**2,h=1-Np(Ee((t-a)/(l-a)));else{let u=Ee((t-o)/Wv+1);c=(1-u)**3,h=Np(Ee((u-.28)/.21))}return[e*c,i*c,s*c,h]}var dc=n=>({t:n,on:n>=.64&&n<2.16,tone:n<1.02||n>2.5?1:Qn(n,2.07,2.5,t=>Ee(t))});var Me='"Tessel Mono", Menlo, "DejaVu Sans Mono", Consolas, monospace';var Yv={},pc=(n,t,e,i=16777215)=>Yv[[n,t,e,i]]||=A(i,n,t,e),fu=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},mc=class n extends zs{constructor(t,e,i){super(2048),this.rig=t,this.name=e,this.fixed=i,this.g=new Ri,this.g.name=e,this.pics=new Map,this.kids=[]}get position(){return this.g.position}get rotation(){return this.g.rotation}get visible(){return this.g.visible}set visible(t){this.g.visible=t}pic(t){let e=this.pics.get(t);return e||this.pics.set(t,e=new zs(64,!0)),e.m=this.m,e.rot=this.rot,e.team=this.team,e}teamOf(t){return this.rig.teamOf(t)}sign(t,e,i,s,r,o,a,{px:l=3,rough:c=.6,metal:h=0,glow:u=0,key:f,id:d=0,bg:m}={}){let x={...pc(c,h,u),id:d},g=this.pic(this.rig.atlasMat),p=g.card(this.corners(t,e,i,s,r,o),x);return this.rig.wants.push({b:g,q:p,w:Math.max(2,Math.round(e*l)),h:Math.max(2,Math.round(i*l)),draw:a,key:f,bg:m}),this}tile(t,e,i,s,r,o,a,{u:l=0,v:c=0,turn:h=!1,rough:u=t.rough,metal:f=t.metal,glow:d=0,color:m=16777215,id:x=0}={}){let g=l/t.w,p=c/t.h,y=this.pic(t.mat),v=this.corners(e,i,s,r,o,a);return h?y.card([v[1],v[2],v[3],v[0]],{...pc(u,f,d,m),id:x},[g,p,g+s/t.w,p+i/t.h]):y.card(v,{...pc(u,f,d,m),id:x},[g,p,g+i/t.w,p+s/t.h]),this}screen(t,e,i,s,r,o,a,{px:l=2,hz:c=8,key:h=a}={}){let u=this.rig.screens.get(h);if(!u){let f=fu(Math.round(e*l),Math.round(i*l)),d=this.rig.texture(f);u={c:f,t:d,draw:a,hz:c,last:-1,mat:this.rig.look.image(d,{lit:!1})},this.rig.screens.set(h,u)}return this.pic(u.mat).card(this.corners(t,e,i,s,r,o),pc(.3,0,0)),this}mover(t){let e=new n(this.rig,t,!1);return this.rig.parts.push(e),this.g.add(e.g),this.kids.push(e),e}own(){return this.mat=this.rig.look.solidOwn(),this}show(t){this.mat.own.value=t}build(t){let e=(i,s)=>{if(!i.v)return;let r=i.geometry(),o=new He(r,s);r.computeBoundingSphere(),o.userData.fixed=this.fixed,o.userData.noShadow=!!this.quiet,o.matrixAutoUpdate=!1,o.name=this.name,this.g.add(o),this.rig.stats.tris+=i.tris,this.rig.stats.meshes++,o.userData.part=this};e(this,this.mat||t.solid);for(let[i,s]of this.pics)e(s,i);if(this.cover?.v){e(this.cover,t.cover);let i=this.g.children.at(-1);i.userData.cover=!0,i.visible=!1,this.rig.covers.push(i)}this.stub?.v&&(e(this.stub,t.solid),this.rig.stubs.push(this.g.children.at(-1))),this.fixed&&(this.g.matrixAutoUpdate=!1),this.P=this.N=this.C=this.S=this.I=this.cover=this.stub=null,this.pics=null}},gc=class{constructor(t,{half:e=!1}={}){this.look=t,this.half=e,this.parts=[],this.wants=[],this.screens=new Map,this.fns=[],this.covers=[],this.stubs=[],this.teams=[""],this.stats={tris:0,meshes:0},this.atlasCanvas=fu(2,2),this.atlasTex=this.texture(this.atlasCanvas),this.atlasMat=t.image(this.atlasTex)}texture(t,e=!1){let i=new Eo(t);return i.colorSpace=Jn,i.anisotropy=this.look.low?4:8,i.minFilter=ci,i.magFilter=De,i.generateMipmaps=!0,e&&(i.wrapS=i.wrapT=Mr),i}fixed(t){let e=new mc(this,t,!0);return this.parts.push(e),this.look.scene.add(e.g),e}mover(t){let e=new mc(this,t,!1);return this.parts.push(e),this.look.scene.add(e.g),e}pattern({w:t,h:e,px:i=4,draw:s,rough:r=.6,metal:o=0,cut:a=0,both:l=!1}){let c=fu(Math.max(2,Math.round(t*i)),Math.max(2,Math.round(e*i)));s(c.getContext("2d"),c.width,c.height);let h=this.look.image(this.texture(c,!0),{cut:a,both:l});return{w:t,h:e,rough:r,metal:o,mat:h,shift(u,f){h.shift.set(u/t,f/e)},twin(){let u=h.clone();return u.uniforms={...h.uniforms,uShift:{value:h.shift.clone()}},u.shift=u.uniforms.uShift.value,{...this,mat:u,shift(f,d){u.shift.set(f/t,d/e)}}}}}teamOf(t){let e=this.teams.indexOf(t);if(e<0&&(e=this.teams.push(t)-1,e>=cc))throw new Error("too many groups");return e}every(t){this.fns.push(t)}add(t){return this.look.scene.add(t),t}pack(){let t=[],e=new Map;for(let f of this.wants){let d=f.key??f,m=e.get(d);m||(e.set(d,m={w:f.w,h:f.h,draw:f.draw,bg:f.bg,use:[]}),t.push(m)),m.use.push(f)}t.sort((f,d)=>d.h-f.h||d.w-f.w);let i=4096,s=6,r=s,o=s,a=0;for(let f of t)r+f.w+s>i&&(r=s,o+=a+s*2,a=0),f.x=r,f.y=o,r+=f.w+s*2,a=Math.max(a,f.h);let l=Math.max(64,o+a+s),c=this.half?.5:1,h=this.atlasCanvas;h.width=i*c,h.height=Math.ceil(l*c);let u=h.getContext("2d");this.stats.atlas=[h.width,h.height];for(let f of t){u.save(),u.scale(c,c),u.beginPath(),u.rect(f.x-s+1,f.y-s+1,f.w+2*s-2,f.h+2*s-2),u.clip(),f.bg&&(u.fillStyle=f.bg,u.fillRect(f.x-s,f.y-s,f.w+2*s,f.h+2*s)),u.translate(f.x,f.y),f.draw(u,f.w,f.h),u.restore();let d=f.x/i,m=(f.x+f.w)/i,x=1-(f.y+f.h)/(h.height/c),g=1-f.y/(h.height/c);for(let p of f.use){let y=p.b.U.a,v=p.q*2;[[d,x],[m,x],[m,g],[d,g]].forEach((_,S)=>{y[v+S*2]=_[0],y[v+S*2+1]=_[1]})}}this.atlasTex.needsUpdate=!0,this.wants=[]}finish(){this.wants.length&&this.pack();for(let t of this.parts)t.build(this.look);return this.look.fixDirty=!0,this}update(t,e=0,i=!1){for(let a of this.fns)a(t,e);let s=this.look,r=!!t.intro.on;r!==!!s.moving&&(s.moving=r,s.showAll.value=r?254:999,this.stubs.forEach(a=>{a.material=r?s.cover:s.solid})),(r||this.was)&&(this.teams.forEach((a,l)=>{let c=s.u.uFly.value[l];r?c.set(...Up(a,t.intro.t??t.v)):c.set(0,0,0,1)}),this.was=r,s.fixDirty=!0),s.u.uTone.value=t.intro.tone,s.u.uKnife.value.w=i?0:1;let o=i||r;o!==this.shown&&(this.covers.forEach(a=>{a.visible=o}),this.shown=o,s.fixDirty=!0);for(let a of this.screens.values()){let l=Math.floor(t.v*a.hz);if(l!==a.last){a.last=l;let c=a.c.getContext("2d");c.save(),a.draw(c,a.c.width,a.c.height,t),c.restore(),a.t.needsUpdate=!0}}}dispose(){this.atlasTex.dispose();for(let t of this.screens.values())t.t.dispose()}};var Go=Math.PI/2,Oi=(n,t,e,i,s,r,o=!0)=>Array.from({length:n},(a,l)=>o?[e+(l-(n-1)/2)*t,i,s,r]:[e,i+(l-(n-1)/2)*t,s,r]),Ho=(n,t,e)=>[[-n,0,t,e],[n,0,t,e]],Vs={cap:{w:4,d:2.1,h:1.9,map:"#8f7a62",pads:Ho(1.85,1.3,2.2)},res:{w:4,d:2.1,h:1.1,map:"#24272c",pads:Ho(1.85,1.3,2.2)},led:{w:4.8,d:3.4,h:2,map:"#dcd3b4",pads:Ho(2.2,1.5,3)},sot:{w:5.6,d:4.6,h:2.2,map:"#22262b",pads:[...Oi(3,1.9,0,-2.4,1,1.5),...Oi(3,1.9,0,2.4,1,1.5)]},tab:{w:7,d:4,h:2.6,map:"#22262b",pads:[[0,-2.7,4.2,1.9],...Oi(3,2.3,0,2.7,1.2,1.9)]},can:{w:6.2,d:4.2,h:1.7,map:"#bfc3c9",pads:[[-2.2,-1.5,1.5,1.2],[2.2,-1.5,1.5,1.2],[-2.2,1.5,1.5,1.2],[2.2,1.5,1.5,1.2]]},elko:{w:7.4,d:7.4,h:9.6,map:"#c0c3c8",pads:Ho(3.1,3,1.8)},coil:{w:10.4,d:10.4,h:5.2,map:"#575a63",pads:Ho(4.1,2.8,4.4)},qfp:{w:14.4,d:14.4,h:2,map:"#262a33",pads:[...Oi(16,.8,0,-7.1,.45,1.7),...Oi(16,.8,0,7.1,.45,1.7),...Oi(16,.8,-7.1,0,1.7,.45,!1),...Oi(16,.8,7.1,0,1.7,.45,!1)]},bga:{w:17.2,d:17.2,h:2.4,map:"#3f5e45",pads:Array.from({length:100},(n,t)=>[(t%10-4.5)*1.5,(Math.floor(t/10)-4.5)*1.5,.95,.95])},plug:{w:8.8,d:20.6,h:9.4,map:"#2a2e31",pads:[...Oi(12,1.6,-4.3,0,2.6,.8,!1),...Oi(12,1.6,4.3,0,2.6,.8,!1)]}},Op=[-34.9,0],Bp=[44.8,4.9],xc=5.5,zp=([n,t],e,i,s)=>i==="n"?[n+s*xc,t-e,0]:i==="s"?[n+s*xc,t+e,0]:i==="w"?[n-e,t+s*xc,Go]:[n+e,t+s*xc,Go],Un=(n,t)=>["cap",...zp(Op,14.4,n,t)],Fn=(n,t)=>["cap",...zp(Bp,15.75,n,t)],$v=[[[Un("n",-1),7],[Un("e",-1),7],[Un("s",1),8],[Un("w",1),7],[Un("n",0),7],[Un("e",0),8]],[[Un("s",0),7],[Un("w",0),7],[Un("n",1),8],[Un("e",1),7],[Un("s",-1),7],[Un("w",-1),8]],[[Fn("n",-1),7],[Fn("e",-1),7],[Fn("s",1),10],[Fn("w",1),7],[Fn("n",0),7],[Fn("e",0),10]],[[["qfp",...Op,0],21],[["sot",44.8,-51.9,0],15],[["sot",-34.9,-53.9,0],16],[["tab",94.7,44.8,0],14],[["tab",94.7,0,0],14],[["can",4.8,41.8,0],13]],[[Fn("s",0),7],[Fn("w",0),7],[Fn("n",1),10],[Fn("e",1),7],[Fn("s",-1),7],[Fn("w",-1),10]],[-31.9,-26.4,-20.9].flatMap((n,t)=>[-4,1.6].map((e,i)=>[["res",e,n,Go],[2,3,4][(t*2+i)%3]])),[...[-79.9,-73.8,-67.8,-61.9,-55.8].map((n,t)=>[["res",n,65.9,0],t===3?5:2]),[["res",93.6,69.8,0],4]],[[["res",105.4,69.8,0],4],[["led",93.6,61.9,0],11],[["led",105.4,61.9,0],11],[["cap",74.5,30,Go],9],[["cap",74.5,-31.8,Go],9],[["cap",109.5,20.1,0],8]],[[["cap",109.5,-33.9,0],8],[["bga",...Bp,0],22],[["coil",95.5,-57.8,0],18],[["elko",-94.8,51.9,0],19],[["elko",-94.8,-51.9,0],19],[["plug",-99.8,0,0],23]]],Zv={cap:"C",res:"R",led:"D",sot:"U",tab:"Q",can:"Y",elko:"C",coil:"L",qfp:"U",bga:"U",plug:"J"},Fp={},Jv=n=>{let t=Zv[n];return t+(n==="bga"?2:(Fp[t]=(Fp[t]||0)+1)+(n==="sot"?1:0))},Fe=$v.flatMap((n,t)=>n.map(([[e,i,s,r],o],a)=>{let l=Vs[e],c=Math.round(Math.cos(r)),h=Math.round(Math.sin(r));return{id:Jv(e),kind:e,map:l.map,x:i,z:s,rot:r,w:l.w,d:l.d,h:l.h,pass:t,noz:a,lane:o,pads:l.pads.map(([u,f,d,m])=>[i+u*c+f*h,s-u*h+f*c,c?d:m,c?m:d])}})),_c=[[-113.6,-73.8],[113.6,-73.8],[-113.6,73.8],[113.6,73.8]],kp=[[-103.7,-69.7],[103.7,-69.7],[103.7,69.8]];var Wo=25,Yo=.1536;var xu=1930/60,Mc=Ui.pitch/xu,Xo=Ui.zones*Mc,Bi=[150,165,180,190,200,235,255,50],Ws=217,_u=9.5,Yp=(()=>{let n=[25];return Bi.forEach((t,e)=>n.push(t+(n[e]-t)*Math.exp(-Mc/_u))),n})(),Gs=n=>{if(n<=0)return 25;let t=Math.min(7,Math.floor(n/Mc));return Bi[t]+(Yp[t]-Bi[t])*Math.exp(-(n-t*Mc)/_u)},vu=Yp[7],di=Xo,Kv=7.2+Yo,$p=22.8,yu=Kv+50,du=yu+Xo,Zp=n=>Ui.x0+(n-yu)*xu,Qv=54.3+Yo,mu=56.6,jv=[[$p,rc],[24.7,zr],[29.83,zr],[31.28,Qe],[Qv,Qe],[mu,Zp(mu)]];function ty(n){return n<mu?jn(n,jv,ks):n<du?Zp(n):n<du+1.4?ye(Ui.x1,cu,1-(1-(n-du)/1.4)**2):jn(n,[[155.2,cu],[156.9,oc+60]],ks)}var pu=6.2+Yo,yc=1.5,Gr=22,vc=13.5,On=(()=>{let n=[0,8,8,8,8,0,8,8,8,8,8,0,12,12,12,12,0,12,12,0,24,32,32,0,0],t={0:19.08,8:19.08,12:25.08,24:37.1,32:45.17},e={8:.585,12:.602,24:.613,32:.641},i=-4811.75;return n.map((s,r)=>{let o=r===0||r===24?25.08:t[s],a={n:r+1,x:i+o/2,w:o,tape:s,px:i+2.4+(o-7.25)*(e[s]||.5)};return i+=o,a})})(),bc=990.2,Vp=404;var Hr={x:-4513,z:-306},Hp=n=>(n-2.5)*Gr,Sc=n=>.23+.07*n,gu=n=>.94+.105*n,Jp=[],qo=[Hr.x,Hr.z];for(let n=0;n<9;n++){let t=Fe.filter(i=>i.pass===n).sort((i,s)=>i.noz-s.noz),e=[[0,...qo]];t.forEach((i,s)=>{let r=On[i.lane-1].px+6.1-Hp(i.noz);e.push([Sc(s)-.022,r,Vp],[Sc(s)+.02,r,Vp])}),e.push([.74,Qe+261.2,246.4],[.86,Qe+401,246.4,!0]),t.forEach((i,s)=>{let r=Qe+i.x-Hp(i.noz);e.push([gu(s)-.028,r,i.z],[gu(s)+.024,r,i.z]),qo=[r,i.z]}),e.push([yc,...qo]),Jp.push({w:e,six:t})}var ey=[[0,...qo],[.046,...qo],[.599,Hr.x,Hr.z]],Gp=(n,t)=>{let e=1;for(;e<n.length-1&&t>=n[e][0];)e++;let i=n[e-1],s=n[e],r=Ee((t-i[0])/(s[0]-i[0])),o=s[3]?r:Fi(r);return[ye(i[1],s[1],o),ye(i[2],s[2],o)]};var Wp=n=>{let t=Math.floor(n/4);return[-90+60*(t%2?3-n%4:n%4),-50+50*t]},Hs=14.567+Yo,Vr=.23333,Xp=.0363,qp=[-162,-118],ny=[[0,"LOAD"],[.167,"READY"],[2.667,"PRINT"],[5.167,"FEEDERS"],[7.667,"PLACE"],[10.167,"VISION"],[12.667,"REFLOW"],[15.167,"INSPECT"],[17.667,"LINE"],[22.667,"LOAD"]],iy={LOAD:"The next bare board is pushed out of the magazine and carried into the printer.",READY:"Ready: bare boards wait in the magazine, the oven is up to temperature and its belt is running.",PRINT:"The board is lifted against the stencil; one stroke of the blade fills every opening with paste.",FEEDERS:"Each feeder steps its tape one pocket a pick; the head takes six parts in one pass along the bank.",PLACE:"Six nozzles pick, fly over the camera and set each part down on its paste, nine passes a board.",VISION:"Over the upward camera every part is seen from below, and its offset and turn are corrected.",REFLOW:"Eight zones of hot air carry the board past 217 \xB0C for 13.7 s; the paste melts into joints.",INSPECT:"Cameras look straight down and at an angle, field by field, at every part and every joint.",LINE:"One board a loop: printed, placed, soldered, inspected and stacked, four at a time in the oven."},sy={PRINT:1,FEEDERS:2,PLACE:3,VISION:4,REFLOW:5,INSPECT:6},ry={PRINT:["squeegee"],FEEDERS:["placed"],PLACE:["placed","rate"],VISION:["rate"],REFLOW:["peak","oven"],INSPECT:["inspected"],LINE:["placed","peak","inspected"]};function Mu(n){n=sn(n,Wo);let t={v:n,phase:ny.filter(S=>n>=S[0]).pop()[1]};t.intro=dc(n);let e=n-Yo,i=Fi((e-3.3)/.9),s=e>=3.3&&e<4.2,r=s?62+3*Math.sin(6*Math.PI*(e-3.3)):0;t.printer={lift:jn(e,[[3.04,0],[3.3,1],[4.24,1],[4.6,0]]),stroke:e>12?1-Qn(e,22.8,23.7):i,down:jn(e,[[3.08,0],[3.28,1],[4.2,1],[4.4,0]]),force:r,cam:jn(e,[[2.5,0],[2.62,1],[2.95,1],[3.06,0]]),camX:jn(e,[[2.58,-1],[2.98,1]]),busy:e>=2.5&&e<4.82};let o=t.placer={pass:0,stage:"HOME",x:Hr.x,z:Hr.z,noz:Array.from({length:6},()=>({down:0,part:null,rot:0,z:0})),flash:0,six:[],clamp:jn(e,[[6.02,0],[6.18,1],[54.1-50,0]].slice(0,2))};e<4.2&&(o.clamp=1-Qn(e,4.02,4.2));let a=n-pu,l=e<4.3?54:a<0?0:54;if(a>=0&&a<vc){let S=Math.floor(a/yc),w=a-S*yc,{w:I,six:L}=Jp[S];o.pass=S+1,o.six=L,l=S*6,[o.x,o.z]=Gp(I,w),o.stage=w<.6?"PICK":w<.85?"VISION":"PLACE",o.flash=jn(w,[[.66,0],[.72,1],[.86,1],[.93,0]]),L.forEach((E,T)=>{let C=o.noz[E.noz],U=Sc(T),O=gu(T),z=(nt,q)=>Fi(1-Math.abs(w-nt)/q);C.part=w>U&&w<O?E:null,w>=O&&l++;let X=z(U,.0245),W=z(O,.0245);C.down=Math.max(X,W),C.drop=X>W?27.8:bc-Ni-.15-E.h,C.rot=Qn(w,.74,.85)*E.rot})}else a>=vc&&a<vc+.62&&([o.x,o.z]=Gp(ey,a-vc),o.stage="RETURN");t.placed=l,t.feeders={step:On.map(()=>0),active:[],hot:On.map(()=>0)},t.picks=0,Fe.forEach(S=>{let w=pu+S.pass*yc+Sc(S.noz),I=S.lane-1;t.feeders.step[I]+=Qn(n,w+.02,w+.1),n>w+.045&&t.picks++,t.feeders.hot[I]=Math.max(t.feeders.hot[I],n>w-.03?Math.exp(-Math.max(0,n-w)/.25):0),o.pass===S.pass+1&&t.feeders.active.push(S.lane)}),t.boards=[];for(let S=0;S<7;S++){let w=n+S*Wo;if(w<$p||w>157)continue;let I=w-yu,L=I>=0&&I<Xo,E=I<0?25:L?Gs(I):25+(Gs(Xo-1e-6)-25)*Math.exp(-(I-Xo)/_u);t.boards.push({k:S,q:w,x:ty(w),y:Ni,z:0,lift:w>25&&w<30?t.printer.lift:0,paste:w>29.36?1:w>28.45?i:0,placed:w<Wo+pu?0:w<50?l:54,T:E,molten:L&&E>Ws,solder:I>0?Qn(I,57,60):0,tau:L?I:null})}let c=t.boards.filter(S=>S.tau!==null).sort((S,w)=>w.tau-S.tau);t.oven={boards:c,lead:c[0].tau,peak:Math.max(...c.map(S=>S.T)),belt:n*xu,molten:c.filter(S=>S.molten).length};let h=(n-Hs)/Vr,u=(n-Xp-Hs)/Vr,f=Ee(Math.floor((n-Hs)/Vr),0,12),d=Ee(Math.floor(u),0,11),m=Wp(d),x=Wp(Math.max(0,d-1)),g=d?Fi((u-d)*Vr/.1):1,p=h>=0&&h<12,y=jn(n-Xp,[[14,0],[Hs,1],[Hs+12*Vr,1],[18.2,0]]);t.aoi={field:n<13.167?12:f,on:p,scan:n>=14.04&&n<17.7,age:n-Hs-f*Vr,x:ye(qp[0],ye(x[0],m[0],g),y),z:ye(qp[1],ye(x[1],m[1],g),y),light:Math.floor(h*4)&3},t.loader={push:jn(n,[[22.6,0],[23.4,1],[24.2,0]]),left:7,step:Qn(n,24.3,24.9)},t.unloader={step:Qn(n,6.95,7.6)*(1-Qn(n,8,8.4)),stack:8};let v=Math.round(Math.abs(220*(1-2*i))),_=e<6.2?0:o.pass||9;return t.stats={squeegee:Math.round(r),placed:l,rate:e>=6.2&&e<19.7?14.4:0,peak:Math.round(t.oven.peak),oven:c.length,inspected:n<13.167?100:Math.round(f/12*100)},t.step=sy[t.phase]||0,t.hot=ry[t.phase]||[],t.caption=iy[t.phase],t.status={LOAD:()=>"LOAD \xB7 next bare board \xB7 7 left in view",READY:()=>"READY \xB7 oven at temperature \xB7 belt running",PRINT:()=>"PRINT \xB7 "+(e<3.05?"vision \xB7 aligning board to stencil":e<3.3?"board up to the stencil":s?`blade ${Math.round(r)} N \xB7 stroke ${v} mm`:"board separating"),FEEDERS:()=>`FEEDERS \xB7 ${t.picks} picks so far \xB7 18 lanes in use`,PLACE:()=>`PLACE \xB7 pass ${o.pass}/9 \xB7 ${l}/54 parts on the board`,VISION:()=>`VISION \xB7 pass ${o.pass}/9 \xB7 6 parts seen in flight`,REFLOW:()=>"REFLOW \xB7 peak 243.2 \xB0C \xB7 13.7 s above 217 \xB0C",INSPECT:()=>`INSPECT \xB7 field ${Math.min(12,f+1)}/12 \xB7 ${t.stats.inspected} % of the board`,LINE:()=>`LINE \xB7 ${l}/54 placed \xB7 ${c.length} boards in the oven`}[t.phase](),t.panel={cycle:_||"-",note:e>=4.3&&e<6.2?"WAITING FOR THE PRINTED BOARD":e>=6.2&&e<19.7?"14.4 kcph \xB7 6 NOZZLES \xB7 1.5 s A PASS":"54 PARTS \xB7 9 PASSES \xB7 13.5 s",lamps:{PRINT:t.printer.busy?[!0,s?Math.round(r)+" N":"VISION"]:[!1,"IDLE"],PLACE:o.pass?[!0,"PASS "+o.pass]:[!1,"IDLE"],REFLOW:[!0,Math.round(t.oven.peak)+" \xB0C"],INSPECT:p||f&&f<12&&n>13.167?[!0,`FIELD ${Math.min(12,f+1)}/12`]:[!1,n>13.167&&n<Hs?"IDLE":"PASS"]}},t}var zi=25;var oy=(n,t)=>n.reduce((e,i)=>e*t+i,0),ay=(n,t)=>n.slice(0,-1).reduce((e,i,s)=>e*t+i*(n.length-1-s),0),Kp=(n,t)=>{let e=Ee(t);return oy(n,e)+(t===e||n.length<2?0:ay(n,e)*(t-e))},Su=[["READY",[-3099.4,783,34.8],24,[31.9837],[17647.87],-9,2.5],["PRINT",[-6229.7,976.2,19.6],43.836,[.3575,-1.3332,5.3177,-8.0107,20.0705],[3.15,-68,264.54,-338.03,1803.29],3.1,5],["FEEDERS",[-4540.7,947.2,397.4],33.863,[-.7469,1.8415,-4.926,.2396,24.0013],[-49.46,371.67,-465.91,9.73,1684.22],5.5,7.5],["PLACE",[-4629.2,1029.6,181.1],37.788,[-1.7571,-4.5412,9.0775,-6.3627,15.993],[1.76,-37.05,-90.77,2.28,1557.76],8,10],["VISION",[-4191.7,988.3,244.9],21.844,[-.2436,-.8442,5.9326,-8.4518,-9.9541],[-1.98,-27.98,131.1,-172.7,903.6],10.5,12.5],["REFLOW",[-1378.5,1052.2,-36.8],19.963,[-.7516,8.9022,-12.0785,.3216,5.9646],[27.79,-128.9,-166.73,5.7,3302.18],13,15],["INSPECT",[-1.3,1129.2,-1.4],30.017,[.1735,6.8732,-10.6375,0,27.9927],[4.08,-66.72,248.74,-316.28,1627.5],15.5,17.35],["LINE",[-3217,792.1,52.7],24.999,[-.1309,.6591,-3.3571,.124,39.9955],[-181.72,2405.77,-3260.89,25.78,16875.03],18.25,22.36],["LOAD",[-3099.4,783,34.8],24,[31.9837],[17647.87],23.86,99]].map(([n,t,e,i,s,r,o])=>({name:n,at:t,el:e,az:i,dist:s,lo:r,hi:o})),Qp=[[2.5,.6],[5,.5],[7.5,.5],[10,.5],[12.5,.5],[15,.5],[17.35,.9],[22.37,1.5]],bu=(n,t)=>{let e=n.az.length>1?(t-n.lo)/(n.hi-n.lo):0;return{at:n.at,el:n.el,az:Kp(n.az,e),dist:Kp(n.dist,e)}},wu=(n,t,e)=>({at:n.at.map((i,s)=>ye(i,t.at[s],e)),el:ye(n.el,t.el,e),az:ye(n.az,t.az,e),dist:Math.exp(ye(Math.log(n.dist),Math.log(t.dist),e))});function os(n){n=sn(n,zi);let t=0;if(Qp.forEach((o,a)=>{n>=o[0]&&(t=a+1)}),!t)return bu(Su[0],n);let[e,i]=Qp[t-1],s=Fi((n-e)/i),r=bu(Su[t],n);return s>=1?r:wu(bu(Su[t-1],n),r,s)}var wc=n=>Ee((Math.log(9e3)-Math.log(n))/(Math.log(9e3)-Math.log(4200)));function jp(n,t){let e=t.az*Math.PI/180,i=t.el*Math.PI/180,s=Math.cos(i);return n.position.set(t.at[0]+t.dist*Math.sin(e)*s,t.at[1]+t.dist*Math.sin(i),t.at[2]+t.dist*Math.cos(e)*s),n.up.set(0,1,0),n.lookAt(t.at[0],t.at[1],t.at[2]),n.near=t.dist*.12,n.far=t.dist*2.2+9e3,n}var ly=[[-7560,-6860,0,1520,-520,640],[-6850,-5670,0,890,-660,660],[-6850,-5670,0,1720,-660,-180],[-5350,-3690,0,890,-800,660],[-5350,-3690,0,1620,-800,-440],[-3420,-380,0,960,-640,700],[-3420,-380,0,1700,-640,80],[-470,470,0,900,-560,560],[-470,470,0,1750,-560,-200],[560,1240,0,1240,-520,560],[-6300,-5e3,0,2300,-2300,-1500],[-3300,-1500,0,2300,-2300,-1300],[-500,1700,0,1700,-2500,-1300]],Ec={el:[2.5,86],dist:[620,27e3],at:[[-7700,1500],[120,1500],[-1500,1e3]]},Eu=n=>{let t=n.az*Math.PI/180,e=n.el*Math.PI/180,i=Math.cos(e);return[n.at[0]+n.dist*Math.sin(t)*i,n.at[1]+n.dist*Math.sin(e),n.at[2]+n.dist*Math.cos(t)*i]},cy=([n,t,e])=>ly.some(i=>n>i[0]&&n<i[1]&&t>i[2]&&t<i[3]&&e>i[4]&&e<i[5]),tm=(n,t)=>t+sn(n-t+180,360)-180,Wr=n=>({az:n.az,el:n.el,dist:n.dist,at:[...n.at]}),Tc=class{constructor(t,{onHold:e,onKey:i}){this.el=t,this.owner="tour",this.now=os(0),this.goal=Wr(this.now),this.fly=null,this.hold=e,this.key=i,this.pts=new Map,this.spin=[0,0],this.moved=!0,this.used=!1;let s=(r,o,a)=>t.addEventListener(r,o,a);s("pointerdown",r=>this.down(r)),s("pointermove",r=>this.drag(r));for(let r of["pointerup","pointercancel","lostpointercapture"])s(r,o=>this.up(o));s("wheel",r=>this.wheel(r),{passive:!1}),s("contextmenu",r=>r.preventDefault()),s("dblclick",()=>this.key("0")),s("keydown",r=>this.keys(r)),s("blur",()=>{this.used=!1});for(let r of["gesturestart","gesturechange"])s(r,o=>o.preventDefault())}take(){this.owner!=="hand"&&(this.owner="hand",this.fly=null,this.goal=Wr(this.now),this.hold()),this.used=!0}go(t,e,i=1.5){this.owner=t,this.spin=[0,0],this.fly={from:Wr(this.now),k:0,time:i},e&&(this.goal=Wr(e),this.goal.az=tm(e.az,this.now.az))}down(t){t.pointerType==="mouse"&&t.button===1&&t.preventDefault(),this.el.setPointerCapture?.(t.pointerId),this.pts.set(t.pointerId,[t.clientX,t.clientY]),this.pan=t.button===2||t.button===1||t.shiftKey||t.ctrlKey||t.metaKey,this.spin=[0,0],this.el.classList.add("held"),this.el.focus?.({preventScroll:!0}),this.used=!0,this.far=0}drag(t){let e=this.pts.get(t.pointerId);if(!e)return;let i=t.clientX-e[0],s=t.clientY-e[1];if(!i&&!s)return;if(this.pts.size===1){if(this.far+=Math.hypot(i,s),this.owner!=="hand"&&this.far<3)return;e[0]=t.clientX,e[1]=t.clientY,this.take(),this.pan?this.slide(i,s):this.turn(i,s,t.timeStamp);return}let r=[...this.pts].find(([u])=>u!==t.pointerId)[1],o=Math.hypot(e[0]-r[0],e[1]-r[1]),a=Math.atan2(e[1]-r[1],e[0]-r[0]);e[0]=t.clientX,e[1]=t.clientY;let l=Math.hypot(e[0]-r[0],e[1]-r[1]),c=Math.atan2(e[1]-r[1],e[0]-r[0]);this.take(),o>8&&l>8&&this.zoom(o/l,(e[0]+r[0])/2,(e[1]+r[1])/2),this.slide(i/2,s/2);let h=sn(c-a+Math.PI,2*Math.PI)-Math.PI;Math.abs(h)<.5&&(this.goal.az+=h*40)}up(t){this.pts.delete(t.pointerId),this.pts.size||(this.el.classList.remove("held"),this.last&&t.timeStamp-this.last>60&&(this.spin=[0,0]))}turn(t,e,i=0){let s=250/Math.max(360,this.el.clientWidth),r=-t*s,o=e*s;this.goal.az+=r,this.goal.el+=o;let a=Math.max(8,i-(this.last||0));this.last=i,this.spin=[ye(this.spin[0],r/a,.5),ye(this.spin[1],o/a,.5)],this.fix()}slide(t,e){let i=this.goal,s=i.az*Math.PI/180,r=i.el*Math.PI/180,o=i.dist*2*Math.tan(this.half||.157)/this.el.clientHeight,a=-t*o,l=e*o;i.at[0]+=a*Math.cos(s)-l*Math.sin(s)*Math.sin(r),i.at[2]+=-a*Math.sin(s)-l*Math.cos(s)*Math.sin(r),i.at[1]+=l*Math.cos(r),this.fix()}zoom(t,e,i){let s=this.goal,r=Ee(s.dist*t,...Ec.dist),o=this.el.getBoundingClientRect(),a=1-r/s.dist;if(e!==void 0){let l=e-o.left-o.width/2,c=i-o.top-o.height/2;this.slide(-l*a,-c*a)}s.dist=r,this.fix()}wheel(t){if(!this.used&&!this.always)return;t.preventDefault(),this.take();let e=t.deltaY*(t.deltaMode===1?18:t.deltaMode===2?400:1);if(t.shiftKey&&!t.ctrlKey)return this.slide(-(t.deltaX||e),0);this.zoom(Math.exp(Ee(e,-160,160)*(t.ctrlKey?.009:.0017)),t.clientX,t.clientY)}keys(t){let e=t.key,i={ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,24],ArrowDown:[0,-24]}[e];if(i)return t.preventDefault(),this.take(),t.shiftKey?this.slide(i[0]*2,i[1]*2):this.turn(-i[0],i[1]);(e==="+"||e==="="||e==="-")&&(t.preventDefault(),this.take(),this.zoom(e==="-"?1.15:.87))}fix(){let t=this.goal;t.el=Ee(t.el,...Ec.el),t.dist=Ee(t.dist,...Ec.dist),Ec.at.forEach(([e,i],s)=>{t.at[s]=Ee(t.at[s],e,i)});for(let e=0;e<90&&(cy(Eu(t))||Eu(t)[1]<90);e++)Eu(t)[1]<90?t.el=Math.min(60,t.el+.6):t.dist*=1.03}step(t,e){if(this.owner==="hand"){if(!this.pts.size&&Math.hypot(...this.spin)>.002){let c=t*1e3;this.goal.az+=this.spin[0]*c,this.goal.el+=this.spin[1]*c;let h=Math.exp(-t*5);this.spin=[this.spin[0]*h,this.spin[1]*h],this.fix()}let r=1-Math.exp(-t*16),o=this.now,a=this.goal,l=[o.az,o.el,o.dist,...o.at];return o.az=ye(o.az,a.az,r),o.el=ye(o.el,a.el,r),o.dist=Math.exp(ye(Math.log(o.dist),Math.log(a.dist),r)),o.at=o.at.map((c,h)=>ye(c,a.at[h],r)),this.moved=Math.abs(l[0]-o.az)>.002||Math.abs(l[1]-o.el)>.002||Math.abs(l[2]/o.dist-1)>1e-5||o.at.some((c,h)=>Math.abs(c-l[3+h])>.02),o}let i=this.owner==="tour"?os(e):this.goal,s=this.fly;return s?(s.k=Math.min(1,s.k+t/s.time),i={...Wr(i),az:tm(i.az,s.from.az)},this.now=wu(s.from,i,ks(s.k)),s.k>=1&&(this.fly=null),this.moved=!0):(this.now=Wr(i),this.moved=this.owner==="tour"),this.now}};var Xs={ask:"How is a circuit board assembled?",text:["A steel stencil lays solder paste on every pad at once.","Six nozzles take parts from tape and set each on its paste,","fourteen thousand an hour, squared up by a camera in flight.","Hot air melts the paste past 217 \xB0C and the joints set;","cameras check every one before the board is stacked.","Every part is modelled in code and drawn live in your browser."],legend:["SOLDER PASTE","PARTS","BOARD","HOT AIR","COOLING AIR","SECTION"],stats:["SQUEEGEE","PLACED","RATE","BOARD PEAK","IN OVEN","INSPECTED"],units:["N","of 54","kcph","\xB0C","boards","%"],map:"PLACEMENT MAP",board:"Board",line:"Line",flow:"REFLOW PROFILE",mapNote:"Live: the parts placed so far, the head and its six nozzles; 240 \xD7 160 mm.",lineNote:"Live: seven boards on their way through the line, one every 25 seconds.",stations:[["Stencil printer",`A blade presses paste through
a 120 \xB5m steel stencil.`],["Tape feeders",`Twenty-five lanes; each tape
steps one pocket a pick.`],["Placement head",`Six nozzles on a gantry,
14 400 parts an hour.`],["Component camera",`Sees each part from below
and squares it up in flight.`],["Reflow oven",`Seven zones heat, one cools;
the board peaks at 243 \xB0C.`],["Optical inspection",`Twelve fields a board; one
camera down, four at an angle.`],["Magazine loader",`Bare boards in a slotted rack,
pushed out one at a time.`],["Unloader",`Finished boards go into a rack
that steps down one slot.`]],phase:{LOAD:"Load",READY:"Ready",PRINT:"Print",FEEDERS:"Pick",PLACE:"Place",VISION:"Vision",REFLOW:"Reflow",INSPECT:"Inspect",LINE:"Line"},play:"Play",pause:"Pause",section:"Cut-away",build:"Take apart",reset:"Reset",full:"Full screen",leave:"Leave full screen",all:"Whole line",tour:"Tour",lang:"\u4E2D\u6587",fail:"This browser cannot draw WebGL 2.",nozzles:"NOZZLES",feeders:"FEEDERS",cycle:"CYCLE",placed:"PLACED",head:"HEAD",caption:null},$o={ask:"\u4E00\u5757\u7535\u8DEF\u677F\u662F\u600E\u4E48\u88C5\u51FA\u6765\u7684",text:["\u94A2\u7F51\u4E00\u6B21\u7ED9\u6240\u6709\u710A\u76D8\u5370\u4E0A\u9521\u818F","\u516D\u4E2A\u5438\u5634\u4ECE\u6599\u5E26\u4E0A\u53D6\u4EF6\u518D\u9010\u4E2A\u653E\u5230\u9521\u818F\u4E0A","\u6BCF\u5C0F\u65F6\u4E00\u4E07\u56DB\u5343\u4EF6 \u98DE\u884C\u9014\u4E2D\u7531\u76F8\u673A\u6821\u6B63","\u70ED\u98CE\u628A\u9521\u818F\u52A0\u70ED\u8FC7 217 \xB0C \u710A\u70B9\u968F\u4E4B\u6210\u5F62","\u76F8\u673A\u68C0\u67E5\u6BCF\u4E00\u4E2A\u710A\u70B9\u4E4B\u540E\u677F\u5B50\u5165\u5E93","\u6BCF\u4E2A\u96F6\u4EF6\u90FD\u7531\u4EE3\u7801\u5EFA\u6A21\u5E76\u5728\u6D4F\u89C8\u5668\u91CC\u5B9E\u65F6\u7ED8\u5236"],legend:["\u9521\u818F","\u5143\u4EF6","\u7535\u8DEF\u677F","\u70ED\u98CE","\u51B7\u98CE","\u5256\u9762"],stats:["\u522E\u5200\u538B\u529B","\u5DF2\u8D34","\u901F\u5EA6","\u677F\u9762\u5CF0\u503C","\u7089\u5185","\u5DF2\u68C0"],units:["N","/ 54","\u5343\u4EF6/\u65F6","\xB0C","\u5757","%"],map:"\u8D34\u88C5\u56FE",board:"\u5355\u677F",line:"\u6574\u7EBF",flow:"\u56DE\u6D41\u66F2\u7EBF",mapNote:"\u5B9E\u65F6\u663E\u793A\u5DF2\u8D34\u5143\u4EF6\u548C\u8D34\u88C5\u5934\u7684\u516D\u4E2A\u5438\u5634 \u677F\u5B50 240 \xD7 160 mm",lineNote:"\u5B9E\u65F6\u663E\u793A\u7EBF\u4E0A\u7684\u4E03\u5757\u677F \u6BCF 25 \u79D2\u51FA\u4E00\u5757",stations:[["\u9521\u818F\u5370\u5237\u673A",`\u522E\u5200\u628A\u9521\u818F\u538B\u8FC7
120 \xB5m \u94A2\u7F51`],["\u6599\u5E26\u4F9B\u6599\u5668",`\u4E8C\u5341\u4E94\u4E2A\u6599\u9053 \u6BCF\u53D6\u4E00\u4EF6
\u6599\u5E26\u8D70\u4E00\u683C`],["\u8D34\u88C5\u5934",`\u9F99\u95E8\u67B6\u4E0A\u516D\u4E2A\u5438\u5634
\u6BCF\u5C0F\u65F6 14 400 \u4EF6`],["\u5143\u4EF6\u76F8\u673A",`\u4ECE\u4E0B\u65B9\u770B\u6E05\u6BCF\u4E2A\u5143\u4EF6
\u98DE\u884C\u4E2D\u6821\u6B63`],["\u56DE\u6D41\u7089",`\u4E03\u533A\u52A0\u70ED\u4E00\u533A\u51B7\u5374
\u677F\u9762\u6700\u9AD8 243 \xB0C`],["\u5149\u5B66\u68C0\u6D4B",`\u6BCF\u677F\u5341\u4E8C\u4E2A\u89C6\u573A \u4E00\u53F0
\u6B63\u62CD\u56DB\u53F0\u659C\u62CD`],["\u4E0A\u677F\u673A",`\u7A7A\u677F\u63D2\u5728\u6599\u67B6\u91CC
\u4E00\u6B21\u63A8\u51FA\u4E00\u5757`],["\u6536\u677F\u673A",`\u6210\u54C1\u677F\u8FDB\u5165\u6599\u67B6
\u6BCF\u6B21\u4E0B\u964D\u4E00\u683C`]],phase:{LOAD:"\u4E0A\u677F",READY:"\u5C31\u7EEA",PRINT:"\u5370\u5237",FEEDERS:"\u53D6\u6599",PLACE:"\u8D34\u88C5",VISION:"\u6821\u6B63",REFLOW:"\u56DE\u6D41",INSPECT:"\u68C0\u6D4B",LINE:"\u6574\u7EBF"},play:"\u64AD\u653E",pause:"\u6682\u505C",section:"\u5256\u5F00",build:"\u62C6\u88C5",reset:"\u590D\u4F4D",full:"\u5168\u5C4F",leave:"\u9000\u51FA\u5168\u5C4F",all:"\u6574\u7EBF",tour:"\u5DE1\u89C8",lang:"EN",fail:"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL 2",nozzles:"\u5438\u5634",feeders:"\u4F9B\u6599\u5668",cycle:"\u8F6E\u6B21",placed:"\u5DF2\u8D34",head:"\u8D34\u88C5\u5934",status:n=>({LOAD:"\u4E0A\u677F \u4E0B\u4E00\u5757\u7A7A\u677F \u89C6\u573A\u4F59 7 \u5757",READY:"\u5C31\u7EEA \u7089\u6E29\u5DF2\u5230 \u7089\u5E26\u8FD0\u884C\u4E2D",PRINT:n.stats.squeegee?`\u5370\u5237 \u522E\u5200 ${n.stats.squeegee} N`:n.printer.busy?"\u5370\u5237 \u89C6\u89C9\u5BF9\u4F4D":"\u5370\u5237 \u677F\u9762\u5206\u79BB",FEEDERS:`\u53D6\u6599 \u5DF2\u53D6 ${n.picks} \u4EF6 \u542F\u7528 18 \u6599\u9053`,PLACE:`\u8D34\u88C5 \u7B2C ${n.placer.pass}/9 \u8D9F \u5DF2\u8D34 ${n.placed}/54 \u4EF6`,VISION:`\u6821\u6B63 \u7B2C ${n.placer.pass}/9 \u8D9F \u98DE\u884C\u68C0\u6D4B 6 \u4EF6`,REFLOW:"\u56DE\u6D41 \u5CF0\u503C 243.2 \xB0C \u8FC7 217 \xB0C \u5171 13.7 \u79D2",INSPECT:`\u68C0\u6D4B \u89C6\u573A ${Math.min(12,n.aoi.field+1)}/12 \u5DF2\u68C0 ${n.stats.inspected} %`,LINE:`\u6574\u7EBF \u5DF2\u8D34 ${n.placed}/54 \u4EF6 \u7089\u5185 ${n.stats.oven} \u5757\u677F`})[n.phase],caption:{LOAD:"\u4E0B\u4E00\u5757\u7A7A\u677F\u4ECE\u6599\u67B6\u63A8\u51FA\u5E76\u9001\u8FDB\u5370\u5237\u673A",READY:"\u7A7A\u677F\u5728\u6599\u67B6\u91CC\u7B49\u5019 \u7089\u6E29\u5DF2\u5230 \u7089\u5E26\u5728\u8D70",PRINT:"\u677F\u5B50\u9876\u5230\u94A2\u7F51\u4E0B \u522E\u5200\u8D70\u4E00\u6B21\u5C31\u586B\u6EE1\u6BCF\u4E2A\u5F00\u5B54",FEEDERS:"\u6BCF\u53D6\u4E00\u4EF6\u6599\u5E26\u8D70\u4E00\u683C \u8D34\u88C5\u5934\u6CBF\u6599\u7AD9\u4E00\u8D9F\u53D6\u516D\u4EF6",PLACE:"\u516D\u4E2A\u5438\u5634\u53D6\u4EF6\u540E\u98DE\u8FC7\u76F8\u673A\u518D\u9010\u4E2A\u653E\u5230\u9521\u818F\u4E0A \u6BCF\u677F\u4E5D\u8D9F",VISION:"\u76F8\u673A\u4ECE\u4E0B\u65B9\u770B\u6E05\u6BCF\u4E2A\u5143\u4EF6\u5E76\u6821\u6B63\u4F4D\u7F6E\u548C\u89D2\u5EA6",REFLOW:"\u516B\u4E2A\u70ED\u98CE\u533A\u8BA9\u677F\u5B50\u5728 217 \xB0C \u4EE5\u4E0A\u505C\u7559 13.7 \u79D2 \u9521\u818F\u7194\u6210\u710A\u70B9",INSPECT:"\u76F8\u673A\u6B63\u62CD\u52A0\u659C\u62CD \u9010\u4E2A\u89C6\u573A\u68C0\u67E5\u6BCF\u4E2A\u5143\u4EF6\u548C\u710A\u70B9",LINE:"\u6BCF 25 \u79D2\u5B8C\u6210\u4E00\u5757 \u5370\u5237\u8D34\u88C5\u56DE\u6D41\u68C0\u6D4B\u5165\u5E93\u4F9D\u6B21\u8FDB\u884C \u7089\u91CC\u540C\u65F6\u6709\u56DB\u5757"}};var hy="http://www.w3.org/2000/svg",Dt=(n,t={},e,i)=>{let s=document.createElementNS(hy,n);for(let r in t)s.setAttribute(r,t[r]);return i!==void 0&&(s.textContent=i),e&&e.append(s),s},Rt=(n,t,e)=>{e=String(e);let i=n.__c||={};i[t]!==e&&(i[t]=e,t==="text"?n.textContent=e:n.setAttribute(t,e))},qs=n=>Math.round(n*10)/10,Vt=n=>Math.round(n*100)/100;var em={poster:{box:[0,0,517.5,260.5],b:[24.7,60.8,.89],up:10.3,side:"TOP \xB7 1:1.4",read:[256.3,49.5,[0,64,137.4]],big:14.5,noz:[271,97.6,36.85,10],nl:[256.3,82.4],strip:[256.3,136.5,221,20.3],chips:[256.3,174,69,12.5,76],note:[256.3,198.6],fs:4.6,t:5.2},desk:{box:[0,0,358,152],b:[.5,11,.74],read:[190,9,[0,52,104]],big:14,noz:[199.5,48,29.6,10],nl:null,strip:[0,134.5,358,17],chips:[190,73.5,50,14.5,59],note:[190,100.5],fs:6.6,tight:!0},phone:{box:[0,0,332,372],b:[.5,12,1.379],read:[0,250,[0,92,190]],big:19,noz:[17,290,59.6,15.5],nl:null,strip:[0,330,332,24],chips:[0,0,0,0,0],note:null,fs:8.6,tall:!0}},nm={cap:"#7b5a41",chip:"#7b5a41",res:"#2c2b30",ic:"#2f3440",ind:"#4b5656",fpga:"#3d5b46",conn:"#26272b",can:"#b9bcc2",led:"#d9cf6a"},uy={7:"#7b6a45",8:"#7b6a45",9:"#7b6a45",10:"#7b6a45",11:"#d9cf6a",13:"#b9bcc2",18:"#5d6168",19:"#b9bcc2"},im={13:"XTL",14:"SOT",15:"SOT",16:"SOP",18:"IND",19:"CAP",21:"MCU",22:"FPGA",23:"J"};function sm(n,t){let e={up:4.5,side:"TOP",t:em[t].fs,...em[t]},i=Dt("svg",{viewBox:e.box.join(" "),role:"img","aria-label":"Placement map"}),[s,r,o]=e.b,a=j=>Vt(s+(j+120)*o),l=j=>Vt(r+(j+80)*o),c=(j,B,$,at={},Et=i)=>Dt("text",{x:j,y:B,"font-size":e.fs,fill:"#a9a9a7",...at},Et,$);c(a(-120),r-e.up,"TL-020 CONTROL \xB7 REV B",{"letter-spacing":".05em"}),c(a(120),r-e.up,e.side,{"text-anchor":"end",fill:"#c6c6c4"}),Dt("rect",{x:a(-120),y:l(-80),width:240*o,height:160*o,rx:2*o*1.3,fill:"#edf2ec",stroke:"#8fae9f","stroke-width":.9},i);for(let[j,B]of kp)Dt("circle",{cx:a(j),cy:l(B),r:3*o,fill:"#e9dfae"},i),Dt("circle",{cx:a(j),cy:l(B),r:1.1*o,fill:"#c9a13e"},i);for(let[j,B]of _c)Dt("circle",{cx:a(j),cy:l(B),r:2.4*o,fill:"#fff",stroke:"#8fae9f","stroke-width":.6},i);let h=Fe.map(j=>{let B=Dt("g",{transform:`translate(${a(j.x)} ${l(j.z)}) rotate(${qs(-(j.rot||0)*180/Math.PI)})`},i),$=j.w*o,at=j.d*o,Et=Dt("rect",{x:Vt(-$/2),y:Vt(-at/2),width:Vt($),height:Vt(at),fill:"#c2c5ca"},B);return{p:j,body:Et,state:0}});for(let j of Fe)/^(U[12]|[JLY]\d)$/.test(j.id)&&c(a(j.x-j.w/2),l(j.z+j.d/2)+e.fs*.95,j.id,{"font-size":e.fs*.78,fill:"#9aa39c"});let u=Dt("g",{opacity:0},i);for(let[j,B]of[[`M${-42*o} 0H${42*o}`,"#d32e51"],[`M0 ${-22*o}V${22*o}`,"#4a4d55"]])Dt("path",{d:j,stroke:B,"stroke-width":.8,"stroke-dasharray":"2.2 1.5",fill:"none",opacity:.8},u);let f=[0,1,2,3,4,5].map(j=>Dt("circle",{cx:Vt((j-2.5)*Gr*o),cy:0,r:3.5*o,fill:"#d32e51","fill-opacity":0,stroke:"#d32e51","stroke-width":.8},u)),[d,m,x]=e.read,g=(j,B)=>c(d+x[j],m,B,{"letter-spacing":".05em"}),p=(j,B)=>c(d+x[j],m+e.big*1.33,"",{"font-size":e.big,"font-weight":700,fill:"#1c1c1c","letter-spacing":"-.02em",...B}),y=[g(0,"CYCLE"),g(1,"PLACED"),g(2,"HEAD")],v=p(0),_=p(1),S=p(2,{"font-size":e.big*.57,y:m+e.big*1.1}),w=c(0,m+e.big*1.31,"/9",{"font-size":e.t*1.29}),I=c(0,m+e.big*1.31,"/54",{"font-size":e.t*1.29}),[L,E,T,C]=e.noz;e.nl&&(y[3]=c(e.nl[0],e.nl[1],"NOZZLES",{"letter-spacing":".05em"}));let U=[0,1,2,3,4,5].map(j=>{let B=L+j*T,$=Dt("circle",{cx:B,cy:E,r:C,fill:"#fff",stroke:"#d5d6da","stroke-width":.9},i);return e.tight||c(B,E-C-2.6,"N"+(j+1),{"text-anchor":"middle","font-size":e.t*.85,fill:"#c3c3c1"}),{c:$,r:Dt("rect",{fill:"#333",width:0,height:0},i),t:c(B,E+C+e.t*1.33,"",{"text-anchor":"middle","font-weight":700,fill:"#3a3a3a","font-size":e.t*.9}),x:B}}),[O,z,X,W]=e.strip,nt=On[0].x-On[0].w/2,q=On.reduce((j,B)=>j+B.w,0),ct=X/q;e.tight||(y[4]=c(O,z-4,"FEEDERS",{"letter-spacing":".05em"})),c(O+X,z-4,"25 LANES \xB7 8-32 mm TAPE",{"text-anchor":"end","font-size":e.fs*.885,fill:"#bdbdbb"});let gt=Dt("defs",{},i),wt=Dt("pattern",{id:"hatch-"+t,width:3,height:3,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},gt);Dt("rect",{width:3,height:3,fill:"#f0f1f3"},wt),Dt("path",{d:"M0 0V3",stroke:"#dcdee3","stroke-width":.8},wt),Dt("rect",{x:O-.8,y:z-.8,width:X+1.6,height:W+1.6,rx:1.6,fill:"#e3e4e8"},i);let Zt=On.map(j=>{let B=O+(j.x-j.w/2-nt)*ct,$=j.w*ct,at=Dt("rect",{x:Vt(B+.45),y:Vt(z+.4),width:Vt($-.9),height:W-.8,fill:j.tape?"#fff":`url(#hatch-${t})`},i),Et=Fe.find(pt=>pt.lane===j.n);if(j.tape&&Et){let pt=W*.072;Dt("rect",{x:Vt(B+$/2-pt),y:Vt(z+W*.27-pt),width:Vt(pt*2),height:Vt(pt*2),fill:uy[j.n]||"#2c2b30"},i),im[j.n]&&$>7&&c(Vt(B+$/2),Vt(z+W*.8),im[j.n],{"text-anchor":"middle","font-size":Vt(Math.min(e.fs*.7,$*.36)),fill:"#a3a3a1"})}return{r:at,l:j,on:-1}});if(!e.tight)for(let j of[1,5,10,15,20,25]){let B=On[j-1];c(Vt(O+(B.x-nt)*ct),z+W+e.t*1.42,j,{"text-anchor":"middle","font-size":e.t*.75,fill:"#b9b9b7"})}let he=[];if(e.chips[2]){let[j,B,$,at,Et]=e.chips;["PICK","VISION","PLACE"].forEach((pt,Yt)=>{let ve=j+Yt*Et;he.push([pt,Dt("rect",{x:ve,y:B,width:$,height:at,rx:2,fill:"#fff",stroke:"#dcdcd9","stroke-width":.8},i),c(ve+$/2,B+at/2+e.t*.36,pt,{"text-anchor":"middle","font-size":e.t*.95,"letter-spacing":".06em",fill:"#8a8a89"})]),Yt&&Dt("path",{d:`M${ve-Et+$+1.5} ${B+at/2}H${ve-2}m-2.200 -1.400l2.200 1.400l-2.200 1.400`,stroke:"#8a8a89","stroke-width":.6,fill:"none"},i)})}let de=e.note&&c(e.note[0],e.note[1],"",{"font-weight":700,fill:"#4b4b4a","font-size":e.t*.92});return n.append(i),{words(j){["cycle","placed","head","nozzles","feeders"].forEach((B,$)=>y[$]&&Rt(y[$],"text",j[B]))},update(j){let B=j.placer,$=j.placed,at=B.pass>0;for(let It of h){let Pt=Fe.indexOf(It.p),xt=Pt<$,mt=at&&!xt&&It.p.pass===B.pass-1,ne=xt?2:mt?1:0;ne===It.state&&It.ok||(It.state=ne,It.ok=!0,Rt(It.body,"fill",ne===2?nm[It.p.kind]||It.p.map||"#2c2b30":"#c2c5ca"),Rt(It.body,"stroke",ne===1?"#e0892c":"none"),Rt(It.body,"stroke-width",.9),Rt(It.body,"stroke-dasharray","1.4 1"))}let Et=B.x-Qe,pt=B.z,Yt=(at||B.stage==="RETURN")&&Math.abs(Et)<190&&pt<95&&pt>-95;Rt(u,"opacity",Yt?1:0),Yt&&Rt(u,"transform",`translate(${a(Et)} ${l(pt)})`),U.forEach((It,Pt)=>{let xt=B.noz[Pt].part,mt=at&&B.noz[Pt].down>.5;if(Rt(f[Pt],"fill-opacity",mt?.75:xt?.3:0),Rt(It.c,"stroke",mt?"#d32e51":"#d5d6da"),Rt(It.c,"stroke-width",mt?1.3:.9),Rt(It.t,"text",xt?xt.id:e.tight?"":"\xB7"),xt){let ne=Math.min(C*1.15/Math.max(xt.w,xt.d),C*.115),yt=Math.max(xt.w*ne,C*.3),Gt=Math.max(xt.d*ne,C*.17);Rt(It.r,"width",Vt(yt)),Rt(It.r,"height",Vt(Gt)),Rt(It.r,"x",Vt(It.x-yt/2)),Rt(It.r,"y",Vt(E-Gt/2)),Rt(It.r,"fill",nm[xt.kind]||xt.map||"#2c2b30")}else Rt(It.r,"width",0)}),Rt(v,"text",j.panel?.cycle??(at?B.pass:0)),Rt(_,"text",$),Rt(S,"text",j.panel?.head??{HOME:"HOME",PICK:"PICKING",VISION:"VISION",PLACE:"PLACING",RETURN:"TO HOME"}[B.stage]);let ve=e.big*.6;Rt(w,"x",qs(d+x[0]+ve*String(at?B.pass:0).length+5.3)),Rt(I,"x",qs(d+x[1]+ve*String($).length+5.3));for(let It of Zt){let Pt=at?j.feeders.hot[It.l.n-1]:0;It.l.tape&&Rt(It.r,"fill",Pt>.02?`rgb(${[224,160,70].map(xt=>Math.round(255+(xt-255)*Pt)).join(",")})`:"#fff")}let P={PICK:0,VISION:1,PLACE:2,RETURN:2}[B.stage];he.forEach(([,It,Pt],xt)=>{let mt=at&&xt===P;Rt(It,"fill",mt?"#20242f":"#fff"),Rt(It,"stroke",mt?"#20242f":"#dcdcd9"),Rt(Pt,"fill",mt?"#fff":"#8a8a89")}),de&&Rt(de,"text",!e.tight&&j.panel?.note?j.panel.note:at?e.tight?"14.4 kcph \xB7 1.5 s A PASS":"14.4 kcph \xB7 6 NOZZLES \xB7 1.5 s A PASS":e.tight?"54 PARTS \xB7 9 PASSES":"54 PARTS \xB7 9 PASSES \xB7 13.5 s")}}}var fy={poster:{box:[0,0,517.5,260.5],x:26.3,w:451,y:62,h:46,g:[122,13],fs:5.4},desk:{box:[0,0,358,152],x:0,w:358,y:14,h:42,g:[70,14.6],fs:6.6},phone:{box:[0,0,332,250],x:0,w:332,y:20,h:62,g:[106,23],fs:8.6}},dy=[["LOAD",7,-7560,-6940,-420,298],["PRINT",1,-6840,-5780,-600,531],["PLACE",3,-5328,-3731,-728,600],["REFLOW",5,-3285,-508,-586,575],["INSPECT",6,-443,370,-700,480],["STACK",8,470,1100,-410,300]],rm=[["PRINT","#3fb24f",[[2.4,4.9]]],["PLACE","#de9734",Array.from({length:9},(n,t)=>[6.5+1.5*t,7.94+1.5*t])],["REFLOW","#e7872b",[[0,25]]],["INSPECT","#3a74c9",[[14.75,17.75]]],["LOAD, STACK","#7b8494",[[19.9,21.2],[22.6,24.7]]]];function om(n,t){let e=fy[t],i=Dt("svg",{viewBox:e.box.join(" "),role:"img","aria-label":"Whole line"}),s=e.w/8760,r=v=>Vt(e.x+(v+7610)*s),o=e.y+e.h*.54,a=v=>Vt(o+v*s*.92),l=(v,_,S,w={})=>Dt("text",{x:Vt(v),y:Vt(_),"font-size":e.fs,fill:"#a9a9a7",...w},i,S);l(e.x,e.y-6.5,"LINE TL-020",{"letter-spacing":".05em"}),l(e.x+e.w,e.y-6.5,"8.7 m \xB7 7 BOARDS",{"text-anchor":"end"});let c={};for(let[v,_,S,w,I,L]of dy){if(Dt("rect",{x:r(S),y:a(I),width:Vt((w-S)*s),height:Vt((L-I)*s*.92),rx:1.6,fill:"#f3f4f3",stroke:"#cfd1d6","stroke-width":.8},i),v==="REFLOW")for(let T=0;T<8;T++)Dt("rect",{x:r(Ui.x0+T*Ui.pitch),y:a(-300),width:Vt(Ui.pitch*s-.5),height:Vt(600*s*.92),fill:T===7?"#dbe9f8":["#fbefe2","#fae9d6","#f9e3ca","#f8ddbe","#f7d6b1","#f4c594","#f0b176"][T]},i);let E=(+r(S)+ +r(w))/2;l(E,+a(L)+e.fs*1.35,v,{"text-anchor":"middle",fill:"#8a8a89","font-size":e.fs*.92}),c[v]=l(E,+a(L)+e.fs*2.55,"",{"text-anchor":"middle",fill:"#4b4b4a","font-weight":700,"font-size":e.fs*.92})}Dt("path",{d:`M${r(-7300)} ${a(-86)}H${r(900)}M${r(-7300)} ${a(86)}H${r(900)}`,stroke:"#aeb3bb","stroke-width":.7},i);let h=Array.from({length:7},()=>Dt("rect",{width:Vt(Ge.w*s),height:Vt(Ge.d*s*.92),rx:.6,fill:"#3b7d58",stroke:"#fff","stroke-width":.5},i)),[u,f]=e.g,d=e.x+e.fs*8.2,m=e.w-e.fs*8.2,x=v=>Vt(d+v/Wo*m),g=[];rm.forEach(([v,_,S],w)=>{let I=u+w*f;l(e.x,I+f*.62,v.split(",")[0],{fill:"#8a8a89"}),Dt("path",{d:`M${d} ${I+f*.45}H${d+m}`,stroke:"#e6e7e6","stroke-width":.8},i);for(let[L,E]of S)g.push([L,E,_,Dt("rect",{x:x(L),y:Vt(I+f*.22),width:Vt(+x(E)-+x(L)-.5),height:Vt(f*.46),rx:1,fill:_,opacity:.32},i)])});let p=u+rm.length*f;for(let v of[0,5,10,15,20,25])l(+x(v),p+e.fs*.9,v+(v===25?" s":""),{"text-anchor":v?v===25?"end":"middle":"start","font-size":e.fs*.9});let y=Dt("path",{d:`M0 ${u-1}V${p-1}`,stroke:"#d32e51","stroke-width":1},i);return n.append(i),{words(){},update(v){h.forEach((_,S)=>{let w=v.boards[S];Rt(_,"opacity",w?1:0),w&&(Rt(_,"x",r(w.x-Ge.w/2)),Rt(_,"y",a(-Ge.d/2)),Rt(_,"fill",w.molten?"#d9432f":w.T>60?"#c9742c":"#3b7d58"))}),Rt(y,"transform",`translate(${x(v.v)} 0)`);for(let[_,S,,w]of g)Rt(w,"opacity",v.v>=_&&v.v<S?1:.32);Rt(c.LOAD,"text",v.loader.left+" LEFT"),Rt(c.PRINT,"text",v.stats.squeegee?v.stats.squeegee+" N":v.printer.busy?"ALIGN":"IDLE"),Rt(c.PLACE,"text",v.placer.pass?`PASS ${v.placer.pass}/9`:"IDLE"),Rt(c.REFLOW,"text",`${v.stats.oven} BOARDS \xB7 ${v.stats.peak} \xB0C`),Rt(c.INSPECT,"text",v.aoi.on?`${Math.min(12,v.aoi.field+1)}/12`:"IDLE"),Rt(c.STACK,"text",v.unloader.stack+" IN")}}}var py={poster:{box:[0,0,380,260.5],p:[45.6,57.2,313.6,98.9],lamps:[35.8,195.8,83.2,5.2],fs:4.9,word:6.3},desk:{box:[0,0,358,146],p:[21,11,336,92],lamps:[9,134,91,5.6],fs:6.4,word:7.6},phone:{box:[0,0,332,232],p:[24,14,307,138],lamps:[9,200,0,7],fs:8.6,word:10,two:!0}},Ac={PRINT:["#3fb24f","#94bca1"],PLACE:["#de9734","#c9b08a"],REFLOW:["#e7872b","#d6ad8c"],INSPECT:["#3a74c9","#95adc7"]};function am(n,t){let e=py[t],i=Dt("svg",{viewBox:e.box.join(" "),role:"img","aria-label":"Reflow profile"}),[s,r,o,a]=e.p,l=C=>Vt(s+C/di*o),c=C=>Vt(r+(264-C)/244*a),h=(C,U,O,z={})=>Dt("text",{x:Vt(C),y:Vt(U),"font-size":e.fs,fill:"#a9a9a7",...z},i,O),u=di/8;for(let C=0;C<8;C++){(C===7||C%2===0)&&Dt("rect",{x:l(C*u),y:r,width:Vt(o/8),height:a,fill:C===7?"#eef5fc":"#f2f5f1"},i);let U=C===7?"#6d9bd0":"#a9a9a7";h(+l((C+.5)*u),r-e.fs*.95,"Z"+(C+1),{"text-anchor":"middle",fill:U}),h(+l((C+.5)*u),r+a-e.fs*.7,Bi[C]+"\xB0",{"text-anchor":"middle",fill:C===7?"#6d9bd0":"#cf9a78","font-size":e.fs*.92})}for(let C=0;C<8;C++)Dt("path",{d:`M${l(C*u+.4)} ${c(Bi[C])}H${l((C+1)*u-.5)}`,stroke:C===7?"#5d92d2":"#e8a867","stroke-width":.8,"stroke-dasharray":"2.2 1.2"},i);Dt("rect",{x:s,y:r,width:o,height:a,fill:"none",stroke:"#d9dad8","stroke-width":.8},i);for(let C of[50,100,150,200,250])Dt("path",{d:`M${s-2.6} ${c(C)}H${s}`,stroke:"#c9c9c7","stroke-width":.7},i),h(s-4,+c(C)+e.fs*.35,C,{"text-anchor":"end"});h(s-4,r+e.fs*.1,"\xB0C",{"text-anchor":"end"});for(let C of[0,20,40,60])Dt("path",{d:`M${l(C)} ${r+a}v2.600`,stroke:"#c9c9c7","stroke-width":.7},i),h(+l(C),r+a+e.fs*1.55,C,{"text-anchor":"middle"});h(s+o,r+a+e.fs*1.55,di.toFixed(1)+" s",{"text-anchor":"end",fill:"#5a5a58","font-weight":700});let f="",d="",m=0,x=0;for(let C=0;C<=di+.01;C+=.4){let U=Math.min(C,di-1e-4),O=Gs(U);f+=(f?"L":"M")+l(U)+" "+c(O),O>Ws&&(d||(d=`M${l(U)} ${c(Ws)}`,m=U),d+=`L${l(U)} ${c(O)}`,x=U)}Dt("path",{d:d+`L${l(x)} ${c(Ws)}Z`,fill:"#f8dcc4"},i),Dt("path",{d:`M${s} ${c(Ws)}H${s+o}`,stroke:"#e0607a","stroke-width":1,"stroke-dasharray":"3 1.6"},i),h(s+2.6,+c(Ws)-1.8,"217 \xB0C LIQUIDUS",{fill:"#dd6a81"}),Dt("path",{d:f,fill:"none",stroke:"#26272d","stroke-width":1.25,"stroke-linejoin":"round"},i);let g=7*u,p=+c(200)-.6;Dt("path",{d:`M${l(m)} ${p}H${l(x)}m-2.600 -1.600l2.600 1.600l-2.600 1.600M${+l(m)+2.6} ${p-1.6}l-2.600 1.600l2.600 1.600`,stroke:"#e0892c","stroke-width":.75,fill:"none"},i),h((+l(m)+ +l(x))/2,p+e.fs*1.25,"TAL 13.7 s",{fill:"#dfa061","text-anchor":"middle"}),Dt("circle",{cx:l(g),cy:c(vu),r:2.1,fill:"#fff",stroke:"#26272d","stroke-width":1},i),h(+l(g)-5,+c(vu)+.9,"PEAK 243.2 \xB0C",{"text-anchor":"end",fill:"#55565b"});let y=[0,1,2,3,4].map(()=>{let C=Dt("g",{opacity:0},i),U=Dt("circle",{r:4.6,fill:"#f0b070","fill-opacity":.45},C),O=Dt("circle",{r:2.1,fill:"#e0892c"},C);return{g:C,h:U,c:O}}),v=h(0,0,"",{"font-weight":700,fill:"#26272d","text-anchor":"end","font-size":e.fs*1.12,stroke:"#fcfcfa","stroke-width":1.6,"paint-order":"stroke"}),_=r+a+e.fs*3.1;h(s,_,"BELT 1.93 m/min \xB7 7 HEAT \xB7 1 COOL",{fill:"#5a5a58"});let S=h(s+o,_,"",{"text-anchor":"end",fill:"#5a5a58"}),[w,I,L,E]=e.lamps,T=Object.keys(Ac).map((C,U)=>{let O=e.two?w+U%2*166:w+U*L,z=e.two?I+Math.floor(U/2)*24:I,X=Dt("circle",{cx:O,cy:z,r:E*2.05,fill:Ac[C][0],opacity:0},i);return Dt("circle",{cx:O,cy:z,r:E*1.42,fill:"#c9cbd2"},i),{n:C,halo:X,c:Dt("circle",{cx:O,cy:z,r:E,stroke:"#4d5560","stroke-width":.9},i),a:h(O+E*2.3,z-.8,C,{"font-size":e.word,"letter-spacing":".05em"}),b:h(O+E*2.3,z+e.word*.98,"",{"font-size":e.fs})}});return n.append(i),{update(C){let U=C.oven.boards[0];y.forEach((z,X)=>{let W=C.oven.boards[X];Rt(z.g,"opacity",W?1:0),W&&(Rt(z.g,"transform",`translate(${l(W.tau)} ${c(W.T)})`),Rt(z.c,"fill",W.molten?"#d9432f":"#e0892c"),Rt(z.h,"fill",W.molten?"#ee8a78":"#f0b070"))}),U&&(Rt(v,"text",Math.round(U.T)+" \xB0C"),Rt(v,"x",qs(Math.max(+l(U.tau)-5,s+22))),Rt(v,"y",qs(+c(U.T)-5))),Rt(S,"text",`${C.oven.boards.length} BOARDS IN \xB7 ${C.oven.molten} MOLTEN`);let O=C.panel?.lamps||{PRINT:C.printer.busy?[!0,C.stats.squeegee?C.stats.squeegee+" N":"ALIGN"]:[!1,"IDLE"],PLACE:C.placer.pass?[!0,"PASS "+C.placer.pass]:[!1,"IDLE"],REFLOW:[!0,C.stats.peak+" \xB0C"],INSPECT:C.aoi.on?[!0,`FIELD ${Math.min(12,C.aoi.field+1)}/12`]:[!1,C.stats.inspected===100?"PASS":"IDLE"]};for(let z of T){let[X,W]=O[z.n];Rt(z.halo,"opacity",X?.22:0),Rt(z.c,"fill",Ac[z.n][X?0:1]),Rt(z.a,"fill",X?"#1c1c1c":"#a5a5a3"),Rt(z.a,"font-weight",X?700:400),Rt(z.b,"text",W),Rt(z.b,"fill",X?Ac[z.n][0]:W==="PASS"?"#58b86c":"#c3c3c1")}}}}var Oe=n=>document.getElementById(n),my=["#9c9da2","#2c2b30","#789988","#e0892c","#4ca0f7","#d17965"],lm=[80,54,20,260,4,100],cm=["squeegee","placed","rate","peak","oven","inspected"],gy={PRINT:1,FEEDERS:2,PLACE:3,VISION:4,REFLOW:5,INSPECT:6},Cc=(n,t)=>{n.__v!==t&&(n.__v=t,n.textContent=t)},Tu=(n,t,e)=>{let i="__"+t;n[i]!==e&&(n[i]=e,n.classList.toggle(t,e))},Rc=class{constructor({onStation:t}){this.w=Xs,this.tab="board";let e=(i,s,r)=>{let o=document.createElement(i);return s&&(o.className=s),r&&(o.innerHTML=r),o};Oe("legend").append(...my.map(i=>e("li","",`<i style="background:${i}"></i><span></span>`))),Oe("stats").append(...cm.map((i,s)=>e("div","stat",`<div class="n"><span>0</span><small></small></div><div class="l mono"><i></i><span></span><em>0\u2013${lm[s]}</em></div><div class="r"><i></i><b></b></div>`))),this.stats=[...Oe("stats").children].map(i=>({e:i,n:i.querySelector(".n span"),u:i.querySelector("small"),l:i.querySelector(".l span"),f:i.querySelector(".r i"),c:i.querySelector(".r b"),r:i.querySelector(".r")})),Oe("stations").append(...Xs.stations.map((i,s)=>{let r=e("li","",`<button type="button"><span>0${s+1}</span><strong></strong><em></em></button>`);return r.firstChild.onclick=()=>t(s+1),r})),this.st=[...Oe("stations").children],Oe("map").innerHTML='<header><h3></h3><div class="tabs mono" role="tablist"><button type="button" role="tab" data-k="board"></button><button type="button" role="tab" data-k="line"></button></div></header><div class="draw"></div><p></p>',Oe("flow").innerHTML='<header><h3></h3><span class="mono side"></span></header><div class="draw"></div><p></p>',this.tabs=[...Oe("map").querySelectorAll("[role=tab]")];for(let i of this.tabs)i.onclick=()=>{this.tab=i.dataset.k,this.draw(!0)};this.words(Xs)}words(t){this.w=t,document.documentElement.lang=t===$o?"zh-CN":"en",document.querySelector("[data-t=ask]").textContent=t.ask,Oe("text").replaceChildren(...t.text.map(e=>{let i=document.createElement("span");return i.textContent=e,i})),[...Oe("legend").querySelectorAll("span")].forEach((e,i)=>{e.textContent=t.legend[i]}),this.stats.forEach((e,i)=>{e.l.textContent=t.stats[i],e.u.textContent=t.units[i]}),this.st.forEach((e,i)=>{e.querySelector("strong").textContent=t.stations[i][0],e.querySelector("em").textContent=t.stations[i][1]}),this.tabs[0].textContent=t.board,this.tabs[1].textContent=t.line,Oe("map").querySelector("h3").textContent=t.map,Oe("flow").querySelector("h3").textContent=t.flow,this.draw(!0)}draw(t){let e=document.documentElement.dataset.mode;if(!t&&e===this.mode)return;this.mode=e;let i=Oe("map").querySelector(".draw"),s=Oe("flow").querySelector(".draw");i.replaceChildren(),s.replaceChildren(),this.map=(this.tab==="board"?sm:om)(i,e),this.flow=am(s,e),this.map.words(this.w);for(let r of this.tabs)r.setAttribute("aria-selected",r.dataset.k===this.tab);Oe("map").querySelector("p").textContent=this.tab==="board"?this.w.mapNote:this.w.lineNote,this.s&&this.update(this.s,this.focus)}update(t,e=0){this.s=t,this.focus=e;let i=t.stats;this.stats.forEach((r,o)=>{let a=cm[o],l=i[a];Cc(r.n,a==="rate"?l.toFixed(1):String(l));let c=Math.min(1,l/lm[o]).toFixed(4);r.q!==c&&(r.q=c,r.f.style.transform=`scaleX(${c})`,r.c.style.left=`calc(${c*100}% - ${(c*2).toFixed(2)}*var(--u))`),Tu(r.e,"hot",t.hot.includes(a))});let s=e||gy[t.phase]||0;Tu(Oe("stations"),"dim",s>0),this.st.forEach((r,o)=>Tu(r,"on",o+1===s)),Cc(Oe("status"),this.w.status?this.w.status(t):t.status),Cc(Oe("flow").querySelector("p"),this.w.caption?this.w.caption[t.phase]:t.caption),Cc(Oe("flow").querySelector(".side"),`SAC305 \xB7 N\u2082 \xB7 ${(t.oven.lead??0).toFixed(1)} s IN`),this.map.update(t),this.flow.update(t)}};var Ys=new k,xy=[()=>[-6140,1032,118],()=>[-4684,976,626],n=>[n.placer.x,1068,n.placer.z+3],()=>[-4182,958,247],()=>[-1410,1079,105],n=>[n.aoi.x,1290,n.aoi.z],()=>[-7045,1100,528],()=>[797,1e3,347]],_y={PRINT:1,FEEDERS:2,PLACE:3,VISION:4,REFLOW:5,INSPECT:6},Ic=class{constructor(t,e){this.box=t,this.list=xy.map((i,s)=>{let r=document.createElement("button");return r.type="button",r.className="mark",r.append(String(s+1),document.createElement("b")),r.onclick=()=>e(s+1),r.style.opacity=0,t.append(r),{e:r,at:i,b:r.lastChild,o:0,on:null,left:null,show:null}})}words(t){this.list.forEach((e,i)=>{e.b.textContent=t.stations[i][0].toUpperCase(),e.e.setAttribute("aria-label",`${i+1} ${t.stations[i][0]}`),e.wide=0})}update(t,e,i,s,r,o,a,l){let c=wc(i.dist),h=c>.45,u=t.intro.on||t.intro.tone<.9,f=0,d=this.list.map(m=>(Ys.set(...m.at(t)).project(e),[(Ys.x+1)/2*s,(1-Ys.y)/2*r,Ys.z<1&&Math.abs(Ys.x)<.985&&Ys.y>-.93&&Ys.y<.97]));if(h&&(f=o||(l?0:_y[t.phase]||0),!f||l&&!d[f-1][2])){let m=1e9;d.forEach((x,g)=>{let p=Math.hypot(x[0]-s/2,x[1]-r/2);x[2]&&p<m&&(m=p,f=g+1)})}this.list.forEach((m,x)=>{let[g,p,y]=d[x],v=y&&!u&&(!h||f===x+1)?1:0;m.o=a>.2?v:Ee(m.o+(v?a/.22:-a/.16));let _=m.e,S=h&&f===x+1;if(m.show!==m.o&&(m.show=m.o,_.style.opacity=m.o.toFixed(3),_.style.visibility=m.o?"visible":"hidden"),!m.o)return;m.on!==S&&(m.on=S,_.classList.toggle("on",S),m.wide=0),S&&!m.wide&&(m.wide=m.b.offsetWidth+40);let w=S&&g+m.wide>s-40;m.left!==w&&(m.left=w,_.classList.toggle("left",w)),_.style.transform=`translate(${g.toFixed(1)}px,${p.toFixed(1)}px)`})}};var hm=[0,2.5,5,7.5,10,12.5,15,17.5,22.5],vy=["LOAD","READY","PRINT","FEEDERS","PLACE","VISION","REFLOW","INSPECT","LINE","LOAD"],yy={play:'<path d="M5 3.500v9l7.500-4.500z" fill="currentColor"/>',pause:'<path d="M5.500 3.500v9M10.500 3.500v9" stroke-width="2.200"/>',tour:'<circle cx="8" cy="8" r="5.700"/><path d="M8 5v3.200l2.200 1.400"/>',all:'<path d="M2.500 6V3.500H5M11 3.500h2.500V6M13.500 10v2.500H11M5 12.500H2.500V10M5.500 6.500h5v3h-5z"/>',section:'<path d="M2.500 5.500 8 2.700l5.500 2.800v5L8 13.300l-5.500-2.800zM8 2.700v10.600"/><path d="M8 8l5.500-2.500M8 10.600l5-2.300M8 13.200l5.200-2.600" stroke-width="1"/>',build:'<path d="M3 6.500 8 9l5-2.500M3 3.800 8 1.500l5 2.300L8 6.200zM3 10.700 8 13.300l5-2.600"/>',reset:'<path d="M3.200 8a4.900 4.900 0 1 0 1.500-3.500M4.700 2v2.700h2.700"/>',full:'<path d="M2.800 6V2.800H6M10 2.800h3.200V6M13.200 10v3.200H10M6 13.200H2.800V10"/>',leave:'<path d="M6 2.800V6H2.800M13.200 6H10V2.800M10 13.200V10h3.200M2.800 10H6v3.200"/>'},Au=n=>`<svg viewBox="0 0 16 16" aria-hidden="true">${yy[n]}</svg>`,Pc=class{constructor(t,e){let i=(o,a,l)=>{let c=document.createElement("button");return c.type="button",c.dataset.k=o,c.innerHTML=l||Au(a||o),c.onclick=()=>e(o),c};this.play=i("play","pause"),this.time=document.createElement("div"),this.time.id="time",this.time.setAttribute("role","slider"),this.time.tabIndex=0,this.time.setAttribute("aria-valuemin",0),this.time.setAttribute("aria-valuemax",25),this.time.innerHTML=`<div class="rail">${hm.slice(1).map(o=>`<i style="left:${o/25*100}%"></i>`).join("")}</div><div class="fill"></div><div class="knob"></div><div class="tip mono"></div>`,[,this.fill,this.knob,this.tip]=this.time.children,this.views=document.createElement("div"),this.views.id="views",this.views.append(...Array.from({length:8},(o,a)=>i(String(a+1),"",String(a+1)))),this.on={tour:i("tour"),all:i("0","all"),section:i("section"),build:i("build"),reset:i("reset"),full:i("full"),lang:i("lang","","\u4E2D\u6587")},this.on.lang.className="lang",t.append(this.play,this.time,this.views,this.on.all,this.on.tour,this.on.section,this.on.build,this.on.reset,this.on.full,this.on.lang);let s=o=>{let a=this.time.getBoundingClientRect();return Math.min(.9999,Math.max(0,(o.clientX-a.left)/a.width))*25},r=o=>{let a=s(o);this.tip.style.left=a/25*100+"%",this.tip.textContent=`${this.phase(a)} \xB7 ${a.toFixed(1)} s`};this.time.addEventListener("pointerdown",o=>{this.time.setPointerCapture(o.pointerId),this.time.classList.add("drag"),e("seek",s(o)),r(o)}),this.time.addEventListener("pointermove",o=>{r(o),this.time.classList.contains("drag")&&e("seek",s(o))});for(let o of["pointerup","pointercancel"])this.time.addEventListener(o,()=>{this.time.classList.contains("drag")&&(this.time.classList.remove("drag"),e("seekend"))});this.time.addEventListener("keydown",o=>{let a={ArrowLeft:-.5,ArrowRight:.5}[o.key];a&&(o.preventDefault(),o.stopPropagation(),e("nudge",a))})}phase(t){let e=0;hm.forEach((s,r)=>{t>=s&&(e=r)});let i=e===0?"READY":vy[e+1];return this.w?.phase[i]?.toUpperCase()||i}words(t,e){this.w=t;let i=(s,r)=>{s.title=r,s.setAttribute("aria-label",r)};i(this.on.all,t.all),i(this.on.tour,t.tour),i(this.on.section,t.section),i(this.on.build,t.build),i(this.on.reset,t.reset),this.on.lang.textContent=t.lang,i(this.on.lang,e),[...this.views.children].forEach((s,r)=>i(s,t.stations[r][0])),this.st=null}update(t,{play:e,owner:i,focus:s,section:r,full:o}){let a=(t/25).toFixed(4);a!==this.q&&(this.q=a,this.fill.style.transform=`scaleX(${a})`,this.knob.style.left=a*100+"%",this.time.setAttribute("aria-valuenow",t.toFixed(1)));let l=[e,i,s,r,o].join();if(l===this.st)return;this.st=l;let c=this.w,h=(u,f)=>u.setAttribute("aria-pressed",f);this.play.innerHTML=Au(e?"pause":"play"),this.play.title=e?c.pause:c.play,this.play.setAttribute("aria-label",this.play.title),this.on.full.innerHTML=Au(o?"leave":"full"),this.on.full.title=o?c.leave:c.full,this.on.full.setAttribute("aria-label",this.on.full.title),h(this.on.tour,i==="tour"),h(this.on.section,r),[...this.views.children].forEach((u,f)=>h(u,s===f+1))}};function Cu(n){let t=n.fixed("ground"),e=1467,i=-1700,s=-8170,r=1522,o=n.pattern({w:420,h:420,px:.75,rough:.82,draw(a,l,c){let h=19,u=()=>(h=h*16807%2147483647)/2147483647,f=a.createImageData(l,c),d=f.data;for(let m=0;m<l*c;m++){let x=Math.round((u()+u()-1)*7),g=m*4;d[g]=234+x,d[g+1]=236+x,d[g+2]=233+x,d[g+3]=255}a.putImageData(f,0,0)}});t.span(s,r,-15,0,i,e,J.floor),t.tile(o,"Y",r-s,e-i,(s+r)/2,.08,(i+e)/2);for(let a of[1133,1340])t.plate("Y",9378,48,-3320,.6,a,J.line);for(let a=0;a<8;a++)t.cyl(17,1.4,-7571+a*1200,0,975,A(9277585,.6),{seg:14})}function as(n,t,e,i,s,{body:r=.51,line:o=.218,leg:a=.17,gap:l=.27}={}){n.save(),n.translate(t,e),n.scale(i,i),n.strokeStyle=n.fillStyle=s,n.lineWidth=o,n.beginPath(),n.roundRect(-r,-r,2*r,2*r,o*.8),n.stroke(),n.beginPath(),n.arc(-r*.4,-r*.4,r*.26,0,7),n.fill(),n.lineWidth=a,n.beginPath();for(let c of[-l,0,l])for(let h of[-1,1])n.moveTo(c,h*(r+.05)),n.lineTo(c,h),n.moveTo(h*(r+.05),c),n.lineTo(h,c);n.stroke(),n.restore()}var Ot={panel:J.white,plinth:A(Kt(11119530),.6),seam:A(Kt(9408912),.7),slot:A(Kt(5067608),.7),vent:A(Kt(10461858),.6),handle:A(Kt(6580848),.4),foot:A(3094336,.5),screw:A(Kt(9145741),.5),plate:A(Kt(9212050),.5),glassGreen:A(10476714,.3),glassAmber:A(Kt(14859142),.3),glassRed:A(Kt(14393500),.3),glowGreen:A(5236851,.3,0,1.25),cap:A(5397091,.5),pole:A(Kt(9145745),.45)};function Rn(n,t,e,i=62){n.lathe([[0,0],[33,0],[35,5],[33,13],[21,28],[13,36],[11,42],[0,42]],t,0,e,Ot.foot,{seg:18}),n.cyl(6,i-40,t,41,e,Ot.foot,{seg:8})}function ki(n,t,e,i,s=300,r=82,o="Z"){let a=Math.round((s-26)/15);n.sign(o,s,r,t,e,i,(l,c,h)=>{l.fillStyle="#c9cccb",l.fillRect(0,0,c,h);let u=c/s;l.fillStyle="#b4b7b7",l.fillRect(0,h-3*u,c,3*u);for(let f=0;f<a;f++){let d=(13+f*(s-26)/a+3.4)*u;l.fillStyle="#565c60",l.fillRect(d,13*u,7.6*u,h-26*u),l.fillStyle="#7d8386",l.fillRect(d,13*u,1.8*u,h-26*u)}},{px:1.6,key:`vent${s}x${r}`,bg:"#c9cccb"})}function $s(n,t,e,i,s=64){n.box(12,s,9,t,e,i+13,Ot.handle,4),n.box(8,8,10,t,e-s*.32,i+5,Ot.handle),n.box(8,8,10,t,e+s*.32,i+5,Ot.handle)}function Zo(n,t,e,i,s,r,{t:o=7,screws:a=!0}={}){if(n.span(t,e,i,s,r-2,r+o,Ot.panel,3.2),a)for(let l of[t+17,e-17])for(let c of[i+17,s-17])n.cyl(3.6,1.6,l,c,r+o,Ot.screw,{axis:"z",seg:8})}function um(n,t,e,i,s,r,o,{size:a=.42,bg:l="#a9adae",ink:c="#5d6266",left:h=!0}={}){n.sign("Z",s,r,t,e,i,(u,f,d)=>{u.fillStyle=l,u.fillRect(0,0,f,d),u.fillStyle=c,u.font=`600 ${d*a}px ${Me}`,u.textBaseline="middle",u.textAlign=h?"left":"center",u.fillText(o,h?d*.35:f/2,d*.53,f-d*.5)},{px:2.4})}function pi(n,t,e,i,{pole:s=150,lit:r=!0}={}){n.cyl(7.5,s,t,e,i,Ot.pole,{seg:16});let o=e+s,a=50;n.cyl(20,10,t,o-4,i,Ot.cap,{seg:28,c:1.5}),n.cyl(18.5,a,t,o+5,i,r?Ot.glowGreen:Ot.glassGreen,{seg:28}),n.cyl(18.5,a-1,t,o+a+6,i,Ot.glassAmber,{seg:28}),n.cyl(18.5,a-1,t,o+2*a+6,i,Ot.glassRed,{seg:28});for(let l of[1,2])n.cyl(17.6,1,t,o+l*a+5,i,Ot.cap,{seg:28});n.cyl(20,22,t,o+3*a+5,i,Ot.cap,{seg:28,c:2.5})}var re={ink:"#edf5fd",label:"#79a7dd",pale:"#b8ecfa",amber:"#ffb53f",green:"#18ff5c",busy:"#18ff5c",idle:"#7ea5d3",box:"#032236"},rn=(n,t,e,i,s,r,o="left",a=400)=>{n.textAlign=o,n.font=`${a} ${s}px ${Me}`,n.fillStyle=r,n.fillText(t,e,i)};function ls(n,t,e,i,s,r,{gap:o="#041826",head:a="#062539"}={}){let l=t/1e3;return n.scale(l,l),n.fillStyle=o,n.fillRect(0,0,1e3,e/l),n.fillStyle=a,n.fillRect(0,0,1e3,78),n.textBaseline="alphabetic",as(n,45,38,22.5,re.ink),rn(n,i,88,49,33.3,re.ink,"left",700),rn(n,s,934.5,46,25.4,r?re.busy:re.idle,"right",700),n.beginPath(),n.arc(961,37,14,0,7),n.fill(),e/l}function Ru(n,t,e,i,s,r,o,a,l,{box:c=re.box,end:h=80,low:u=s*.26,top:f=38}={}){n.fillStyle=c,n.fillRect(t,e,i,s),rn(n,r,t+18,e+f,24,re.label),rn(n,a,t+i-h+7.5,e+s-u-4.5,24,re.label),rn(n,o,t+i-h,e+s-u,64,l,"right",700)}var Lc=(n,t,e)=>{let i=100.5,s=t-158.4;e.forEach((r,o)=>{let a=s*[.325,.326,.349][o];Ru(n,633,i,345,a,...r),i+=a+16.7})};function Dc(n,t,e,i,s,r){let o=i/240,a=s/160;Fe.forEach((l,c)=>{let h=r(l,c);if(!h)return;let[u,f]=l.rot?[l.d,l.w]:[l.w,l.d],d=Math.max(5,u*o),m=Math.max(5,f*a);n.fillStyle=h,n.fillRect(t+(l.x+120)*o-d/2,e+(l.z+80)*a-m/2,d,m)})}function cs(n,{x:t,y:e,z:i,w:s,h:r,ry:o,tilt:a,draw:l,arm:c,pole:h,bezel:u,metal:f,neck:d=50,neckX:m=0,...x}){let g=Math.PI/180,[p,y,v]=h;n.span(...c,f,Math.min(6,(c[3]-c[2])*.12)),n.cyl(v,e-c[3]-30,p,c[3]-1,y,f,{seg:36}),n.at(t,e,i,_=>{_.box(s+29,r+28,20,0,0,-10.2,u,6.5),_.box(d,85,26,m,-r/2-2,-23,u,6),_.screen("Z",s,r,0,0,.3,l,x)},a*g,o*g)}var mi={in:86.4,out:108.4,y0:910.4,y1:960.4,c:2.5},Jo={z0:82,z1:88.2,y0:960.7,y1:964.4,c:.8},Ko={z0:75.9,z1:83.3,up:Ap,down:922.8,t:3},Nc={z0:75,y0:914.5,y1:921.7,c:3},ti={r:12.2,y:934.4,z:74,off:13},Zs={w:19,y0:892,y1:910.6,z:114,c:3},Bn={w:14,d:12.4,y0:963.6,y1:981.8,z:99.5,c:2},My=41,Sy=120,fm=444.5,by={printer:{x0:-6848,x1:-5732.5,ties:[],eyes:[]},a:{x0:-5732.5,x1:-5288,ties:[52,171.5,291,410],eyes:[63.5,fm-63]},placer:{x0:-5288,x1:-3732.5,ties:[56.6,442.6,828,1214.6],eyes:[72,907.5,1475],screw:[37.3,935.5]},b:{x0:-3732.5,x1:-3288,ties:[52,171.5,291,410],eyes:[63.5,fm-63]},exit:{x0:-504,x1:-384.5,ties:[60],eyes:[],thin:.6},aoi:{x0:-400.5,x1:400,ties:[57.1,253.1,449.1,645.1],eyes:[61.4,530.3],screw:[40,938.2]},out:{x0:392,x1:524,ties:[60],eyes:[],thin:.6}},Pu=A(12831441,.85,1),wy=A(11186616,.47,1),Ey=A(11448509,.85,1),Ty=A(9608619,.85,1),Ay=A(13816528,.7,1),dm=A(Kt(4279124),.5),Cy=J.black,Ry=J.black,Iy=A(Kt(6975609),.5),pm=A(7929682,.35,0,2.8);function Iu(n,t,e,i,s,r,o,a,l){let c=[[i+a,r],[s-a,r],[s,r+a],[s,o-a],[s-a,o],[i+a,o],[i,o-a],[i,r+a]],h=d=>c.map(m=>[d,m[1],m[0]]),u=h(t),f=h(e);n.face(u,l),n.face([...f].reverse(),l);for(let d=0;d<8;d++){let m=(d+1)%8;n.face([u[d],f[d],f[m],u[m]],d%2&&l===Pu?wy:l)}}function Js(n,{x0:t,x1:e,ties:i,eyes:s,thin:r=0,screw:[o,a]=[My,935.8]}){for(let l of[1,-1]){let c=(h,u)=>l>0?[h,u]:[-u,-h];Iu(n,t,e,...c(mi.in+r,mi.out-r),mi.y0+r,mi.y1-r,mi.c,Pu),Iu(n,t,e,...c(Jo.z0+r,Jo.z1-r),Jo.y0,Jo.y1-r,Jo.c,Pu),Iu(n,t,e,...c(Nc.z0+r,mi.in+1),Nc.y0+r,Nc.y1-r,Nc.c,Ey);for(let h of[Ko.up,Ko.down])n.span(t+ti.off,e-ti.off,h-Ko.t,h,...c(Ko.z0,Ko.z1),Cy);for(let h of[t+ti.off,e-ti.off])n.cyl(ti.r,2,h,ti.y,l>0?ti.z:-ti.z-2,dm,{axis:"z",seg:32}),n.cyl(11,mi.in-ti.z-2,h,ti.y,l>0?ti.z+2:-mi.in,dm,{axis:"z",seg:24});for(let h=t+o;h<e-20;h+=Sy)n.cyl(2.7,.8,h,a,l>0?mi.out:-mi.out-.8,Ay,{axis:"z",seg:14});for(let h of s)n.box(Bn.w,Bn.y1-Bn.y0,Bn.d,t+h,(Bn.y0+Bn.y1)/2,l*Bn.z,Ry,Bn.c),l>0?n.box(3.1,3.1,1.4,t+h-.4,978.1,Bn.z+Bn.d/2+.5,pm):n.box(3.2,1.2,3.2,t+h-.4,Bn.y1+.2,-Bn.z,pm)}for(let l of i)n.span(t+l-Zs.w/2,t+l+Zs.w/2,Zs.y0,Zs.y1,-Zs.z,Zs.z,Ty,Zs.c)}function Py(n){n.cyl(20,74,370,955,-190,Iy,{axis:"z",seg:28,c:2}),n.span(334,396,894,919,-112,-76,J.dark,4),n.span(-1,9,882,893,-126,126,A(10133672,.5),1)}var Ly=A(Kt(10791861),.45),Dy=A(Kt(14671312),.5),Ny=A(8885151,.5);function mm(n,t){n.span(t-36,t+36,40,62,-240,240,J.pale,4),n.span(t-30,t+30.7,60,812,-30,29,Ly,6.5);for(let e of[-200,200])n.lathe([[0,0],[38,0],[41,5],[40,20],[30,28],[0,28]],t,0,e,J.black,{seg:28}),n.cyl(7,92,t,27,e,Ot.pole,{seg:14}),n.cyl(13,9,t,62,e,Ot.pole,{seg:6});n.span(t-49.7,t+49.7,806.3,867.4,-103.5,56.2,Dy,6.9),n.cyl(6,224,t,876.6,-112.5,Ny,{axis:"z",seg:28,c:.6}),n.sign("Z",79,18.8,t,836.8,56.7,(e,i,s)=>{let r=i/79;e.scale(r,r),e.fillStyle="#e3dec8",e.fillRect(0,0,79,18.8),e.strokeStyle="#6b6a62",e.lineWidth=.55,e.strokeRect(.28,.28,78.44,18.24),e.fillStyle="#3b4a5e",e.fillRect(1.7,1.9,3.5,15),e.textBaseline="alphabetic",e.fillStyle="#353a42",e.font=`700 5.95px ${Me}`,e.fillText("CONVEYOR",7.3,7.7),e.fillStyle="#a19f92",e.font=`400 4px ${Me}`,e.fillText("SMEMA \xB7 950 mm",7.3,14)},{px:9,key:"standplate"})}function Lu(n){let t=n.fixed("conveyor"),e=by;t.group("conveyor.printer",i=>Js(i,e.printer)),t.group("stand.a",i=>{Js(i,e.a),mm(i,(e.a.x0+e.a.x1)/2+1.5)}),t.group("conveyor.placer",i=>Js(i,e.placer)),t.group("stand.b",i=>{Js(i,e.b),mm(i,(e.b.x0+e.b.x1)/2+1.5)}),t.group("conveyor.exit",i=>Js(i,e.exit)),t.group("conveyor.aoi",i=>{Js(i,e.aoi),Py(i)}),t.group("conveyor.out",i=>Js(i,e.out))}var oe={edge:A(1858105,.5),under:A(2059074,.5),tin:A(13026752,.35,.4),black:A(2303532,.5),top:A(1974567,.42),cap:A(12422493,.55),led:A(15787711,.4),dome:A(16050600,.25,0,.12),can:A(13225426,.3,.4),alu:A(11119540,.35,.3),coil:A(4936027,.5),fr4:A(3495229,.5),dot:A(9146518,.5),plug:A(1908774,.5),brass:A(12157732,.4,.4)},Qo=(n,t,e,i,s,r,o=!0)=>Array.from({length:n},(a,l)=>o?[e+(l-(n-1)/2)*t,i,s,r]:[e,i+(l-(n-1)/2)*t,s,r]),jo=(n,t,e)=>[[-n,0,t,e],[n,0,t,e]],Uy={cap:jo(1.4,1.15,1.9),res:jo(1.5,1.1,1.8),led:jo(1.5,1.1,2),elko:jo(2.7,2.7,1.9),coil:jo(4.1,2.6,4.4),can:Vs.can.pads,sot:Vs.sot.pads,bga:Vs.bga.pads,plug:Vs.plug.pads,tab:[[0,-3,3.2,1.9],...Qo(3,2.3,0,3,1,1.7)],qfp:[...Qo(16,.8,0,-7,.45,1.9),...Qo(16,.8,0,7,.45,1.9),...Qo(16,.8,-7,0,1.9,.45,!1),...Qo(16,.8,7,0,1.9,.45,!1)]},Uc=Fe.map(n=>{let t=Math.round(Math.cos(n.rot)),e=Math.round(Math.sin(n.rot));return{p:n,pads:Uy[n.kind].map(([i,s,r,o])=>[n.x+i*t+s*e,n.z-i*e+s*t,t?r:o,t?o:r])}}),Du=[[110.7,-69.8],[-112,69.8]],Fy=[[.29,-90,57,-55.5,60.5,-55.6,-57.6,87,-57.6],[.27,1.8,-51.2,1.8,65.2],[.18,29,-51.8,29.6,64],[.13,45.3,-48.4,45.9,-12.4],[.26,45.3,21,44.7,60.8],[.4,-34.5,-48.2,-34.2,-19.8],[.28,-32.6,20.4,-37.2,31.3,-48.5,53.9],[.24,-40.6,-26,111.2,-25.7],[.28,-90.6,.3,-48.8,0],[.26,-89.4,-48.6,-41.2,-24.8,-17.7,10.8,58.2,51.4],[.28,3.1,17,58.2,42],[.33,-31.8,-51.8,-4.8,-27,7.4,-20.6,26.5,-18.5,37.6,-9.6],[.23,74.8,-31,50.2,-11],[.3,110,-33.2,53.5,-3.3],[.11,84.9,-51,36.8,-25.2,2.4,-24.6],[.22,-36.8,44.4,-2.9,25.8],[.1,-43,53.3,12.9,31.5],[.24,-61,58,-53.2,16.2,-47.1,11.8],[.13,-87.5,46.5,-57.6,21,-51.7,12.5],[.16,-80.6,4.2,-79.4,54.2],[.12,-86.2,52.6,-49,51.7],[.18,-100.6,-41.3,-98.5,-14.3],[.15,-99.4,11,-98.8,49.2],[.19,-94.3,-44,-93.1,23.7],[.38,60,5,75.9,5.6,75.6,28.6],[.2,60.8,-3.2,62,63],[.16,96.6,-49.6,96.3,-2.8],[.14,95.5,6.2,95.5,39.2],[.16,110.1,-31,110.4,19.2],[.12,106.2,12.7,106.5,38.6],[.3,7.6,42.6,40.7,42.9],[.1,-19.9,19.2,-19.9,63],[.13,-34.8,18.2,-34.5,63.2],[.11,59.6,15,91.4,1.8],[.11,65.6,14,71.2,30.5],[.07,-83.8,-51.4,33.1,-51.4],[.14,-89.4,-13.9,-41.8,-14.2],[.13,-93,-21,-39.2,-20.1],[.2,8,-21.6,28.7,-19.8],[.08,-94.8,21.5,-7.6,21.2],[.21,-93,1.4,-54.4,1.1],[.14,-53.1,60.8,1.6,28.5],[.13,-52.1,58.6,11.1,33.1],[.12,-21.6,10,60,53.1],[.31,-3.7,-20.6,-3.4,-4.5],[.17,52.3,-10.4,72.6,-32.3],[.2,-18.5,.2,28.5,.5],[.18,-19,3,28.8,19],[.17,-18,-13,27.8,10],[.16,-19.2,-10,28,-10],[.16,-18,-5,27.2,14],[.12,-18.5,6.5,28,6],[.1,-41.2,-15.5,52.8,21.5],[.09,-39.8,-16,37,21.8],[.09,-27.2,15.5,27.5,8.5],[.08,-18.8,-15.2,28.8,14.2],[.07,-18.8,9.2,28.5,-4],[.07,-17.8,-3,28.8,14.5],[.07,-18.5,2,27.5,1],[.08,-26.8,-16,28.8,-8.8],[.08,-18.8,9.8,27.2,23.8],[.06,-36,-15.5,43.8,21.5],[.06,-19,4,27.2,16.2],[.06,-19,-1.8,27.2,0],[.06,-17.8,-7,27.2,23],[.06,-19.2,15.5,28.8,15],[.06,-17.8,11.8,27.5,11],[.06,-26.2,-15.5,27.2,-4.2],[.06,-19.2,-13,28,12]];function Oy(n,t,e){let i=7,s=()=>(i=i*16807%2147483647)/2147483647,r=t/Ge.w,o=(f,d,m,x)=>{n.fillStyle=x,n.beginPath(),n.arc(f,d,m,0,7),n.fill()};n.save(),n.scale(r,r),n.translate(Ge.w/2,Ge.d/2),n.fillStyle="#23774b",n.fillRect(-120,-80,240,160),n.fillStyle="#2a8154",n.fillRect(60,35,53,35),n.lineWidth=1.3,n.lineJoin="round",Fy.forEach(([f,...d],m)=>{let x=m>=46?Math.min(.32,Math.max(.19,f*2.1)):Math.min(.45,f*1.32);n.strokeStyle=`rgba(116,204,154,${x.toFixed(2)})`,n.beginPath();for(let g=0;g<d.length;g+=2)g?n.lineTo(d[g],d[g+1]):n.moveTo(d[g],d[g+1]);n.stroke()});for(let f=0;f<90;f++)o((s()-.5)*226,(s()-.5)*146,.75,"rgba(120,205,156,.2)");let a=["#c98a4e","#a39a8c","#c9cbca"][e],l=e===2?"#9fb3a5":"#b8824c";for(let{p:f,pads:d}of Uc){let m=f.kind==="bga"?.2:.14;n.fillStyle=l;for(let[x,g,p,y]of d)n.fillRect(x-p/2-m,g-y/2-m,p+2*m,y+2*m);n.fillStyle=a;for(let[x,g,p,y]of d)n.fillRect(x-p/2,g-y/2,p,y)}let c="#d9ebdf";n.lineWidth=.5,n.textBaseline="middle",n.textAlign="center";let h=(f,d,m,x=3)=>{n.fillStyle=c,n.font=`700 ${x}px ${Me}`,n.fillText(f,d,m)};for(let f of Fe){let d=f.w/2+1.5,m=f.d/2+1.5,x=f.w>5;x&&(n.strokeStyle="rgba(217,235,223,.8)",n.strokeRect(f.x-d,f.z-m,2*d,2*m),f.w>10&&o(f.x-d+.5,f.z-m+.5,.9,c)),f.kind==="plug"?h(f.id,f.x+d+2.4,f.z):x?h(f.id,f.x,f.z+m+1.7):f.kind==="res"&&Math.abs(f.x)<10?h(f.id,f.x+3.5,f.z,2.6):f.kind==="cap"&&f.x>100?h(f.id,f.x,f.z+2.3,2.5):f.kind==="cap"&&f.x>70?h(f.id,f.x+4.1,f.z,2.6):f.kind!=="cap"&&h(f.id,f.x,f.z-2.7,2.6)}n.fillStyle=c,n.textAlign="left";let u=(f,d,m,x,g)=>{n.save(),n.font=`700 ${g}px ${Me}`,n.translate(d,x),n.scale((m-d)/n.measureText(f).width,1),n.fillText(f,0,0),n.restore()};u("TL-020 CONTROL \xB7 REV B",-68.5,-25.3,75.4,3.4),u("TESSEL 20",-42,-25.3,64.8,2.9);for(let f=0;f<7;f++)for(let d=0;d<7;d++)(f%6===0||f<3&&d<3||f>3&&(d<3||d>4)||s()<.55)&&n.fillRect(87.4+f*1.26,-76.4+d*1.26,1.28,1.28);for(let[f,d]of _c)o(f,d,2.6,"#d0a93f"),o(f,d,1.35,"#1a201c");for(let[f,d]of Du)o(f,d,1.9,"#1d6a40"),o(f,d,1.1,"#d9b341");o(-107.6,-71.6,2.9,c),o(-107.6,-71.6,1.5,"#1d6a40"),o(-107.6,-71.6,.5,c),n.restore()}var By={cap:{w:3.7,d:1.9,h:1.6},res:{w:3.7,d:1.9,h:1}};function Nu(n,t,e=0){let i={...Vs[t],...By[t]},s=a=>e?{...a,id:e}:a,r=(a,l,c,h,u,f,d,m)=>n.box(a,l,c,h,u,f,s(d),m),o=i.h;if(t==="cap"||t==="res"){r(i.w-1.5,o-.1,i.d-.1,0,o/2,0,t==="cap"?oe.cap:oe.black);for(let a of[-1,1])r(.8,o,i.d,a*(i.w/2-.4),o/2,0,oe.tin)}else if(t==="led"){r(i.w-1,o*.6,i.d,0,o*.3,0,oe.led),r(2.5,o*.4,2.5,0,o*.8,0,oe.dome,.4);for(let a of[-1,1])r(.7,o*.5,i.d-.6,a*(i.w/2-.3),o*.25,0,oe.tin)}else if(t==="sot"){r(5.4,o-.3,3.2,0,o/2+.15,0,oe.black,.3);for(let a of[-1,1])for(let l=-1;l<2;l++)r(.8,.4,1.2,l*1.9,.3,a*2.1,oe.tin)}else if(t==="tab"){r(6.8,o-.2,3.6,0,o/2+.1,0,oe.black,.4),r(3.6,.4,1.4,0,.3,-2.3,oe.tin);for(let a=-1;a<2;a++)r(1,.4,1.4,a*2.3,.3,2.3,oe.tin)}else if(t==="can")r(i.w,.6,i.d,0,.3,0,oe.led),r(i.w-.5,o-.6,i.d-.5,0,.6+(o-.6)/2,0,oe.can,.3);else if(t==="elko"){n.prism([[-3.7,-3.7],[2.5,-3.7],[3.7,-2.5],[3.7,2.5],[2.5,3.7],[-3.7,3.7]],1.7,0,.1,0,s(oe.black)),n.lathe([[3.15,1.8],[3.15,2.5],[2.95,2.8],[3.15,3.1],[3.15,9.2],[2.8,9.6],[0,9.6]],0,0,0,s(oe.alu),{seg:22}),n.prism([[-2.6,0],[-1.84,1.84],[0,2.6],[1.84,1.84],[2.6,0],[1.84,-1.84],[0,-2.6],[-1.84,-1.84]],.15,0,9.55,0,s(oe.top));for(let a of[-1,1])r(1.2,.3,1,a*4,.2,0,oe.tin)}else if(t==="coil"){r(i.w-.4,o-.3,i.d-.4,0,o/2+.15,0,oe.coil,.7);for(let a of[-1,1])r(.7,o*.55,4,a*(i.w/2-.1),o*.28,0,oe.tin)}else if(t==="qfp"){r(13.8,o-.3,13.8,0,o/2+.15,0,oe.top,.35),n.cyl(.55,.06,-5.4,o,5.4,s(oe.dot),{seg:10});for(let a of[-1,1])for(let l=0;l<16;l++){let c=(l-7.5)*.8;r(.4,.25,1.4,c,.45,a*7.4,oe.tin),r(1.4,.25,.4,a*7.4,.45,c,oe.tin)}}else if(t==="bga")r(i.w,.9,i.d,0,.75,0,oe.fr4),r(15.6,o-1.2,15.6,0,1.2+(o-1.2)/2,0,oe.top,.3),n.cyl(.6,.06,-6.4,o,6.4,s(oe.dot),{seg:10});else if(t==="plug"){r(i.w,o-.2,i.d,0,o/2+.1,0,oe.plug,.9),r(4.2,.12,16.2,0,o-.02,0,oe.brass);for(let a=0;a<12;a++){let l=(a-5.5)*1.6;r(9.9,.3,.7,0,.3,l,oe.tin)}}return n}function Uu(n,t=0,e=6){let{w:i,d:s,t:r}=Ge;return n.box(i,r,s,0,-r/2,0,oe.edge),n.plate("y",i-.4,s-.4,0,-r-.02,0,oe.under),n.sign("Y",i,s,0,.03,0,(o,a)=>Oy(o,a,t),{px:e,key:"pcb"+t,rough:.36,bg:"#23774b"}),n}function Fu(n){let t=Array.from({length:7},(e,i)=>{let s=n.mover("board."+i),r=[0,1,2].map(a=>{let l=s.mover("board.face."+a);return l.group("board."+i,c=>Uu(c,a)),l}),o=s.mover("board.parts").own();return o.group("board."+i,a=>Fe.forEach((l,c)=>a.at(l.x,.12,l.z,h=>Nu(h,l.kind,c+1),0,l.rot))),{m:s,look:r,p:o}});n.every(e=>{t.forEach((i,s)=>{let r=e.boards.find(a=>a.k===s);if(i.m.visible=!!r,!r)return;i.m.position.set(r.x,r.y+.8+r.lift*(n.lift-.8),r.z);let o=r.solder>.5?2:r.paste>.5?1:0;i.look.forEach((a,l)=>{a.visible=l===o}),i.p.visible=r.placed>0,i.p.show(r.placed)})}),n.lift??=24}var zy=zr===-6290?31:0,Fc=zr+zy,gm=Cp,hs=528,Ks=600,on=872,ei=1580,We=16,Oc=900,ky=-200,Vy=420,Hy=[422,-46,-492],Gy=220,zc=13,Wy=24,kt={frame:A(11779781,.6,.9),foil:A(11121589,.6,.9),mesh:A(15196617,.55,0,.12),slate:A(8555929,.5,.9),dim:A(5003105,.5,.08),strip:A(2041648,.45),rail:A(4608864,.5,.1),guide:A(13224135,.5,.9),groove:A(6117980,.5),slider:A(8160400,.5,.9),post:A(12042184,.5),clamp:A(2304821,.42),pin:A(12896718,.3,1),beam:A(15527406,.5),motor:A(15328987,.5),cap:A(2830906,.45),box:A(13226458,.5),rod:A(13223877,.6,.6,.1),core:A(8556955,.5,.9),blade:A(13817050,.5,1,.7),bar:A(10333114,.45),back:A(12110299,.55,.9),tube:A(14478315,.3),paper:A(15723488,.7),plate:A(9082786,.5,.9),lip:A(15303784,.7),shaft:A(11122368,.35,1),eye:A(4609124,.45),tray:A(4871524,.5),trayIn:A(3554634,.6),bezel:A(3358797,.45),arm:A(9081757,.5),orange:J.cut},Bc={...kt.lip,id:255};function Xy(n){let t=Ks+6;n.span(-hs,hs,100,852,-Ks-4,t,Ot.panel,5),Zo(n,-hs+12,-5,128,838,t),Zo(n,5,hs-12,128,838,t);for(let e of[-35,35])$s(n,e,512,t+7,72);for(let e of[-254,254])ki(n,e,187,t+8,300,87);for(let e of[-448,448])for(let i of[505,-505])Rn(n,e,i,100);n.sign("Z",340,46,-101,802,t+8,(e,i,s)=>{e.fillStyle="#8b8f91",e.fillRect(0,0,i,s),e.fillStyle="#74787a",e.fillRect(0,s*.9,i,s*.1),e.fillStyle="#3f4548",e.font=`600 ${s*.42}px ${Me}`,e.textBaseline="middle",e.fillText("TESSEL 20",s*.5,s*.5)},{px:2,key:"printerplate"}),n.box(44,44,8,-432,779,t+10,A(16168494,.45),2),n.lathe([[0,0],[11,0],[11,12],[17,14],[18,20],[13,26],[0,27]],-432,779,t+14,A(14692898,.35,0,.25),{axis:"z",seg:16}),n.span(-hs-9,hs+9,852,on,-Ks-8,Ks+8,J.pale,3),n.span(225,516,790,802,t+2,750,kt.tray,5),n.span(238,503,801,802.6,t+14,737,kt.trayIn)}function qy(n){let t=hs,e=hs-We,i=Ks,s=-Ks,r=120,o=1050;n.section(Oc,ky,a=>{for(let l of[-1,1]){let c=(h,u,f,d)=>a.span(Math.min(l*e,l*t),Math.max(l*e,l*t),h,u,f,d,J.white);c(on,ei-We,s,-r),c(on,ei-We,r,i),c(o,ei-We,-r,r),c(on,Oc-1,-r,r);for(let h of[e+1.6,t-1.6])a.span(l*h-1.6,l*h+1.6,Oc-1,Oc+3,-r,r,J.white)}a.span(-e,e,on,ei-We,s,s+We,J.white),a.span(-t,t,ei-We,ei,s,i,J.white),a.span(-e,e,on,960,i-We,i,J.white),a.span(-e,e,1440,ei-We,i-We,i,J.white);for(let l of[-1,1])a.span(Math.min(l*e,l*430),Math.max(l*e,l*430),960,1440,i-We,i,J.white);a.span(-430,430,960,1440,i-11,i-6,A(5595757,.15)),a.span(-60,60,976,990,i-6,i+16,Ot.handle,4),a.span(-207,207,ei,ei+102,-317,-83,J.pale,4)});for(let a of[-1,1])n.span(a*(t-We/2)-We/2-.7,a*(t-We/2)+We/2+.7,on,on+1.4,s-.7,i+.7,Bc),n.span(a*t-.8,a*t+.8,on,ei-2,s-.8,s+.9,Bc);n.span(-e,e,on,on+1.4,s-.7,s+We+.7,Bc),n.span(-e,e,on,on+1.4,i-We-.7,i+.7,Bc),pi(n,464,ei,-560,{pole:172})}function Yy(n){for(let t of[-1,1]){for(let i of Hy)n.box(40,1190-on,40,t*Vy,(1190+on)/2,i,kt.post,5);let e=t*418;n.span(e-15,e+15,1190,1212,-590,447,kt.rail,4),n.span(e-8,e+8,1212,1218,-577,433,kt.guide,.8),n.span(e-4.5,e+4.5,1218,1221,-577,433,kt.groove),n.span(e-6,e+6,1221,1230,-577,433,kt.guide,1),n.span(Math.min(t*436.7,t*444.2),Math.max(t*436.7,t*444.2),1204,1208,-590,436,kt.strip),n.span(Math.min(t*313,t*363),Math.max(t*313,t*363),966,992,-463,463,kt.slate,3),n.box(44,14,30,t*383,979,422,kt.dim,2);for(let i of[180,-180])n.box(40,30,50,t*320,1010.5,i,kt.clamp,4),n.cyl(8,32.5,t>0?337:-369.5,1010.5,i,kt.pin,{axis:"x",seg:20,c:1})}n.span(-250,250,962,988,-352,-324,kt.slate,2),n.span(-230,230,988,990.4,-346.6,-330,kt.strip);for(let[t,e,i]of[[948,-408,28],[962,-474,22]])n.cyl(i,474,-237,t,e,kt.paper,{axis:"x",seg:28}),n.cyl(7,512,-256,t,e,kt.shaft,{axis:"x",seg:14});for(let t of[-1,1])n.span(t*259-6,t*259+6,905,979,-541,-375,kt.plate,1.5);n.tube([[230,958,-372],[300,950,-352],[362,932,-364],[378,892,-497]],5.8,J.blue,{b:8,seg:12})}function $y(n){let s=gm;n.span(-304,304,s,s+28,273.5,306,kt.frame,.6),n.span(-304,304,s,s+28,-306,-273.5,kt.frame,.6);for(let l of[-1,1])n.span(Math.min(l*273.5,l*304),Math.max(l*273.5,l*304),s,s+28,-273.5-2,273.5+2,kt.frame,.6);n.plate("Y",2*273.5,2*273.5,0,s-.3,0,kt.mesh),n.plate("y",2*273.5,2*273.5,0,s-.9,0,kt.mesh),n.plate("Y",420,420,0,s,0,kt.foil);let r="#1c2630",o="#"+[...kt.foil.c].map(l=>l.toString(16).padStart(2,"0")).join(""),a={rough:kt.foil.r/255,metal:kt.foil.m/255,bg:o};n.sign("Y",246,166,0,s+.15,.6,(l,c,h)=>{let u=c/246;l.fillStyle=o,l.fillRect(0,0,c,h),l.translate(c/2,h/2),l.scale(u,u),l.strokeStyle="#5c6266",l.lineWidth=.7,l.strokeRect(-Ge.w/2,-Ge.d/2,Ge.w,Ge.d),l.fillStyle=r;for(let{pads:f}of Uc)for(let[d,m,x,g]of f)l.fillRect(d-x/2,m-g/2,x,g);l.fillStyle="#3a454e";for(let[f,d]of Du)l.beginPath(),l.arc(f,d,1.9,0,7),l.fill()},{px:5,...a}),n.sign("Y",184,14,-102,s+.15,193.5,(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.fillStyle=r,l.font=`700 ${h*.56}px ${Me}`,l.textBaseline="middle";let u="TL-020 CONTROL \xB7 TOP \xB7 120 \xB5m \xB7 LASER CUT",f=c*181.5/184/l.measureText(u).width;l.translate(c*.006,h/2),l.scale(f,1),l.fillText(u,0,0)},{px:5,...a}),n.sign("Y",28,28,176.7,s+.15,191.3,(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.translate(c/2,h/2),as(l,0,0,c/25.4*10.5,r,{body:.6,line:.21,gap:.343})},{px:5,...a})}function Zy(n){let t=n.mover("printer beam");t.group("printer.head",s=>{s.span(-456,456,1225,1260,57,150,kt.beam,1),s.cyl(27,142,244,1260,92,kt.motor,{seg:32}),s.cyl(29.5,22,244,1402,92,kt.cap,{seg:32,c:3});for(let r of[-1,1])s.span(r*419-25,r*419+25,1197,1227,54,154.4,kt.slider,5)}),t.group("printer.head",s=>{s.span(-198,198,1098,1218,63,149,kt.box,8),s.box(60,10,60,0,1221,104,kt.core);for(let r of[-138,138])s.cyl(11,40,r,1062,137,kt.rod,{seg:20});s.span(-158,158,1034,1100,86,98,kt.back,1.5),s.span(-30,34,1038,1100,96,110,kt.core,4),s.tube([[253,1226,150],[247,1160,160],[169,1040,145]],4,kt.tube,{b:5,seg:12})});let e=t.mover("printer blade"),i=Math.PI/6;return e.group("printer.head",s=>{s.at(0,1031.4-zc,144,r=>{r.box(308,28,14,0,0,0,kt.bar,1.2);for(let o of[-100,0,100])r.lathe([[0,3],[1.6,2.6],[2.8,1.2],[3.1,0]].reverse(),o,0,7,J.chrome,{axis:"z",seg:12,smooth:!0})},i),s.at(0,gm+26,87.5,r=>r.box(298,60,2.6,0,0,0,kt.blade),-i),s.span(-30,30,1044-zc,1106-zc,128,146,kt.core,1.5)}),{m:t,h:e}}var Jy={gap:"#0d1a26",head:"#122438"},Ky={box:"#102236",end:83,low:43.6,top:45},Ou;function Qy(n,t,e){return["#29435f","#97a8c8"].map(i=>{let s=document.createElement("canvas");s.width=n*e,s.height=t*e;let r=s.getContext("2d");r.scale(e*n/260,e*t/180),r.translate(130,90),r.fillStyle=i;for(let{p:o,pads:a}of Uc)for(let[l,c,h,u]of o.kind==="bga"?[[o.x,o.z,o.w,o.d]]:a){let f=Math.max(h,1.3),d=Math.max(u,1.3);r.fillRect(l-f/2,c-d/2,f,d)}return s})}function jy(n,t,e,i){let s=i.printer,r=ls(n,t,e,"PRINT \xB7 TESSEL 20",s.busy?"PRINTING":"READY",s.busy,Jy),o=i.v<12?s.stroke:0,a=i.v>4.2&&i.v<6;[["SQUEEGEE",String(Math.round(s.force)),"N",re.amber],["STENCIL","120","\xB5m",re.pale],["BOARD",s.busy?"IN":a?"PRINTED":"\u2014","",re.pale]].forEach((x,g)=>Ru(n,21+g*323.8,99,310.4,168,...x,Ky));let l=38,c=282,h=493,u=r-13-c;n.fillStyle="#122434",n.fillRect(21,279,958,r-289),n.fillStyle="#1d364c",n.fillRect(l,c,h,u),Ou||=Qy(h,u,2);let f=c+u/2+(o*2-1)*108/180*u,d=s.busy||a?Math.max(0,Math.min(u,f-c)):0;n.drawImage(Ou[0],l,c,h,u),d>0&&n.drawImage(Ou[1],0,0,h*2,d*2,l,c,h,d),s.busy&&f<r&&(n.fillStyle="#7f9bb8",n.fillRect(l-13,f-3,h+22,6));let m=(x,g,p,y)=>{rn(n,g,544.5,343+x*106.5,24,re.label),rn(n,p,544.5,383+x*106.5,24,y,"left",700)};m(0,"FIDUCIALS",s.busy&&s.cam>0&&s.lift<.02?"SEARCHING":s.busy||a?"3/3 FOUND":"\u2014",s.busy||a?re.green:re.label),m(1,"STROKE",s.force>0?Math.round(o*100)+" %":"IDLE",re.ink),m(2,"SEPARATION",s.busy&&o>=1&&s.lift<1?"2 mm/s":"\u2014",re.label)}var t2={x:452.7,y:1311.9,z:704.1,w:258,h:168,ry:-20.2,tilt:-5.4,draw:jy,px:4,hz:10,key:"printer",arm:[428.5,476.5,1067.5,1104.5,Ks,713],pole:[465,655,12],bezel:kt.bezel,metal:kt.arm};function Bu(n){n.fixed("printer").at(Fc,0,0,o=>{o.group("printer.base",Xy),o.group("printer.hood",qy),o.group("printer.frame",Yy),o.group("printer.stencil",$y),o.group("printer.screen",a=>cs(a,t2))});let e=n.mover("printer lift");e.group("printer.frame",o=>{o.span(-150,150,884,900,-62,62,kt.slate,3);for(let a of[-80,0,80])o.span(a-14,a+14,900,Ni-Ge.t-.4,-58,58,kt.frame,2)});let i=n.mover("printer camera");i.group("printer.vision",o=>{o.box(74,26,68,0,983,-379,kt.eye,5),o.cyl(13,1.2,0,996,-379,A(16777215,.4,0,.3),{seg:20})});let{m:s,h:r}=Zy(n);n.every(o=>{let a=o.printer;s.position.set(Fc,0,-Gy*(o.v<12?a.stroke:0)),r.position.y=zc*(1-a.down),e.position.set(Fc,-Wy*(1-a.lift),0),i.position.set(Fc+8+(a.cam>.02?90*(a.camX-1):0),0,0)})}var qu=On.map(n=>Math.round(n.w)*.9965),e2=qu.reduce((n,t)=>n+t,0),n2=-4213.6,kc=On.map((n,t)=>{let e=qu[t],i=n2-e2+qu.slice(0,t).reduce((s,r)=>s+r,0);return{x0:i,x1:i+e,x:i+e/2,w:e,t:n.tape}}),zu=872,an=960,ku=1e3,xm=969,Vu=930,Hu=940,_m=850,vm=884,Xr=360,Qs=398,ym=620,qr=678.7,Vc=706,Mm=825,ta=844.5,Gu=621,js=3.99,Wu=399.5,Yr={x0:-4841,x1:-4185,z0:575,z1:994,y:126,post:39,front:731,back:857,zf:966,zb:644},zn={y:742,low:655,z:914,drop:832,small:90,big:164,full:.82,wall:2},i2=A(8094600,.5),Hc=A(6055538,.5),s2=A(3818834,.5),Sm=A(1711912,.45),r2=A(8817298,.5),o2=A(14866359,.65),a2=A(2567736,.55),l2=A(15787722,.6),c2=A(14673130,.35),h2=A(9202188,.45,.1),u2=A(15252002,.35,.1),$r=A(Kt(11054260,"front"),.45),Xu=A(13817306,.5),f2=A(Kt(3496839,"side"),.45),bm=A(2435118,.45),d2=A(14209206,.7);function p2(n,t){let[s,r]={12:[.585,2.5],18:[.602,3.4],30:[.613,5.6],38:[.641,7.3]}[Math.round(t)]||[.6,3],o=s*t;return n.pattern({w:t,h:js*6,px:8,rough:.55,draw(a,l,c){let h=l/t,u=c/(js*6),f=(d,m,x,g,p)=>{a.beginPath(),a.roundRect(d*h,m*u,x*h,g*u,p*h),a.fill()};a.fillStyle="#f0e6ca",a.fillRect(0,0,l,c),a.fillStyle="#ebe1c8",a.fillRect(.345*t*h,0,.562*t*h,c);for(let d=0;d<6;d++){let m=(d+.5)*js,x=.345*t,g=.907*t;a.fillStyle="#e7dcbe",f(.068*t,m-.8,.144*t,1.6,.8),a.fillStyle="#e2d8bd",f(x+.2,m-1.2,g-x-.4,2.4,.35),a.fillStyle="#ebe1d2",f(o-r/2-.05*t,m-1.3,r+.1*t,2.6,.2),a.fillStyle="#7d776a",f(o-r/2,m-.8,r,1.6,.2),a.fillStyle="#8b8577",f(o-r/2+.12,m-.1,r-.24,.7,.12)}}})}function Yu(n){let t=n.fixed("feeders"),e={},i=[];t.group("feeders",r=>kc.forEach((o,a)=>{let l=o.x0+1.45,c=o.x1-1.45,h=o.x0+2.4,u=o.x1-4.4,f=u-h,d=g=>-g;if(r.prism([[d(Xr+1),zu],[d(Xr+1),an-3],[d(Vc+6),an-3],[d(Vc+6),Vu],[d(Mm),Vu],[d(Mm),_m],[d(Gu),_m],[d(Gu),zu]],c-l,l,0,0,Hc,{axis:"x"}),r.span(c-.6,c+.1,zu,an-4,Qs-30,Gu-1,r2),r.prism([[l+.6,d(Qs)],[c-.7,d(Qs)],[c-.7,d(Xr+2)],[c-2.7,d(Xr)],[l+1.8,d(Xr)],[l+.6,d(Xr+1.2)]],3.6,0,an-3,0,i2),r.span(u+.3,c,an-3.2,an+.2,Qs,ym,Hc,.4),r.span(u+.3,c,an-3.2,an-.6,ym,qr,Hc),r.span(l,c,an-3.2,an-.4,qr,Vc+6,Hc,.4),r.span(o.x0+.8,o.x1-.8,Vu,xm,Vc,ta-19,s2,1.2),r.box(11.6,ku-Hu,19.5,o.x,(ku+Hu)/2,ta-9.75,Sm,1.2),r.span(o.x0,o.x1,Hu,xm-3,ta-19,ta-9,Sm),r.box(5.4,4,5.6,o.x,ku+2,ta-6,o.t?J.ledGreen:c2,.8),r.span(h,u,an-3.2,an-.05,Qs-1,qr,o.t?l2:a2),!o.t)return;e[o.t]||(e[o.t]=p2(n,f),e[o.t].mat.uniforms.tMap.value.anisotropy=1.5);let m=e[o.t].twin(),x=(.5-(qr-Wu)/js%1)*js;i[a]=m,o.p=m,o.tw=f,o.tx=(h+u)/2,r.tile(m,"Y",f,qr-Qs,o.tx,an,(qr+Qs)/2,{v:x}),r.lathe([[0,0],[5.8,0],[6.4,.6],[6.4,1.8],[5.8,2.4],[0,2.4]],l+1.6,an-3,Wu+14.8,h2,{seg:18,axis:"x"});for(let g of[12.4,16.4,20.4])r.cyl(1.25,1.8,l+2.8,an+.1,Wu+g,u2,{seg:12,c:.45})})),t.group("trolley",r=>{let{x0:o,x1:a,z0:l,z1:c,y:h,zf:u,zb:f,post:d}=Yr,m=d/2,x=o+m+1,g=a-m-3;r.span(o,a,h-26,h,l,c,$r,3),r.span(o+16,a-16,h-4,h+1.5,l+16,c-16,J.white,1);for(let p of[o+39,a-37])for(let y of[f,u])r.cyl(32,28,p-14,36,y,J.black,{axis:"x",seg:22,c:7}),r.box(40,34,40,p,h-42,y,J.black,8);for(let p of[x,g])r.span(p-m,p+m,h,Yr.front,u-m,u+m,$r,4),r.span(p-m,p+m,h,Yr.back,f-m,f+m,$r,4);r.span(x+m,g-m,Yr.back-27,Yr.back-9,f-10,f+10,$r,3),r.tube([[-4723,572,922],[-4723,572,1046],[-4310,572,1046],[-4310,572,922]],7.5,$r,{b:12,seg:12});for(let p of kc)r.box(4,16,14,p.x,Yr.back-3,f,$r,1);for(let p of[zn.y,zn.low])r.cyl(5.5,a-o,o,p,zn.z,J.chrome,{axis:"x",seg:14});kc.forEach(p=>{let y=p.big=p.t&&p.x>-4460,v=p.t?p.tw:p.w-7,_=p.tx??p.x-1.2,S=y?770:796,w=p.t?o2:J.dark,I=y?3:p.t===12?24:32,L=zn.drop,E=[_,vm,L],T=[_,S,L+I],C=[_,vm+24,L-14],U=(O,z,X)=>[[z[0]-v/2,z[1],z[2]+X],[z[0]+v/2,z[1],z[2]+X],[O[0]+v/2,O[1],O[2]+X],[O[0]-v/2,O[1],O[2]+X]];for(let[O,z]of[[C,E],[E,T]]){let X=U(O,z,0),W=U(O,z,-1);r.face(W.reverse(),w),r.face(X,w)}})});let s=[];kc.forEach((r,o)=>{let a=r.big,l=a?r.t===12?157:zn.big:zn.small,c=r.x0+2,h=r.w-4,u=r.t?[Xu,Xu,f2,Xu,bm][o%5]:bm,f=a?zn.low:zn.y,d=l*zn.full,m=zn.wall,x=(p,y,v)=>p.group("trolley",_=>{for(let S of[c,c+h-m])_.lathe([[0,0],[l-.6,0],[l,.6],[l,m-.6],[l-.6,m],[0,m]],S,y,v,u,{axis:"x",seg:a?56:44});_.lathe([[d,0],[d,h-2*m]],c+m,y,v,d2,{axis:"x",seg:a?40:32})});if(!a)return x(t,f,zn.z);let g=n.mover("reel");g.position.set(0,f,zn.z),x(g,0,0),s.push([g,o,d])}),n.every(r=>{let o=r.feeders.step;i.forEach((a,l)=>a.shift(0,-o[l]*js));for(let[a,l,c]of s)a.rotation.x=-o[l]*js/c})}var xi=868,Re=400,ln=550,$u=16,Vi=1550,m2=[898,-220],Zu={x:308.1,front:350,back:-450},gi={w:29.9,y0:1276.3,y1:1326.2,z0:-500,z1:395.5},g2={x:350,y0:1336,y1:1397,z0:-118,z1:-59},us=(n,t={})=>({f:n,s:[t.low??n,t.lr??t.low??n,t.side??n,t.tr??n,t.top??n,t.tl??n,t.side??n,t.ll??t.low??n],spark:t.spark}),wm=us(A(13095386),{side:A(13291733),top:A(14213610),tr:A(13818853),tl:A(13818853)}),x2=us(A(12434877),{side:A(13026763),top:A(9408659),tr:A(8158341)}),_2=us(A(12039089),{low:A(14868445),top:A(8158345),tr:A(9210770),spark:A(15132910)}),Tm=us(A(7042689),{top:A(7634314),spark:A(14213355)}),v2=A(400940,.65,1),Ju=A(1189685,.65,1),y2=A(Kt(3818834,"front"),.45),Em=A(1317410,.3),M2=A(15527663,.8),Gc=A(14213610,.5),S2=A(3880771,.5),ZT=us(A(9212819),{top:A(7765893),tr:A(5857900),side:A(8752012),spark:A(13686238,.3,1)}),Ku=A(11569792,.8),b2=us(A(13883620),{top:J.pale,tr:J.pale,tl:J.pale});function gn(n,t,e,i,s,r,o,a,l){let c=n.v,h=n.I.n,u=(y,v,_,S,w)=>[[y+w,_],[v-w,_],[v,_+w],[v,S-w],[v-w,S],[y+w,S],[y,S-w],[y,_+w]],f=a.s||Array(8).fill(a),d=a.f||a,m=u(t+l,e-l,i+l,s-l,l*.41421),x=u(t,e,i,s,l),g=(y,v)=>y.map(_=>[_[0],_[1],v]),p=[g(m,o),g(x,o-l),g(x,r+l),g(m,r)];n.face(p[0],d),n.face([...p[3]].reverse(),d);for(let y=0;y<8;y++){let v=(y+1)%8;for(let _=0;_<3;_++)n.face([p[_+1][y],p[_+1][v],p[_][v],p[_][y]],y===3&&!_&&a.spark||f[y])}n.knife&&!n.busy&&n.carve(c,h)}var w2=A(Kt(8817033),.5),Qu=(n,t,e,i,s=70)=>n.box(12,s,10,t,e,i+4,w2,3);function ju(n,t,e,i,s,r,o=3,a=4.5){let l=r+o,c=s-a,h=Ot.panel;n.face([[t,i,l],[e,i,l],[e,c,l],[t,c,l]],h),n.face([[t,c,l],[e,c,l],[e,s,r],[t,s,r]],h),n.face([[e,i,l],[e,i,r],[e,s,r],[e,c,l]],h),n.face([[t,i,r],[t,i,l],[t,c,l],[t,s,r]],h)}function tf(n,t,e,i,s,r,{n:o=15,pitch:a=14.7,sh:l=53,dx:c=4}={}){n.sign("Z",s,r,t,e,i,(h,u,f)=>{let d=u/s;h.fillStyle="#c2c4c4",h.fillRect(0,0,u,f),h.fillStyle="#afb2b3",h.fillRect(0,f-2.5*d,u,2.5*d);for(let m=0;m<o;m++)h.fillStyle="#767b7f",h.fillRect((s/2+c+(m-(o-1)/2)*a-a*.325)*d,f/2-l/2*d,a*.65*d,l*d)},{px:1.6,key:`grille${s}x${r}`,bg:"#c2c4c4"})}function ef(n,t,e,i,s,r){n.sign("Z",s,r,t,e,i,(o,a,l)=>{o.fillStyle="#8d9295",o.fillRect(0,0,a,l),as(o,l*.5,l*.48,l*.29,"#3f4548"),o.fillStyle="#3f4548",o.font=`600 ${l*.38}px ${Me}`,o.textBaseline="middle",o.fillText("TESSEL 20",l,l*.5)},{px:2.2,key:`badge${s}`})}function E2(n){gn(n,-Re,Re,95,xi-15,-ln,ln,Ot.panel,8),gn(n,8-Re,Re-8,xi-17,xi,8-ln,ln-8,b2,2);for(let t of[-1,1]){ju(n,t<0?-376:.4,t<0?-.4:376,99,811,ln),Qu(n,t*34,508,ln+3,66),tf(n,t*193,177,ln+3.4,238,101),n.cyl(4,1,t*355,781,ln+3,Ot.vent,{axis:"z",seg:8});for(let e of[-473,473])Rn(n,t*321,e,95)}ef(n,0,788,ln+3.8,196,50)}function T2(n){n.section(...m2,r=>{let o=ln,a=-ln,l=$u;gn(r,-Re,Re,Vi-32,Vi,a,o,J.white,8),r.span(-Re,l-Re,xi,Vi-31,a,o,J.white),r.span(Re-l,Re,xi,Vi-31,a,o,J.white),r.span(l-Re,Re-l,xi,Vi-31,a,a+l,J.white),r.span(l-Re,Re-l,xi,960,o-l,o,J.white),r.span(l-Re,Re-l,1420,Vi-31,o-l,o,J.white),r.span(l-Re,-300,960,1420,o-l,o,J.white),r.span(300,Re-l,960,1420,o-l,o,J.white),gn(r,-148,148,Vi,Vi+70,-317,120,us(J.white,{top:J.pale}),6)});let t=Re-$u,e=ln-$u,i=xi,s=xi+2;n.span(-t,t,i,s,-e,.6-e,Ku);for(let r of[-1,1])n.span(...[r*t,r*(t-.6)].sort((o,a)=>o-a),i,s,-e,e,Ku),n.span(...[r*Re,r*(Re+.5)].sort((o,a)=>o-a),i,s,-ln,ln,Ku);pi(n,344,Vi,-498,{pole:172})}function A2(n){for(let t of[-1,1]){let e=t*Zu.x;for(let i of[Zu.front,Zu.back])gn(n,e-25,e+25,xi,gi.y0,i-25,i+25,wm,5);gn(n,e-gi.w,e+gi.w,gi.y0,gi.y1,gi.z0,gi.z1,wm,6),gn(n,e-9.2,e+9.2,gi.y1-2,1338.4,gi.z0+10,gi.z1-10,x2,2.1)}}function C2(n){let{x:t,y0:e,y1:i,z0:s,z1:r}=g2,o=4;gn(n,-t,t,e,i,s,r,us(v2,{low:A(2629678)}),o);for(let a=-14;a<=13;a++){let l=12+25*a,c=l+5.6,h=r+.3,u=i+.3;n.face([[l,e+o,h],[c,e+o,h],[c,i-o,h],[l,i-o,h]],Ju),n.face([[l,i-o,h],[c,i-o,h],[c,u,r-o],[l,u,r-o]],Ju),n.face([[l,u,r-o],[c,u,r-o],[c,u,s+o],[l,u,s+o]],Ju)}gn(n,-327,327,1364,1377,r-3,r+9.3,_2,3);for(let a of[-1,1])gn(n,a*306.5-30,a*306.5+30,1332,1356,-126,-51,Tm,4)}function R2(n){gn(n,-48,48,1306,1398,-51,-31,Tm,6),gn(n,-39,40,1221,1379.5,-31,41.5,J.white,7.5),n.cyl(24,44,0,1179,0,Em,{seg:32});let t={seg:48,smooth:!0};n.lathe([[80,1139],[81.5,1139]],0,0,0,Gc,{seg:48}),n.lathe([[81.5,1139],[81.2,1146],[79.8,1156],[76.6,1167],[70.6,1180],[62.4,1191]],0,0,0,Gc,t),n.lathe([[62.4,1191],[30,1205]],0,0,0,Gc,{seg:48}),n.lathe([[30,1205],[30,1203],[61,1188.5],[75,1165],[80,1139]],0,0,0,Gc,t);for(let e of[-1,1])for(let i of[-1,1])n.at(e*57.5,1236.2,i*57.5,s=>{s.cyl(12.1,21,0,0,0,Em,{seg:24}),s.cyl(13.9,49.7,0,19.2,0,M2,{seg:24})},.619,Math.atan2(e,i));n.tube([[-1,1377,-2],[-1,1404,-17],[-1,1421,-46],[-1,1410,-76],[-1,1392,-84]],6,S2,{b:16,seg:12,arc:4})}function I2(n,t,e,i){let{field:s,scan:r}=i.aoi,o=ls(n,t,e,"INSPECT \xB7 TESSEL 20",r?"SCANNING":"PASS",r),a=42,l=198.5,c=549,h=o-62.5-l,u=c/4,f=h/3;n.fillStyle=re.box,n.fillRect(21,99,588,o-123),n.fillStyle="#054723",n.fillRect(a,l,c,h);for(let[d,m,x]of[[!1,"#1e6e46",3],[!0,"#22f158",4.4]])for(let g=0;g<12;g++)if(g<s===d){let p=Math.floor(g/4),y=p%2?3-g%4:g%4;n.strokeStyle=m,n.lineWidth=x,n.globalAlpha=d&&g===s-1&&i.aoi.age<.3?.55+1.5*Math.max(0,i.aoi.age):1,n.strokeRect(a+y*u+4,l+p*f+4,u-8,f-8),n.globalAlpha=1}Dc(n,a,l,c,h,()=>"#b5f1fb"),Lc(n,o,[["FIELDS",String(s),"/12",re.pale],["JOINTS",String(Math.round(612*s/12)),"",re.pale],["DEFECTS","0","",re.green]])}var P2={x:-280,y:1333,z:673.7,w:300.5,h:190.5,ry:16.7,tilt:-5.2,draw:I2,px:2.6,hz:15,key:"aoi",arm:[-313.7,-253.7,1048.5,1098.5,ln,692.6],pole:[-301.5,599.2,13],bezel:y2,metal:A(9278872,.5)};function nf(n){let t=n.fixed("aoi");t.group("aoi.base",E2),t.group("aoi.hood",T2),t.group("aoi.frame",A2),t.group("aoi.screen",s=>cs(s,P2));let e=n.mover("aoi.gantry"),i=e.mover("aoi.head");e.group("aoi.gantry",C2),i.group("aoi.head",R2),n.every(s=>{e.position.z=s.aoi.z,i.position.x=s.aoi.x-2.8})}var Ie=880,ea=-5290,na=-3730.6,Hi=-721.5,xn=629,sf=10,L2=ea,D2=na,kn=1533,Zr=36,fs=16,N2=Ie-2,Am=-484,rf=-5221.5,of=-3798.5,U2=[497,0,-592],Cm={x:-4181.5,z:243.5,top:951},F2=A(13457966,.7),Ht={post:A(Kt(11120054,"front"),.45),beam:A(14015202,.52),beamTop:A(10923189,.58),rail:A(9804449,.55,.05),groove:A(8291211,.6),strip:A(3226439,.5),navy:A(4608866,.45),stop:A(2831424,.5),steel:J.steelgrey,slate:A(Kt(5988971),.5),plate:A(9344411,.5),camera:A(3687506,.45),camLeft:A(9475228,.48),camBevel:A(6515831,.46),light:A(13883874,.45),ivory:A(16579055,.55,0,.1),cap:A(10131093,.8),ring:A(16185594,.35,0,.35),lit:A(13293020,.65,0,.65),glow1:A(6517636,.55,0,.18),glow2:A(7174794,.55,0,.2),glow3:A(9214118,.55,0,.25),glow4:A(7108742,.5,0,.15),lens:A(2303535,.3),glass:A(4608863,.3),bezel:A(Kt(4016213),.45),arm:A(9278872,.5),dot:A(15922421,.4),trough:A(8160398,.58),bracket:A(3818575,.5),groove2:A(2765115,.5),rim:A(5661038,.4),joint:A(11569792,.8),edge:A(9803930,.5,0,1.73)};function O2(n){n.span(ea+12,na+2,109,Ie-18,-690,432,Ot.panel,8),n.span(ea+16,na-1,60,109,-686,429,Ot.plinth,3);let e=508,i=-4511;for(let s of[-1,0,1]){let r=i+s*e;Zo(n,r-e/2+5,r+e/2-5,120,830,432,{screws:!1}),s&&$s(n,r+e/2-32,526,439,66),ki(n,r+5,186,440,306,86)}n.lathe([[0,0],[11,0],[11,13],[18,15],[19,21],[14,27],[0,28]],-3803,780,439,A(12853306,.35,0,.12),{axis:"z",seg:20}),n.span(-5225,-3776,Ie,905,401,422.3,Ht.navy,3);for(let s of[-5192,-3836])Rn(n,s,517,112),Rn(n,s,-640,62)}function B2(n){let t=L2,e=D2,i=t+fs,s=e-fs,r=120,o=902,a=1012;n.span(ea+sf,na-sf,Ie-27,Ie,Hi,xn,J.pale,2);for(let c of[-1,1]){let h=c<0?ea:na,u=h-c*sf,f=Ie-.2,d=[[u,f,xn],[h,f-3,xn],[h,f-3,Hi],[u,f,Hi]];n.face(c<0?d.reverse():d,Ht.edge),n.span(Math.min(h,u),Math.max(h,u),Ie-27,f-3.1,Hi,xn,J.pale)}n.section(N2,Am,c=>{for(let[h,u]of[[t,i],[s,e]])c.span(h,u,Ie-1.6,kn-Zr+3,Hi,-r,J.white,2.5),c.span(h,u,Ie,kn-Zr,r,xn,J.white),c.span(h,u,a,kn-Zr,-r,r,J.white),c.span(h,u,Ie,o,-r,r,J.white),c.span(h+1,u-1,o,a,-r,1.5-r,J.cut);c.span(i,s,Ie,kn-Zr,Hi,Hi+fs,J.white),c.span(t,e,kn-Zr,kn,Hi,xn,J.white,3),c.span(i,s,1432,kn-Zr,xn-fs,xn,J.white),c.span(i,s,1016,1060,xn-fs,xn,J.white);for(let[h,u]of[[i,-5218],[-3812,s]])c.span(h,u,1060,1432,xn-fs,xn,J.white),c.span(h,h===i?i+22:s,Ie,1016,xn-fs,xn,J.white);for(let h of[-4983,-4142]){c.span(h-197,h+197,kn,kn+66,-471,-77,J.pale,4);for(let u=0;u<20;u++)c.span(h-172+u*16,h-164+u*16,kn+16,kn+46,-77.5,-75.5,Ot.slot)}},F2);let l=Hi+fs;n.span(i,s,Ie,Ie+1.8,l,l+.6,Ht.joint);for(let[c,h]of[[i,i+.6],[s-.6,s]])n.span(c,h,Ie,Ie+1.8,l,Am,Ht.joint);pi(n,-3796,kn,-652)}function z2(n){for(let t of[-1,1]){let e=t<0?rf:of,i=(r,o)=>t<0?[e+r,e+o]:[e-o,e-r],s=(r,o,a,l,c,h,u,f)=>{let[d,m]=i(r,o);n.span(d,m,a,l,c,h,u,f)};for(let r of U2)n.box(58,1236-Ie,58,e,(1236+Ie)/2,r,Ht.post,7);s(-34.5,34.5,1234,1292,-640,566,Ht.beam,8),s(-30,30,1291.2,1292.3,-636,562,Ht.beamTop),n.span(e-20,e,1291,1310,-636,560,Ht.rail,1),s(-24,24,1300,1330,560,590,Ht.stop,7),s(-24,24,1300,1330,-662,-632,Ht.stop,7)}n.span(-3742,-3704,1308,1315,-615,537,Ht.trough);for(let t of[-560,0,500])n.span(-3764,-3710,1272,1308,t-12,t+12,Ht.beam,2)}function k2(n){n.span(-5008.5,-4850,876.8,942.5,212.4,272.5,Ht.slate,4.6),n.span(-5016,-4846.1,941.1,952.3,205.5,276,Ht.plate,2.2);for(let t=0;t<6;t++)for(let e of[221.6,253.8]){let i=-4997.4+t*26.03;n.lathe([[0,0],[4.3,0],[2.9,11]],i,952,e,Ht.ivory,{seg:20}),n.cyl(6.5,8,i,962.4,e,Ht.cap,{seg:24,c:.8})}}function V2(n){let{x:t,z:e,top:i}=Cm;gn(n,t-44.5,t+45,877.6,i,e-40.3,e+40,{f:Ht.camera,s:[Ht.camera,Ht.camera,Ht.camera,Ht.camera,Ht.camera,Ht.camBevel,Ht.camLeft,Ht.camLeft]},5.8),n.cyl(34,.7,t,i,e,Ht.groove2,{seg:48}),n.pipe(20,30.9,1,t,i,e,Ht.ring,{seg:56}),n.cyl(20,.3,t,i+.7,e,Ht.lens,{seg:40}),n.lathe([[17,0],[16.4,.7],[15,.9],[13.8,.5]],t,i+1,e,Ht.rim,{seg:40,smooth:!0}),n.lathe([[14,0],[10,.8],[5,1.3],[0,1.5]],t,i+1,e,Ht.glass,{seg:36,smooth:!0})}var H2={cap:"1206 capacitor",res:"1206 resistor",led:"1210 LED",sot:"SOT-23 regulator",tab:"SOT-89 transistor",can:"crystal",elko:"electrolytic",coil:"power inductor",qfp:"LQFP-64 controller",bga:"BGA-100 processor",plug:"board connector"};function G2(n,t,e,i){let s=i.placer,r=i.placed,o=ls(n,t,e,"PLACE \xB7 TESSEL 20","HEAD "+(s.pass?s.stage:"HOME"),!!s.pass),a=42,l=196,c=549,h=o-64-l;n.fillStyle="#032236",n.fillRect(21,99,588,o-123),rn(n,"BOARD TL-020 \xB7 TOP",a,153,24,re.label),n.fillStyle="#054020",n.fillRect(a,l,c,h),n.strokeStyle="#1e6e44",n.lineWidth=2.6,n.strokeRect(a+1.3,l+1.3,c-2.6,h-2.6),Dc(n,a,l,c,h,(u,f)=>f<r?"#b5f1fb":s.pass&&u.pass===s.pass-1?re.amber:"#1e6e46"),rn(n,s.pass&&r<54?`NEXT ${Fe[r].id} \xB7 ${H2[Fe[r].kind]}`:`${r} OF 54 PLACED`,a,o+.5,27.3,re.ink,"left",700),Lc(n,o,[["PLACED",String(r),"/54",re.pale],["RATE",i.stats.rate?"14.4":"0.0","kcph",re.amber],["PASS",s.pass?String(s.pass):"\u2014","/9",re.pale]])}var W2={x:-3847.7,y:1369.5,z:739.3,w:344,h:227,ry:-16.7,tilt:-5.4,draw:G2,px:3.2,hz:12,key:"placer",arm:[-3879.4,-3819.2,1082,1131.8,599,757],pole:[-3834.3,691.1,14],bezel:Ht.bezel,metal:Ht.arm};function af(n){let t=n.fixed("placer");t.group("placer.base",O2),t.group("placer.hood",o=>{B2(o),cs(o,W2)}),t.group("placer.frame",o=>{z2(o),k2(o),V2(o)});let e=n.fixed("placer strips");e.quiet=!0,e.group("placer.frame",o=>{for(let[a,l]of[[rf+33,rf+57],[of-57,of-33]])o.span(a,l,1282,1302,-636,549,Ht.strip,4)});let i=n.mover("placer flash");i.group("placer.frame",o=>{let{x:a,z:l,top:c}=Cm;o.pipe(19.8,31,.8,a,c+.5,l,Ht.lit,{seg:56}),o.span(a-38.3,a+38.3,c-.5,c+.15,l-33.8,l+33.8,Ht.glow1),o.cyl(34,.74,a,c,l,Ht.glow2,{seg:48}),o.pipe(16.6,20,.9,a,c+.5,l,Ht.glow3,{seg:48}),o.lathe([[14,0],[10,.8],[5,1.3],[0,1.5]],a,c+1.15,l,Ht.glow4,{seg:36,smooth:!0})});let s=[-1,1].map(o=>{let a=n.mover("placer clamp");return a.group("placer.frame",l=>{l.box(300,7.4,6.8,Qe,966.6,o*79.4,Ht.slate,.9)}),a}),r=n.mover("placer lift");r.group("placer.frame",o=>{o.span(Qe-116,Qe+116,912,922,-64,64,Ht.slate,2);for(let a=-3;a<4;a++)for(let l of[-46,0,46])o.cyl(4,Ni-1.9-922,Qe+a*32,922,l,Ht.navy,{seg:10})}),t.group("placer.frame",o=>{o.span(-3838,-3738,884,904,-114,-52,J.dark,4),o.span(Qe-5.4,Qe+6.8,Ie,Ie+6,-118.5,118.5,Ht.steel,2.4),o.cyl(17,34,Qe,Ie+4,0,Ht.slate,{seg:24}),o.span(-4389.6,-4386,922,951.6,-8.5,62,Ht.navy,.8)}),n.every(o=>{let a=o.placer.clamp;s.forEach((l,c)=>{l.position.set(0,9*(1-a),(c?1:-1)*9*(1-a))}),r.position.y=-14*(1-a),i.visible=o.placer.flash>.25})}var ia=-5240,sa=-3800,Te=-80,ra=-174,tr={fixed:-5004,arm:8,hold:-89.8,lo:1418.5,hi:1501,k:550},er={fixed:-596,arm:-118,hold:-3722,lo:1321.5,hi:1387.5,k:702.5},Im=21,lf=12.4,Gi=(n,t=.5,e=0)=>A(Kt(n,"front"),t,e),Qt={alu:A(12172482,.5),low:Gi(9408142,.5),belt:Gi(1910577,.5),gap:A(857631,.6),strip:Gi(9474193,.5),cover:A(2042163,.5),trough:A(10396585,.55),lid:A(11514551,.5),block:A(1910320,.45),foot:A(6121329,.5),chain:A(2699580,.5),plate:Gi(5989228,.5),arm:Gi(6251885,.5),screw:A(14080734,.35,.1),body:A(15790323,.5),bodySide:A(Kt(11711155,"side"),.5),cap:J.pale,capFront:Gi(10792372,.45),capSide:A(Kt(10396074,"side"),.45),seam:A(9409947,.6),motor:A(1450797,.5),shaft:A(11776949,.55),cam:Gi(3358025,.5),camSide:A(Kt(3358025),.2),lens:A(2502972,.4),stem:A(12831184,.4),rod:Gi(9802641,.42),collar:Gi(5660008,.5),tip:A(16249827,.45)};function Rm(n,t,e,i,s,r){let o=(i.hi-i.lo)/2,a=(i.hi+i.lo)/2,l=lf/2,c=Im,h=8,u=s==="x",f=(g,p)=>{let y=t.mover(e+g);return y.group(r,v=>u?v.box(1,lf,c,.5,0,0,Qt.chain):v.box(c,lf,1,0,0,.5,Qt.chain)),y},d=f(" low"),m=f(" high"),x=t.mover(e+" bend");return x.group(r,g=>{let p=(y,v)=>{let _=-Math.PI/2+v/h*Math.PI;return[y*Math.cos(_),y*Math.sin(_)]};for(let y=0;y<h;y++){let v=[p(o-l,y),p(o+l,y),p(o+l,y+1),p(o-l,y+1)];u?g.prism(v,c,0,0,-c/2,Qt.chain,{axis:"z"}):g.prism(v.map(([_,S])=>[-_,S]).reverse(),c,-c/2,0,0,Qt.chain,{axis:"x"})}}),g=>{let p=(g+i.fixed)/2+i.k,y=(v,_,S)=>{u?(v.position.set(_,S,i.hold),v.g.scale.x=p-_):(v.position.set(i.hold,S,_),v.g.scale.z=p-_)};y(d,i.fixed,i.lo),y(m,g,i.hi),u?x.position.set(p,a,i.hold):x.position.set(i.hold,a,p)}}function cf(n){let t=(d,m="front")=>"#"+Kt(d,m).toString(16).padStart(6,"0"),e=(d,m,x,g)=>n.pattern({w:d,h:m,px:9,rough:.5,draw:(p,y,v)=>{for(let[_,S,w]of x)p.fillStyle=t(w),p.fillRect(0,v-S/m*v,y,(S-_)/m*v+1);g?.(p,y,v)}}),i=e(2.725,27.2,[[0,5.8,9408917],[5.8,17.6,9605779],[17.6,18.6,10132125],[18.6,27.2,8882316]],(d,m,x)=>{d.fillStyle=t(4145738),d.fillRect(m*.25,x*.7867647058823529,m*.5,x)}),s=e(8,20.8,[[0,9.8,9671571],[9.8,11.8,10066332],[11.8,20.8,9079438]]),r=n.pattern({w:25.47,h:20,px:6,rough:.95,draw:(d,m,x)=>{d.fillStyle=t(201503),d.fillRect(0,0,m,x);for(let[g,p]of[[.25,.82],[.75,.18]]){d.save(),d.translate(g*m,p*x),d.scale(m*.17,x*.62);let y=d.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,t(1253420)),y.addColorStop(1,t(201503)+"00"),d.fillStyle=y,d.fillRect(-1,-1,2,2),d.restore()}}}),o=n.pattern({w:25.28,h:20,px:6,rough:.5,draw:(d,m,x)=>{let g=m/25.28;d.fillStyle=t(1318960),d.fillRect(0,0,m,x);let p=(y,v,_,S)=>{let w=d.createLinearGradient((y-v/2)*g,0,(y+v/2)*g,0);w.addColorStop(0,t(S)),w.addColorStop(.25,t(_)),w.addColorStop(.75,t(_)),w.addColorStop(1,t(S)),d.fillStyle=w,d.fillRect((y-v/2)*g,x*.03,v*g,x*.94)};p(6.32,7.4,2175038,1713971),p(18.96,13.2,2107959,1976373)}}),a=n.pattern({w:20.6,h:4.4,px:8,rough:.5,draw:(d,m,x)=>{d.fillStyle="#cfd2d6",d.fillRect(0,0,m,x),d.fillStyle="#81848a",d.fillRect(m*.42,0,m*.16,x)}}),l=n.mover("placer beam");l.group("placer.head",d=>{let m=[ia+27,sa-43],x=m[1]-m[0],g=(m[0]+m[1])/2;d.span(ia+8,sa-30,1289.6,1394,ra,Te-15,Qt.alu,2),d.span(...m,1289.4,1316.6,Te-15,Te-1.1,Qt.low),d.span(...m,1316.6,1328.6,Te-15,Te,Qt.belt,.5),d.span(...m,1356.1,1376.9,Te-15,Te-1.1,Qt.low),d.span(...m,1376.9,1379,Te-15,Te-1.3,Qt.gap),d.span(...m,1379,1398.8,Te-15,Te-2.1,Qt.gap),d.tile(i,"Z",x,27.2,g,1303,Te-1),d.tile(r,"Z",x,29.1,g,1341.55,Te-14.8,{v:-1.6}),d.tile(s,"Z",x,20.8,g,1366.5,Te-1),d.tile(o,"Z",x,19.8,g,1388.9,Te-2,{u:18.66}),d.span(-5118,-3908,1393,1402.2,Te-62,Te-2.2,Qt.lid),d.tile(a,"Y",1210,4.4,-4513,1402.3,Te-4.2,{u:7.65}),d.span(ia,ia+38,1330,1397,ra-1,Te-3,Qt.block,5),d.span(ia,-5118,1386,1397.4,ra-1,Te-3,Qt.block,3),d.span(-3866,sa,1332,1397,ra-1,Te-3,Qt.block,7),d.span(-3908,sa,1386,1397.4,ra-1,Te-3,Qt.block,3);for(let[p,y,v]of[[-5248,-5194,-5224],[-3856,-3794,-3808]])d.span(p,y,1310.4,1318,-146,-80,Qt.foot,2),d.box(32,15,38,v,1303,-116,Qt.block,3);d.span(sa-6,er.hold+12,er.hi-18,er.hi-7,er.arm-34,er.arm+18,Qt.foot,2),d.span(tr.fixed-14,tr.fixed+2,1402,1425,tr.hold-12,tr.hold+12,Qt.block,2)});let c=l.mover("placer head");c.group("placer.head",d=>{let m=(x,g,p)=>[[-x,-g+p],[-x+p,-g],[x-p,-g],[x,-g+p],[x,g-p],[x-p,g],[-x+p,g],[-x,g-p]];d.prism(m(99.5,63.5,10),12,0,1353.5,-52,Qt.plate,{axis:"z"}),d.cyl(3.4,2,90,1405,-40,Qt.screw,{axis:"z",seg:12}),d.span(-68,68,1297,1392,Te+1,-52,Qt.block,2),d.span(-70,70,1168,1320,-40.5,-36,Qt.seam),d.span(-17,14,1410,1508,-52,-44,Qt.arm,1.5),d.span(-17,14,1491,1508,tr.hold-Im/2,-44,Qt.arm,1.5),d.box(170,197.5,80,0,1226.75,0,Qt.body,10.5),d.plate("X",59,176,85.05,1226,0,Qt.bodySide),d.box(174,30,85.5,0,1340.6,0,Qt.cap,7.3),d.plate("Z",159.4,15.4,0,1340.6,42.8,Qt.capFront),d.plate("X",70.9,15.4,87.05,1340.6,0,Qt.capSide);for(let x=0;x<6;x++){let g=(x-2.5)*Gr;d.cyl(7.7,29,g,1355.6,0,Qt.motor,{seg:24,c:.35}),d.cyl(4.75,11,g,1384.6,0,Qt.shaft,{seg:20})}d.sign("Z",98.3,27.8,-.4,1255.7,40.4,(x,g,p)=>{let y=g/98.3,v=(_,S,w,I,L,E)=>{x.font=`${I}px ${Me}`,x.fillStyle=L,x.fillText(_,S*y,w*y,E*y)};x.fillStyle="#fbf9ea",x.fillRect(0,0,g,p),x.strokeStyle="#b9b7a8",x.lineWidth=.7*y,x.strokeRect(.35*y,.35*y,g-.7*y,p-.7*y),x.fillStyle="#1478ec",x.fillRect(2.6*y,2.6*y,4.6*y,p-5.2*y),x.textBaseline="alphabetic",v("HEAD 1",10.8,12.4,`700 ${8.8*y}`,"#4d5862",41),v("6 NOZZLES \xB7 0.02 mm",11.2,22.2,`400 ${5.9*y}`,"#a9aaa2",71)},{px:10,rough:.6}),d.box(40,90.8,40,115.7,1217.4,-8,Qt.cam,6),d.plate("X",28,78.8,135.75,1217.4,-8,Qt.camSide),d.cyl(3.5,14,84,1190,-26,Qt.cam,{axis:"x",seg:12}),d.cyl(6.7,4.4,115,1028,-8,Qt.lens,{seg:28,c:.8})});let h=Rm(n,l,"chain x",tr,"x","placer.head"),u=Rm(n,n,"chain z",er,"z","placer.frame"),f=Array.from({length:6},(d,m)=>{let x=c.mover("nozzle "+m);x.group("placer.head",p=>{p.cyl(2.7,160,0,1008,0,Qt.rod,{seg:16}),p.cyl(5.4,11.3,0,1000.4,0,Qt.collar,{seg:24,c:.5}),p.lathe([[0,0],[3.1,0],[2,10.6]],0,bc,0,Qt.tip,{seg:20})});let g=Fe.filter(p=>p.noz===m).map(p=>{let y=x.mover("part "+p.id);return y.group("placer.head",v=>Nu(v,p.kind)),y.position.set(0,bc-p.h*.55,0),{p,q:y}});return{m:x,held:g}});n.every(d=>{let m=d.placer;l.position.z=m.z,c.position.x=m.x,h(m.x+tr.arm),u(m.z+er.arm),f.forEach((x,g)=>{let p=m.noz[g];x.m.position.set((g-2.5)*Gr,-(p.drop||0)*p.down,0);for(let{p:y,q:v}of x.held)v.visible=p.part===y,v.rotation.y=p.rot})})}var[,,hf,In]=ac.oven,yn=-3301,ds=-509,Pm=552.5,X2=929,_n=52,q2=-3285;var Ve=-586,vn=Pm,Wc=45,ms=950,qe=1414.5,Xe=1353.5,Xc=1324.5,Jr=748.8,Y2=567,$2={x0:-3299,w:461.6,z:567},nr=325,Wi=n=>-3036.5+nr*n,Kr=n=>-3199+nr*n,Le={w:296,y0:1001,y1:1172.5,t:7.4,z0:-457},ni={x:-2.5,y:899,z0:-457,z1:371,floor:810},Vn=-47,ps=979,_i={z0:-145,z1:142,floor:911,step:930,top:986},oa={w:36.2,h:12.7,n:8,a:15.4,b:5.4},yi=A(5709834,.9,0,5),uf={rim:A(15626047,.7),slab:A(15032619,.7),wall:A(14310183,.7)},zt={wool:A(15854036,.75),trough:A(15722706,.75,0,.12),plate:A(12107457,.35,1),top:A(10660790,.75,1),side:A(13291725,.7,.9),roof:A(15395821,.5),pipe:A(10133925,.45,.1),shaft:A(14078668,.45),hub:A(4608608,.5),coil:A(14697478,.6,0,.2),coilCut:A(16078351,.6,0,.4),vane:A(11846081,.72),rail:A(11909050,.65,1),foot:A(12832214,.45),tie:J.slate,shelf:A(14409964,.5),navy:A(206396,.35),sill:A(4804703,.5),block:A(5069157,.5),bezel:A(4279390,.42),neck:A(3489356,.5),arm:A(10002596,.4,.9),motor:A(15329508,.36),lid:A(4016468,.45),edge:A(4857877,.9,0,4),dusk:A(4593926,.9,0,5),leftCool:A(15791868,.55,0,.075),leftCab:A(14474973,.55)},Z2=[["#57343f","#57343f","#5a343f","#7b383f","#7b383f","#cf4649","#cf4649","#3f4653"],["#633840","#633840","#683a40","#9a4238","#9f4236","#dc4a34","#dc4a34","#3f4653"]],J2="#3d3d44",K2="#969b9f",Lm=[0,0,12079135,13128222,13455901,14504986,14504986,0];function Q2(n){let{x0:t,w:e,z:i}=$2,s=6,r=Pm,o=h=>t+(h+.5)*e;n.span(yn,ds,104,Jr-12,Ve,r,Ot.panel,4),n.plate("x",r-Ve-8,Jr-12-104-8,yn-.2,(104+Jr-12)/2,(Ve+r)/2,zt.leftCab),n.span(yn-9,ds+7,Jr-12.8,Jr,Ve,Y2,zt.shelf,2);for(let h=0;h<s;h++){let u=t+h*e;n.span(u+5,u+e-5,108,713,r-2,i,Ot.panel,3)}for(let h of[1,3,5])for(let u of[-1,1])n.box(9,70,9,t+h*e+u*34,458,i+7,Ot.handle,3);for(let h=0;h<s;h++)ki(n,o(h),171,i+.8,284,88);for(let h=0;h<5;h++)for(let u of[500,-500])Rn(n,-3196+h*650,u,104);let a=-3206,l=652.5,c=692;n.span(a,a+8*nr,l,c,i-1,i+14,zt.sill,.8);for(let h=0;h<8;h++)n.sign("Z",nr,c-l-1.4,a+nr*(h+.5),(l+c)/2,i+14.3,(u,f,d)=>{let m=f/nr,x=(p,y,v,_,S,w)=>{u.save(),u.translate(y*m,d*.5+v*m*.365),u.scale(_,1),u.font=`${w} ${v*m}px ${Me}`,u.fillStyle=S,u.fillText(p,0,0),u.restore()};u.fillStyle="#02263c",u.fillRect(0,0,f,d),u.fillStyle="#021b2c",u.fillRect(0,0,10.5*m,d),u.fillRect(f-10.5*m,0,10.5*m,d),u.textBaseline="alphabetic",x("Z"+(h+1),27,15,2.22,"#5b7b96",600);let g=String(Bi[h]);x(g+"\xB0",145.6+(3-g.length)*34.6,25,2.31,h===7?"#7fd0ff":"#ffa733",700)},{px:2.6,glow:.35,rough:.5});n.sign("Z",401,58.4,-2962.5,596,i+.6,(h,u,f)=>{h.fillStyle="#8b8f91",h.fillRect(0,0,u,f),h.fillStyle="#74787a",h.fillRect(0,f*.92,u,f*.08),as(h,f*.5,f*.48,f*.27,"#3f4548"),h.fillStyle="#3f4548",h.font=`600 ${f*.34}px ${Me}`,h.textBaseline="middle",h.fillText("TESSEL 20",f*.95,f*.5)},{px:2,key:"ovenplate"}),n.box(52,52,8,-575,672,i+3,A(16298789,.45),2),n.lathe([[0,0],[12,0],[12,12],[19,14],[20.5,20],[15,27],[0,28]],-575,672,i+7,A(14686216,.35,0,.25),{axis:"z",seg:18})}function j2(n){let{z0:t,z1:e,floor:i,step:s}=_i,r=Jr-1;n.section(X2,In,o=>{o.span(yn,ds,r,ms+8,vn-_n,vn,Ot.panel),o.span(yn,ds,r,ms+8,Ve,Ve+26,Ot.panel);for(let[a,l,c]of[[yn,yn+_n,zt.leftCool],[ds-_n,ds,Ot.panel]])o.span(a,l,r,i,Ve+26,vn-_n,c),o.span(a,l,i,ms+8,e,vn-_n,c),o.span(a,l,i,ms+8,Ve+26,t,c)},uf.rim);for(let o of[1,-1]){let a=o>0?yn:ds,l=(c,h,u,f,d)=>n.span(Math.min(a+o*c,a+o*h),Math.max(a+o*c,a+o*h),u,f,t,e,d);l(1,18,i-1,i+.6,J.white),l(18,_n-2,i,s,J.white),l(17.4,18,i,s-.6,yi),l(_n-2,_n-.5,i,s-.6,yi)}n.span(yn+_n,ds-_n,742,772,Ve+26,vn-_n,zt.wool)}function tM(n,t){let e=Wi(t)+ni.x,i=e-Le.w/2,s=e+Le.w/2,{y:r,z0:o,z1:a,floor:l}=ni;n.span(i,s,r-8.5,r,o,a,zt.plate,2);for(let c of[i+.5,s-7.5])n.span(c,c+7,772,r-8.5,o,a-9,zt.side,2);n.span(i+7.5,s-7.5,772,l,o,a+60,zt.trough),n.span(i+7.5,s-7.5,l,r-8.5,o,o+7,zt.side)}var Qr=q2-20,vi=-503;function eM(n){n.section(hf,In,t=>{t.span(Qr,vi,Xe,qe,Ve,vn,zt.roof,8)},uf.slab),n.section(hf,In,t=>{t.span(Qr,vi,ms+8,Xe,vn-Wc,vn,J.white),t.span(Qr,vi,ms+8,Xe,Ve,Ve+26,J.white);for(let[e,i,s]of[[yn,-3250.6,1],[vi,-543.5,-1]]){let r=(c,h,u,f,d,m,x)=>t.span(Math.min(c+s*h,c+s*u),Math.max(c+s*h,c+s*u),f,Xe,d,m,x),{z0:o,z1:a,top:l}=_i;for(let[c,h,u]of[[ms+8,Ve,o],[l,o,a],[ms+8,a,vn]])r(e,0,.6,c,h,u,s>0?zt.leftCool:J.white),r(e,.6,1,Math.max(ps,c),Math.max(h,Ve+26),Math.min(u,vn-Wc),yi),r(i,-.6,0,Math.max(ps,c),Math.max(h,Ve+26),Math.min(u,vn-Wc),J.white),r(i,-1,-.6,Math.max(ps,c),Math.max(h,Ve+26),Math.min(u,vn-Wc),yi);t.span(Math.min(e,i)+1,Math.max(e,i)-1,_i.step,l+1.4,o-1,o,yi),t.span(Math.min(e,i)+4,Math.max(e,i)-4,ps,Xe,-560,-558,yi)}t.span(yn-2.2,vi+2,967,ps,-584,540,J.pale,3);for(let e=0;e<8;e++)t.prism(Tp(17.6,Xe-993,3.8,3),1080,Kr(e)-1,(Xe+993)/2,-560,zt.wool,{axis:"z"});for(let e=0;e<8;e++){let i=Wi(e);t.prism([[-149,30],[-149,4],[-148,1.2],[-145,0],[145,0],[148,1.2],[149,4],[149,30]],1078,i,Xc,-558,zt.wool,{axis:"z"});let{w:s,y0:r,y1:o,t:a,z0:l}=Le,c=i-s/2,h=i+s/2;t.span(c,h,o-a,o,l,-l,zt.top,4),t.span(c,c+a,r+a,o-a,l,-l,zt.side),t.span(h-a,h,r+a,o-a,l,-l,zt.side),t.span(c,h,r,r+a,l,-l,zt.plate),t.span(c+a,h-a,r+a,o-a,l,l+a,zt.side),t.span(c+a,h-a,r+a,o-a,-l-a,-l,zt.side)}},uf.wall),n.span(yn+50,-548,ps,Xe,-561,-556,Ot.panel);for(let[t,e]of[[yn+.6,-3251.2],[-543,vi-.6]])n.span(t,e,_i.top,_i.top+.8,_i.z0,In-.4,J.white),n.span(t,e,_i.top-.4,_i.top+1.6,_i.z0-4,_i.z0,yi);for(let t=0;t<8;t++)if(Lm[t])for(let e=0;e<oa.n;e++)n.plate("Z",13.5,Le.t-.6,Wi(t)+ni.x+(e-3.5)*oa.w,Le.y0+Le.t/2,In+.25,nM[t])}var nM=Lm.map(n=>iM(n));function iM(n){let t=i=>(i/=255)<=.04045?i/12.92:((i+.055)/1.055)**2.4,e=i=>Math.round(255*(i<=.0031308?i*12.92:1.055*i**.4166666666666667-.055));return A([16,8,0].reduce((i,s)=>i|e(t(n>>s&255)/5.45)<<s,0),.9,0,5)}function sM(n,t){let e=Wi(t),i=t<7;n.cyl(9,Xe-1088,e,1088,Vn,zt.shaft,{seg:18}),n.lathe([[0,1090],[17,1090],[27.5,1099],[29.5,1104],[29.5,1110],[27,1113],[0,1113]],e,0,Vn,zt.hub,{seg:28});for(let s=0;s<12;s++)n.at(e,0,Vn,r=>{r.box(3.4,48,62,0,1082,59,zt.vane),i&&(r.box(3.5,.8,62,0,1106.3,59,zt.edge),r.box(3.5,48.7,.8,0,1082,90.3,zt.edge))},0,s*Math.PI/6);for(let s=0;s<6;s++)n.at(e,0,Vn,r=>r.box(8.5,56,8.5,0,1068,16,zt.hub,1),0,(s+.25)*Math.PI/3);if(i)n.section(hf,In,s=>{for(let r of[1098,1072,1047])s.torus(105.7,5.8,e,r,Vn,zt.coil,{seg:52,sides:10})},zt.coilCut);else{for(let s of[21,-48,-117])n.span(e-140,e+137,1047,1097.6,s-3,s,yi),n.span(e-140,e+137,1097.6,1098.4,s-3,s,yi);n.span(e-Le.w/2+Le.t,e+Le.w/2-Le.t,1090,Le.y1-Le.t,-128,-126,yi),n.cyl(11,Xc-ps,e-77,ps,-545,J.blue,{seg:14})}n.cyl(67,10,e,qe,Vn+1,zt.foot,{seg:32,c:1.5}),n.cyl(57,116,e,qe+9,Vn+1,zt.motor,{seg:32,c:4});for(let s=0;s<8;s++)n.at(e,0,Vn+1,r=>{r.box(17,104,7.6,64,qe+66,0,zt.motor,1.6)},0,s*Math.PI/4);n.cyl(40,24,e,qe+125,Vn+1,zt.lid,{seg:26,c:4}),n.box(36,38,26,e+60,qe+43,Vn-58,J.black,4)}function rM(n){for(let[t,e]of[[-3097,-358],[-799,-354]])n.span(t-100,t+100,qe,qe+8,e-100,e+100,J.pale,2),n.cyl(68,2040-qe-8,t,qe+8,e,zt.pipe,{seg:32}),n.lathe([[68,0],[80,3],[80,53],[68,56]],t,1812,e,zt.pipe,{seg:32}),n.cyl(60,1,t,2040,e,A(7633276,.7),{seg:28});n.span(-3115,-560,qe,qe+44,-575,-502,zt.shelf,3),pi(n,-584,qe,-508,{pole:160})}function oM(n,t){let e=Qr+6,i=vi+4,s=i-e,r=(e+i)/2;for(let l of[1,-1]){let c=(h,u,f,d,m,x=0)=>t.span(e,i,h,u,...l>0?[f,d]:[-d,-f],m,x);c(924,950,85,99.5,zt.rail,1),c(952,961,55,63,zt.rail,1),c(930,944,72,85,J.dark)}for(let l=0;l<6;l++)t.box(18,19,24,-3195+l*449,912,93,zt.block,2.5);let o=19.8,a=n.pattern({w:o,h:9.65,px:10,rough:.5,draw:(l,c,h)=>{l.fillStyle="#232931",l.fillRect(0,0,c,h),l.strokeStyle="#69737a",l.lineWidth=c*.078,l.beginPath(),l.moveTo(c/2,0),l.lineTo(c/2,h),l.stroke(),l.strokeStyle="#7b848a",l.lineWidth=h*.19,l.beginPath();for(let u=-1;u<=41;u++)l.lineTo(u/40*c,h*(.5+.11*Math.sin(u/20*Math.PI)));l.stroke()}});t.tile(a,"Y",s-6,158,r,948.3,0),t.span(e+3,i-3,944,948,-79,79,J.black),n.every(l=>a.shift(-(l.oven.belt%o),0))}function aM(n,t){let{w:e,h:i,n:s}=oa,r=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,o=c=>Math.round(255*Math.min(1,c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055)),a=(c,h)=>parseInt(c.slice(h,h+2),16),l=c=>"rgb("+[1,3,5].map((h,u)=>o(r(a(c,h))/r(a(K2,h))*r(zt.plate.c[u])))+")";for(let c=0;c<8;c++){let[h,u]=Z2.map((g,p)=>n.pattern({w:e,h:i,px:7,rough:.35,metal:1,draw:(y,v,_)=>{let S=v/e,w=y.createRadialGradient(0,0,0,0,0,1),I=c>4?.7:.5;for(let[L,E]of[[0,g[c]],[I,g[c]],[1,J2]])w.addColorStop(L,l(E));y.fillStyle=`rgb(${zt.plate.c.map(L=>p?o(r(L)*.73):L)})`,y.fillRect(0,0,v,_),y.translate(v/2,_/2),y.scale(oa.a/2*S,oa.b/2*S),y.fillStyle=w,y.beginPath(),y.arc(0,0,1,0,7),y.fill()}})),f=Wi(c)+ni.x,d=ni.z1-2,m=Le.y0+Le.t+.4,x=Le.z0+Le.t;t.group("oven.tub",g=>g.tile(h,"Y",e*s,d-ni.z0,f,ni.y+.2,(ni.z0+d)/2,{})),t.group("oven.hood",g=>g.tile(u,"Y",Le.w-2*Le.t,In-x-1,Wi(c),m,(In-1+x)/2,{u:e*s/2-(Le.w/2-Le.t)-ni.x}))}}function lM(n,t,e,i){let s=ls(n,t,e,"REFLOW \xB7 TESSEL 20",i.oven.boards.length+" BOARDS",!0),r=89.3,o=878.6,a=h=>550.5-h*1.6,l=h=>r+h/di*o,c=h=>r+(h+.5)*o/8;n.fillStyle="#072338",n.fillRect(21,99,958,s-123),n.fillStyle="#08283e";for(let h=1;h<8;h+=2)n.fillRect(r+h*o/8,99,o/8,a(25)-85);for(let h of[250,217,100])rn(n,h,82,a(h)+13,22,re.label,"right");for(let h=0;h<8;h++)rn(n,"Z"+(h+1),c(h),552.5,22,re.label,"center"),rn(n,Bi[h],c(h),583.5,22,re.label,"center");n.strokeStyle="#55768c",n.lineWidth=2.4,n.setLineDash([6,5]),n.beginPath(),n.moveTo(r,a(217)),n.lineTo(r+o,a(217)),n.stroke(),n.setLineDash([]),n.strokeStyle="#ee9533",n.lineWidth=6.4,n.lineJoin="round",n.beginPath();for(let h=0;h<=di;h+=.4){let u=Math.min(h,di-.001);h?n.lineTo(l(u),a(Gs(u))):n.moveTo(l(u),a(Gs(u)))}n.stroke();for(let h of i.oven.boards)for(let[u,f]of[[12.6,"#fff"],[6,"#ee9533"]])n.fillStyle=f,n.beginPath(),n.arc(l(h.tau),a(h.T),u,0,7),n.fill()}var cM={x:-701.1,y:1202.5,z:683,w:300.5,h:190.5,ry:-14.5,tilt:-5.8,draw:lM,px:3.4,hz:8,key:"oven",arm:[-732.6,-672.6,903,953,541,696],pole:[-706,593,13],bezel:zt.bezel,metal:zt.arm,neckX:6.5};function hM(n){let t=n.look.u.uCam.value,e=[0,0,0],i=o=>{if(t.lengthSq())return[t.x,t.y,t.z];let a=os(o),l=a.az*Math.PI/180,c=a.el*Math.PI/180,h=Math.cos(c);return[a.at[0]+a.dist*Math.sin(l)*h,a.at[1]+a.dist*Math.sin(c),a.at[2]+a.dist*Math.cos(l)*h]},s=Array.from({length:8},(o,a)=>[1,0].map(l=>{let c=n.mover("oven shaft");return c.group("oven.hood",h=>{h.span(-8.5,8.5,0,1,0,.6,zt.shaft)}),[c,Wi(a),l]})).flat(),r=n.mover("oven dusk");r.group("oven.hood",o=>{o.plate("Z",vi-Qr-8,qe-Xe-1,(Qr+vi)/2,(qe+Xe)/2-.5,In+.2,zt.dusk);for(let a=0;a<8;a++)o.plate("Z",296,Xe-Xc,Wi(a),(Xe+Xc)/2,In+.2,zt.dusk)}),n.every(o=>{let[a,l,c]=i(o.v),h=!o.intro.on,u=(In-Vn)/(c-Vn),f=h&&c>In+200&&c<9e3,d=Xe+(l-Xe)*u;r.visible=h&&c>9500;for(let[m,x,g]of s)(m.visible=f&&d<qe-1&&d>Xe&&(g||l<2600))&&(m.position.set(x+(a-x)*u,g?d:Xe-2.4,In+.1),m.g.scale.y=g?qe-d:2.2)})}function ff(n){let t=n.fixed("oven");if(t.group("oven.base",Q2),t.group("oven.tub",e=>{j2(e),e.span(-3190,vi-36,800,803,-72,72,J.black),e.span(yn+_n,Kr(0)-11,771,773,Ve+26,vn-_n,J.pale);for(let i=0;i<8;i++)tM(e,i),e.span(Kr(i)-9.5,Kr(i)+8.5,772,895.5,Ve+26,vn-_n,zt.wool,1.5),i&&e.span(Kr(i)-14.5,Kr(i)+12.5,772,880,ni.z0,ni.z1-25,zt.wool)}),t.group("oven.hood",e=>{eM(e);for(let i=0;i<8;i++)sM(e,i);rM(e)}),t.group("oven.belt",e=>oM(n,e)),aM(n,t),t.group("oven.screen",e=>cs(e,cM)),hM(n),n.look.specks){let e=n.look.specks(112,`float k = floor(i*112.), z = mod(k, 8.), a = fract(uTime*(.5+.4*rnd(k+3.)) + rnd(k*7.7)); bool low = rnd(k*3.1) > .7; p = vec3(${Wi(0).toFixed(1)} + z*${nr}. + (rnd(k*5.3)-.5)*286., low ? mix(914., 943., a) : mix(1003., 957., a), (rnd(k*9.1)-.5)*144.); col = z > 6.5 ? vec3(.30,.55,.95) : mix(vec3(.95,.50,.22), vec3(1.,.30,.10), z/6.); size = 5.2; alpha = .8*smoothstep(0.,.35,a)*smoothstep(1.,.85,a);`,{},{slim:2.4});e.name="hot air",n.add(e),n.air=e,n.every(i=>{e.visible=!i.intro.on&&i.intro.tone>.98})}}var uM=294,Mn=-420,fM=-311,dM=307,jr=582,df=1342,ir=1371,pf=588,pM={y0:781,y1:1050,f:8},mM={win:[-163,132],lcd:[-182,1219,127],vent:-14,plate:-10,lamps:[160,190.5],pull:258,tower:-286,hatch:-1},gM={win:[-154.5,148],lcd:[180,1218,131],vent:-5,plate:-3,lamps:[-231,-199],pull:258,tower:238,hatch:1},mf=A(Kt(13619928),.5),xM=A(15987956,.5),_M=A(11844034,.6),vM=A(11017256,.4,0,.1),yM=A(5988971,.5);function Dm(n,t,e,i){let s=n.fixed(t),r=e+fM,o=e+dM,a=uM,l=12,[c,h]=i.win.map(u=>e+u);s.group(t,u=>{u.span(r,o,62,jr,Mn,a,Ot.panel,7),ju(u,r+14,o-14,66,555,a),tf(u,e+i.vent,136,a+3.4,366,88,{n:17,pitch:19.9,sh:48,dx:0}),Qu(u,e+i.pull,369,a+3),ef(u,e+i.plate,jr-52,a+3.8,160,38),u.cyl(4,1,r+32,540,a+3,Ot.vent,{axis:"z",seg:8});for(let f of[r+82,o-42])for(let d of[a+5,Mn+50])Rn(u,f,d);u.cyl(12,7,e+i.lamps[0],463,a+3,J.ledGreen,{axis:"z",seg:16}),u.cyl(9,7,e+i.lamps[1],462,a+3,vM,{axis:"z",seg:14})}),s.group(t,u=>{let{y0:f,y1:d,f:m}=pM,x=df-16,g=(..._)=>u.span(..._,Ot.panel);g(r,o,jr,f,a-l,a),g(r,o,d,x,a-l,a),g(r,c,f,d,a-l,a),g(h,o,f,d,a-l,a);for(let[_,S,w]of[[r,r+l,i.hatch<0],[o-l,o,i.hatch>0]])w?(g(_,S,jr,880,Mn,a-l),g(_,S,996,x,Mn,a-l),g(_,S,880,996,Mn,-180),g(_,S,880,996,60,a-l)):g(_,S,jr,x,Mn,a-l);g(r+l,o-l,jr,x,Mn,Mn+l),u.span(e-i.hatch*-277-(i.hatch>0?40:0),e-i.hatch*-277+(i.hatch>0?0:40),pf,1300,-156,-116,yM,3),u.span(r,o,x,df,Mn,a,Ot.panel,5),u.span(r+5,o-3,df-1,ir,Mn+4,a-4,Ot.panel,7),u.span(r+19,o-19,ir-2,ir+.4,Mn+19,a-19,_M),u.span(r+21.5,o-21.5,ir-2,ir+1.4,Mn+21.5,a-21.5,J.pale),u.span(r+l,o-l,pf-6,pf,Mn+l,a-l,J.white);for(let[_,S,w,I,L]of[[c-m,h+m,d,d+m,mf],[c-m,h+m,f-m,f,xM],[c-m,c,f,d,mf],[h,h+m,f,d,mf]])u.span(_,S,w,I,a-14,a+2,L,1);let[p,y,v]=i.lcd;u.box(v,92,12,e+p,y,a+3,A(1713971,.4),4),u.screen("Z",v-11,80,e+p,y,a+9.4,(_,S,w)=>{let I=w/80;_.fillStyle="#02202b",_.fillRect(0,0,S,w),_.textBaseline="middle",_.font=`700 ${17*I}px ${Me}`,_.fillStyle="#c4d2d6",_.fillText(i.hatch<0?"LOAD":"STACK",7*I,20*I),_.fillStyle="#4bef86",_.fillText(i.hatch<0?"7 LEFT":"8 IN",7*I,43*I)},{px:2,hz:1,key:t+"lcd"}),u.box(78,80,78,e-40,ir+41,-290,J.black,6),pi(u,e+i.tower,ir,Mn+20)})}var gf=A(Kt(7042176),.5),MM=A(725531,.6),Nm=40,Um=703;function Fm(n,t,e,i,s,r){let o=n.mover(t),a=(e+i)/2;o.group(t,l=>{for(let c of[-1,1]){let h=c*104,u=h+c*13;l.span(e,i,680,1012,h-12,h+12,gf,2);for(let f=0;f<8;f++)l.box(i-e-99,18.5,1.4,a,Um+f*Nm,u,MM)}l.span(e,i,668,682,-118,118,gf,2),l.span(e,i,1006,1020,-118,118,gf,2),l.span(e-14,i+14,652,669,-132,132,J.steelgrey,3)});for(let l=0;l<s;l++)o.group(t+".boards",c=>c.at(a,Um+4+l*Nm,0,h=>Uu(h,r)));return o}function xf(n){Dm(n,"loader",rc,mM),Dm(n,"unloader",oc,gM);let t=Fm(n,"rack.in",-7249,-6960,7,0),e=Fm(n,"rack.out",685,1010,8,2),i=n.mover("pusher");i.group("loader",r=>{r.cyl(8,150,-7413,958,0,J.chrome,{axis:"x",seg:18}),r.box(10,26,60,-7261,958,0,J.black,2)}),n.fixed("pusher.box").group("loader",r=>r.box(150,60,74,-7480,958,0,J.dark,4)),n.every(r=>{t.position.y=-6*r.loader.step,e.position.y=-6*r.unloader.step,i.position.x=96*r.loader.push})}var Mi=A(Kt(11054260,"front"),.45),SM=A(13294054,.6),bM=A(11383740,.24,.95),wM=A(10134190,.2,1),_f=A(10133669,.4,.6),EM=A(Kt(9409172),.6),TM=A(Kt(7304053),.7),vf=A(3358282,.5),aa=A(15659248,.5),Om=A(3358797,.5),AM=A(13225168,.55),CM=A(10396585,.6),RM=A(14867659,.7),Bm=(n,t,e,i,s,r,o,a)=>{n.box(s+10,r+10,6,t,e,i+2,A(1854003,.4),2),n.sign("Z",s,r,t,e,i+5.2,(l,c,h)=>{l.fillStyle="#0b4327",l.fillRect(0,0,c,h),l.fillStyle="#7ff0a4",l.textBaseline="middle",l.font=`700 ${h*.44}px ${Me}`,l.fillText(o,h*.22,h*.52),l.textAlign="right",l.fillStyle="#c9f7d8",l.fillText(a,c-h*.22,h*.52)},{px:2.2,glow:.12})};function zm(n,t,e,i,s,r){n.span(t,e,62,r,i,s,Ot.panel,6),n.span(t-1,e+1,62,74,i+4,s+1.2,Ot.seam),n.span(t+12,e-12,92,r-16,s-2,s+4,Ot.panel,2);for(let o of[t+62,e-62])for(let a of[i+56,s-46])Rn(n,o,a)}var IM=(n,t,e)=>{n.lathe([[0,0],[86,0],[94,8],[94,1328]],t,0,e,bM,{seg:40,smooth:!0});let i=14,s=[[94,1328]];for(let r=1;r<=i;r++){let o=r/i*Math.PI/2;s.push([94*Math.cos(o),1328+90*Math.sin(o)])}n.lathe(s,t,0,e,wM,{seg:48,smooth:!0})};function yf(n){let t=n.fixed("props");t.group("cabinet",e=>{zm(e,-6470,-5606,-1440,-945,1804),Bm(e,-6070,1724,-940.5,152,44,"LINE 20","24.1"),ki(e,-6040,190,-940.4,420,92),$s(e,-5662,1010,-941,92)}),t.group("gas",e=>{zm(e,-2693,-2116,-1437,-963,1502),Bm(e,-2345,1196,-958.5,156,58,"N2","99.99"),ki(e,-2446,392,-958.4,390,82),$s(e,-2168,860,-959,80),um(e,-2424,1004,-958.4,200,32,"NITROGEN 0.4 MPa",{bg:"#ece8d6",size:.46}),e.box(16,58,8,-2556,1212,-956,Mi,2);for(let i of[-1955,-1742])IM(e,i,-1184);e.tube([[-2285,1502,-1160],[-2285,1632,-1160],[-2285,1632,-660],[-2923,1632,-660],[-2923,1424,-660]],10.5,_f,{b:[0,34,40,132],seg:14,arc:8}),e.cyl(21,10,-2285,1502,-1160,_f,{seg:20,c:2}),e.cyl(21,10,-2923,1424,-660,_f,{seg:20,c:2})}),t.group("bench",e=>{e.span(-368,676,836,868,-1496,-896,J.white,4),e.span(-352,660,867,870,-1480,-914,SM,1);for(let u of[-324,632])for(let f of[-1450,-938])e.span(u-23,u+23,14,838,f-23,f+23,Mi,4),e.span(u-27,u+27,0,15,f-27,f+27,Ot.foot,3);let l=-362,c=681,h=1388;e.span(l,c,868,h,-1502,-1492,TM),e.span(l,c,h-22,h,-1504,-1480,Mi,2);for(let u of[l,c-22])e.span(u,u+22,868,h-20,-1504,-1480,Mi,2);for(let u=l+40;u<c-34;u+=26)e.box(15,h-868-26,7,u,(h+868)/2-10,-1489,EM,1.5);e.box(196,9,236,-92,874,-1206,vf,3),e.cyl(15,330,-92,876,-1300,Mi,{seg:20}),e.box(54,40,72,-92,1094,-1282,Mi,5),e.at(-92,1104,-1216,u=>{u.box(88,104,96,0,0,0,aa,14),u.lathe([[0,-104],[30,-104],[34,-98],[38,-62],[38,-50],[0,-50]],0,0,6,J.black,{seg:28}),u.torus(43,5,0,-84,6,aa,{seg:28,sides:8,axis:"y"});for(let f of[-1,1])u.cyl(9,20,f*44-(f>0?0:20),-14,0,J.black,{axis:"x",seg:16,c:2}),u.at(f*25,44,6,d=>{d.cyl(17,56,0,0,0,aa,{seg:20}),d.cyl(20,34,0,54,0,J.black,{seg:20,c:4})},.42)}),e.span(292,476,872,954,-1494,-1296,vf,6),e.sign("Z",96,38,356,916,-1295.2,(u,f,d)=>{u.fillStyle="#0d2a1a",u.fillRect(0,0,f,d),u.fillStyle="#59f08a",u.font=`700 ${d*.7}px ${Me}`,u.textAlign="center",u.textBaseline="middle",u.fillText("350\xB0C",f/2,d*.54)},{px:2,glow:.3}),e.cyl(11,10,440,914,-1297,J.black,{axis:"z",seg:20,c:2});for(let u of[424,440,456])e.cyl(3,3,u,888,-1297,J.ledAmber,{axis:"z",seg:10});e.box(60,14,74,470,877,-1172,vf,4),e.torus(21,3,470,920,-1160,J.chrome,{seg:24,sides:8,axis:"z"}),e.cyl(3,40,470,880,-1160,J.chrome,{seg:8}),e.at(470,920,-1160,u=>{u.lathe([[0,-54],[2.4,-50],[4.5,-20],[9,-16],[11,12],[8,74],[0,78]],0,0,0,J.chrome,{seg:16}),u.cyl(11,62,0,14,0,J.black,{seg:16,c:3})},1.1),e.tube([[470,956,-1090],[470,928,-1040],[380,876,-1040],[352,876,-1180],[352,892,-1294]],4,J.black,{b:[0,24,26,30],seg:8,arc:5})}),t.group("spare",e=>{e.span(-4790,-3920,84,108,-1470,-885,Mi,2),e.span(-4766,-3944,104,110,-1446,-909,aa,1);for(let u of[-4750,-3960])for(let f of[-1430,-925]){e.cyl(29,22,u-11,29,f,J.black,{axis:"x",seg:20,c:4}),e.box(30,6,34,u,72,f,J.black,2),e.cyl(9,20,u,70,f,J.black,{seg:12});for(let d of[-1,1])e.box(3,46,22,u+d*14,50,f,J.black,1)}for(let u of[-4772,-3938])e.span(u-17,u+17,106,1104,-921,-887,Mi,4),e.span(u-13,u+13,806,834,-1372,-915,Mi,3);let a=-4766,l=-3924,c=28,h=(l-a)/c;e.span(a,l,832,944,-1372,-930,Om,2);for(let u=0;u<c;u++){let f=a+(u+.5)*h;e.span(f-h/2+2,f+h/2-2,940,972-(u%7===3?8:0),-1392,-918,u%9===4?J.slate:Om,2.5),e.box(h-8,15,20,f,962,-912,J.black,2)}e.span(-4786,-3924,974,1002,-1010,-972,aa,3);for(let u of[-4772,-3938])e.box(40,30,40,u,1118,-904,J.black,5);e.cyl(9,840,-4775,268,-1160,J.chrome,{axis:"x",seg:14});for(let u of[-4772,-3938])e.span(u-6,u+6,254,282,-1160,-905,Mi,1);for(let u=0;u<11;u++){let f=-4764+u*73;for(let d of[0,34])e.lathe([[14,0],[104,0],[106,1.4],[104,3],[14,3]],f+d,268,-1160,u%4===2?CM:AM,{axis:"x",seg:40});e.cyl(74-u%3*9,31,f+3,268,-1160,RM,{axis:"x",seg:32})}})}var no=n=>document.getElementById(n),qc=no("view"),xs=no("stage"),Wm=document.documentElement,la=new URLSearchParams(location.search),km=(n,t,e,i,s,r)=>({at:[n,t,e],el:i,az:s,dist:r}),PM=[null,[3.9,2.55],[6.7,5.6],[9.1,7.75],[11.7,10.2],[14,12.7],[16.4,14.6],[km(-7130,985,130,23,37,3900),22.6],[km(900,985,90,23,31,3700),17.7]].map(n=>n&&{pose:typeof n[0]=="number"?os(n[0]):n[0],t:n[1]}),rt={v:0,play:!0,owner:"tour",focus:0,section:!0,full:!1,w:null,skip:null,zh:!1},da=new Rc({onStation:n=>Si(String(n))}),Xm=new Ic(no("marks"),n=>Si(String(n))),qm=new Pc(no("bar"),(n,t)=>Si(n,t)),Pn=new Tc(qc,{onHold:()=>{rt.owner="hand",rt.focus=0},onKey:n=>Si(n)});function Ym(n){rt.zh=n;let t=n?$o:Xs;da.words(t),Xm.words(t),qm.words(t,n?"English":"\u4E2D\u6587"),or=!0;try{localStorage.setItem("tessel-20-lang",n?"zh":"en")}catch{}}function Si(n,t){if(or=!0,n==="play"||n===" ")rt.play=!rt.play;else if(n==="seek")rt.held??=rt.play,rt.play=!1,rt.v=t,rt.skip=null,rt.w=null;else if(n==="seekend")rt.play=rt.held??!0,rt.held=null;else if(n==="nudge")rt.v=sn(rt.v+t,zi),rt.skip=null;else if(n==="tour")rt.owner="tour",rt.focus=0,rt.play=!0,Pn.go("tour");else if(n==="0")rt.owner="all",rt.focus=0,Pn.go("all",os(24.4));else if(/^[1-8]$/.test(n)){let e=PM[+n];rt.owner="station",rt.focus=+n,Pn.go("station",e.pose);let i=sn(e.t-rt.v,zi);i>1.2&&sn(rt.v-e.t,zi)>2.2&&(rt.skip={from:rt.v,d:i,k:0}),rt.play=!0}else n==="section"?rt.section=!rt.section:n==="build"?rt.w=.6:n==="reset"?(Object.assign(rt,{play:!0,owner:"tour",focus:0,section:!0,w:null,skip:null}),Pn.go("tour")):n==="full"?Ef(!rt.full):n==="lang"&&Ym(!rt.zh)}addEventListener("keydown",n=>{if(!(n.ctrlKey||n.metaKey||n.altKey||/INPUT|TEXTAREA|SELECT/.test(n.target.tagName)))if(n.key===" "){if(n.target.tagName==="BUTTON")return;n.preventDefault(),Si("play")}else/^[0-8]$/.test(n.key)?Si(n.key):n.key==="f"?Si("full"):n.key==="c"?Si("section"):n.key==="t"?Si("tour"):n.key==="Escape"&&rt.full&&!document.fullscreenElement&&Ef(!1)});async function Ef(n){try{n&&xs.requestFullscreen?await xs.requestFullscreen():!n&&document.fullscreenElement&&await document.exitFullscreen()}catch{}rt.full=n,xs.classList.toggle("full",n),document.body.classList.toggle("still",n),Yc()}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&rt.full&&Ef(!1)});var ca=1,ha=1,rr=1,or=!0,sr=new Ze,Vm=1080/682,Hm=Math.tan(9*Math.PI/180);function Yc(){let n=xs.getBoundingClientRect();if(ca=Math.max(1,n.width),ha=Math.max(1,n.height),_s){let t=Math.sqrt((bf?17e5:52e5)/(ca*ha)),e=Math.min(devicePixelRatio||1,2,t)*rr;gs.setPixelRatio(1),gs.setSize(Math.round(ca*e),Math.round(ha*e),!1),_s.size(gs.domElement.width,gs.domElement.height)}da.draw(),Pn.always=Wm.dataset.mode==="desk"||rt.full,or=!0,rt.live&&fa(0,!0)}new ResizeObserver(Yc).observe(xs);addEventListener("resize",()=>da.draw());var bf=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<820,gs,_s,eo,LM=()=>new Promise(n=>setTimeout(n)),Gm=n=>{no("wait").firstChild.style.width=4+96*n+"%"};function DM(){xs.classList.add("fail"),no("wait").remove();let n=document.createElement("p");n.className="sorry",n.textContent=(rt.zh?$o:Xs).fail,xs.append(n)}async function NM(){let n=!1;try{n=(localStorage.getItem("tessel-20-lang")||(/^zh/i.test(navigator.language)?"zh":"en"))==="zh"}catch{n=/^zh/i.test(navigator.language)}Ym(la.get("lang")?la.get("lang")==="zh":n),da.update(Mu(0));try{gs=new nc({canvas:qc,antialias:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"})}catch{return DM()}await Promise.race([Promise.all(['400 20px "JetBrains Mono"','700 20px "JetBrains Mono"',"600 20px Inter",'400 20px "Tessel Mono"','700 20px "Tessel Mono"'].map(i=>document.fonts.load(i,"TESSEL 20"))),new Promise(i=>setTimeout(i,2500))]),_s=new lc(gs,{low:bf}),eo=new gc(_s,{half:bf});let t=[Cu,Lu,Bu,Yu,af,cf,ff,nf,xf,yf,Fu];for(let i=0;i<t.length;i++)t[i](eo),Gm((i+1)/(t.length+1)),await LM();eo.finish(),Yc();let e=parseFloat(la.get("t"));e>=0&&(rt.v=sn(e,zi),rt.play=la.has("play")),matchMedia("(prefers-reduced-motion: reduce)").matches&&!la.has("t")&&(rt.v=24.4,rt.play=!1),rt.live=!0,fa(0,!0),xs.classList.add("live"),Gm(1),wf=performance.now(),requestAnimationFrame($m)}qc.addEventListener("webglcontextlost",n=>{n.preventDefault(),rt.lost=!0});qc.addEventListener("webglcontextrestored",()=>location.reload());var wf=0,ua=0,to=0,UM=0,Mf=0,Sf=null;function fa(n,t){if(rt.skip){let l=rt.skip;l.k=Math.min(1,l.k+n/(1.1+l.d*.04)),rt.v=sn(l.from+l.d*ks(l.k),zi),l.k>=1&&(rt.skip=null)}else if(rt.play&&rt.w===null){let l=rt.v;rt.v=sn(l+n,zi),rt.v<l&&(rt.loop=(rt.loop||0)+1)}rt.w!==null&&(rt.w+=n*.7,rt.w>2.5&&(rt.w=null));let e=Pn.step(n,rt.v);if(!(rt.play||rt.skip||rt.w!==null||Pn.moved||or)&&!t)return!1;or=!1;let s=Mu(rt.v),r=rt.w??(rt.owner==="tour"&&!Pn.fly&&!rt.skip?rt.v:9);s.intro=dc(r),s.loop=rt.loop||0,eo.update(s,n,!rt.section);let o=ca/ha,a=o<Vm?Hm*Vm/o:Hm;return jp(sr,e),sr.fov=Math.atan(a)*360/Math.PI,sr.aspect=o,sr.updateProjectionMatrix(),sr.updateMatrixWorld(),Pn.half=Math.atan(a),_s.render(sr,{dist:e.dist,at:e.at,edge:rt.full||Wm.dataset.mode==="phone"?0:wc(e.dist)}),da.update(s,rt.focus),Xm.update(s,sr,e,ca,ha,rt.focus,n||1,rt.owner==="hand"||rt.owner==="all"),qm.update(rt.v,rt),!0}function $m(n){if(requestAnimationFrame($m),rt.lost)return;let t=n-wf;wf=n,fa(Math.min(.1,Math.max(0,t/1e3)))&&FM(),t<250&&(ua=ye(ua||t,t,.06))}function FM(){if(Sf||document.hidden||++UM%5)return;let n=gs.getContext(),t=performance.now(),e=Sf=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);n.flush();let i=()=>{if(rt.lost)return;let s=performance.now()-t;if(n.getSyncParameter(e,n.SYNC_STATUS)!==n.SIGNALED&&s<900)return void setTimeout(i,1);n.deleteSync(e),Sf=null,OM(s)};setTimeout(i,1)}function OM(n){if(to=ye(to||n,n,.2),++Mf<12)return;let t=e=>{rr=e,Mf=to=ua=0,Yc()};to>22&&ua>20&&rr>.55?t(Math.max(.55,rr*.84)):to<9&&rr<1&&Mf>90&&t(Math.min(1,rr*1.12))}window.tessel={state:rt,act:Si,at(n){return rt.v=sn(n,zi),rt.play=!1,rt.skip=null,rt.w=null,or=!0,fa(0,!0),rt.v},pose:n=>(n&&(Pn.take(),Pn.goal={...n,at:[...n.at]},Pn.now={...n,at:[...n.at]},or=!0,fa(0,!0)),Pn.now),get speed(){return{ms:+ua.toFixed(1),cost:+to.toFixed(1),ratio:rr,size:_s?[_s.w,_s.h]:0,tris:eo?.stats.tris,meshes:eo?.stats.meshes,calls:gs?.info.render.calls}}};NM();
