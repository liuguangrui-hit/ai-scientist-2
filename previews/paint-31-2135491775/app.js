var uh=0,Cc=1,dh=2;var or=1,fh=2,In=3,Wn=0,He=1,Ie=2,qn=0,Ei=1,Rc=2,Ic=3,Pc=4,ph=5,ri=100,mh=101,gh=102,xh=103,_h=104,yh=200,vh=201,Mh=202,Sh=203,Qr=204,jr=205,bh=206,Eh=207,Th=208,wh=209,Ah=210,Ch=211,Rh=212,Ih=213,Ph=214,Eo=0,To=1,wo=2,Ti=3,Ao=4,Co=5,Ro=6,Io=7,Lc=0,Lh=1,Dh=2,Sn=0,Uh=1,Nh=2,Fh=3,Oh=4,Bh=5,zh=6,kh=7;var Dc=300,Ui=301,Ni=302,Po=303,Lo=304,ar=306,to=1e3,si=1001,eo=1002,Ze=1003,Vh=1004;var cr=1005;var ke=1006,Do=1007;var mn=1008;var bn=1009,Uc=1010,Nc=1011,xs=1012,Uo=1013,ui=1014,En=1015,_s=1016,No=1017,Fo=1018,ys=1020,Fc=35902,Oc=35899,Bc=1021,zc=1022,gn=1023,cs=1026,vs=1027,Oo=1028,Bo=1029,kc=1030,zo=1031;var ko=1033,lr=33776,hr=33777,ur=33778,dr=33779,Vo=35840,Ho=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37808,$o=37809,Jo=37810,Ko=37811,Qo=37812,jo=37813,ta=37814,ea=37815,na=37816,ia=37817,sa=37818,ra=37819,oa=37820,aa=37821,ca=36492,la=36494,ha=36495,ua=36283,da=36284,fa=36285,pa=36286;var Bs=2300,no=2301,Kr=2302,xc=2400,_c=2401,yc=2402;var Hh=3200,ma=3201;var Vc=0,Gh=1,Tn="",ze="srgb",wi="srgb-linear",zs="linear",le="srgb";var bi=7680;var vc=519,Wh=512,Xh=513,qh=514,Hc=515,Yh=516,Zh=517,$h=518,Jh=519,Mc=35044,di=35048;var Gc="300 es",Mn=2e3,ks=2001;var Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wa=Math.PI/180,io=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function Xa(i,t,e){return(1-e)*i+e*t}function Is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let x=a*S;if(l=l*m+d*x,c=c*m+f*x,u=u*m+g*x,h=h*m+_*x,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-a*f,t[e+2]=c*g+u*f+a*d-l*h,t[e+3]=u*g-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new D,Vl=new rn,Vt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],y=s[4],x=s[7],T=s[2],A=s[5],w=s[8];return r[0]=o*_+a*S+l*T,r[3]=o*m+a*y+l*A,r[6]=o*p+a*x+l*w,r[1]=c*_+u*S+h*T,r[4]=c*m+u*y+h*A,r[7]=c*p+u*x+h*w,r[2]=d*_+f*S+g*T,r[5]=d*m+f*y+g*A,r[8]=d*p+f*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Vt;function Wc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kh(){let i=Vs("canvas");return i.style.display="block",i}var Hl={};function ls(i){i in Hl||(Hl[i]=!0,console.warn(i))}function Qh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){let i={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===le&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===le&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wi]:{primaries:t,whitePoint:n,transfer:zs,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:le,toXYZ:Gl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var te=Ed();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=Vs("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Td=0,hs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Za(s[o].image)):r.push(Za(s[o]))}else r=Za(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wd=0,$a=new D,Ne=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=ke,o=mn,a=gn,l=bn,c=i.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=fr(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case to:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case to:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Dc;Ne.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(u+d)/4,w=(h+_)/4,P=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=w/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=P/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ne(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),Ir.subVectors(this.max,Ps),$i.subVectors(t.a,Ps),Ji.subVectors(t.b,Ps),Ki.subVectors(t.c,Ps),Kn.subVectors(Ji,$i),Qn.subVectors(Ki,Ji),yi.subVectors($i,Ki);let e=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-yi.z,yi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,yi.z,0,-yi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-yi.y,yi.x,0];return!Ja(e,$i,Ji,Ki,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,$i,Ji,Ki,Ir))?!1:(Pr.crossVectors(Kn,Qn),e=[Pr.x,Pr.y,Pr.z],Ja(e,$i,Ji,Ki,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,Rr=new Rn,$i=new D,Ji=new D,Ki=new D,Kn=new D,Qn=new D,yi=new D,Ps=new D,Ir=new D,Pr=new D,vi=new D;function Ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vi.fromArray(i,r);let a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ad=new Rn,Ls=new D,Ka=new D,oi=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Ka)),this.expandByPoint(Ls.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bn=new D,Qa=new D,Lr=new D,jn=new D,ja=new D,Dr=new D,tc=new D,ao=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qa.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Qa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lr),a=jn.dot(this.direction),l=-jn.dot(Lr),c=jn.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qa).addScaledVector(Lr,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){ja.subVectors(e,t),Dr.subVectors(n,t),tc.crossVectors(ja,Dr);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(Dr.crossVectors(jn,Dr));if(l<0)return null;let c=a*this.direction.dot(ja.cross(jn));if(c<0||l+c>o)return null;let u=-a*jn.dot(tc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Rd)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ti.crossVectors(n,en),ti.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ti.crossVectors(n,en)),ti.normalize(),Ur.crossVectors(en,ti),s[0]=ti.x,s[4]=Ur.x,s[8]=en.x,s[1]=ti.y,s[5]=Ur.y,s[9]=en.y,s[2]=ti.z,s[6]=Ur.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],y=n[7],x=n[11],T=n[15],A=s[0],w=s[4],P=s[8],M=s[12],v=s[1],R=s[5],F=s[9],O=s[13],H=s[2],W=s[6],L=s[10],q=s[14],k=s[3],j=s[7],tt=s[11],ht=s[15];return r[0]=o*A+a*v+l*H+c*k,r[4]=o*w+a*R+l*W+c*j,r[8]=o*P+a*F+l*L+c*tt,r[12]=o*M+a*O+l*q+c*ht,r[1]=u*A+h*v+d*H+f*k,r[5]=u*w+h*R+d*W+f*j,r[9]=u*P+h*F+d*L+f*tt,r[13]=u*M+h*O+d*q+f*ht,r[2]=g*A+_*v+m*H+p*k,r[6]=g*w+_*R+m*W+p*j,r[10]=g*P+_*F+m*L+p*tt,r[14]=g*M+_*O+m*q+p*ht,r[3]=S*A+y*v+x*H+T*k,r[7]=S*w+y*R+x*W+T*j,r[11]=S*P+y*F+x*L+T*tt,r[15]=S*M+y*O+x*q+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+m*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=h*m*c-_*d*c+_*l*f-a*m*f-h*l*p+a*d*p,y=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,x=u*_*c-g*h*c+g*a*f-o*_*f-u*a*p+o*h*p,T=g*h*l-u*_*l-g*a*d+o*_*d+u*a*m-o*h*m,A=e*S+n*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return t[0]=S*w,t[1]=(_*d*r-h*m*r-_*s*f+n*m*f+h*s*p-n*d*p)*w,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*w,t[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*w,t[4]=y*w,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=x*w,t[9]=(g*h*r-u*_*r-g*n*f+e*_*f+u*n*p-e*h*p)*w,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*w,t[12]=T*w,t[13]=(u*_*s-g*h*s+g*n*d-e*_*d-u*n*m+e*h*m)*w,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,S=l*c,y=l*u,x=l*h,T=n.x,A=n.y,w=n.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+y)*w,s[9]=(m-S)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),a=Qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let c=1/r,u=1/o,h=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Mn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ks)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Mn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===ks)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new D,yn=new Gt,Cd=new D(0,0,0),Rd=new D(1,1,1),ti=new D,Ur=new D,en=new D,Xl=new Gt,ql=new rn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Id=0,Yl=new D,ji=new rn,zn=new Gt,Nr=new D,Ds=new D,Pd=new D,Ld=new rn,Zl=new D(1,0,0),$l=new D(0,1,0),Jl=new D(0,0,1),Kl={type:"added"},Dd={type:"removed"},ts={type:"childadded",child:null},ec={type:"childremoved",child:null},Ve=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new on,n=new rn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Vt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis($l,t)}rotateZ(t){return this.rotateOnAxis(Jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis($l,t)}translateZ(t){return this.translateOnAxis(Jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ds,Nr,this.up):zn.lookAt(Nr,Ds,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(zn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dd),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new D,kn=new D,nc=new D,Vn=new D,es=new D,ns=new D,Ql=new D,ic=new D,sc=new D,rc=new D,oc=new oe,ac=new oe,cc=new oe,ii=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vn.subVectors(t,e),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vn.subVectors(s,e),kn.subVectors(n,e),nc.subVectors(t,e);let o=vn.dot(vn),a=vn.dot(kn),l=vn.dot(nc),c=kn.dot(kn),u=kn.dot(nc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(cc,r.z),o}static isFrontFacing(t,e,n,s){return vn.subVectors(n,e),kn.subVectors(t,e),vn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),vn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;es.subVectors(s,n),ns.subVectors(r,n),ic.subVectors(t,n);let l=es.dot(ic),c=ns.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let u=es.dot(sc),h=ns.dot(sc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(es,o);rc.subVectors(t,r);let f=es.dot(rc),g=ns.dot(rc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ns,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ql.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Ql,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=bd(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lc(o,r,t+1/3),this.g=lc(o,r,t),this.b=lc(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return te.workingToColorSpace(De.copy(this),t),Math.round(Yt(De.r*255,0,255))*65536+Math.round(Yt(De.g*255,0,255))*256+Math.round(Yt(De.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ze){te.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(Fr);let n=Xa(ei.h,Fr.h,e),s=Xa(ei.s,Fr.s,e),r=Xa(ei.l,Fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ft;Ft.NAMES=jh;var Ud=0,ai=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ei,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qr,this.blendDst=jr,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new D,Or=new kt,Nd=0,Qt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mc,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}};var Ws=class extends Qt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Qt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends Qt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fd=0,pn=new Gt,hc=new Ve,is=new D,nn=new Rn,Us=new Rn,Re=new D,Fe=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wc(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(nn.min,Us.min),nn.expandByPoint(Re),Re.addVectors(nn.max,Us.max),nn.expandByPoint(Re)):(nn.expandByPoint(Us.min),nn.expandByPoint(Us.max))}nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Re.fromBufferAttribute(a,c),l&&(is.fromBufferAttribute(t,c),Re.add(is)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new D,l[P]=new D;let c=new D,u=new D,h=new D,d=new kt,f=new kt,g=new kt,_=new D,m=new D;function p(P,M,v){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),a[P].add(_),a[M].add(_),a[v].add(_),l[P].add(m),l[M].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,M=S.length;P<M;++P){let v=S[P],R=v.start,F=v.count;for(let O=R,H=R+F;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new D,x=new D,T=new D,A=new D;function w(P){T.fromBufferAttribute(s,P),A.copy(T);let M=a[P];y.copy(M),y.sub(T.multiplyScalar(T.dot(M))).normalize(),x.crossVectors(A,M);let R=x.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,M=S.length;P<M;++P){let v=S[P],R=v.start,F=v.count;for(let O=R,H=R+F;O<H;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new Qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jl=new Gt,Mi=new ao,Br=new oi,th=new D,zr=new D,kr=new D,Vr=new D,uc=new D,Hr=new D,eh=new D,Gr=new D,ge=class extends Ve{constructor(t=new Fe,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(uc.fromBufferAttribute(h,t),o?Hr.addScaledVector(uc,u):Hr.addScaledVector(uc.sub(e),u))}e.add(Hr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Br.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Br,th)===null||Mi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(jl.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,T=y;x<T;x+=3){let A=a.getX(x),w=a.getX(x+1),P=a.getX(x+2);s=Wr(this,p,t,n,c,u,h,A,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Wr(this,o,t,n,c,u,h,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=S,T=y;x<T;x+=3){let A=x,w=x+1,P=x+2;s=Wr(this,p,t,n,c,u,h,A,w,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,y=m+1,x=m+2;s=Wr(this,o,t,n,c,u,h,S,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Od(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wn,a),l===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:i}}function Wr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,zr),i.getVertexPosition(l,kr),i.getVertexPosition(c,Vr);let u=Od(i,t,e,n,zr,kr,Vr,eh);if(u){let h=new D;ii.getBarycoord(eh,zr,kr,Vr,h),s&&(u.uv=ii.getInterpolatedAttribute(s,a,l,c,h,new kt)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,l,c,h,new kt)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};ii.getNormal(zr,kr,Vr,d.normal),u.face=d,u.barycoord=h}return u}var us=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(h,2));function g(_,m,p,S,y,x,T,A,w,P,M){let v=x/w,R=T/P,F=x/2,O=T/2,H=A/2,W=w+1,L=P+1,q=0,k=0,j=new D;for(let tt=0;tt<L;tt++){let ht=tt*R-O;for(let Rt=0;Rt<W;Rt++){let St=Rt*v-F;j[_]=St*S,j[m]=ht*y,j[p]=H,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=A>0?1:-1,u.push(j.x,j.y,j.z),h.push(Rt/w),h.push(1-tt/P),q+=1}}for(let tt=0;tt<P;tt++)for(let ht=0;ht<w;ht++){let Rt=d+ht+W*tt,St=d+ht+W*(tt+1),jt=d+(ht+1)+W*(tt+1),At=d+(ht+1)+W*tt;l.push(Rt,St,At),l.push(St,jt,At),k+=6}a.addGroup(f,k,M),f+=k,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let n=Fi(i[e]);for(let s in n)t[s]=n[s]}return t}function Bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var tu={clone:Fi,merge:Oe},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qs=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new D,nh=new kt,ih=new kt,Ue=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,co=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Ue(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Ue(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Ue(ss,rs,t,e);a.layers=this.layers,this.add(a);let l=new Ue(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new Ue(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ys=class extends Ne{constructor(t=[],e=Ui,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},lo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:qn});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===mn&&(e.minFilter=ke),new co(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Hn=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Zs=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fs=class extends Ne{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ze,u=Ze,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends Qt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},os=new Gt,sh=new Gt,Xr=[],rh=new Rn,Hd=new Gt,Ns=new ge,Fs=new oi,Ri=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),rh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(rh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Fs.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),sh.multiplyMatrices(n,os),Ns.matrixWorld=sh,Ns.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){let l=Xr[o];l.instanceId=r,l.object=this,e.push(l)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,Oo,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dc=new D,Gd=new D,Wd=new Vt,An=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dc.subVectors(n,e).cross(Gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wd.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new oi,Xd=new kt(.5,.5),qr=new D,ps=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,f-u,p-g,T-S).normalize(),s[1].setComponents(c+o,f+u,p+g,T+S).normalize(),s[2].setComponents(c+a,f+h,p+_,T+y).normalize(),s[3].setComponents(c-a,f-h,p-_,T-y).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,T-x).normalize(),e===Mn)s[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(e===ks)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);let e=Xd.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends Ne{constructor(t,e,n=ui,s,r,o,a=Ze,l=Ze,c,u=cs,h=1){if(u!==cs&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Js=class extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ho=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Gt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function qc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Yr=new D,fc=new qc,pc=new qc,mc=new qc,ci=class extends ho{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),c=Yr);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),fc.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,m),pc.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,m),mc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(fc.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),pc.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),mc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(fc.calc(l),pc.calc(l),mc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=eu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Kd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Ks(r,o,e,a,l,c,0),o}function eu(i,t,e,n,s){let r;if(s===lf(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=oh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=oh(o/n|0,i[o],i[o+1],r);return r&&ms(r,r.next)&&(js(r),r=r.next),r}function Ii(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ms(e,e.next)||ve(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,o){if(!i)return;!o&&r&&nf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zd(i,n,s,r):Yd(i)){t.push(l.i,i.i,c.i),js(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=$d(Ii(i),t),Ks(i,t,e,n,s,r,2)):o===2&&Jd(i,t,e,n,s,r):Ks(Ii(i),t,e,n,s,r,1);break}}}function Yd(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Os(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(u,h,d),_=Math.max(a,l,c),m=Math.max(u,h,d),p=Sc(f,g,t,e,n),S=Sc(_,m,t,e,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Os(a,u,l,h,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Os(a,u,l,h,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Os(a,u,l,h,c,d,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Os(a,u,l,h,c,d,x.x,x.y)&&ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function $d(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ms(n,s)&&iu(n,e,e.next,s)&&Qs(n,s)&&Qs(s,n)&&(t.push(n.i,e.i,s.i),js(e),js(e.next),e=i=s),e=e.next}while(e!==i);return Ii(e)}function Jd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&of(o,a)){let l=su(o,a);o=Ii(o,o.next),l=Ii(l,l.next),Ks(o,t,e,n,s,r,0),Ks(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Kd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=eu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rf(c))}s.sort(Qd);for(let r=0;r<s.length;r++)e=jd(s[r],e);return e}function Qd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function jd(i,t){let e=tf(i,t);if(!e)return t;let n=su(e,i);return Ii(n,n.next),Ii(e,e.next)}function tf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ms(i,e))return e;do{if(ms(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Qs(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&ef(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function ef(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function nf(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sf(s)}function sf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Os(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nu(i,t,e,n,s,r,o,a)}function of(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!af(i,t)&&(Qs(i,t)&&Qs(t,i)&&cf(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ms(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ms(i,t){return i.x===t.x&&i.y===t.y}function iu(i,t,e,n){let s=$r(ve(i,t,e)),r=$r(ve(i,t,n)),o=$r(ve(e,n,i)),a=$r(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Zr(i,e,t)||r===0&&Zr(i,n,t)||o===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $r(i){return i>0?1:i<0?-1:0}function af(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qs(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function cf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function su(i,t){let e=bc(i.i,i.x,i.y),n=bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ec=class{static triangulate(t,e,n=2){return qd(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ah(t),ch(n,t);let o=t.length;e.forEach(ah);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ch(n,e[l]);let a=Ec.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ah(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var tr=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let S=p*d-o;for(let y=0;y<c;y++){let x=y*h-r;g.push(x,-S,0),_.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,x=S+c*(p+1),T=S+1+c*(p+1),A=S+1+c*p;f.push(y,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new sn(g,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends Fe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/s,f=new D,g=new kt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let S=p+m,y=S,x=S+n+1,T=S+n+2,A=S+1;a.push(y,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new sn(l,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Li=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gs=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fo=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _c:r=t,a=2*e-n;break;case yc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:o=t,l=2*n-e;break;case yc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+S*o[c+T]+y*o[l+T]+x*o[h+T];return r}},po=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},mo=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Kr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Kr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let _=e[h+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=no;var li=class extends an{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Bs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="color";var xo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="number";var _o=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},nr=class extends an{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends an{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Bs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends an{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ru=new vo,Mo=class{constructor(t){this.manager=t!==void 0?t:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var gc=new Gt,lh=new D,hh=new D,Tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(lh),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ir=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends Tc{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rr=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bo=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yc="\\[\\]\\.:\\/",uf=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",df="[^"+Yc.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",Zc),pf=/(WCOD+)?/.source.replace("WCOD",df),mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),xf=new RegExp("^"+ff+pf+mf+gf+"$"),_f=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(t){let e=xf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ac;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);function $c(i,t,e,n){let s=yf(n);switch(e){case Bc:return i*t;case Oo:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case lr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ca:case la:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(i){switch(i){case bn:case Uc:return{byteLength:1,components:1};case xs:case Nc:case _s:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case ui:case Uo:case En:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ru(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mf(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Zm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,t0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Ef,alphamap_pars_fragment:Tf,alphatest_fragment:wf,alphatest_pars_fragment:Af,aomap_fragment:Cf,aomap_pars_fragment:Rf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Uf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Vf,color_pars_fragment:Hf,color_pars_vertex:Gf,color_vertex:Wf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Zf,displacementmap_vertex:$f,emissivemap_fragment:Jf,emissivemap_pars_fragment:Kf,colorspace_fragment:Qf,colorspace_pars_fragment:jf,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:op,fog_fragment:ap,fog_pars_fragment:cp,gradientmap_pars_fragment:lp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:yp,lights_physical_pars_fragment:vp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ap,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Vp,normal_pars_vertex:Hp,normal_vertex:Gp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Zp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:Kp,project_vertex:Qp,dithering_fragment:jp,dithering_pars_fragment:tm,roughnessmap_fragment:em,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:om,skinbase_vertex:am,skinning_pars_vertex:cm,skinning_vertex:lm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:vm,background_vert:Mm,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:wm,depth_vert:Am,depth_frag:Cm,distanceRGBA_vert:Rm,distanceRGBA_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Um,meshbasic_vert:Nm,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Vm,meshnormal_frag:Hm,meshphong_vert:Gm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Zm,points_vert:$m,points_frag:Jm,shadow_vert:Km,shadow_frag:Qm,sprite_vert:jm,sprite_frag:t0},lt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Pn={basic:{uniforms:Oe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Oe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Oe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Oe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Oe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Oe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Oe([lt.points,lt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Oe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Oe([lt.common,lt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Oe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Oe([lt.sprite,lt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Oe([lt.common,lt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Oe([lt.lights,lt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Pn.physical={uniforms:Oe([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ga={r:0,b:0,g:0},Oi=new on,e0=new Gt;function n0(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1,T=g(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===ar)?(u===void 0&&(u=new ge(new us(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Fi(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(x.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(Oi)),u.material.toneMapped=te.getTransfer(T.colorSpace)!==le,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ge(new tr(2,2),new $e({name:"BackgroundMaterial",uniforms:Fi(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=te.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(ga,Xc(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,x,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m,dispose:S}}function i0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,R,F,O,H){let W=!1,L=h(O,F,R);r!==L&&(r=L,c(r.object)),W=f(v,O,F,H),W&&g(v,O,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(v,R,F,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,F){let O=F.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let W=H[R.id];W===void 0&&(W={},H[R.id]=W);let L=W[O];return L===void 0&&(L=d(l()),W[O]=L),L}function d(v){let R=[],F=[],O=[];for(let H=0;H<e;H++)R[H]=0,F[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,R,F,O){let H=r.attributes,W=R.attributes,L=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let tt=H[k],ht=W[k];if(ht===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;L++}return r.attributesNum!==L||r.index!==O}function g(v,R,F,O){let H={},W=R.attributes,L=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let tt=W[k];tt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor));let ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),H[k]=ht,L++}r.attributes=H,r.attributesNum=L,r.index=O}function _(){let v=r.newAttributes;for(let R=0,F=v.length;R<F;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let F=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;F[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),H[v]!==R&&(i.vertexAttribDivisor(v,R),H[v]=R)}function S(){let v=r.newAttributes,R=r.enabledAttributes;for(let F=0,O=R.length;F<O;F++)R[F]!==v[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function y(v,R,F,O,H,W,L){L===!0?i.vertexAttribIPointer(v,R,F,H,W):i.vertexAttribPointer(v,R,F,O,H,W)}function x(v,R,F,O){_();let H=O.attributes,W=F.getAttributes(),L=R.defaultAttributeValues;for(let q in W){let k=W[q];if(k.location>=0){let j=H[q];if(j===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let tt=j.normalized,ht=j.itemSize,Rt=t.get(j);if(Rt===void 0)continue;let St=Rt.buffer,jt=Rt.type,At=Rt.bytesPerElement,Z=jt===i.INT||jt===i.UNSIGNED_INT||j.gpuType===Uo;if(j.isInterleavedBufferAttribute){let U=j.data,Y=U.stride,ot=j.offset;if(U.isInstancedInterleavedBuffer){for(let pt=0;pt<k.locationSize;pt++)p(k.location+pt,U.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pt=0;pt<k.locationSize;pt++)m(k.location+pt);i.bindBuffer(i.ARRAY_BUFFER,St);for(let pt=0;pt<k.locationSize;pt++)y(k.location+pt,ht/k.locationSize,jt,tt,Y*At,(ot+ht/k.locationSize*pt)*At,Z)}else{if(j.isInstancedBufferAttribute){for(let U=0;U<k.locationSize;U++)p(k.location+U,j.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let U=0;U<k.locationSize;U++)m(k.location+U);i.bindBuffer(i.ARRAY_BUFFER,St);for(let U=0;U<k.locationSize;U++)y(k.location+U,ht/k.locationSize,jt,tt,ht*At,ht/k.locationSize*U*At,Z)}}else if(L!==void 0){let tt=L[q];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}S()}function T(){P();for(let v in n){let R=n[v];for(let F in R){let O=R[F];for(let H in O)u(O[H].object),delete O[H];delete R[F]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let F in R){let O=R[F];for(let H in O)u(O[H].object),delete O[H];delete R[F]}delete n[v.id]}function w(v){for(let R in n){let F=n[R];if(F[v.id]===void 0)continue;let O=F[v.id];for(let H in O)u(O[H].object),delete O[H];delete F[v.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function s0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function r0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let P=w===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==En&&!P)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function o0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,y=S*4,x=p.clippingState||null;l.value=x,x=u(g,d,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function a0(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=Ui:a===Lo&&(o.mapping=Ni),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Po||a===Lo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ss=4,ou=[.125,.215,.35,.446,.526,.582],ki=20,Jc=new ir,au=new Ft,Kc=null,Qc=0,jc=0,tl=!1,zi=(1+Math.sqrt(5))/2,Ms=1/zi,cu=[new D(-zi,Ms,0),new D(zi,Ms,0),new D(-Ms,0,zi),new D(Ms,0,zi),new D(0,zi,-Ms),new D(0,zi,Ms),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],c0=new D,ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=c0}=r;Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,Qc,jc),this._renderer.xr.enabled=tl,t.scissorTest=!1,xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===Ni?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),tl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:_s,format:gn,colorSpace:wi,depthBuffer:!1},s=lu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l0(r)),this._blurMaterial=h0(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Jc)}_sceneToCubeUV(t,e,n,s,r){let l=new Ue(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(au),h.toneMapping=Sn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new Ai({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),m=new ge(new us,_),p=!1,S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(au),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;xa(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ui||t.mapping===Ni;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;xa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Jc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ge(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let p=[],S=0;for(let w=0;w<ki;++w){let P=w/_,M=Math.exp(-P*P/2);p.push(M),w===0?S+=M:w<m&&(S+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-Ss?s-y+Ss:0),A=4*(this._cubeSize-x);xa(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(h,Jc)}};function l0(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ss?l=ou[o-i+Ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){let w=A%3*2/3-1,P=A>2?0:-1,M=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];S.set(M,_*g*A),y.set(d,m*g*A);let v=[A,A,A,A,A,A];x.set(v,p*g*A)}let T=new Fe;T.setAttribute("position",new Qt(S,_)),T.setAttribute("uv",new Qt(y,m)),T.setAttribute("faceIndex",new Qt(x,p)),t.push(T),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lu(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function h0(i,t,e){let n=new Float32Array(ki),s=new D(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function hu(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function uu(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function u0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Po||l===Lo,u=l===Ui||l===Ni;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ya(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new ya(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function d0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,g=h.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let y=0,x=S.length;y<x;y+=3){let T=S[y+0],A=S[y+1],w=S[y+2];d.push(T,A,A,w,w,T)}}else if(g!==void 0){let S=g.array;_=g.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let T=y+0,A=y+1,w=y+2;d.push(T,A,A,w,w,T)}}else return;let m=new(Wc(d)?Xs:Ws)(d,1);m.version=_;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function p0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function m0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,t,e){let n=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*T*4*h),w=new Hs(A,x,T,h);w.type=En,w.needsUpdate=!0;let P=y*4;for(let v=0;v<h;v++){let R=m[v],F=p[v],O=S[v],H=x*T*4*v;for(let W=0;W<R.count;W++){let L=W*P;f===!0&&(s.fromBufferAttribute(R,W),A[H+L+0]=s.x,A[H+L+1]=s.y,A[H+L+2]=s.z,A[H+L+3]=0),g===!0&&(s.fromBufferAttribute(F,W),A[H+L+4]=s.x,A[H+L+5]=s.y,A[H+L+6]=s.z,A[H+L+7]=0),_===!0&&(s.fromBufferAttribute(O,W),A[H+L+8]=s.x,A[H+L+9]=s.y,A[H+L+10]=s.z,A[H+L+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new kt(x,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Iu=new Ne,du=new $s(1,1),Pu=new Hs,Lu=new oo,Du=new Ys,fu=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function Es(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fu[s];if(r===void 0&&(r=new Float32Array(s),fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ma(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Ae(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),Ae(e,n)}}function E0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),Ae(e,n)}}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=Hc,r=du):r=Iu,e.setTexture2D(t||r,s)}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lu,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Du,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pu,s)}function O0(i){switch(i){case 5126:return _0;case 35664:return y0;case 35665:return v0;case 35666:return M0;case 35674:return S0;case 35675:return b0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return A0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return I0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function B0(i,t){i.uniform1fv(this.addr,t)}function z0(i,t){let e=Es(t,this.size,2);i.uniform2fv(this.addr,e)}function k0(i,t){let e=Es(t,this.size,3);i.uniform3fv(this.addr,e)}function V0(i,t){let e=Es(t,this.size,4);i.uniform4fv(this.addr,e)}function H0(i,t){let e=Es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G0(i,t){let e=Es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W0(i,t){let e=Es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X0(i,t){i.uniform1iv(this.addr,t)}function q0(i,t){i.uniform2iv(this.addr,t)}function Y0(i,t){i.uniform3iv(this.addr,t)}function Z0(i,t){i.uniform4iv(this.addr,t)}function $0(i,t){i.uniform1uiv(this.addr,t)}function J0(i,t){i.uniform2uiv(this.addr,t)}function K0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function j0(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Iu,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lu,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Du,r[o])}function ng(i,t,e){let n=this.cache,s=t.length,r=Ma(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function ig(i){switch(i){case 5126:return B0;case 35664:return z0;case 35665:return k0;case 35666:return V0;case 35674:return H0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}var nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ig(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},el=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function sg(i,t,e){let n=i.name,s=n.length;for(el.lastIndex=0;;){let r=el.exec(n),o=el.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_u(e,c===void 0?new nl(a,i,t):new il(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new sl(a),_u(e,h)),e=h}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rg=37297,og=0;function ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vu=new Vt;function cg(i){te._getMatrix(vu,te.workingColorSpace,i);let t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case zs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(t),a)}else return r}function lg(i,t){let e=cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hg(i,t){let e;switch(t){case Uh:e="Linear";break;case Nh:e="Reinhard";break;case Fh:e="Cineon";break;case Oh:e="ACESFilmic";break;case zh:e="AgX";break;case kh:e="Neutral";break;case Bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new D;function ug(){te.getLuminanceCoefficients(_a);let i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function pr(i){return i!==""}function Su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(mg,xg)}var gg=new Map;function xg(i,t){let e=qt[t];if(e===void 0){let n=gg.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(_g,yg)}function yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===or?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Ni:t="ENVMAP_TYPE_CUBE";break;case ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ni:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Lh:t="ENVMAP_BLENDING_MIX";break;case Dh:t="ENVMAP_BLENDING_ADD";break}return t}function Eg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=vg(e),c=Mg(e),u=Sg(e),h=bg(e),d=Eg(e),f=dg(e),g=fg(r),_=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),ug(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),o=rl(o),o=Su(o,e),o=bu(o,e),a=rl(a),a=Su(a,e),a=bu(a,e),o=Eu(o),a=Eu(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,x=S+p+a,T=yu(s,s.VERTEX_SHADER,y),A=yu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(T)||"",H=s.getShaderInfoLog(A)||"",W=F.trim(),L=O.trim(),q=H.trim(),k=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let tt=Mu(s,T,"vertex"),ht=Mu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+tt+`
`+ht)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(L===""||q==="")&&(j=!1);j&&(R.diagnostics={runnable:k,programLog:W,vertexShader:{log:L,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(T),s.deleteShader(A),P=new bs(s,_),M=pg(s,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,rg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var wg=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new al(t),e.set(t,n)),n}},al=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Ag(i,t,e,n,s,r,o){let a=new Gs,l=new ol,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,R,F,O){let H=F.fog,W=O.geometry,L=M.isMeshStandardMaterial?F.environment:null,q=(M.isMeshStandardMaterial?e:t).get(M.envMap||L),k=q&&q.mapping===ar?q.image.height:null,j=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let tt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=tt!==void 0?tt.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let St,jt,At,Z;if(j){let re=Pn[j];St=re.vertexShader,jt=re.fragmentShader}else St=M.vertexShader,jt=M.fragmentShader,l.update(M),At=l.getVertexShaderID(M),Z=l.getFragmentShaderID(M);let U=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),ot=O.isInstancedMesh===!0,pt=O.isBatchedMesh===!0,Ct=!!M.map,Jt=!!M.matcap,C=!!q,Kt=!!M.aoMap,It=!!M.lightMap,Lt=!!M.bumpMap,gt=!!M.normalMap,ce=!!M.displacementMap,xt=!!M.emissiveMap,zt=!!M.metalnessMap,be=!!M.roughnessMap,ne=M.anisotropy>0,I=M.clearcoat>0,b=M.dispersion>0,V=M.iridescence>0,J=M.sheen>0,Q=M.transmission>0,$=ne&&!!M.anisotropyMap,bt=I&&!!M.clearcoatMap,rt=I&&!!M.clearcoatNormalMap,Et=I&&!!M.clearcoatRoughnessMap,Tt=V&&!!M.iridescenceMap,it=V&&!!M.iridescenceThicknessMap,ft=J&&!!M.sheenColorMap,Ot=J&&!!M.sheenRoughnessMap,wt=!!M.specularMap,ut=!!M.specularColorMap,Xt=!!M.specularIntensityMap,N=Q&&!!M.transmissionMap,st=Q&&!!M.thicknessMap,ct=!!M.gradientMap,yt=!!M.alphaMap,et=M.alphaTest>0,K=!!M.alphaHash,Mt=!!M.extensions,Ht=Sn;M.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ht=i.toneMapping);let de={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:St,fragmentShader:jt,defines:M.defines,customVertexShaderID:At,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:pt,batchingColor:pt&&O._colorsTexture!==null,instancing:ot,instancingColor:ot&&O.instanceColor!==null,instancingMorph:ot&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wi,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:Jt,envMap:C,envMapMode:C&&q.mapping,envMapCubeUVHeight:k,aoMap:Kt,lightMap:It,bumpMap:Lt,normalMap:gt,displacementMap:d&&ce,emissiveMap:xt,normalMapObjectSpace:gt&&M.normalMapType===Gh,normalMapTangentSpace:gt&&M.normalMapType===Vc,metalnessMap:zt,roughnessMap:be,anisotropy:ne,anisotropyMap:$,clearcoat:I,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Et,dispersion:b,iridescence:V,iridescenceMap:Tt,iridescenceThicknessMap:it,sheen:J,sheenColorMap:ft,sheenRoughnessMap:Ot,specularMap:wt,specularColorMap:ut,specularIntensityMap:Xt,transmission:Q,transmissionMap:N,thicknessMap:st,gradientMap:ct,opaque:M.transparent===!1&&M.blending===Ei&&M.alphaToCoverage===!1,alphaMap:yt,alphaTest:et,alphaHash:K,combine:M.combine,mapUv:Ct&&_(M.map.channel),aoMapUv:Kt&&_(M.aoMap.channel),lightMapUv:It&&_(M.lightMap.channel),bumpMapUv:Lt&&_(M.bumpMap.channel),normalMapUv:gt&&_(M.normalMap.channel),displacementMapUv:ce&&_(M.displacementMap.channel),emissiveMapUv:xt&&_(M.emissiveMap.channel),metalnessMapUv:zt&&_(M.metalnessMap.channel),roughnessMapUv:be&&_(M.roughnessMap.channel),anisotropyMapUv:$&&_(M.anisotropyMap.channel),clearcoatMapUv:bt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(M.sheenRoughnessMap.channel),specularMapUv:wt&&_(M.specularMap.channel),specularColorMapUv:ut&&_(M.specularColorMap.channel),specularIntensityMapUv:Xt&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:st&&_(M.thicknessMap.channel),alphaMapUv:yt&&_(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(gt||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(Ct||yt),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Rt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ie,flipSided:M.side===He,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Mt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&M.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)v.push(R),v.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(S(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function S(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],R;if(v){let F=Pn[v];R=tu.clone(F.uniforms)}else R=M.uniforms;return R}function T(M,v){let R;for(let F=0,O=u.length;F<O;F++){let H=u[F];if(H.cacheKey===v){R=H,++R.usedTimes;break}}return R===void 0&&(R=new Tg(i,v,M,r),u.push(R)),R}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function w(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:P}}function Cg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){let p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(h,d,f,g,_,m){let p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,d){e.length>1&&e.sort(h||Rg),n.length>1&&n.sort(d||wu),s.length>1&&s.sort(d||wu)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Au,i.set(n,[o])):s>=r.length?(o=new Au,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Dg=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ng(i){let t=new Pg,e=Lg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Gt,o=new Gt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,y=0,x=0,T=0,A=0,w=0;c.sort(Ug);for(let M=0,v=c.length;M<v;M++){let R=c[M],F=R.color,O=R.intensity,H=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*O,h+=F.g*O,d+=F.b*O;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],O);w++}else if(R.isDirectionalLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=L,f++}else if(R.isSpotLight){let L=t.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(F).multiplyScalar(O),L.distance=H,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[_]=L;let q=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,R.castShadow){let k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=W,x++}_++}else if(R.isRectAreaLight){let L=t.get(R);L.color.copy(F).multiplyScalar(O),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=L,m++}else if(R.isPointLight){let L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let q=R.shadow,k=e.get(R);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=L,g++}else if(R.isHemisphereLight){let L=t.get(R);L.skyColor.copy(R.color).multiplyScalar(O),L.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[p]=L,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=w,n.version=Dg++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Cu(i){let t=new Ng(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cu(i),t.set(s,[a])):r>=o.length?(a=new Cu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new ps,s=new kt,r=new kt,o=new oe,a=new gs({depthPacking:ma}),l=new uo,c={},u=e.maxTextureSize,h={[Wn]:He,[He]:Wn,[Ie]:Ie},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Fe;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let p=this.type;this.render=function(A,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=p!==In&&this.type===In,H=p===In&&this.type!==In;for(let W=0,L=A.length;W<L;W++){let q=A[W],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||O===!0||H===!0){let ht=this.type!==In?{minFilter:Ze,magFilter:Ze}:{};k.map!==null&&k.map.dispose(),k.map=new Cn(s.x,s.y,ht),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let tt=k.getViewportCount();for(let ht=0;ht<tt;ht++){let Rt=k.getViewport(ht);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),F.viewport(o),k.updateMatrices(q,ht),n=k.getFrustum(),x(w,P,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===In&&S(k,P),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,R)};function S(A,w){let P=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,P,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,P,f,_,null)}function y(A,w,P,M){let v=null,R=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)v=R;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=v.uuid,O=w.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let W=H[O];W===void 0&&(W=v.clone(),H[O]=W,w.addEventListener("dispose",T)),v=W}if(v.visible=w.visible,v.wireframe=w.wireframe,M===In?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=P}return v}function x(A,w,P,M,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===In)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let O=t.update(A),H=A.material;if(Array.isArray(H)){let W=O.groups;for(let L=0,q=W.length;L<q;L++){let k=W[L],j=H[k.materialIndex];if(j&&j.visible){let tt=y(A,j,M,v);A.onBeforeShadow(i,A,w,P,O,tt,k),i.renderBufferDirect(P,null,O,tt,A,k),A.onAfterShadow(i,A,w,P,O,tt,k)}}}else if(H.visible){let W=y(A,H,M,v);A.onBeforeShadow(i,A,w,P,O,W,null),i.renderBufferDirect(P,null,O,W,A,null),A.onAfterShadow(i,A,w,P,O,W,null)}}let F=A.children;for(let O=0,H=F.length;O<H;O++)x(F[O],w,P,M,v)}function T(A){A.target.removeEventListener("dispose",T);for(let P in c){let M=c[P],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var kg={[Eo]:To,[wo]:Ro,[Ao]:Io,[Ti]:Co,[To]:Eo,[Ro]:wo,[Io]:Ao,[Co]:Ti};function Vg(i,t){function e(){let N=!1,st=new oe,ct=null,yt=new oe(0,0,0,0);return{setMask:function(et){ct!==et&&!N&&(i.colorMask(et,et,et,et),ct=et)},setLocked:function(et){N=et},setClear:function(et,K,Mt,Ht,de){de===!0&&(et*=Ht,K*=Ht,Mt*=Ht),st.set(et,K,Mt,Ht),yt.equals(st)===!1&&(i.clearColor(et,K,Mt,Ht),yt.copy(st))},reset:function(){N=!1,ct=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,st=!1,ct=null,yt=null,et=null;return{setReversed:function(K){if(st!==K){let Mt=t.get("EXT_clip_control");K?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),st=K;let Ht=et;et=null,this.setClear(Ht)}},getReversed:function(){return st},setTest:function(K){K?U(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(K){ct!==K&&!N&&(i.depthMask(K),ct=K)},setFunc:function(K){if(st&&(K=kg[K]),yt!==K){switch(K){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=K}},setLocked:function(K){N=K},setClear:function(K){et!==K&&(st&&(K=1-K),i.clearDepth(K),et=K)},reset:function(){N=!1,ct=null,yt=null,et=null,st=!1}}}function s(){let N=!1,st=null,ct=null,yt=null,et=null,K=null,Mt=null,Ht=null,de=null;return{setTest:function(re){N||(re?U(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(re){st!==re&&!N&&(i.stencilMask(re),st=re)},setFunc:function(re,Fn,wn){(ct!==re||yt!==Fn||et!==wn)&&(i.stencilFunc(re,Fn,wn),ct=re,yt=Fn,et=wn)},setOp:function(re,Fn,wn){(K!==re||Mt!==Fn||Ht!==wn)&&(i.stencilOp(re,Fn,wn),K=re,Mt=Fn,Ht=wn)},setLocked:function(re){N=re},setClear:function(re){de!==re&&(i.clearStencil(re),de=re)},reset:function(){N=!1,st=null,ct=null,yt=null,et=null,K=null,Mt=null,Ht=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,x=null,T=null,A=null,w=new Ft(0,0,0),P=0,M=!1,v=null,R=null,F=null,O=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=q>=2);let j=null,tt={},ht=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),St=new oe().fromArray(ht),jt=new oe().fromArray(Rt);function At(N,st,ct,yt){let et=new Uint8Array(4),K=i.createTexture();i.bindTexture(N,K),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<ct;Mt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(st+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return K}let Z={};Z[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Ti),Lt(!1),gt(Cc),U(i.CULL_FACE),Kt(qn);function U(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Y(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ot(N,st){return h[N]!==st?(i.bindFramebuffer(N,st),h[N]=st,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=st),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=st),!0):!1}function pt(N,st){let ct=f,yt=!1;if(N){ct=d.get(st),ct===void 0&&(ct=[],d.set(st,ct));let et=N.textures;if(ct.length!==et.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Mt=et.length;K<Mt;K++)ct[K]=i.COLOR_ATTACHMENT0+K;ct.length=et.length,yt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ct)}function Ct(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Jt={[ri]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};Jt[xh]=i.MIN,Jt[_h]=i.MAX;let C={[yh]:i.ZERO,[vh]:i.ONE,[Mh]:i.SRC_COLOR,[Qr]:i.SRC_ALPHA,[Ah]:i.SRC_ALPHA_SATURATE,[Th]:i.DST_COLOR,[bh]:i.DST_ALPHA,[Sh]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ch]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(N,st,ct,yt,et,K,Mt,Ht,de,re){if(N===qn){_===!0&&(Y(i.BLEND),_=!1);return}if(_===!1&&(U(i.BLEND),_=!0),N!==ph){if(N!==m||re!==M){if((p!==ri||x!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,x=ri),re)switch(N){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,y=null,T=null,A=null,w.set(0,0,0),P=0,m=N,M=re}return}et=et||st,K=K||ct,Mt=Mt||yt,(st!==p||et!==x)&&(i.blendEquationSeparate(Jt[st],Jt[et]),p=st,x=et),(ct!==S||yt!==y||K!==T||Mt!==A)&&(i.blendFuncSeparate(C[ct],C[yt],C[K],C[Mt]),S=ct,y=yt,T=K,A=Mt),(Ht.equals(w)===!1||de!==P)&&(i.blendColor(Ht.r,Ht.g,Ht.b,de),w.copy(Ht),P=de),m=N,M=!1}function It(N,st){N.side===Ie?Y(i.CULL_FACE):U(i.CULL_FACE);let ct=N.side===He;st&&(ct=!ct),Lt(ct),N.blending===Ei&&N.transparent===!1?Kt(qn):Kt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let yt=N.stencilWrite;a.setTest(yt),yt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),xt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function gt(N){N!==uh?(U(i.CULL_FACE),N!==R&&(N===Cc?i.cullFace(i.BACK):N===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),R=N}function ce(N){N!==F&&(L&&i.lineWidth(N),F=N)}function xt(N,st,ct){N?(U(i.POLYGON_OFFSET_FILL),(O!==st||H!==ct)&&(i.polygonOffset(st,ct),O=st,H=ct)):Y(i.POLYGON_OFFSET_FILL)}function zt(N){N?U(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function be(N){N===void 0&&(N=i.TEXTURE0+W-1),j!==N&&(i.activeTexture(N),j=N)}function ne(N,st,ct){ct===void 0&&(j===null?ct=i.TEXTURE0+W-1:ct=j);let yt=tt[ct];yt===void 0&&(yt={type:void 0,texture:void 0},tt[ct]=yt),(yt.type!==N||yt.texture!==st)&&(j!==ct&&(i.activeTexture(ct),j=ct),i.bindTexture(N,st||Z[N]),yt.type=N,yt.texture=st)}function I(){let N=tt[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){St.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),St.copy(N))}function Ot(N){jt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),jt.copy(N))}function wt(N,st){let ct=c.get(st);ct===void 0&&(ct=new WeakMap,c.set(st,ct));let yt=ct.get(N);yt===void 0&&(yt=i.getUniformBlockIndex(st,N.name),ct.set(N,yt))}function ut(N,st){let yt=c.get(st).get(N);l.get(st)!==yt&&(i.uniformBlockBinding(st,yt,N.__bindingPointIndex),l.set(st,yt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,tt={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,x=null,T=null,A=null,w=new Ft(0,0,0),P=0,M=!1,v=null,R=null,F=null,O=null,H=null,St.set(0,0,i.canvas.width,i.canvas.height),jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:Y,bindFramebuffer:ot,drawBuffers:pt,useProgram:Ct,setBlending:Kt,setMaterial:It,setFlipSided:Lt,setCullFace:gt,setLineWidth:ce,setPolygonOffset:xt,setScissorTest:zt,activeTexture:be,bindTexture:ne,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:V,texImage2D:Tt,texImage3D:it,updateUBOMapping:wt,uniformBlockBinding:ut,texStorage2D:rt,texStorage3D:Et,texSubImage2D:J,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:bt,scissor:ft,viewport:Ot,reset:Xt}}function Hg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return f?new OffscreenCanvas(I,b):Vs("canvas")}function _(I,b,V){let J=1,Q=ne(I);if((Q.width>V||Q.height>V)&&(J=V/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(J*Q.width),bt=Math.floor(J*Q.height);h===void 0&&(h=g($,bt));let rt=b?g($,bt):h;return rt.width=$,rt.height=bt,rt.getContext("2d").drawImage(I,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+bt+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,V,J,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=b;if(b===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),b===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),b===i.RGBA){let bt=Q?zs:te.getTransfer(J);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=bt===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(I,b){let V;return I?b===null||b===ui||b===ys?V=i.DEPTH24_STENCIL8:b===En?V=i.DEPTH32F_STENCIL8:b===xs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===ys?V=i.DEPTH_COMPONENT24:b===En?V=i.DEPTH_COMPONENT32F:b===xs&&(V=i.DEPTH_COMPONENT16),V}function T(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ze&&I.minFilter!==ke?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function A(I){let b=I.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&u.delete(b)}function w(I){let b=I.target;b.removeEventListener("dispose",w),v(b)}function P(I){let b=n.get(I);if(b.__webglInit===void 0)return;let V=I.source,J=d.get(V);if(J){let Q=J[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(I),Object.keys(J).length===0&&d.delete(V)}n.remove(I)}function M(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let V=I.source,J=d.get(V);delete J[b.__cacheKey],o.memory.textures--}function v(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let Q=0;Q<b.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=I.textures;for(let J=0,Q=V.length;J<Q;J++){let $=n.get(V[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(I)}let R=0;function F(){R=0}function O(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function H(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function W(I,b){let V=n.get(I);if(I.isVideoTexture&&zt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,I,b);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function L(I,b){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function q(I,b){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function k(I,b){let V=n.get(I);if(I.version>0&&V.__version!==I.version){U(V,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let j={[to]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},tt={[Ze]:i.NEAREST,[Vh]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},ht={[Wh]:i.NEVER,[Jh]:i.ALWAYS,[Xh]:i.LESS,[Hc]:i.LEQUAL,[qh]:i.EQUAL,[$h]:i.GEQUAL,[Yh]:i.GREATER,[Zh]:i.NOTEQUAL};function Rt(I,b){if(b.type===En&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ke||b.magFilter===Do||b.magFilter===cr||b.magFilter===mn||b.minFilter===ke||b.minFilter===Do||b.minFilter===cr||b.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tt[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tt[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==cr&&b.minFilter!==mn||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function St(I,b){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",A));let J=b.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let $=H(b);if($!==I.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[$].usedTimes++;let bt=Q[I.__cacheKey];bt!==void 0&&(Q[I.__cacheKey].usedTimes--,bt.usedTimes===0&&M(b)),I.__cacheKey=$,I.__webglTexture=Q[$].texture}return V}function jt(I,b,V){return Math.floor(Math.floor(I/V)/b)}function At(I,b,V,J){let $=I.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,J,b.data);else{$.sort((it,ft)=>it.start-ft.start);let bt=0;for(let it=1;it<$.length;it++){let ft=$[bt],Ot=$[it],wt=ft.start+ft.count,ut=jt(Ot.start,b.width,4),Xt=jt(ft.start,b.width,4);Ot.start<=wt+1&&ut===Xt&&jt(Ot.start+Ot.count-1,b.width,4)===ut?ft.count=Math.max(ft.count,Ot.start+Ot.count-ft.start):(++bt,$[bt]=Ot)}$.length=bt+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let it=0,ft=$.length;it<ft;it++){let Ot=$[it],wt=Math.floor(Ot.start/4),ut=Math.ceil(Ot.count/4),Xt=wt%b.width,N=Math.floor(wt/b.width),st=ut,ct=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Xt,N,st,ct,V,J,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Z(I,b,V){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let Q=St(I,b),$=b.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+V);let bt=n.get($);if($.version!==bt.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let rt=te.getPrimaries(te.workingColorSpace),Et=b.colorSpace===Tn?null:te.getPrimaries(b.colorSpace),Tt=b.colorSpace===Tn||rt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let it=_(b.image,!1,s.maxTextureSize);it=be(b,it);let ft=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),wt=y(b.internalFormat,ft,Ot,b.colorSpace,b.isVideoTexture);Rt(J,b);let ut,Xt=b.mipmaps,N=b.isVideoTexture!==!0,st=bt.__version===void 0||Q===!0,ct=$.dataReady,yt=T(b,it);if(b.isDepthTexture)wt=x(b.format===vs,b.type),st&&(N?e.texStorage2D(i.TEXTURE_2D,1,wt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,wt,it.width,it.height,0,ft,Ot,null));else if(b.isDataTexture)if(Xt.length>0){N&&st&&e.texStorage2D(i.TEXTURE_2D,yt,wt,Xt[0].width,Xt[0].height);for(let et=0,K=Xt.length;et<K;et++)ut=Xt[et],N?ct&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,ft,Ot,ut.data):e.texImage2D(i.TEXTURE_2D,et,wt,ut.width,ut.height,0,ft,Ot,ut.data);b.generateMipmaps=!1}else N?(st&&e.texStorage2D(i.TEXTURE_2D,yt,wt,it.width,it.height),ct&&At(b,it,ft,Ot)):e.texImage2D(i.TEXTURE_2D,0,wt,it.width,it.height,0,ft,Ot,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,wt,Xt[0].width,Xt[0].height,it.depth);for(let et=0,K=Xt.length;et<K;et++)if(ut=Xt[et],b.format!==gn)if(ft!==null)if(N){if(ct)if(b.layerUpdates.size>0){let Mt=$c(ut.width,ut.height,b.format,b.type);for(let Ht of b.layerUpdates){let de=ut.data.subarray(Ht*Mt/ut.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ht,ut.width,ut.height,1,ft,de)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,it.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,wt,ut.width,ut.height,it.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ut.width,ut.height,it.depth,ft,Ot,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,wt,ut.width,ut.height,it.depth,0,ft,Ot,ut.data)}else{N&&st&&e.texStorage2D(i.TEXTURE_2D,yt,wt,Xt[0].width,Xt[0].height);for(let et=0,K=Xt.length;et<K;et++)ut=Xt[et],b.format!==gn?ft!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,et,wt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ct&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ut.width,ut.height,ft,Ot,ut.data):e.texImage2D(i.TEXTURE_2D,et,wt,ut.width,ut.height,0,ft,Ot,ut.data)}else if(b.isDataArrayTexture)if(N){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,wt,it.width,it.height,it.depth),ct)if(b.layerUpdates.size>0){let et=$c(it.width,it.height,b.format,b.type);for(let K of b.layerUpdates){let Mt=it.data.subarray(K*et/it.data.BYTES_PER_ELEMENT,(K+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ft,Ot,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Ot,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,wt,it.width,it.height,it.depth,0,ft,Ot,it.data);else if(b.isData3DTexture)N?(st&&e.texStorage3D(i.TEXTURE_3D,yt,wt,it.width,it.height,it.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Ot,it.data)):e.texImage3D(i.TEXTURE_3D,0,wt,it.width,it.height,it.depth,0,ft,Ot,it.data);else if(b.isFramebufferTexture){if(st)if(N)e.texStorage2D(i.TEXTURE_2D,yt,wt,it.width,it.height);else{let et=it.width,K=it.height;for(let Mt=0;Mt<yt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,wt,et,K,0,ft,Ot,null),et>>=1,K>>=1}}else if(Xt.length>0){if(N&&st){let et=ne(Xt[0]);e.texStorage2D(i.TEXTURE_2D,yt,wt,et.width,et.height)}for(let et=0,K=Xt.length;et<K;et++)ut=Xt[et],N?ct&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,ft,Ot,ut):e.texImage2D(i.TEXTURE_2D,et,wt,ft,Ot,ut);b.generateMipmaps=!1}else if(N){if(st){let et=ne(it);e.texStorage2D(i.TEXTURE_2D,yt,wt,et.width,et.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ot,it)}else e.texImage2D(i.TEXTURE_2D,0,wt,ft,Ot,it);m(b)&&p(J),bt.__version=$.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function U(I,b,V){if(b.image.length!==6)return;let J=St(I,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let $=n.get(Q);if(Q.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let bt=te.getPrimaries(te.workingColorSpace),rt=b.colorSpace===Tn?null:te.getPrimaries(b.colorSpace),Et=b.colorSpace===Tn||bt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!Tt&&!it?ft[K]=_(b.image[K],!0,s.maxCubemapSize):ft[K]=it?b.image[K].image:b.image[K],ft[K]=be(b,ft[K]);let Ot=ft[0],wt=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),Xt=y(b.internalFormat,wt,ut,b.colorSpace),N=b.isVideoTexture!==!0,st=$.__version===void 0||J===!0,ct=Q.dataReady,yt=T(b,Ot);Rt(i.TEXTURE_CUBE_MAP,b);let et;if(Tt){N&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Xt,Ot.width,Ot.height);for(let K=0;K<6;K++){et=ft[K].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let Ht=et[Mt];b.format!==gn?wt!==null?N?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ht.width,Ht.height,wt,Ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Xt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,0,0,Ht.width,Ht.height,wt,ut,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt,Xt,Ht.width,Ht.height,0,wt,ut,Ht.data)}}}else{if(et=b.mipmaps,N&&st){et.length>0&&yt++;let K=ne(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Xt,K.width,K.height)}for(let K=0;K<6;K++)if(it){N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,wt,ut,ft[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,ft[K].width,ft[K].height,0,wt,ut,ft[K].data);for(let Mt=0;Mt<et.length;Mt++){let de=et[Mt].image[K].image;N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,de.width,de.height,wt,ut,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Xt,de.width,de.height,0,wt,ut,de.data)}}else{N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ut,ft[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Xt,wt,ut,ft[K]);for(let Mt=0;Mt<et.length;Mt++){let Ht=et[Mt];N?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,0,0,wt,ut,Ht.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Mt+1,Xt,wt,ut,Ht.image[K])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),$.__version=Q.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Y(I,b,V,J,Q,$){let bt=r.convert(V.format,V.colorSpace),rt=r.convert(V.type),Et=y(V.internalFormat,bt,rt,V.colorSpace),Tt=n.get(b),it=n.get(V);if(it.__renderTarget=b,!Tt.__hasExternalTextures){let ft=Math.max(1,b.width>>$),Ot=Math.max(1,b.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,Et,ft,Ot,b.depth,0,bt,rt,null):e.texImage2D(Q,$,Et,ft,Ot,0,bt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,it.__webglTexture,0,ce(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,it.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(I,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let J=b.depthTexture,Q=J&&J.isDepthTexture?J.type:null,$=x(b.stencilBuffer,Q),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=ce(b);xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,$,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,I)}else{let J=b.textures;for(let Q=0;Q<J.length;Q++){let $=J[Q],bt=r.convert($.format,$.colorSpace),rt=r.convert($.type),Et=y($.internalFormat,bt,rt,$.colorSpace),Tt=ce(b);V&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Et,b.width,b.height):xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let Q=J.__webglTexture,$=ce(b);if(b.depthTexture.format===cs)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(b.depthTexture.format===vs)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ct(I){let b=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=J}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let J=I.texture.mipmaps;J&&J.length>0?pt(b.__webglFramebuffer[0],I):pt(b.__webglFramebuffer,I)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[J],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else{let J=I.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(I,b,V){let J=n.get(I);b!==void 0&&Y(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ct(I)}function C(I){let b=I.texture,V=n.get(I),J=n.get(b);I.addEventListener("dispose",w);let Q=I.textures,$=I.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[rt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)V.__webglFramebuffer[rt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(bt)for(let rt=0,Et=Q.length;rt<Et;rt++){let Tt=n.get(Q[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let Et=Q[rt];V.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);let Tt=r.convert(Et.format,Et.colorSpace),it=r.convert(Et.type),ft=y(Et.internalFormat,Tt,it,Et.colorSpace,I.isXRRenderTarget===!0),Ot=ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ft,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)Y(V.__webglFramebuffer[rt][Et],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et);else Y(V.__webglFramebuffer[rt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let rt=0,Et=Q.length;rt<Et;rt++){let Tt=Q[rt],it=n.get(Tt),ft=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),Rt(ft,Tt),Y(V.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+rt,ft,0),m(Tt)&&p(ft)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,J.__webglTexture),Rt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)Y(V.__webglFramebuffer[Et],I,b,i.COLOR_ATTACHMENT0,rt,Et);else Y(V.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,rt,0);m(b)&&p(rt),e.unbindTexture()}I.depthBuffer&&Ct(I)}function Kt(I){let b=I.textures;for(let V=0,J=b.length;V<J;V++){let Q=b[V];if(m(Q)){let $=S(I),bt=n.get(Q).__webglTexture;e.bindTexture($,bt),p($),e.unbindTexture()}}}let It=[],Lt=[];function gt(I){if(I.samples>0){if(xt(I)===!1){let b=I.textures,V=I.width,J=I.height,Q=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(I),rt=b.length>1;if(rt)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let Et=I.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let it=n.get(b[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,Q,i.NEAREST),l===!0&&(It.length=0,Lt.length=0,It.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(It.push($),Lt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let it=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function xt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function zt(I){let b=o.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function be(I,b){let V=I.colorSpace,J=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==wi&&V!==Tn&&(te.getTransfer(V)===le?(J!==gn||Q!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Jt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=xt}function Gg(i,t){function e(n,s=Tn){let r,o=te.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===_s)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===gn)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===kc)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===lr||n===hr||n===ur||n===dr)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===$o||n===Jo||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ta)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ea)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===aa)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===la||n===ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===da||n===fa||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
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

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new cl,p={},S=e.getContextAttributes(),y=null,x=null,T=[],A=[],w=new kt,P=null,M=new Ue;M.viewport=new oe;let v=new Ue;v.viewport=new oe;let R=[M,v],F=new bo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let U=T[Z];return U===void 0&&(U=new ds,T[Z]=U),U.getTargetRaySpace()},this.getControllerGrip=function(Z){let U=T[Z];return U===void 0&&(U=new ds,T[Z]=U),U.getGripSpace()},this.getHand=function(Z){let U=T[Z];return U===void 0&&(U=new ds,T[Z]=U),U.getHandSpace()};function W(Z){let U=A.indexOf(Z.inputSource);if(U===-1)return;let Y=T[U];Y!==void 0&&(Y.update(Z.inputSource,Z.frame,c||o),Y.dispatchEvent({type:Z.type,data:Z.inputSource}))}function L(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<T.length;Z++){let U=A[Z];U!==null&&(A[Z]=null,T[Z].disconnect(U))}O=null,H=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(y),f=null,d=null,h=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",L),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,ot=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=S.stencil?vs:cs,ot=S.stencil?ys:ui);let Ct={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Cn(d.textureWidth,d.textureHeight,{format:gn,type:bn,depthTexture:new $s(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Cn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Z){for(let U=0;U<Z.removed.length;U++){let Y=Z.removed[U],ot=A.indexOf(Y);ot>=0&&(A[ot]=null,T[ot].disconnect(Y))}for(let U=0;U<Z.added.length;U++){let Y=Z.added[U],ot=A.indexOf(Y);if(ot===-1){for(let Ct=0;Ct<T.length;Ct++)if(Ct>=A.length){A.push(Y),ot=Ct;break}else if(A[Ct]===null){A[Ct]=Y,ot=Ct;break}if(ot===-1)break}let pt=T[ot];pt&&pt.connect(Y)}}let k=new D,j=new D;function tt(Z,U,Y){k.setFromMatrixPosition(U.matrixWorld),j.setFromMatrixPosition(Y.matrixWorld);let ot=k.distanceTo(j),pt=U.projectionMatrix.elements,Ct=Y.projectionMatrix.elements,Jt=pt[14]/(pt[10]-1),C=pt[14]/(pt[10]+1),Kt=(pt[9]+1)/pt[5],It=(pt[9]-1)/pt[5],Lt=(pt[8]-1)/pt[0],gt=(Ct[8]+1)/Ct[0],ce=Jt*Lt,xt=Jt*gt,zt=ot/(-Lt+gt),be=zt*-Lt;if(U.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(be),Z.translateZ(zt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),pt[10]===-1)Z.projectionMatrix.copy(U.projectionMatrix),Z.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{let ne=Jt+zt,I=C+zt,b=ce-be,V=xt+(ot-be),J=Kt*C/I*ne,Q=It*C/I*ne;Z.projectionMatrix.makePerspective(b,V,J,Q,ne,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ht(Z,U){U===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(U.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let U=Z.near,Y=Z.far;m.texture!==null&&(m.depthNear>0&&(U=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),F.near=v.near=M.near=U,F.far=v.far=M.far=Y,(O!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,H=F.far),F.layers.mask=Z.layers.mask|6,M.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let ot=Z.parent,pt=F.cameras;ht(F,ot);for(let Ct=0;Ct<pt.length;Ct++)ht(pt[Ct],ot);pt.length===2?tt(F,M,v):F.projectionMatrix.copy(M.projectionMatrix),Rt(Z,F,ot)};function Rt(Z,U,Y){Y===null?Z.matrix.copy(U.matrixWorld):(Z.matrix.copy(Y.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(U.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(U.projectionMatrix),Z.projectionMatrixInverse.copy(U.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=io*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let St=null;function jt(Z,U){if(u=U.getViewerPose(c||o),g=U,u!==null){let Y=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;Y.length!==F.cameras.length&&(F.cameras.length=0,ot=!0);for(let C=0;C<Y.length;C++){let Kt=Y[C],It=null;if(f!==null)It=f.getViewport(Kt);else{let gt=h.getViewSubImage(d,Kt);It=gt.viewport,C===0&&(t.setRenderTargetTextures(x,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(x))}let Lt=R[C];Lt===void 0&&(Lt=new Ue,Lt.layers.enable(C),Lt.viewport=new oe,R[C]=Lt),Lt.matrix.fromArray(Kt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Kt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(It.x,It.y,It.width,It.height),C===0&&(F.matrix.copy(Lt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ot===!0&&F.cameras.push(Lt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let C=h.getDepthInformation(Y[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let C=0;C<Y.length;C++){let Kt=Y[C].camera;if(Kt){let It=p[Kt];It||(It=new Js,p[Kt]=It);let Lt=h.getCameraImage(Kt);It.sourceTexture=Lt}}}}for(let Y=0;Y<T.length;Y++){let ot=A[Y],pt=T[Y];ot!==null&&pt!==void 0&&pt.update(ot,U,c||o)}St&&St(Z,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}let At=new Ru;At.setAnimationLoop(jt),this.setAnimationLoop=function(Z){St=Z},this.dispose=function(){}}},Bi=new on,qg=new Gt;function Yg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,x=S.envMapRotation;y&&(m.envMap.value=y,Bi.copy(x),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Bi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let x=y.program;n.uniformBlockBinding(S,x)}function c(S,y){let x=s[S.id];x===void 0&&(g(S),x=u(S),s[S.id]=x,S.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(S,T);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function u(S){let y=h();S.__bindingPointIndex=y;let x=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],x=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,w=x.length;A<w;A++){let P=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,v=P.length;M<v;M++){let R=P[M];if(f(R,A,M,T)===!0){let F=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],H=0;for(let W=0;W<O.length;W++){let L=O[W],q=_(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,F+H,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,x,T){let A=S.value,w=y+"_"+x;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{let P=T[w];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[w]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(S){let y=S.uniforms,x=0,T=16;for(let w=0,P=y.length;w<P;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,R=M.length;v<R;v++){let F=M[v],O=Array.isArray(F.value)?F.value:[F.value];for(let H=0,W=O.length;H<W;H++){let L=O[H],q=_(L),k=x%T,j=k%q.boundary,tt=k+j;x+=j,tt!==0&&T-tt<q.storage&&(x+=T-tt),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=q.storage}}}let A=x%T;return A>0&&(x+=T-A),S.__size=x,S.__cache={},this}function _(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var va=class{constructor(t={}){let{canvas:e=Kh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=ze;let A=0,w=0,P=null,M=-1,v=null,R=new oe,F=new oe,O=null,H=new Ft(0),W=0,L=e.width,q=e.height,k=1,j=null,tt=null,ht=new oe(0,0,L,q),Rt=new oe(0,0,L,q),St=!1,jt=new ps,At=!1,Z=!1,U=new Gt,Y=new D,ot=new oe,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function Jt(){return P===null?k:1}let C=n;function Kt(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",et,!1),C===null){let B="webgl2";if(C=Kt(B,E),C===null)throw Kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let It,Lt,gt,ce,xt,zt,be,ne,I,b,V,J,Q,$,bt,rt,Et,Tt,it,ft,Ot,wt,ut,Xt;function N(){It=new d0(C),It.init(),wt=new Gg(C,It),Lt=new r0(C,It,t,wt),gt=new Vg(C,It),Lt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),ce=new m0(C),xt=new Cg,zt=new Hg(C,It,gt,xt,Lt,wt,ce),be=new a0(x),ne=new u0(x),I=new Mf(C),ut=new i0(C,I),b=new f0(C,I,ce,ut),V=new x0(C,b,I,ce),it=new g0(C,Lt,zt),rt=new o0(xt),J=new Ag(x,be,ne,It,Lt,ut,rt),Q=new Yg(x,xt),$=new Ig,bt=new Fg(It),Tt=new n0(x,be,ne,gt,V,f,l),Et=new zg(x,V,Lt),Xt=new Zg(C,ce,Lt,gt),ft=new s0(C,It,ce),Ot=new p0(C,It,ce),ce.programs=J.programs,x.capabilities=Lt,x.extensions=It,x.properties=xt,x.renderLists=$,x.shadowMap=Et,x.state=gt,x.info=ce}N();let st=new ll(x,C);this.xr=st,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=It.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=It.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(L,q,!1))},this.getSize=function(E){return E.set(L,q)},this.setSize=function(E,B,G=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=E,q=B,e.width=Math.floor(E*k),e.height=Math.floor(B*k),G===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(L*k,q*k).floor()},this.setDrawingBufferSize=function(E,B,G){L=E,q=B,k=G,e.width=Math.floor(E*G),e.height=Math.floor(B*G),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ht)},this.setViewport=function(E,B,G,X){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,B,G,X),gt.viewport(R.copy(ht).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Rt)},this.setScissor=function(E,B,G,X){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,B,G,X),gt.scissor(F.copy(Rt).multiplyScalar(k).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(E){gt.setScissorTest(St=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,G=!0){let X=0;if(E){let z=!1;if(P!==null){let nt=P.texture.format;z=nt===ko||nt===zo||nt===Bo}if(z){let nt=P.texture.type,dt=nt===bn||nt===ui||nt===xs||nt===ys||nt===No||nt===Fo,vt=Tt.getClearColor(),_t=Tt.getClearAlpha(),Nt=vt.r,Bt=vt.g,Pt=vt.b;dt?(g[0]=Nt,g[1]=Bt,g[2]=Pt,g[3]=_t,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Nt,_[1]=Bt,_[2]=Pt,_[3]=_t,C.clearBufferiv(C.COLOR,0,_))}else X|=C.COLOR_BUFFER_BIT}B&&(X|=C.DEPTH_BUFFER_BIT),G&&(X|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Tt.dispose(),$.dispose(),bt.dispose(),xt.dispose(),be.dispose(),ne.dispose(),V.dispose(),ut.dispose(),Xt.dispose(),J.dispose(),st.dispose(),st.removeEventListener("sessionstart",wn),st.removeEventListener("sessionend",Nl),xi.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ce.autoReset,B=Et.enabled,G=Et.autoUpdate,X=Et.needsUpdate,z=Et.type;N(),ce.autoReset=E,Et.enabled=B,Et.autoUpdate=G,Et.needsUpdate=X,Et.type=z}function et(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){let B=E.target;B.removeEventListener("dispose",K),Mt(B)}function Mt(E){Ht(E),xt.remove(E)}function Ht(E){let B=xt.get(E).programs;B!==void 0&&(B.forEach(function(G){J.releaseProgram(G)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,G,X,z,nt){B===null&&(B=pt);let dt=z.isMesh&&z.matrixWorld.determinant()<0,vt=xd(E,B,G,X,z);gt.setMaterial(X,dt);let _t=G.index,Nt=1;if(X.wireframe===!0){if(_t=b.getWireframeAttribute(G),_t===void 0)return;Nt=2}let Bt=G.drawRange,Pt=G.attributes.position,Zt=Bt.start*Nt,he=(Bt.start+Bt.count)*Nt;nt!==null&&(Zt=Math.max(Zt,nt.start*Nt),he=Math.min(he,(nt.start+nt.count)*Nt)),_t!==null?(Zt=Math.max(Zt,0),he=Math.min(he,_t.count)):Pt!=null&&(Zt=Math.max(Zt,0),he=Math.min(he,Pt.count));let Ee=he-Zt;if(Ee<0||Ee===1/0)return;ut.setup(z,X,vt,G,_t);let pe,ue=ft;if(_t!==null&&(pe=I.get(_t),ue=Ot,ue.setIndex(pe)),z.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*Jt()),ue.setMode(C.LINES)):ue.setMode(C.TRIANGLES);else if(z.isLine){let Dt=X.linewidth;Dt===void 0&&(Dt=1),gt.setLineWidth(Dt*Jt()),z.isLineSegments?ue.setMode(C.LINES):z.isLineLoop?ue.setMode(C.LINE_LOOP):ue.setMode(C.LINE_STRIP)}else z.isPoints?ue.setMode(C.POINTS):z.isSprite&&ue.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(It.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Dt=z._multiDrawStarts,_e=z._multiDrawCounts,ie=z._multiDrawCount,je=_t?I.get(_t).bytesPerElement:1,Yi=xt.get(X).currentProgram.getUniforms();for(let tn=0;tn<ie;tn++)Yi.setValue(C,"_gl_DrawID",tn),ue.render(Dt[tn]/je,_e[tn])}else if(z.isInstancedMesh)ue.renderInstances(Zt,Ee,z.count);else if(G.isInstancedBufferGeometry){let Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,_e=Math.min(G.instanceCount,Dt);ue.renderInstances(Zt,Ee,_e)}else ue.render(Zt,Ee)};function de(E,B,G){E.transparent===!0&&E.side===Ie&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,Cr(E,B,G),E.side=Wn,E.needsUpdate=!0,Cr(E,B,G),E.side=Ie):Cr(E,B,G)}this.compile=function(E,B,G=null){G===null&&(G=E),p=bt.get(G),p.init(B),y.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let nt=z.material;if(nt)if(Array.isArray(nt))for(let dt=0;dt<nt.length;dt++){let vt=nt[dt];de(vt,G,z),X.add(vt)}else de(nt,G,z),X.add(nt)}),p=y.pop(),X},this.compileAsync=function(E,B,G=null){let X=this.compile(E,B,G);return new Promise(z=>{function nt(){if(X.forEach(function(dt){xt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){z(E);return}setTimeout(nt,10)}It.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let re=null;function Fn(E){re&&re(E)}function wn(){xi.stop()}function Nl(){xi.start()}let xi=new Ru;xi.setAnimationLoop(Fn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(E){re=E,st.setAnimationLoop(E),E===null?xi.stop():xi.start()},st.addEventListener("sessionstart",wn),st.addEventListener("sessionend",Nl),this.render=function(E,B){/*__cantus3d__*/if(typeof window!=="undefined"&&window.__cantus3dMount)window.__cantus3dMount(E,B,this);if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,P),p=bt.get(E,y.length),p.init(B),y.push(p),U.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),jt.setFromProjectionMatrix(U,Mn,B.reversedDepth),Z=this.localClippingEnabled,At=rt.init(this.clippingPlanes,Z),m=$.get(E,S.length),m.init(),S.push(m),st.enabled===!0&&st.isPresenting===!0){let nt=x.xr.getDepthSensingMesh();nt!==null&&Ha(nt,B,-1/0,x.sortObjects)}Ha(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(j,tt),Ct=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ct&&Tt.addToRenderList(m,E),this.info.render.frame++,At===!0&&rt.beginShadows();let G=p.state.shadowsArray;Et.render(G,E,B),At===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let nt=B.cameras;if(z.length>0)for(let dt=0,vt=nt.length;dt<vt;dt++){let _t=nt[dt];Ol(X,z,E,_t)}Ct&&Tt.render(E);for(let dt=0,vt=nt.length;dt<vt;dt++){let _t=nt[dt];Fl(m,E,_t,_t.viewport)}}else z.length>0&&Ol(X,z,E,B),Ct&&Tt.render(E),Fl(m,E,B);P!==null&&w===0&&(zt.updateMultisampleRenderTarget(P),zt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,B),ut.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],At===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ha(E,B,G,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||jt.intersectsSprite(E)){X&&ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(U);let dt=V.update(E),vt=E.material;vt.visible&&m.push(E,dt,vt,G,ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||jt.intersectsObject(E))){let dt=V.update(E),vt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ot.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),ot.copy(dt.boundingSphere.center)),ot.applyMatrix4(E.matrixWorld).applyMatrix4(U)),Array.isArray(vt)){let _t=dt.groups;for(let Nt=0,Bt=_t.length;Nt<Bt;Nt++){let Pt=_t[Nt],Zt=vt[Pt.materialIndex];Zt&&Zt.visible&&m.push(E,dt,Zt,G,ot.z,Pt)}}else vt.visible&&m.push(E,dt,vt,G,ot.z,null)}}let nt=E.children;for(let dt=0,vt=nt.length;dt<vt;dt++)Ha(nt[dt],B,G,X)}function Fl(E,B,G,X){let z=E.opaque,nt=E.transmissive,dt=E.transparent;p.setupLightsView(G),At===!0&&rt.setGlobalState(x.clippingPlanes,G),X&&gt.viewport(R.copy(X)),z.length>0&&Ar(z,B,G),nt.length>0&&Ar(nt,B,G),dt.length>0&&Ar(dt,B,G),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Ol(E,B,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Cn(1,1,{generateMipmaps:!0,type:It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float")?_s:bn,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let nt=p.state.transmissionRenderTarget[X.id],dt=X.viewport||R;nt.setSize(dt.z*x.transmissionResolutionScale,dt.w*x.transmissionResolutionScale);let vt=x.getRenderTarget(),_t=x.getActiveCubeFace(),Nt=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(H),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Ct&&Tt.render(G);let Bt=x.toneMapping;x.toneMapping=Sn;let Pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),At===!0&&rt.setGlobalState(x.clippingPlanes,X),Ar(E,G,X),zt.updateMultisampleRenderTarget(nt),zt.updateRenderTargetMipmap(nt),It.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let he=0,Ee=B.length;he<Ee;he++){let pe=B[he],ue=pe.object,Dt=pe.geometry,_e=pe.material,ie=pe.group;if(_e.side===Ie&&ue.layers.test(X.layers)){let je=_e.side;_e.side=He,_e.needsUpdate=!0,Bl(ue,G,X,Dt,_e,ie),_e.side=je,_e.needsUpdate=!0,Zt=!0}}Zt===!0&&(zt.updateMultisampleRenderTarget(nt),zt.updateRenderTargetMipmap(nt))}x.setRenderTarget(vt,_t,Nt),x.setClearColor(H,W),Pt!==void 0&&(X.viewport=Pt),x.toneMapping=Bt}function Ar(E,B,G){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,nt=E.length;z<nt;z++){let dt=E[z],vt=dt.object,_t=dt.geometry,Nt=dt.group,Bt=dt.material;Bt.allowOverride===!0&&X!==null&&(Bt=X),vt.layers.test(G.layers)&&Bl(vt,B,G,_t,Bt,Nt)}}function Bl(E,B,G,X,z,nt){E.onBeforeRender(x,B,G,X,z,nt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,B,G,X,E,nt),z.transparent===!0&&z.side===Ie&&z.forceSinglePass===!1?(z.side=He,z.needsUpdate=!0,x.renderBufferDirect(G,B,X,z,E,nt),z.side=Wn,z.needsUpdate=!0,x.renderBufferDirect(G,B,X,z,E,nt),z.side=Ie):x.renderBufferDirect(G,B,X,z,E,nt),E.onAfterRender(x,B,G,X,z,nt)}function Cr(E,B,G){B.isScene!==!0&&(B=pt);let X=xt.get(E),z=p.state.lights,nt=p.state.shadowsArray,dt=z.state.version,vt=J.getParameters(E,z.state,nt,B,G),_t=J.getProgramCacheKey(vt),Nt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?ne:be).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",K),Nt=new Map,X.programs=Nt);let Bt=Nt.get(_t);if(Bt!==void 0){if(X.currentProgram===Bt&&X.lightsStateVersion===dt)return kl(E,vt),Bt}else vt.uniforms=J.getUniforms(E),E.onBeforeCompile(vt,x),Bt=J.acquireProgram(vt,_t),Nt.set(_t,Bt),X.uniforms=vt.uniforms;let Pt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),kl(E,vt),X.needsLights=yd(E),X.lightsStateVersion=dt,X.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Bt,X.uniformsList=null,Bt}function zl(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=bs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function kl(E,B){let G=xt.get(E);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function xd(E,B,G,X,z){B.isScene!==!0&&(B=pt),zt.resetTextureUnits();let nt=B.fog,dt=X.isMeshStandardMaterial?B.environment:null,vt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:wi,_t=(X.isMeshStandardMaterial?ne:be).get(X.envMap||dt),Nt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,he=!!G.morphAttributes.color,Ee=Sn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=x.toneMapping);let pe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ue=pe!==void 0?pe.length:0,Dt=xt.get(X),_e=p.state.lights;if(At===!0&&(Z===!0||E!==v)){let Be=E===v&&X.id===M;rt.setState(X,E,Be)}let ie=!1;X.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==_e.state.version||Dt.outputColorSpace!==vt||z.isBatchedMesh&&Dt.batching===!1||!z.isBatchedMesh&&Dt.batching===!0||z.isBatchedMesh&&Dt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Dt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Dt.instancing===!1||!z.isInstancedMesh&&Dt.instancing===!0||z.isSkinnedMesh&&Dt.skinning===!1||!z.isSkinnedMesh&&Dt.skinning===!0||z.isInstancedMesh&&Dt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Dt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Dt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Dt.instancingMorph===!1&&z.morphTexture!==null||Dt.envMap!==_t||X.fog===!0&&Dt.fog!==nt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==rt.numPlanes||Dt.numIntersection!==rt.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==Bt||Dt.morphTargets!==Pt||Dt.morphNormals!==Zt||Dt.morphColors!==he||Dt.toneMapping!==Ee||Dt.morphTargetsCount!==ue)&&(ie=!0):(ie=!0,Dt.__version=X.version);let je=Dt.currentProgram;ie===!0&&(je=Cr(X,B,z));let Yi=!1,tn=!1,Rs=!1,ye=je.getUniforms(),dn=Dt.uniforms;if(gt.useProgram(je.program)&&(Yi=!0,tn=!0,Rs=!0),X.id!==M&&(M=X.id,tn=!0),Yi||v!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ye.setValue(C,"projectionMatrix",E.projectionMatrix),ye.setValue(C,"viewMatrix",E.matrixWorldInverse);let qe=ye.map.cameraPosition;qe!==void 0&&qe.setValue(C,Y.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&ye.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ye.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,tn=!0,Rs=!0)}if(z.isSkinnedMesh){ye.setOptional(C,z,"bindMatrix"),ye.setOptional(C,z,"bindMatrixInverse");let Be=z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ye.setValue(C,"boneTexture",Be.boneTexture,zt))}z.isBatchedMesh&&(ye.setOptional(C,z,"batchingTexture"),ye.setValue(C,"batchingTexture",z._matricesTexture,zt),ye.setOptional(C,z,"batchingIdTexture"),ye.setValue(C,"batchingIdTexture",z._indirectTexture,zt),ye.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&ye.setValue(C,"batchingColorTexture",z._colorsTexture,zt));let fn=G.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&it.update(z,G,je),(tn||Dt.receiveShadow!==z.receiveShadow)&&(Dt.receiveShadow=z.receiveShadow,ye.setValue(C,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(dn.envMap.value=_t,dn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(dn.envMapIntensity.value=B.environmentIntensity),tn&&(ye.setValue(C,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&_d(dn,Rs),nt&&X.fog===!0&&Q.refreshFogUniforms(dn,nt),Q.refreshMaterialUniforms(dn,X,k,q,p.state.transmissionRenderTarget[E.id]),bs.upload(C,zl(Dt),dn,zt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bs.upload(C,zl(Dt),dn,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ye.setValue(C,"center",z.center),ye.setValue(C,"modelViewMatrix",z.modelViewMatrix),ye.setValue(C,"normalMatrix",z.normalMatrix),ye.setValue(C,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Be=X.uniformsGroups;for(let qe=0,Ga=Be.length;qe<Ga;qe++){let _i=Be[qe];Xt.update(_i,je),Xt.bind(_i,je)}}return je}function _d(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function yd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,B,G){let X=xt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),xt.get(E.texture).__webglTexture=B,xt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let G=xt.get(E);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0};let vd=C.createFramebuffer();this.setRenderTarget=function(E,B=0,G=0){P=E,A=B,w=G;let X=!0,z=null,nt=!1,dt=!1;if(E){let _t=xt.get(E);if(_t.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(C.FRAMEBUFFER,null),X=!1;else if(_t.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(_t.__hasExternalTextures)zt.rebindTextures(E,xt.get(E.texture).__webglTexture,xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pt=E.depthTexture;if(_t.__boundDepthTexture!==Pt){if(Pt!==null&&xt.has(Pt)&&(E.width!==Pt.image.width||E.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);let Bt=xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?z=Bt[B][G]:z=Bt[B],nt=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?z=xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[G]:z=Bt,R.copy(E.viewport),F.copy(E.scissor),O=E.scissorTest}else R.copy(ht).multiplyScalar(k).floor(),F.copy(Rt).multiplyScalar(k).floor(),O=St;if(G!==0&&(z=vd),gt.bindFramebuffer(C.FRAMEBUFFER,z)&&X&&gt.drawBuffers(E,z),gt.viewport(R),gt.scissor(F),gt.setScissorTest(O),nt){let _t=xt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,G)}else if(dt){let _t=B;for(let Nt=0;Nt<E.textures.length;Nt++){let Bt=xt.get(E.textures[Nt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Nt,Bt.__webglTexture,G,_t)}}else if(E!==null&&G!==0){let _t=xt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_t.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(E,B,G,X,z,nt,dt,vt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){gt.bindFramebuffer(C.FRAMEBUFFER,_t);try{let Nt=E.textures[vt],Bt=Nt.format,Pt=Nt.type;if(!Lt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&G>=0&&G<=E.height-z&&(E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+vt),C.readPixels(B,G,X,z,wt.convert(Bt),wt.convert(Pt),nt))}finally{let Nt=P!==null?xt.get(P).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,B,G,X,z,nt,dt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t)if(B>=0&&B<=E.width-X&&G>=0&&G<=E.height-z){gt.bindFramebuffer(C.FRAMEBUFFER,_t);let Nt=E.textures[vt],Bt=Nt.format,Pt=Nt.type;if(!Lt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.bufferData(C.PIXEL_PACK_BUFFER,nt.byteLength,C.STREAM_READ),E.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+vt),C.readPixels(B,G,X,z,wt.convert(Bt),wt.convert(Pt),0);let he=P!==null?xt.get(P).__webglFramebuffer:null;gt.bindFramebuffer(C.FRAMEBUFFER,he);let Ee=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Qh(C,Ee,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Zt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,nt),C.deleteBuffer(Zt),C.deleteSync(Ee),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,G=0){let X=Math.pow(2,-G),z=Math.floor(E.image.width*X),nt=Math.floor(E.image.height*X),dt=B!==null?B.x:0,vt=B!==null?B.y:0;zt.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,dt,vt,z,nt),gt.unbindTexture()};let Md=C.createFramebuffer(),Sd=C.createFramebuffer();this.copyTextureToTexture=function(E,B,G=null,X=null,z=0,nt=null){nt===null&&(z!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=z,z=0):nt=0);let dt,vt,_t,Nt,Bt,Pt,Zt,he,Ee,pe=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(G!==null)dt=G.max.x-G.min.x,vt=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,Bt=G.min.y,Pt=G.isBox3?G.min.z:0;else{let fn=Math.pow(2,-z);dt=Math.floor(pe.width*fn),vt=Math.floor(pe.height*fn),E.isDataArrayTexture?_t=pe.depth:E.isData3DTexture?_t=Math.floor(pe.depth*fn):_t=1,Nt=0,Bt=0,Pt=0}X!==null?(Zt=X.x,he=X.y,Ee=X.z):(Zt=0,he=0,Ee=0);let ue=wt.convert(B.format),Dt=wt.convert(B.type),_e;B.isData3DTexture?(zt.setTexture3D(B,0),_e=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(zt.setTexture2DArray(B,0),_e=C.TEXTURE_2D_ARRAY):(zt.setTexture2D(B,0),_e=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let ie=C.getParameter(C.UNPACK_ROW_LENGTH),je=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Yi=C.getParameter(C.UNPACK_SKIP_PIXELS),tn=C.getParameter(C.UNPACK_SKIP_ROWS),Rs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,pe.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,pe.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Nt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pt);let ye=E.isDataArrayTexture||E.isData3DTexture,dn=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let fn=xt.get(E),Be=xt.get(B),qe=xt.get(fn.__renderTarget),Ga=xt.get(Be.__renderTarget);gt.bindFramebuffer(C.READ_FRAMEBUFFER,qe.__webglFramebuffer),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ga.__webglFramebuffer);for(let _i=0;_i<_t;_i++)ye&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.get(E).__webglTexture,z,Pt+_i),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xt.get(B).__webglTexture,nt,Ee+_i)),C.blitFramebuffer(Nt,Bt,dt,vt,Zt,he,dt,vt,C.DEPTH_BUFFER_BIT,C.NEAREST);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||xt.has(E)){let fn=xt.get(E),Be=xt.get(B);gt.bindFramebuffer(C.READ_FRAMEBUFFER,Md),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Sd);for(let qe=0;qe<_t;qe++)ye?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,z,Pt+qe):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,z),dn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Be.__webglTexture,nt,Ee+qe):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Be.__webglTexture,nt),z!==0?C.blitFramebuffer(Nt,Bt,dt,vt,Zt,he,dt,vt,C.COLOR_BUFFER_BIT,C.NEAREST):dn?C.copyTexSubImage3D(_e,nt,Zt,he,Ee+qe,Nt,Bt,dt,vt):C.copyTexSubImage2D(_e,nt,Zt,he,Nt,Bt,dt,vt);gt.bindFramebuffer(C.READ_FRAMEBUFFER,null),gt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else dn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(_e,nt,Zt,he,Ee,dt,vt,_t,ue,Dt,pe.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(_e,nt,Zt,he,Ee,dt,vt,_t,ue,pe.data):C.texSubImage3D(_e,nt,Zt,he,Ee,dt,vt,_t,ue,Dt,pe):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,nt,Zt,he,dt,vt,ue,Dt,pe.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,nt,Zt,he,pe.width,pe.height,ue,pe.data):C.texSubImage2D(C.TEXTURE_2D,nt,Zt,he,dt,vt,ue,Dt,pe);C.pixelStorei(C.UNPACK_ROW_LENGTH,ie),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,je),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Yi),C.pixelStorei(C.UNPACK_SKIP_ROWS,tn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Rs),nt===0&&B.generateMipmaps&&C.generateMipmap(_e),gt.unbindTexture()},this.initRenderTarget=function(E){xt.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){A=0,w=0,P=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Ce=(i,t,e)=>new D(i,t,e),Ut=(i=0,t=0,e=0,n=0,s=0,r=0,o=1,a=o,l=o)=>new Gt().compose(Ce(i,t,e),new rn().setFromEuler(new on(n,s,r)),Ce(o,a,l)),Vi=Math.PI/180,mr=(i,t,e,n,s)=>i.i.push(t,e,n,t,n,s),Yn=()=>({p:[],n:[],i:[]});function ln(i,t,e,n=.006){let s=Yn(),r=i/2,o=t/2,a=e/2;n=Math.min(n,r*.49,o*.49,a*.49);let l=(h,d,f,g)=>((h>0)*4+(d>0)*2+(f>0))*3+g;for(let h of[-1,1])for(let d of[-1,1])for(let f of[-1,1])s.p.push(h*r,d*(o-n),f*(a-n)),s.n.push(h,0,0),s.p.push(h*(r-n),d*o,f*(a-n)),s.n.push(0,d,0),s.p.push(h*(r-n),d*(o-n),f*a),s.n.push(0,0,f);let c=(h,d,f)=>{let g=p=>Ce(s.p[p*3],s.p[p*3+1],s.p[p*3+2]),_=Ce(s.n[h*3]+s.n[d*3]+s.n[f*3],s.n[h*3+1]+s.n[d*3+1]+s.n[f*3+1],s.n[h*3+2]+s.n[d*3+2]+s.n[f*3+2]);g(d).sub(g(h)).cross(g(f).sub(g(h))).dot(_)<0?s.i.push(h,f,d):s.i.push(h,d,f)},u=(h,d,f,g)=>{c(h,d,f),c(h,f,g)};for(let h of[-1,1])u(l(h,-1,-1,0),l(h,1,-1,0),l(h,1,1,0),l(h,-1,1,0)),u(l(-1,h,-1,1),l(1,h,-1,1),l(1,h,1,1),l(-1,h,1,1)),u(l(-1,-1,h,2),l(1,-1,h,2),l(1,1,h,2),l(-1,1,h,2));if(n>1e-5)for(let h of[-1,1])for(let d of[-1,1]){u(l(h,d,-1,0),l(h,d,1,0),l(h,d,1,1),l(h,d,-1,1)),u(l(h,-1,d,0),l(h,1,d,0),l(h,1,d,2),l(h,-1,d,2)),u(l(-1,h,d,1),l(1,h,d,1),l(1,h,d,2),l(-1,h,d,2));for(let f of[-1,1])c(l(h,d,f,0),l(h,d,f,1),l(h,d,f,2))}return s}function Je(i,t=32,e=40,n=0,s=Math.PI*2){let r=Yn(),o=i.length,a=[];for(let d=0;d<o-1;d++){let f=i[d+1][0]-i[d][0],g=i[d+1][1]-i[d][1],_=Math.hypot(f,g)||1;a.push([g/_,-f/_])}let l=Math.cos(e*Vi),c=[];for(let d=0;d<o;d++){let f=a[d-1],g=a[d];if(f&&g&&f[0]*g[0]+f[1]*g[1]>l){let _=f[0]+g[0],m=f[1]+g[1],p=Math.hypot(_,m);c.push([d,_/p,m/p,3])}else f&&c.push([d,f[0],f[1],1]),g&&c.push([d,g[0],g[1],2])}let u=Math.abs(s-n-Math.PI*2)<1e-6,h=c.map(([d,f,g])=>{let _=r.p.length/3,[m,p]=i[d];for(let S=0;S<=t;S++){let y=n+(s-n)*S/t,x=Math.cos(y),T=Math.sin(y);r.p.push(m*x,p,m*T),r.n.push(f*x,g,f*T)}return _});for(let d=0;d<c.length-1;d++){if(c[d][0]===c[d+1][0])continue;let f=h[d],g=h[d+1],_=i[c[d][0]][0],m=i[c[d+1][0]][0];for(let p=0;p<t;p++)_>1e-6&&r.i.push(f+p,g+p,f+p+1),m>1e-6&&r.i.push(f+p+1,g+p,g+p+1)}return r}function xe(i,t,e,n=24,s=.006){return s=Math.min(s,e*.3,i*.5,t*.5),Je([[0,-e/2],[i-s,-e/2],[i,-e/2+s],[t,e/2-s],[t-s,e/2],[0,e/2]],n,30)}function Sa(i,t=20,e=12){let n=[];for(let s=0;s<=e;s++){let r=-Math.PI/2+Math.PI*s/e;n.push([Math.max(0,i*Math.cos(r)),i*Math.sin(r)])}return Je(n,t,80)}var $g=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[(e+1)%i.length];t+=i[e][0]*n[1]-n[0]*i[e][1]}return t/2},Uu=i=>$g(i)<0?i.slice().reverse():i;function ul(i,t=6,e=0){let n=[],s=i.length;for(let r=0;r<s;r++){let o=i[r],a=i[(r+s-1)%s],l=i[(r+1)%s],c=o[2]??e;if(!c){n.push([o[0],o[1]]);continue}let u=[a[0]-o[0],a[1]-o[1]],h=[l[0]-o[0],l[1]-o[1]],d=Math.hypot(...u),f=Math.hypot(...h);u[0]/=d,u[1]/=d,h[0]/=f,h[1]/=f;let g=Math.max(-1,Math.min(1,u[0]*h[0]+u[1]*h[1])),_=Math.acos(g),m=c/Math.tan(_/2),p=Math.min(d,f)*.499;m>p&&(m=p,c=m*Math.tan(_/2));let S=[u[0]+h[0],u[1]+h[1]],y=Math.hypot(...S)||1,x=c/Math.sin(_/2),T=[o[0]+S[0]/y*x,o[1]+S[1]/y*x],A=[o[0]+u[0]*m,o[1]+u[1]*m],w=[o[0]+h[0]*m,o[1]+h[1]*m],P=Math.atan2(A[1]-T[1],A[0]-T[0]),v=Math.atan2(w[1]-T[1],w[0]-T[0])-P;for(;v>Math.PI;)v-=2*Math.PI;for(;v<-Math.PI;)v+=2*Math.PI;let R=Math.max(1,Math.ceil(t*Math.abs(v)/(Math.PI/2)));for(let F=0;F<=R;F++){let O=P+v*F/R;n.push([T[0]+c*Math.cos(O),T[1]+c*Math.sin(O)])}}return n}function Jg(i,t){let e=i.length,n=[];for(let s=0;s<e;s++){let r=i[(s+e-1)%e],o=i[s],a=i[(s+1)%e],l=[o[0]-r[0],o[1]-r[1]],c=[a[0]-o[0],a[1]-o[1]],u=Math.hypot(...l)||1,h=Math.hypot(...c)||1,d=[-l[1]/u,l[0]/u],f=[-c[1]/h,c[0]/h],g=[d[0]+f[0],d[1]+f[1]],_=g[0]*g[0]+g[1]*g[1],m=_>1e-6?Math.min(2/_,4):1;n.push([o[0]+g[0]*t*m,o[1]+g[1]*t*m])}return n}function gr(i,t,e,n=.005,s=[],r=35){let o=Yn(),a=Uu(i),l=s.map(g=>Uu(g).slice().reverse()),c=Math.cos(r*Vi),u=g=>{let _=g.length,m=[];for(let x=0;x<_;x++){let T=g[(x+1)%_],A=T[0]-g[x][0],w=T[1]-g[x][1],P=Math.hypot(A,w)||1;m.push([w/P,-A/P])}let p=Jg(g,n),S=[];for(let x=0;x<_;x++){let T=m[(x+_-1)%_],A=m[x];if(T[0]*A[0]+T[1]*A[1]>c){let w=T[0]+A[0],P=T[1]+A[1],M=Math.hypot(w,P);S.push([[w/M,P/M],[w/M,P/M]])}else S.push([T,A])}let y=(x,T,A,w,P)=>(o.p.push(x[0],x[1],T),o.n.push(A,w,P),o.p.length/3-1);for(let x=0;x<_;x++){let T=(x+1)%_,A=S[x][1],w=S[T][0],P=y(g[x],t+n,A[0],A[1],0),M=y(g[T],t+n,w[0],w[1],0),v=y(g[T],e-n,w[0],w[1],0),R=y(g[x],e-n,A[0],A[1],0);if(mr(o,P,M,v,R),n>1e-5){let F=y(p[T],e,0,0,1),O=y(p[x],e,0,0,1);mr(o,R,v,F,O);let H=y(p[x],t,0,0,-1),W=y(p[T],t,0,0,-1);mr(o,H,W,M,P)}}return p},h=u(a),d=l.map(u),f=(g,_)=>{let m=o.p.length/3,p=h.map(y=>new kt(y[0],y[1])),S=d.map(y=>y.map(x=>new kt(x[0],x[1])));for(let y of[p,...S].flat())o.p.push(y.x,y.y,g),o.n.push(0,0,_);for(let y of Pi.triangulateShape(p,S))_>0?o.i.push(m+y[0],m+y[1],m+y[2]):o.i.push(m+y[0],m+y[2],m+y[1])};return f(e,1),f(t,-1),o}function fi(i,t,e=10,{smooth:n=!0,seg:s=null,cap:r=!0,closed:o=!1}={}){let a=Yn(),l=i.map(f=>f.isVector3?f.clone():Ce(...f));n&&l.length>2&&(l=new ci(l,o,"centripetal").getPoints(s??(l.length-1)*8),o&&l.pop());let c=l.length,u=l.map((f,g)=>(o?l[(g+1)%c].clone().sub(l[(g+c-1)%c]):l[Math.min(g+1,c-1)].clone().sub(l[Math.max(g-1,0)])).normalize()),h=Math.abs(u[0].y)<.9?Ce(0,1,0):Ce(1,0,0);h.sub(u[0].clone().multiplyScalar(h.dot(u[0]))).normalize();let d=typeof t=="function"?t:()=>t;for(let f=0;f<c;f++){if(f){let m=u[f-1].clone().cross(u[f]),p=m.length();p>1e-7&&h.applyAxisAngle(m.divideScalar(p),Math.atan2(p,u[f-1].dot(u[f]))),h.sub(u[f].clone().multiplyScalar(h.dot(u[f]))).normalize()}let g=u[f].clone().cross(h),_=d(f/(c-1));for(let m=0;m<e;m++){let p=2*Math.PI*m/e,S=h.clone().multiplyScalar(Math.cos(p)).addScaledVector(g,Math.sin(p));a.p.push(l[f].x+S.x*_,l[f].y+S.y*_,l[f].z+S.z*_),a.n.push(S.x,S.y,S.z)}}for(let f=0;f<(o?c:c-1);f++)for(let g=0;g<e;g++){let _=f*e+g,m=f*e+(g+1)%e,p=(f+1)%c*e+g,S=(f+1)%c*e+(g+1)%e;a.i.push(_,m,S,_,S,p)}if(r&&!o)for(let[f,g]of[[0,-1],[c-1,1]]){let _=a.p.length/3,m=u[f];a.p.push(l[f].x,l[f].y,l[f].z),a.n.push(m.x*g,m.y*g,m.z*g);for(let p=0;p<e;p++){let S=(f*e+p)*3;a.p.push(a.p[S],a.p[S+1],a.p[S+2]),a.n.push(m.x*g,m.y*g,m.z*g)}for(let p=0;p<e;p++){let S=_+1+p,y=_+1+(p+1)%e;g>0?a.i.push(_,S,y):a.i.push(_,y,S)}}return a}function Hi(i,t,e,n){let s=Yn(),r=Ce(...t).sub(Ce(...i)).cross(Ce(...n).sub(Ce(...i))).normalize();for(let o of[i,t,e,n])s.p.push(...o),s.n.push(r.x,r.y,r.z);return mr(s,0,1,2,3),s}function dl(i,t,e,n,s){let r=Yn(),o=Ce(...i),a=Ce(...t).sub(o),l=Ce(...e).sub(o),c=a.clone().cross(l).normalize();for(let u=0;u<=s;u++)for(let h=0;h<=n;h++){let d=o.clone().addScaledVector(a,h/n).addScaledVector(l,u/s);r.p.push(d.x,d.y,d.z),r.n.push(c.x,c.y,c.z)}for(let u=0;u<s;u++)for(let h=0;h<n;h++){let d=u*(n+1)+h;mr(r,d,d+1,d+n+2,d+n+1)}return r}var Ge=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.k=[],this.i=[],this.v=[],this.part=0,this.stack=[new Gt]}get top(){return this.stack[this.stack.length-1]}push(t){return this.stack.push(this.top.clone().multiply(t)),this}pop(){return this.stack.pop(),this}at(t,e){return this.push(t),e(this),this.pop(),this}add(t,e,n){let s=n?this.top.clone().multiply(n):this.top,r=new Vt().getNormalMatrix(s),o=s.determinant()<0,a=this.p.length/3,l=Ce(0,0,0);for(let f=0;f<t.p.length;f+=3)l.set(t.p[f],t.p[f+1],t.p[f+2]).applyMatrix4(s),this.p.push(l.x,l.y,l.z),l.set(t.n[f],t.n[f+1],t.n[f+2]).applyMatrix3(r).normalize(),this.n.push(l.x,l.y,l.z);let c=e.c,u=Math.round(e.r*255),h=Math.round((e.m||0)*255),d=e.k||0;for(let f=0;f<t.p.length/3;f++)this.c.push(c>>16&255,c>>8&255,c&255),this.s.push(u,h,255,d),this.k.push(this.part);for(let f=0;f<t.i.length;f+=3)o?this.i.push(a+t.i[f],a+t.i[f+2],a+t.i[f+1]):this.i.push(a+t.i[f],a+t.i[f+1],a+t.i[f+2]);return this}bar(t,e,n,s,r,o=.006){let a=Ce(...t),l=Ce(...e),c=l.clone().sub(a),u=c.length();c.normalize();let h=Math.abs(c.y)>.95?Ce(0,0,1):Ce(0,1,0),d=h.clone().cross(c).normalize(),f=c.clone().cross(d),g=new Gt().makeBasis(d,f,c);return g.setPosition(a.add(l).multiplyScalar(.5)),this.add(ln(n,s,u,o),r,g)}box(t,e,n,s,r,o,a,l=.006){return this.add(ln(e-t,s-n,o-r,l),a,Ut((t+e)/2,(n+s)/2,(r+o)/2))}bake(t){if(t&&t.length===this.k.length*2){this.v=new Array(this.k.length);for(let e=0;e<this.k.length;e++)this.s[e*4+2]=t[e*2],this.v[e]=t[e*2+1]}else t&&console.warn("bake does not fit",t.length/2,this.k.length);return this}geometry(){let t=new Fe;return t.setAttribute("position",new Qt(new Float32Array(this.p),3)),t.setAttribute("normal",new Qt(new Float32Array(this.n),3)),t.setAttribute("color",new Qt(new Uint8Array(this.c),3,!0)),t.setAttribute("surf",new Qt(new Uint8Array(this.s),4,!0)),t.setAttribute("part",new Qt(new Uint8Array(this.k),1)),t.setAttribute("vis",new Qt(this.v.length?new Uint8Array(this.v):new Uint8Array(this.k.length).fill(255),1,!0)),t.setIndex(new Qt(new Uint32Array(this.i),1)),t}get tris(){return this.i.length/3}};var Kg={steel:{c:9607069,r:.46,m:0},steelD:{c:7896194,r:.5},steelL:{c:9409690,r:.42},black:{c:4671820,r:.42},rubber:{c:2500651,r:.5},blk2:{c:4474443,r:.45},board:{c:10592676,r:.7},cap:{c:5199450,r:.3,k:6},chrome:{c:12896203,r:.26,m:.9,k:8},roller:{c:11120049,r:.3,m:.75},bolt:{c:14277598,r:.22,m:.9},blue:{c:6130616,r:.4},white:{c:16513266,r:.55},cream:{c:16315886,r:.6},yel:{c:15968802,r:.4},label:{c:16772988,r:.6},slab:{c:15394526,r:.72},taupe:{c:14078150,r:.8,k:2},cut:{c:14013647,r:.9,k:3},pit:{c:9935517,r:.6},orange:{c:16738854,r:.6,k:1},panel:{c:16749893,r:.6,k:1},red:{c:16731720,r:.5},wline:{c:14999766,r:.8,k:1},liq:{c:10327691,r:.3},liqCut:{c:10065289,r:.8,k:3},brass:{c:14265411,r:.34,m:.35},ink:{c:3813149,r:.7},tick:{c:7302246,r:.9},dOff:{c:15263196,r:.5},dBlue:{c:3362988,r:.35},dWhite:{c:16053493,r:.4},drain:{c:2500650,r:.8}},at=Kg,ee={slab:0,tank:1,anode:2,cabinet:3,oven1:4,oven2:5,conveyor:6,grate:7,fence:8,rail:9,arch:10,gantry:11,drums:12,plaque:13,box:14,cross:15},Qg={x0:-20.5,x1:15.5,z0:-4.046,z1:4.046,h:1.861},xr={x0:-14.87,x1:-8.05,z0:-1.512,z1:1.515,y:-1.86},Bu={x0:-11.5,x1:-7.63,z0:.06,z1:4.046},We=-.285,fl=.021,hn=(i,t,e,n=fl)=>i.bar(t,e,n,n,at.orange,0),Ke=(i,t,e,n,s,r,o=1,a=1)=>i.add(o*a>1?dl(t,e,s,o,a):Hi(t,e,n,s),r);function jg(i){i.part=ee.slab;let t=Qg,e=xr,n=Bu,s=-t.h,r=[[t.x0,t.z1],[n.x0,t.z1],[n.x0,e.z1],[e.x0,e.z1],[e.x0,e.z0],[e.x1,e.z0],[e.x1,n.z0],[n.x1,n.z0],[n.x1,t.z1],[t.x1,t.z1],[t.x1,t.z0],[t.x0,t.z0]].map(d=>new kt(d[0],-d[1])),o=Pi.triangulateShape(r,[]),a={p:[],n:[],i:[]};for(let d of r)a.p.push(d.x,0,-d.y),a.n.push(0,1,0);for(let d of o){let[f,g,_]=d;(r[g].x-r[f].x)*(r[_].y-r[f].y)-(r[_].x-r[f].x)*(r[g].y-r[f].y)>0?a.i.push(f,g,_):a.i.push(f,_,g)}i.add(a,{...at.slab,k:5}),Ke(i,[t.x0,s,t.z1],[n.x0,s,t.z1],[n.x0,0,t.z1],[t.x0,0,t.z1],at.taupe),Ke(i,[n.x1,s,t.z1],[t.x1,s,t.z1],[t.x1,0,t.z1],[n.x1,0,t.z1],at.taupe),Ke(i,[t.x1,s,t.z1],[t.x1,s,t.z0],[t.x1,0,t.z0],[t.x1,0,t.z1],at.taupe),Ke(i,[t.x0,s,t.z0],[t.x0,s,t.z1],[t.x0,0,t.z1],[t.x0,0,t.z0],at.taupe),Ke(i,[t.x1,s,t.z0],[t.x0,s,t.z0],[t.x0,0,t.z0],[t.x1,0,t.z0],at.taupe),Ke(i,[n.x0,e.y,t.z1],[n.x0,e.y,e.z1],[n.x0,0,e.z1],[n.x0,0,t.z1],at.cut),Ke(i,[n.x1,e.y,n.z0],[n.x1,e.y,t.z1],[n.x1,0,t.z1],[n.x1,0,n.z0],at.cut),Ke(i,[e.x1,e.y,n.z0],[n.x1,e.y,n.z0],[n.x1,0,n.z0],[e.x1,0,n.z0],at.cut),Ke(i,[n.x0,e.y,t.z1],[n.x1,e.y,t.z1],[n.x1,e.y,n.z0],[n.x0,e.y,n.z0],at.cut),Ke(i,[t.x0,s,t.z0],[t.x1,s,t.z0],[t.x1,s,t.z1],[t.x0,s,t.z1],at.taupe),i.add(Hi([n.x0,s,t.z1+.001],[n.x1,s,t.z1+.001],[n.x1,e.y,t.z1+.001],[n.x0,e.y,t.z1+.001]),at.taupe),i.add(Je([[.225,0],[.225,.012],[0,.012]],40),at.drain,Ut(-9.46,e.y,3.38)),Ke(i,[e.x0,e.y,e.z1],[e.x0,e.y,e.z0],[e.x0,0,e.z0],[e.x0,0,e.z1],at.pit),Ke(i,[e.x0,e.y,e.z0],[e.x1,e.y,e.z0],[e.x1,0,e.z0],[e.x0,0,e.z0],at.pit),Ke(i,[n.x0,e.y,e.z1],[e.x0,e.y,e.z1],[e.x0,0,e.z1],[n.x0,0,e.z1],at.pit),Ke(i,[e.x1,e.y,e.z0],[e.x1,e.y,n.z0],[e.x1,0,n.z0],[e.x1,0,e.z0],at.pit),i.add(Hi([e.x0,e.y+.002,e.z1],[n.x0,e.y+.002,e.z1],[n.x0,e.y+.002,e.z0],[e.x0,e.y+.002,e.z0]),at.cut),i.add(Hi([n.x0,e.y+.002,e.z1],[e.x1,e.y+.002,e.z1],[e.x1,e.y+.002,e.z0],[n.x0,e.y+.002,e.z0]),at.cut);let l=e.y,c=n.x0,u=n.x1,h=t.z1;hn(i,[c,0,e.z1],[c,0,h]),hn(i,[c,0,h],[c,l,h]),hn(i,[c,l,h],[u,l,h]),hn(i,[u,0,h],[u,l,h]),hn(i,[u,0,n.z0],[u,0,h]),hn(i,[c,0,h],[u,0,h]),hn(i,[c,l,e.z1],[c,l,h],fl*.7),hn(i,[c,0,e.z1],[c,l,e.z1],fl*.8),hn(i,[e.x1,0,n.z0],[u,0,n.z0]),hn(i,[e.x1,0,n.z0],[e.x1,We,n.z0]);for(let d=-36;d<=63;d++){let f=-7.06+d*.2;if(f>t.x1-.1)break;if(f<u+.1)continue;let g=d%5===0;i.add(ln(g?.022:.018,.002,g?.15:.075,0),at.tick,Ut(f,.0012,3.8))}}function t1(i){i.part=ee.tank;let t=xr,e=Bu;i.add(dl([t.x0,We,t.z1],[t.x1,We,t.z1],[t.x0,We,t.z0],48,20),at.liq),i.add(Hi([e.x0,t.y,t.z1],[t.x1,t.y,t.z1],[t.x1,We,t.z1],[e.x0,We,t.z1]),at.liqCut),i.add(Hi([t.x1,t.y,t.z1],[t.x1,t.y,e.z0],[t.x1,We,e.z0],[t.x1,We,t.z1]),at.liqCut),i.bar([e.x0,We,t.z1],[t.x1,We,t.z1],.02,.02,at.wline,0),i.bar([t.x1,We,t.z1],[t.x1,We,e.z0],.02,.02,at.wline,0)}var e1=[0,1,2,3,4,5,6].map(i=>-14.395+.978*i);function n1(i){i.part=ee.anode;for(let t of e1)i.box(t-.105,t+.105,-1.45,.174,-1.385,-1.255,at.black,.006),i.add(xe(.052,.052,.09,22,.008),at.red,Ut(t,.216,-1.32)),i.add(fi([[t,.25,-1.32],[t+.012,.345,-1.367],[t+.03,.425,-1.44],[t+.055,.465,-1.54],[t+.08,.468,-1.63],[t+.11,.42,-1.74],[t+.165,.29,-1.95],[t+.21,.15,-2.15],[t+.257,.022,-2.333]],.02,8,{seg:44}),at.rubber)}function i1(i){i.part=ee.cabinet,i.box(-13.17,-10.02,0,.05,-3.1,-2.28,at.black,.006),i.box(-12.49,-11.03,.05,1.235,-2.98,-2.466,at.white,.012),i.box(-12.41,-11.8,.764,1.086,-2.47,-2.457,at.label,0);for(let t=0;t<5;t++)i.box(-11.6,-11.12,.3+t*.07,.33+t*.07,-2.47,-2.458,at.steelD,0)}function Nu(i,t,e,n){i.part=e,i.push(Ut(t,0,0));let s=3.744,r=at.white,o=.004,a=.522,l=.2,c=1.77,u=1.6,h=1.27;i.box(0,s,0,a,u,c,r,.004),i.box(0,l,0,a,h,u+.01,r,.004),i.box(s-l,s,0,a,h,u+.01,r,.004),i.box(.004,s-.004,.004,a-.004,c-.002,c+.0015,{c:15789541,r:.9,k:3},0);for(let[f,g]of[[[0,a,c],[s,a,c]],[[0,0,c],[0,a,c]],[[s,0,c],[s,a,c]]])hn(i,[f[0],f[1],f[2]+o],[g[0],g[1],g[2]+o],.022);for(let f=0;f<5;f++)for(let g of[-1,1])i.box(.316+f*.627,.79+f*.627,0,.03,g*.93-.155,g*.93+.155,at.panel,0);let d=-1.756;i.box(0,s,0,2.9,d,-1.6,r,.004),i.box(.13,s-.13,.285,2.7,-1.605,-1.53,at.board,.004);for(let f=0;f<5;f++)i.box(.316+f*.627,.79+f*.627,.64,2.45,-1.535,-1.518,at.panel,0);for(let f of[0,1]){let g=f?s-.2:0,_=f?s:.2;i.box(g,_,0,2.9,d,-.98,r,.004),i.box(g,_,2.62,2.9,-.99,1.42,r,.004)}i.box(0,s,2.88,3.055,.2,c,r,.004),i.box(0,s,2.88,3.058,d,-.165,r,.004);for(let[f,g]of[[[0,3.055,c],[s,3.055,c]],[[0,2.88,c],[s,2.88,c]],[[0,2.55,c],[0,3.055,c]],[[s,2.55,c],[s,3.055,c]]])hn(i,[f[0],f[1],f[2]+o],[g[0],g[1],g[2]+o],.022);hn(i,[0,3.055,.2],[s,3.055,.2],.012);for(let f=0;f<4;f++)i.add(xe(.122,.122,.47,32,.01),at.chrome,Ut(.665+f*.752,3.293,-1.67));i.box(.61,1.225,3.058,3.472,-2.05,-1.69,at.black,.008),i.pop()}var s1={x0:-7.445,x1:15.4,top:.5,half:.62,pitch:.3627,r:.062,phase:.3539,y:.438};function r1(i){i.part=ee.conveyor;let t=s1;for(let n of[-1,1]){i.box(t.x0,t.x1,.226,.48,n>0?.676:-.74,n>0?.74:-.676,at.steel,.004),i.box(t.x0,t.x1,.48,.498,n>0?.628:-.768,n>0?.768:-.628,at.cap,.004);for(let s=-7.115;s<t.x1;s+=1.624)i.box(s-.055,s+.055,0,.23,n*.71-.052,n*.71+.052,at.blk2,.006)}let e=xe(t.r,t.r,2*.66,20,.004);for(let n=-30;n<60;n++){let s=t.phase+n*t.pitch;s>t.x0+.1&&s<t.x1-.05&&i.add(e,at.roller,Ut(s,t.y,0,Math.PI/2))}for(let n of[-6.53,4.785,9.985])i.box(n-.137,n+.137,.235,.395,.745,.91,at.blue,.012)}var o1={x0:-3.066,x1:3.47,z0:-2.255,z1:2.164};function a1(i){i.part=ee.grate;let t=o1;i.box(t.x0,t.x1,-.004,.012,t.z0,t.z1,{c:5395803,r:.7,k:4},0);for(let e of[t.z0,t.z1])i.box(t.x0,t.x1,0,.06,e-.045,e+.045,at.black,.008)}var c1={x:[-3.135,.2475,3.625],y:3.99,z0:-3.342,z1:1.289,s:.122};function l1(i){i.part=ee.fence;let t=c1,e=t.y-t.s/2,n=.04,s=.4;for(let r of t.x)i.bar([r,e,t.z0],[r,e,t.z1],t.s,t.s,at.steel,.006),i.box(r-t.s/2,r+t.s/2,t.y-t.s,t.y,t.z1,t.z1+.004,at.orange,0),i.box(r-t.s/2,r+t.s/2,0,t.y,t.z0-t.s/2,t.z0+t.s/2,at.steel,.006);i.bar([t.x[0],e,t.z0],[t.x[2],e,t.z0],t.s,t.s,at.steel,.006);for(let r of[2.803,1.618,s+.02])i.bar([t.x[0],r,t.z0],[t.x[2],r,t.z0],n,n,at.steel,.004);for(let r=1;r<12;r++)if(r!==6){let o=t.x[0]+(t.x[2]-t.x[0])*r/12;i.bar([o,s,t.z0],[o,t.y-t.s,t.z0],n,n,at.steel,.004)}for(let r of[t.x[0],t.x[2]])for(let o of[-2.62,-1.88])i.bar([r,s,o],[r,t.y-t.s,o],n,n,at.steel,.004);i.box(-2.89,-1.97,2.95,3.59,t.z0-.38,t.z0-.1,at.blue,.012),i.add(xe(.05,.05,.05,18),at.black,Ut(-2.6,3.36,t.z0-.09,Math.PI/2))}function h1(i){i.part=ee.rail;let t=-3.22,e=3.86,n=3.36;for(let s of[-3.13,.26,3.65])i.box(s-.065,s+.065,0,.5,n-.065,n+.065,at.steel,.008);i.box(t,e,.4,.49,n-.035,n+.035,at.steelD,.006),i.box(t,e,.49,.545,n-.07,n+.07,at.orange,0)}function u1(i){i.part=ee.arch;for(let t of[-3.31,3.745])i.bar([t,0,1.468],[t,2.69,1.468],.065,.065,at.steelL,.008),i.bar([t,0,-1.49],[t,2.69,-1.49],.065,.065,at.steelL,.008),i.bar([t,2.69,1.468+.065/2],[t,2.69,-1.49-.065/2],.065,.065,at.steelL,.008)}var d1={x:[-15.63,-6.88,-3.295],z:1.91,top:3.35,h:.31};function f1(i){i.part=ee.gantry;let t=d1,e=t.top-t.h/2;for(let n of[-1,1]){i.box(-19.3,-3.2,t.top-t.h,t.top,n*t.z-.112,n*t.z+.112,at.steel,.008),i.box(-19.3,-3.2,t.top,t.top+.03,n*t.z-.035,n*t.z+.035,at.steelL,.004);for(let s of t.x)i.box(s-.1,s+.1,0,t.top-t.h,n*t.z-.1,n*t.z+.1,at.steel,.01),i.box(s-.178,s+.178,0,.025,n*t.z-.178,n*t.z+.178,at.blk2,.004);for(let s of[-19.82,-16]){i.box(s-.07,s+.07,0,t.top-t.h,n*1.57-.07,n*1.57+.07,at.steel,.006),i.box(s-.1,s+.1,1.29,1.62,n*1.57-.1,n*1.57+.1,at.blue,.006),i.box(s-.025,s+.025,.36,t.top-t.h,n*1.4-.025,n*1.4+.025,at.steelL,.004);for(let r=0;r<7;r++)i.add(xe(.022,.022,.07,10,.003),at.black,Ut(s,.47+r*.365,n*1.34,Math.PI/2))}}i.part=ee.cross,i.box(-3.25,-3.17,3.02,3.345,-2,2,at.blue,.008)}var p1=[[9.25,-3.09,"dOff"],[10.018,-3.09,"dBlue"],[10.785,-3.09,"dBlue"],[11.553,-3.09,"dWhite"]];function m1(i){i.part=ee.drums,p1.forEach(([t,e,n],s)=>{i.push(Ut(t,0,e)),i.add(Je([[0,0],[.3,0],[.31,.012],[.31,.3],[.314,.305],[.314,.32],[.31,.325],[.31,.87],[.314,.89],[.302,.905],[.282,.9],[.272,.88],[0,.88]],48,30),at.chrome),i.add(Je([[.3115,.33],[.3115,.665]],48),at[n]),i.add(xe(.246,.246,.066,40,.008),at.black,Ut(0,.913,0)),i.add(xe(.047,.047,.29,18,.006),at.black,Ut(0,1.09,0));let r=-1.745-s*.245,o=[[0,1.2,0],[.168,2.701,1.599],[r-.138,.662,-.708],[r,.87,.38]],a=[];for(let l=0;l<=28;l++){let c=l/28,u=1-c,h=[u*u*u,3*c*u*u,3*c*c*u,c*c*c];a.push([0,1,2].map(d=>h.reduce((f,g,_)=>f+g*o[_][d],0)))}i.add(fi(a,.022,10,{smooth:!1}),at.rubber),i.pop()})}function g1(i){i.part=ee.box,i.box(10.6,11.5,0,.6,2,2.62,at.white,.012),i.box(10.7,11.05,.18,.42,2.62,2.632,at.label,0),i.part=ee.plaque;let t=1.895,e=.46;i.push(Ut(-17.34,.015,3.765,43.3*Vi)),i.box(0,t,-.03,0,-e,0,at.brass,.006);for(let n of[.055,t-.055])for(let s of[.055,e-.055])i.add(xe(.018,.018,.012,14,.003),at.bolt,Ut(n,.004,-s));Ou(i,"PAINT 31 \xB7 1:20",t/2-.035,.213,.152,1.367,.021),Ou(i,"CAR PAINT SHOP",t/2-.02,.071,.055,.716,.0105),i.pop();for(let n of[-16.95,-15.86])i.box(n-.055,n+.055,0,.09,3.2,3.3,at.black,.004)}var Ln=(i,t,e,n,s,r,o=12)=>Array.from({length:o+1},(a,l)=>{let c=(s+(r-s)*l/o)*Vi;return[i+e*Math.cos(c),t+n*Math.sin(c)]}),Fu={P:[.5,[[0,0],[0,1],[.26,1],...Ln(.26,.74,.22,.26,90,-90),[0,.48]]],A:[.72,[[0,0],[.36,1],[.72,0]],[[.12,.33],[.6,.33]]],I:[.02,[[.01,0],[.01,1]]],N:[.62,[[0,0],[0,1],[.62,0],[.62,1]]],T:[.56,[[0,1],[.56,1]],[[.28,1],[.28,0]]],3:[.46,[...Ln(.21,.75,.23,.25,150,-90,14),...Ln(.21,.26,.25,.26,90,-150,14)]],1:[.2,[[0,.82],[.2,1],[.2,0]]],2:[.5,[...Ln(.25,.74,.24,.26,165,-35,14),[0,0],[.52,0]]],0:[.52,Ln(.26,.5,.26,.5,0,360,26)],C:[.68,Ln(.42,.5,.42,.5,48,312,22)],R:[.5,[[0,0],[0,1],[.26,1],...Ln(.26,.74,.22,.26,90,-90),[0,.48]],[[.24,.48],[.5,0]]],S:[.46,[...Ln(.23,.75,.22,.25,40,270,14),...Ln(.23,.25,.23,.25,90,-140,14)]],H:[.6,[[0,0],[0,1]],[[.6,0],[.6,1]],[[0,.52],[.6,.52]]],O:[.86,Ln(.43,.5,.43,.5,0,360,28)],":":[.04,[[.02,.1],[.02,.16]],[[.02,.6],[.02,.66]]],"\xB7":[.06,[[.03,.47],[.03,.55]]]," ":[.18]};function Ou(i,t,e,n,s,r,o){let l=-.17;for(let h of t)l+=Fu[h][0]+.17;let c=r/l,u=e-r/2;for(let h of t){let[d,...f]=Fu[h];for(let g of f)i.add(x1(g.map(([_,m])=>[u+_*c,-(n+m*s)]),o,.0015),at.ink);u+=(d+.17)*c}}function x1(i,t,e){let n={p:[],n:[],i:[]},s=i.length,r=t/2,o=_=>{let m=i[Math.max(0,_)],p=i[Math.min(s-1,_+1)],S=Math.hypot(p[0]-m[0],p[1]-m[1])||1;return[(p[0]-m[0])/S,(p[1]-m[1])/S]};for(let _=0;_<s;_++){let m=o(Math.min(_,s-2)),p=_?o(_-1):m,S=m[0]+p[0],y=m[1]+p[1],x=Math.hypot(S,y)||1,T=Math.max(.45,x/2),A=-y/x*r/T,w=S/x*r/T,P=_===0?-r:_===s-1?r:0,M=m[0]*P,v=m[1]*P;if(n.p.push(i[_][0]+A+M,e,i[_][1]+w+v,i[_][0]-A+M,e,i[_][1]-w+v),n.n.push(0,1,0,0,1,0),_){let R=_*2;n.i.push(R-2,R,R-1,R-1,R,R+1)}}let[a,l,c]=n.i,u=n.p,h=u[l*3]-u[a*3],d=u[l*3+2]-u[a*3+2],f=u[c*3]-u[a*3],g=u[c*3+2]-u[a*3+2];if(d*f-h*g<0)for(let _=0;_<n.i.length;_+=3){let m=n.i[_];n.i[_]=n.i[_+1],n.i[_+1]=m}return n}function zu(){let i=new Ge;return jg(i),t1(i),n1(i),i1(i),Nu(i,-7.487,ee.oven1,!0),Nu(i,4.137,ee.oven2,!1),r1(i),a1(i),l1(i),h1(i),u1(i),f1(i),m1(i),g1(i),i}var _r=1080;function pl(i,t,e,n,s=.3,r=90){let[o,a,l,c,u,h]=t,d=Math.sin(o),f=Math.cos(o),g=Math.sin(a),_=Math.cos(a);i.position.set(l,c,u),i.up.set(0,1,0),i.lookAt(l-d*_,c-g,u-f*_);let m=s/h;i.near=s,i.far=r,i.projectionMatrix.makePerspective((n[0]-_r/2)*m,(n[2]-_r/2)*m,(e.cy-n[1])*m,(e.cy-n[3])*m,s,r),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(!0)}var _1=new D(-.25,1,.85).normalize(),xM=new D(-34,40,-50).normalize(),Dn={uE0:{value:new oe(.41,.243,.202,.155)},uEx:{value:.145},uAo:{value:new kt(.16,.68)},uSkyA:{value:new Ft(.42,.42,.425)},uSkyB:{value:new Ft(.86,.87,.88)},uGround:{value:new Ft(.3,.3,.31)},uBox:{value:new oe(-38,-2,10,68)},uBoxP:{value:new D(-50,11,.016)},uMid:{value:0},uKey:{value:new oe(-.289,.839,.462,11)},uSunS:{value:.15},tFloor:{value:null},uFloor:{value:1},uTime:{value:0},uSub:{value:new oe(-11.535,10,0,0)}};function ku(i,t,e){let n=new Uint8Array(t*e*4);for(let r=0;r<t*e;r++)n[r*4]=n[r*4+1]=n[r*4+2]=i[r],n[r*4+3]=255;let s=new fs(n,t,e);return s.minFilter=mn,s.magFilter=ke,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function Vu(i){let t=new sr(new Ft(1.03,1,.81),1.095);t.castShadow=!0;let e=typeof window<"u"&&window.innerWidth<=767?1024:2048;t.shadow.mapSize.set(e,e),t.shadow.bias=-4e-4,t.shadow.normalBias=.02,t.shadow.radius=2.6;let n=t.shadow.camera;return n.left=-9,n.right=9,n.top=9,n.bottom=-9,n.near=1,n.far=60,i.add(t,t.target),{sun:t,follow(s){let r=Math.sin(s[0])/Math.tan(s[1])*s[3],o=Math.cos(s[0])/Math.tan(s[1])*s[3],a=s[2]-r,l=Math.max(-2,Math.min(2,s[4]-o));Dn.uMid.value=0,t.target.position.set(a,0,l),t.position.copy(t.target.position).addScaledVector(_1,30),t.target.updateMatrixWorld()}}}var y1=`
varying vec4 vSurf; varying vec3 vW; varying float vVis;
uniform vec4 uE0, uBox, uSub; uniform float uEx, uMid, uSunS, uTime; uniform vec4 uKey; uniform vec2 uAo; uniform vec3 uSkyA, uSkyB, uGround, uBoxP; uniform sampler2D tFloor; uniform float uFloor;
vec3 toLin(vec3 c){ return mix(pow((c + .055) / 1.055, vec3(2.4)), c / 12.92, vec3(lessThanEqual(c, vec3(.04045)))); }
vec3 skyE(vec3 n){ float e = uE0.x + uE0.y * n.y + uE0.z * n.y * n.y + uE0.w * n.z + uEx * n.x; return e * vec3(.99, 1., 1.035); }
vec3 skyL(vec3 r, float a){ float w = .06 + a * .8, up = smoothstep(-w, w, r.y); return mix(uGround, mix(uSkyA, uSkyB, smoothstep(-.1, 1., r.y)), up); }
float boxL(vec3 p, vec3 r, float a){
  if (r.z > -.02) return 0.; float k = (uBoxP.x - p.z) / r.z; vec2 h = p.xy - vec2(uMid, 0.) + r.xy * k; float w = uBoxP.z + a * .9, sx = w * k, sy = sx;
  vec2 u = smoothstep(vec2(-sx, -sy), vec2(sx, sy), h - uBox.xz) * smoothstep(vec2(-sx, -sy), vec2(sx, sy), uBox.yw - h); float g = 1. / (1. + 9. * a * a + 2. * a); return uBoxP.y * u.x * u.y * g;
}
float keyL(vec3 r, float a){ float q = dot(r, uKey.xyz); if (q < .2) return 0.; vec3 t = normalize(cross(vec3(0., 1., 0.), uKey.xyz)); vec2 h = abs(vec2(dot(r, t), dot(r, cross(uKey.xyz, t)))) / q; float w = .02 + a * .9; vec2 u = 1. - smoothstep(vec2(.13 - w), vec2(.13 + w), h); return uKey.w * u.x * u.y * .0676 / (.0676 + 4.5 * a * a); }
`,v1=`
float bump(float x, float c, float w){ x = (x - c) / w; return exp(-x * x); }
vec3 cupLook(vec3 n, vec3 v, float s){
  float a = degrees(atan(n.x, n.z) - atan(v.x, v.z)); a = mod(a + 180., 360.) - 180.; float g = mix(.17, .29, smoothstep(0., .3, s)) * (1. - .35 * smoothstep(50., 88., abs(a)));
  g += .10 * bump(a, 62., 12.) * s; g *= 1. - .62 * bump(a, -13.5, 3.6) * smoothstep(.45, .6, s);
  float w = .9 * bump(a, -47., 5.5) * smoothstep(.3, .55, s); w = max(w, smoothstep(-33., -28., a) * (1. - smoothstep(-19.5, -17.5, a)) * smoothstep(.48, .62, s)); w = max(w, .85 * bump(a, mix(3., 11., s), 2.4) * smoothstep(.3, .5, s)); w = max(w, .75 * bump(a, mix(27., 39., s), 2.6) * smoothstep(.3, .45, s));
  vec2 e = vec2((a + 1.) / 11., (s - .30) / .21); w = max(w, 1. - smoothstep(.72, 1., dot(e, e))); e = vec2((a + 36.) / 4., (s - .13) / .06); w = max(w, .8 * (1. - smoothstep(.3, 1., dot(e, e))));
  vec3 c = mix(vec3(g), vec3(1.), clamp(w, 0., 1.)); c = mix(c, vec3(.86, .36, .07), .5 * bump(a, -23., 4.) * bump(s, .46, .05)); if (n.y < -.75) c = vec3(.10); return mix(c, vec3(.62), .6 * smoothstep(.93, .97, s) * step(-.75, n.y));
}
`,M1=`
vec3 chromeLook(vec3 n, vec3 v){
  float a = degrees(atan(n.x, n.z) - atan(v.x, v.z)); a = mod(a + 180., 360.) - 180.; float g = .33 + .50 * bump(a, -34., 15.) + .36 * bump(a, 30., 15.) - .07 * bump(a, 2., 12.) - .12 * smoothstep(62., 88., abs(a));
  return mix(vec3(g) * vec3(.99, 1., 1.02), vec3(1.), smoothstep(.55, .9, n.y));
}
float mesh1(float x, float w){ x /= .075; float d = max(fwidth(x), 1e-4) * 1.2; vec2 q = vec2(x - d * .5, x + d * .5); q = floor(q) * w + min(fract(q), vec2(w)); return clamp((q.y - q.x) / d, 0., 1.); }
vec3 grateLook(vec3 p){ float m = 1. - (1. - mesh1(p.x - 1.0054 + .0075, .2)) * (1. - mesh1(p.z + (p.z < 0. ? 1.6354 : -.7382) + .0075, .2)); return mix(vec3(.033, .036, .042), vec3(.126, .136, .150), m); }
`,S1=`
#ifdef DBG
  if (DBG == 1) outgoingLight = vColor.rgb; else if (DBG == 2) outgoingLight = inverseTransformDirection(normal, viewMatrix) * .5 + .5; else if (DBG == 3) outgoingLight = vec3(aOcc, reflectedLight.directDiffuse.g / max(1e-4, material.diffuseColor.g), vSurf.w * 255. / 16.); else if (DBG == 4) outgoingLight = reflectedLight.directSpecular + reflectedLight.indirectSpecular; else if (DBG == 5) outgoingLight = vec3(aVis, aRough, aMetal);
#endif
`;function ml(i,{decl:t="",pre:e="",color:n="",vert:s="",vdecl:r="",uniforms:o={},late:a="",clay:l=null}={}){let c=l?`uniform float uClay;
`:"",u=l?`if (uClay < .999) { vec3 cl = vec3(.93, .92, .895); base = mix(cl, base, uClay); aRough = mix(.78, aRough, uClay); aMetal *= uClay; }
`:"",h=l?`if (uClay < .999 && (kind == 7 || kind == 8)) { outgoingLight = mix(vec3(.92, .91, .885) * (skyE(inverseTransformDirection(normal, viewMatrix)) + reflectedLight.directDiffuse / max(vec3(1e-4), diffuseColor.rgb)), outgoingLight, uClay); }
`:"",d=l?{...o,uClay:l}:o;return i.onBeforeCompile=f=>{Object.assign(f.uniforms,Dn,d),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 surf; attribute float vis; varying vec4 vSurf; varying vec3 vW; varying float vVis;
`+r).replace("#include <project_vertex>",`vSurf = surf; vVis = vis;
`+s+`
#include <project_vertex>
vec4 wq = vec4(transformed, 1.);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vW = (modelMatrix * wq).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
`+y1+v1+M1+c+t).replace("#include <color_fragment>",`vec3 base = toLin(vColor.rgb); float aRough = vSurf.x, aMetal = vSurf.y, aOcc = vSurf.z, aVis = vVis, aSpec = 1.; if (!gl_FrontFacing) { aOcc *= .5; aVis *= .3; } int kind = int(vSurf.w * 255. + .5); if (kind == 4) base = grateLook(vW); if (kind == 5) aOcc = mix(1., texture2D(tFloor, vec2((vW.x + 20.5) / 36., (vW.z + 4.046) / 8.092)).r, uFloor); 
`+e+`
`+u+`diffuseColor.rgb *= base;
`+n).replace("#include <roughnessmap_fragment>","float roughnessFactor = aRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = aMetal;").replace("#include <lights_fragment_maps>",`
        vec3 wn = inverseTransformDirection(normal, viewMatrix), wr = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float al = material.roughness * material.roughness, nv = saturate(dot(geometryNormal, geometryViewDir)), so = saturate(pow(nv + aOcc, exp2(-16. * al - 1.)) - 1. + aOcc);
        iblIrradiance += skyE(wn) * mix(1., aOcc, kind == 5 ? uAo.y : uAo.x) * PI; radiance += (skyL(wr, al) + (1. - smoothstep(-.2, .2, wr.y)) * .34 * aMetal) * so + boxL(vW, wr, al) * aVis + keyL(wr, al) * so; radiance *= aSpec; reflectedLight.directSpecular *= uSunS; if (kind == 6) radiance *= .14;`).replace("#include <opaque_fragment>",`if (kind == 1 || kind == 3) outgoingLight = base; else if (kind == 7) outgoingLight = cupLook(inverseTransformDirection(normal, viewMatrix), cameraPosition - vW, vSurf.x); else if (kind == 8) outgoingLight = mix(outgoingLight, chromeLook(inverseTransformDirection(normal, viewMatrix), cameraPosition - vW) * mix(.72, 1., aOcc), .92);
`+h+a+S1+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>(l?"CLAY_":"")+t+e+n+s+r+a,i}var Gi=(i={},t)=>ml(new Li({vertexColors:!0,roughness:1,metalness:1,...i}),t);function Hu(i){let t=new gs({depthPacking:ma});return t.onBeforeCompile=e=>{e.uniforms.uPartOff=i.uPartOff,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float part; uniform vec3 uPartOff[16];`).replace("#include <begin_vertex>",`#include <begin_vertex>
int pid = int(part + .5); transformed += uPartOff[pid];`)},t.customProgramCacheKey=()=>"PLANT_DEPTH_PART",t}var b1=(i,t,e)=>i+(t-i)*e,Wt=(i,t,e)=>Math.max(t,Math.min(e,i)),Me=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*(3-2*n)},Wu=(i,t,e)=>Wt((e-i)/(t-i),0,1),un={store:-17.9,tank:-11.535,oven1:-5.61,booth:.266,oven2:6,end:10.758};function Gu(i,t){let e=0;for(;e<i.length-2&&t>i[e+1][0];)e++;let n=i[e],s=i[e+1],r=s[0]-n[0],o=Wt((t-n[0])/r,0,1),a=u=>u<=0||u>=i.length-1?0:(i[u+1][1]-i[u-1][1])/(i[u+1][0]-i[u-1][0]),l=o*o,c=l*o;return n[1]*(2*c-3*l+1)+s[1]*(3*l-2*c)+r*(a(e)*(c-2*l+o)+a(e+1)*(c-l))}var E1=[[107.5,1.605],[110,1.576],[112,1.51],[114,1.365],[116,1.17],[118,.88],[120,.546],[122,.177],[124,-.199],[126,-.555],[128,-.844],[130,-1.014],[132.5,-1.057]],T1=[[184.4,-1.057],[186,-.993],[187,-.853],[188,-.676],[189,-.451],[190,-.203],[191,.096],[192,.375],[193,.616],[194,.82],[196,1.166],[198,1.45],[200,1.582],[202,1.605]];function ba(i){let t=un.store+(un.tank-un.store)*Me(75.5,107.5,i)+(-5.615-un.tank)*Me(200.8,216,i);i>340&&(t=b1(-5.615,un.store,Me(352,462,i)));let e=i<76||i>219?1.63:i<107.5?1.63-.025*Me(76,90,i):i<160?Gu(E1,i):Gu(T1,i)+.025*Me(214,219,i),n=i<160?180*Me(107.5,132.1,i):180+180*Me(184.4,201.3,i);return{x:t,y:e,r:i>216||i<100?0:n}}function Xu(i){return i<24?{on:!1,x:un.end}:i<216?{on:!0,x:0}:{on:!1,x:un.oven1+(un.booth-un.oven1)*Me(261.6,277.6,i)+(un.oven2-un.booth)*Me(580.4,602.9,i)+(un.end-un.oven2)*Me(665.8,699,i)}}var yr=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return 1-Math.pow(1-n,3)},Ea=(i,t,e)=>{let n=Wt((e-i)/(t-i),0,1);return n*n*n},ae={uPartOff:{value:Array.from({length:16},()=>new D(0,0,0))},uPartCol:{value:new Float32Array(16).fill(1)},uPartCut:{value:1},uBodyClay:{value:1},uRobClay:{value:1},uSkidClay:{value:1},uCarClay:{value:1}},w1={[ee.slab]:null,[ee.tank]:[15,18.2,[0,-3.5,0],31,33.8,[0,3.2,0],52,55.5],[ee.anode]:[14,17.5,[0,5,-3],31.5,34.2,[0,5.5,-2.5],52,55.5],[ee.cabinet]:[13.5,17,[-1.5,5.5,-4],33,35.8,[-1.5,6,-3],52,55.5],[ee.oven1]:[13,18,[4.5,7.5,-3.5],34,37.4,[4,7.5,-2.5],52,55.5],[ee.oven2]:[12.8,17.8,[5.5,8,-3],34.2,37.6,[5,8,-2],52,55.5],[ee.conveyor]:[16.5,20.5,[4.5,7.2,-2],36,39.8,[0,6.2,-1],54,60],[ee.grate]:[13.2,17.2,[1,6.5,-4],36.2,39.4,[0,5.8,-2.5],52,55.5],[ee.fence]:[12.5,16.5,[2,8.5,-5.5],36.5,39.8,[2,8,-4],52,55.5],[ee.rail]:[14.2,17.6,[-1,5.5,-3.5],36.8,39.6,[-1,5,2.5],52,55.5],[ee.arch]:[13,16.8,[2,7.5,-4],37,40,[1.5,7,-3],52,55.5],[ee.gantry]:[13.5,17.5,[-2,8.5,-4.5],39.5,42.2,[0,7.5,-2],52,55.5],[ee.cross]:[13.5,17.5,[-1,8.5,-4.5],40,42.4,[0,7.5,-2],52,55.5],[ee.drums]:[16.8,20.8,[-4.5,-5.2,4.5],45.8,50,[2.5,-4.5,4.5],60,66],[ee.plaque]:[13.5,17.2,[-2,5,3],35,38,[-1.5,5,2.5],52,55.5],[ee.box]:[14,17.8,[2.5,5.5,3.5],36,39,[2,5,3],52,55.5]};function qu(i,t){let e=ae.uPartOff.value,n=ae.uPartCol.value;if(i<=11||i>=67){for(let g=0;g<16;g++)e[g].set(0,0,0),n[g]=1;return ae.uPartCut.value=1,ae.uBodyClay.value=ae.uRobClay.value=ae.uSkidClay.value=ae.uCarClay.value=1,t&&(t.uFloor.value=1),{active:!1,floorVis:1,bodyOff:null,bodyVis:!0,skidOff:null,skidVis:!0,carOff:null,carVis:!0,robOffs:null,robVis:[!0,!0,!0,!0,!0,!0]}}let s=i>=21&&i<31;ae.uPartCut.value=i<21?1:Me(48.5,54.5,i);let r=i<24?1-Me(12.5,20.5,i):Me(34,49,i);t&&(t.uFloor.value=r);for(let g=0;g<16;g++){let _=w1[g];if(!_){e[g].set(0,0,0),n[g]=1;continue}let[m,p,S,y,x,T,A,w]=_;if(i<21){let P=Ea(m,p,i);P>=.999?e[g].set(0,-400,0):e[g].set(S[0]*P,S[1]*P,S[2]*P),n[g]=1}else if(i<y)e[g].set(0,-400,0),n[g]=0;else{let P=1-yr(y,x,i);e[g].set(T[0]*P,T[1]*P,T[2]*P),n[g]=Me(A,w,i)}}let o=[0,0,0],a=!0,l=[0,0,0],c=!0,u=[0,0,0],h=!0,d=Array.from({length:6},()=>[0,0,0]),f=[!0,!0,!0,!0,!0,!0];if(i<21){let g=Ea(13.5,18.4,i);o=[5.5*g,7.5*g,-1.8*g],a=g<.995,l=[5.5*g,7.5*g,-1.8*g],c=g<.995;let _=Ea(13.5,17.5,i);u=[-2.5*_,8*_,-3*_],h=_<.995;for(let m=0;m<6;m++){let p=m>=3,S=m%3*.45,y=Ea((p?14:12.8)+S,(p?18.2:17)+S,i);f[m]=y<.995,d[m]=p?[-8.5*y,1.8*y,5.2*y]:[2.2*y,8.2*y,-5*y]}ae.uBodyClay.value=ae.uRobClay.value=ae.uSkidClay.value=ae.uCarClay.value=1}else if(s){a=c=h=!1;for(let g=0;g<6;g++)f[g]=!1;ae.uBodyClay.value=ae.uRobClay.value=ae.uSkidClay.value=ae.uCarClay.value=0}else{let g=1-yr(39.8,42.6,i);h=i>=39.8,u=[0,7.2*g,-2*g];let _=1-yr(36.5,40,i);c=i>=36.5,l=[0,6*_,-1*_],a=i>=42,o=[0,5.5*(1-yr(42,46,i)),0];for(let m=0;m<6;m++){let p=m>=3,S=m%3*.55,y=(p?41.5:43.8)+S,x=y+2.8;f[m]=i>=y;let T=1-yr(y,x,i);d[m]=p?[-6*T,6.2*T,3*T]:[3.5*T,6.8*T,-3.5*T]}ae.uBodyClay.value=Me(52,56,i),ae.uCarClay.value=Me(52,55.5,i),ae.uSkidClay.value=Me(54,60,i),ae.uRobClay.value=Me(55,60.5,i)}return{active:!0,floorVis:r,bodyOff:o,bodyVis:a,skidOff:l,skidVis:c,carOff:u,carVis:h,robOffs:d,robVis:f}}var gl=15987438;function vr(i,t){let n=(t%750+750)%750,s=Math.floor(n),r=(s+1)%750,o=n-s,a=i.cam[s],l=i.cam[r];if(o<1e-6||!l)return a;let c=new Array(6);for(let u=0;u<6;u++)c[u]=a[u]+(l[u]-a[u])*o;return c}var A1={vdecl:"attribute float part; uniform vec3 uPartOff[16]; uniform float uPartCol[16]; uniform float uPartCut; varying float vPCol; varying float vPCut; varying float vPid;",vert:"int pid = int(part + .5); transformed += uPartOff[pid]; vPCol = uPartCol[pid]; vPCut = uPartCut; vPid = part;",decl:"varying float vPCol, vPCut, vPid;",pre:`
    int pidF = int(vPid + .5);
    // Subtle e-coat bath ripples and shallow submerged body silhouette shadow on tank top surface
    if (pidF == 1 && vW.y > -.31 && vPCol > .9) {
      float rip = sin(vW.x * 5.2 + uTime * .32) * cos(vW.z * 6.8 - uTime * .24) * .018
                + sin((vW.x * 1.1 - vW.z * 1.4) * 7.5 + uTime * .48) * .011;
      float activeRip = smoothstep(106., 116., uTime) * (1. - smoothstep(200., 216., uTime));
      base *= 1. + rip * (.35 + 1.15 * activeRip);
      // Faint pale-grey underwater silhouette just beneath surface when car dips in or rises out
      if (uSub.w > .001) {
        vec2 dp = (vW.xz - uSub.xz) / vec2(2.35, .95);
        float ell = 1. - smoothstep(.55, 1.08, dot(dp, dp));
        base = mix(base, base * .84 + vec3(.032, .032, .034), ell * uSub.w * .45);
      }
    }
    if (vPCol < .999 || (kind == 1 && pidF != 0 && vPCut < .999)) {
      float cm = (kind == 1 && pidF != 0) ? vPCut : vPCol;
      vec3 cl = vec3(.93, .92, .895);
      base = mix(cl, base, cm);
      aRough = mix(.78, aRough, cm);
      aMetal *= cm;
    }
  `,late:`
    if (vPCol < .999 && kind == 8) {
      vec3 clLit = vec3(.92, .91, .885) * (skyE(inverseTransformDirection(normal, viewMatrix)) + reflectedLight.directDiffuse / max(vec3(1e-4), diffuseColor.rgb));
      outgoingLight = mix(clLit, outgoingLight, vPCol);
    }
    if (int(vPid + .5) != 0 && kind == 1 && vPCut < .999) {
      vec3 clLit = vec3(.93, .92, .895) * (skyE(inverseTransformDirection(normal, viewMatrix)) + reflectedLight.directDiffuse / max(vec3(1e-4), diffuseColor.rgb));
      outgoingLight = mix(clLit, base, vPCut);
    }
  `,uniforms:{uPartOff:ae.uPartOff,uPartCol:ae.uPartCol,uPartCut:ae.uPartCut}};function Yu(i,{lens:t,extra:e,assets:n={}}={}){i.toneMapping=Sn,i.shadowMap.enabled=!0,i.shadowMap.type=or;let s=new Zs;s.userData.res=new kt(1080,680),s.background=new Ft(gl);let r=new Ue,o=Vu(s),a=zu().bake(n.plant);n.floor&&n.floor.isTexture?Dn.tFloor.value=n.floor:Dn.tFloor.value=ku(n.floor||new Uint8Array(4).fill(255),n.floor?2048:2,n.floor?464:2);let l=new ge(a.geometry(),Gi({},A1));l.castShadow=l.receiveShadow=!0,l.customDepthMaterial=Hu(ae),s.add(l);let c=e?.(s,n);return{S:s,cam:r,L:o,plant:l,tris:a.tris,film(u,h=[0,280,1080,960]){Dn.uTime.value=u,c?.(u);let d=vr(t,u);return pl(r,d,t,h),o.follow(d),i.getDrawingBufferSize(s.userData.res),i.render(s,r),d},free(u,h,d=[0,280,1080,960]){Dn.uTime.value=u,c?.(u),pl(r,h,t,d),o.follow(h),i.getDrawingBufferSize(s.userData.res),i.render(s,r)}}}var Qe=(i,t,e)=>i+(t-i)*e,pi=(i,t,e)=>Math.max(t,Math.min(e,i)),Zn=(i,t,e)=>{let n=pi((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Ra(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s===0?e[0]:s===t-1?e[t-2]:e[s-1]*e[s]<=0?0:2/(1/e[s-1]+1/e[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[t-1][0])return i[t-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,l=1-a;return i[r][1]*(1+2*a)*l*l+n[r]*o*a*l*l+i[r+1][1]*a*a*(3-2*a)-n[r+1]*o*a*a*l}}function Ku(i,t,e){let n=new ci(i.map(a=>new D(a[0],a[1],0)),e,"centripetal"),s=n.getLength(),r=Math.max(2,Math.round(s/t));n.arcLengthDivisions=r*6,n.updateArcLengths();let o=n.getSpacedPoints(r).map(a=>[a.x,a.y]);return e&&o.pop(),o}var C1=Ra([[.8,.945],[.96,.972],[1.25,.986],[1.55,.988],[1.78,.976],[2,.944],[2.18,.908],[2.33,.866],[2.5,.8]]);function Wi(i,t){let e=C1(t);if(i>1.85){let n=(i-1.85)/.77;e-=.15*n*n*n}if(i<-1.9){let n=(-1.9-i)/.54;e-=.035*n*n+.1*Math.pow(pi((-2.3-i)/.15,0,1.2),2.2)}return e+=.012*Zn(1.6,1.5,t)*Zn(-.95,-1.35,i)*Zn(1,1.35,t),e}var Zu=(i,t)=>{let n=(Wi(i+.004,t)-Wi(i-.004,t))/.008,s=(Wi(i,t+.004)-Wi(i,t-.004))/(2*.004),r=Math.hypot(n,s,1);return[-n/r,-s/r,1/r]},R1=[[-1.295,1.674],[-1.259,1.779],[-1.146,1.895],[-.943,2.055],[-.72,2.165],[-.539,2.207],[-.354,2.211],[-.2,2.195],[-.17,2.09],[-.212,1.891],[-.239,1.718],[-.243,1.482],[-.236,1.12],[-.262,1],[-.33,.963],[-.65,.963],[-.94,.966],[-1.015,1.02],[-1.045,1.1],[-1.116,1.261],[-1.213,1.492]],I1=[[.067,2.077],[.11,2.16],[.19,2.215],[.35,2.245],[.55,2.22],[.67,2.16],[.77,2.07],[.86,1.94],[.96,1.78],[1.036,1.64],[1.066,1.52],[1.045,1.3],[1,1.09],[.94,1.005],[.84,.986],[.5,.984],[.1,.982],[.03,1.02],[-.008,1.09],[-.034,1.28],[-.048,1.52],[-.015,1.78],[.03,1.95]],P1=[[-1.6,1.902],[-1.46,1.886],[-1.27,1.96],[-1.09,2.075],[-1.01,2.148],[-1.035,2.162],[-1.15,2.132],[-1.37,2.022]],L1=[[-2.15,.93],[-2.13,1.085],[-2.08,1.18],[-2,1.27],[-1.9,1.335],[-1.76,1.375],[-1.615,1.34],[-1.51,1.23],[-1.44,1.06],[-1.385,.885]],D1=[[1.1,.868],[1.128,.98],[1.158,1.1],[1.21,1.216],[1.303,1.305],[1.436,1.36],[1.6,1.376],[1.741,1.353],[1.855,1.307],[1.93,1.25],[1.984,1.17],[2.021,1.08],[2.05,1],[2.085,.965]],U1=[[2.085,.965],[2.2,.985],[2.3,1.018],[2.4,1.062],[2.49,1.125],[2.56,1.205],[2.6,1.3],[2.612,1.4],[2.6,1.49],[2.565,1.555],[2.49,1.59]],N1=[[2.49,1.59],[2.36,1.63],[2.213,1.655],[2.05,1.675],[1.883,1.69],[1.65,1.71],[1.5,1.742]],F1=[[1.5,1.742],[1.41,1.82],[1.317,1.9],[1.213,1.983],[1.11,2.067],[.98,2.185],[.9,2.262],[.84,2.3]],_l=Ra([[-2.44,1.783],[-2.25,1.775],[-2.05,1.785],[-1.84,1.85],[-1.64,1.96],[-1.4,2.105],[-1.18,2.215],[-.98,2.283],[-.78,2.312],[-.45,2.32],[0,2.322],[.4,2.32],[.66,2.313],[.84,2.3]]),O1=[[-2.44,1.783],[-2.432,1.66],[-2.418,1.5],[-2.413,1.34],[-2.39,1.18],[-2.325,1.035],[-2.24,.955],[-2.15,.93]],B1=(i,t,e)=>Array.from({length:e},(n,s)=>[Qe(i[0],t[0],s/e),Qe(i[1],t[1],s/e)]);function z1(i){let t=(n,s=i)=>Ku(n,s,!1).slice(0,-1),e=[];e.push(...t(O1),...t(L1),...B1([-1.385,.885],[1.1,.868],30),...t(D1),...t(U1),...t(N1),...t(F1));for(let n=0;n<=60;n++){let s=Qe(.84,-2.44,n/60);n<60&&e.push([s,_l(s)])}return e}var k1=i=>i.reduce((t,e,n)=>{let s=i[(n+1)%i.length];return t+e[0]*s[1]-s[0]*e[1]},0)/2,$u=(i,t)=>k1(i)*t<0?i.slice().reverse():i;function V1(i,t){let e=i.length;return i.map((n,s)=>{let r=i[(s+e-1)%e],o=i[(s+1)%e],a=[n[0]-r[0],n[1]-r[1]],l=[o[0]-n[0],o[1]-n[1]],c=Math.hypot(...a)||1,u=Math.hypot(...l)||1,h=[-a[1]/c-l[1]/u,a[0]/c+l[0]/u],d=h[0]*h[0]+h[1]*h[1],f=d>1e-6?Math.min(2/d,1.6):1;return[n[0]+h[0]*t*f,n[1]+h[1]*t*f]})}function H1(i,t,e){let n=[];for(let h of i)for(let d of h)n.push(d[0]);let s=Math.min(...n),r=Math.max(...n);for(let h=Math.ceil(s/t)*t;h<r;h+=t)n.push(h);n.sort((h,d)=>h-d),n=n.filter((h,d)=>!d||h-n[d-1]>1e-7);let o=[];for(let h of i)h.forEach((d,f)=>{let g=h[(f+1)%h.length];Math.abs(d[0]-g[0])>1e-9&&o.push(d[0]<g[0]?[d,g]:[g,d])});o.sort((h,d)=>h[0][0]-d[0][0]);let a=[],l=[],c=new Map,u=(h,d)=>{let f=Math.round(h*1e5)*1e7+Math.round(d*1e5),g=c.get(f);return g===void 0&&(g=a.length,a.push([h,d]),c.set(f,g)),g};for(let h=0;h<n.length-1;h++){let d=n[h],f=n[h+1],g=(d+f)/2;if(f-d<1e-6)continue;let _=(p,S)=>Qe(p[0][1],p[1][1],(S-p[0][0])/(p[1][0]-p[0][0])),m=o.filter(p=>p[0][0]<g&&p[1][0]>g).sort((p,S)=>_(p,g)-_(S,g));for(let p=0;p+1<m.length;p+=2){let S=m[p],y=m[p+1],x=[[d,_(S,d)],[f,_(S,f)],[f,_(y,f)],[d,_(y,d)]],T=Math.min(x[0][1],x[1][1]),A=Math.max(x[2][1],x[3][1]);for(let w=Math.floor(T/e);w*e<A;w++){let P=x;for(let[v,R]of[[1,w*e],[-1,-(w+1)*e]]){let F=[];P.forEach((O,H)=>{let W=P[(H+1)%P.length],L=O[1]*v-R,q=W[1]*v-R;if(L>=0&&F.push(O),L>=0!=q>=0){let k=L/(L-q);F.push([Qe(O[0],W[0],k),Qe(O[1],W[1],k)])}}),P=F}let M=P.map(v=>u(v[0],v[1])).filter((v,R,F)=>v!==F[(R+1)%F.length]);for(let v=1;v+1<M.length;v++)M[0]!==M[v]&&M[v]!==M[v+1]&&M[0]!==M[v+1]&&l.push(M[0],M[v],M[v+1])}}}return{pts:a,tri:l}}var Ju=[[0,.07],[0,.016],[.004,.012],[.036,.012],[.043,.001],[.05,0],[.08,0]],G1=[[0,.075],[0,.004],[.004,0],[.026,0],[.034,.007],[.06,.006],[.085,0],[.1,0]],W1=[[0,.035],[0,.004],[.004,0],[.03,0]];function X1(){let i=Yn(),t=$u(z1(.045),1),e=[[R1,Ju,.045],[I1,Ju,.045],[P1,W1,.035]].map(([m,p,S])=>[$u(Ku(m,S,!0),-1),p]),n=(m,p,S)=>(i.p.push(m[0],m[1],Wi(m[0],m[1])-p),i.n.push(...S),i.p.length/3-1),s=(m,p)=>{let S=m.length,y=[],x=p(0).length,T=m.map((A,w)=>{let P=m[(w+S-1)%S],M=m[(w+1)%S],v=M[0]-P[0],R=M[1]-P[1],F=Math.hypot(v,R)||1;return[-R/F,v/F]});for(let A=0;A<x;A++)y.push(V1(m,1).map((w,P)=>{let M=p(P)[A][0],v=[(w[0]-m[P][0])*M,(w[1]-m[P][1])*M];return[m[P][0]+v[0],m[P][1]+v[1]]}));for(let A=0;A<x-1;A++){let w=[],P=[];for(let M=0;M<S;M++){let v=p(M),R=v[A+1][0]-v[A][0],F=v[A+1][1]-v[A][1],O=Math.hypot(R,F)||1,H=Zu(y[A][M][0],y[A][M][1]),W=O===1&&!R&&!F?[H[0]+T[M][0],H[1]+T[M][1],H[2]]:[H[0]*R/O+T[M][0]*F/O,H[1]*R/O+T[M][1]*F/O,H[2]*R/O],L=Math.hypot(...W)||1,q=W.map(k=>k/L);w.push(n(y[A][M],v[A][1],q)),P.push(n(y[A+1][M],v[A+1][1],q))}for(let M=0;M<S;M++){let v=(M+1)%S;i.i.push(w[M],w[v],P[v],w[M],P[v],P[M])}}return y[x-1]},r=G1,o=[[0,.04],[0,.004],[.004,0],[.026,0],[.034,0],[.06,0],[.085,0],[.1,0]],a=o.map(([m,p])=>[m*.32,p]),l=m=>m[0]>-2.16&&m[0]<-1.38&&m[1]<1.385&&m[1]>.9||m[0]>1.1&&m[0]<2.09&&m[1]<1.385&&m[1]>.9,c=m=>m[1]>1.4||m[1]<.93&&m[0]>-1.4&&m[0]<1.12||m[0]>.8&&m[1]>1.6,u=m=>m[1]>_l(m[0])-.004&&m[0]<.85,h=o.map(([m])=>[m*.32,0]),d=s(t,m=>{let p=t[m];return u(p)&&p[0]>-1.08?h:l(p)?r:c(p)?a:o}),f=e.map(([m,p])=>s(m,()=>p)),g=H1([d,...f],.07,.07),_=i.p.length/3;for(let m of g.pts)n(m,0,Zu(m[0],m[1]));for(let m of g.tri)i.i.push(_+m);return i}function se(i,t=[0,1,0]){let e=Yn(),n=i.length,s=i[0].length,r=(l,c)=>i[l][c],o=0;for(let l=0;l<n;l++)for(let c=0;c<s;c++){let u=r(l,Math.max(c-1,0)),h=r(l,Math.min(c+1,s-1)),d=r(Math.max(l-1,0),c),f=r(Math.min(l+1,n-1),c),g=[h[0]-u[0],h[1]-u[1],h[2]-u[2]],_=[f[0]-d[0],f[1]-d[1],f[2]-d[2]],m=g[1]*_[2]-g[2]*_[1],p=g[2]*_[0]-g[0]*_[2],S=g[0]*_[1]-g[1]*_[0],y=Math.hypot(m,p,S)||1;e.p.push(...r(l,c)),e.n.push(m/y,p/y,S/y),o+=m*t[0]+p*t[1]+S*t[2]}let a=o<0;if(a)for(let l=0;l<e.n.length;l++)e.n[l]=-e.n[l];for(let l=0;l<n-1;l++)for(let c=0;c<s-1;c++){let u=l*s+c,h=u+1,d=u+s+1,f=u+s;a?e.i.push(u,d,h,u,f,d):e.i.push(u,h,d,u,d,f)}return e}var fe=(i,t,e)=>Array.from({length:e+1},(n,s)=>Qe(i,t,s/e)),Ta=i=>-1.19+.26*Math.pow(Math.abs(i)/.84,2.4),xl=i=>.885-.075*Math.pow(Math.abs(i)/.84,2.2),Xe=.605,Aa=i=>-.865+.1*Math.pow(i/Xe,2),Ca=i=>.71-.1*Math.pow(i/Xe,2);function wa(i,t){let e=Math.abs(t),n=pi((e-Xe)/.19,0,1.4),s=pi(t,-Xe,Xe),r=Aa(s),o=Ca(s),a=2.362-.013*Math.min(1,e/Xe)**2-.029*n-.004*((pi(i,r,o)-0)/.85)**2;if(i<r){let l=(r-i)/.33;a-=(.085*l+.02*l*l)*(1-.45*Math.min(1,n))}if(i>o){let l=(i-o)/.175;a-=.046*l*(1-.55*Math.min(1,n))+.004*l*l}return a}function q1(i){let e=fe(-Xe,Xe,28),n=[],s=(c,u)=>Qe(Aa(c),Ca(c),u);for(let c of fe(0,1,22))n.push(e.map(u=>{let h=s(u,c);return[h,wa(h,u)+.004,u]}));i(se(n));let r=(c,u)=>{let h=wa(c,u),d=Math.max((Math.abs(u)-Xe)/.2,(Aa(pi(u,-Xe,Xe))-c)/.3,(c-Ca(pi(u,-Xe,Xe)))/.2,0);return h-.008*Math.min(1,d*3)+.004*Math.max(0,1-d*5)};for(let c of[-1,1]){let u=[];for(let h of fe(-1,.86,26))u.push(fe(Xe,.795,5).map(d=>{let f=pi(h,Ta(d)-.02,xl(d));return[f,r(f,d),d*c]}));i(se(u))}let o=[],a=[];for(let c of e)o.push(fe(0,1,9).map(u=>{let h=Qe(Aa(c),Ta(c),u);return[h,r(h,c),c]})),a.push(fe(0,1,7).map(u=>{let h=Qe(Ca(c),xl(c),u);return[h,r(h,c),c]}));i(se(o)),i(se(a));for(let c of[-1,1]){let u=[],h=[];for(let d of fe(Xe,.8,4))u.push(fe(0,1,9).map(f=>{let g=Qe(-1,Ta(d),f);return[g,r(g,d),d*c]}));i(se(u))}for(let[c,u]of[[Ta,-1],[xl,1]]){let h=fe(-.8,.8,32).map(d=>{let f=c(d),g=r(f,d);return[[f,g,d],[f+u*.006,g-.012,d],[f+u*.002,g-.055,d],[f-u*.05,g-.075,d],[f-u*.13,g-.07,d]]});i(se(h,[u,.2,0]))}for(let c of[-1,1]){let u=d=>{let f=wa(d,.8)-.01,g=Zn(-.8,-.77,d)*Zn(.63,.6,d),_=Zn(-.6,-.57,d)*Zn(.69,.66,d),m=.017;return[[.795,f],[.801,f+m*g],[.838,f+m*g-.0015],[.842,f-.007],[.848,f-.008],[.853,f-.008+(m-.001)*_],[.889,f-.016+m*_-.0015],[.894,f-.024]]};for(let d=0;d<7;d++){let f=[];for(let g of[...fe(-1,-.55,24),...fe(-.53,.55,14),...fe(.57,.84,20)]){let _=u(g);f.push([[g,_[d][1],_[d][0]*c],[g,_[d+1][1],_[d+1][0]*c]])}i(se(f,[0,1,.3*c]))}let h=[];for(let d of fe(-1.08,.84,44)){let f=u(d)[7],g=_l(d)-.03,_=Wi(d,g),m=[];for(let p of fe(0,1,5)){let S=p*Math.PI/2;m.push([d,Qe(g,f[1],Math.cos(S)),Qe(f[0],_,Math.sin(S))*c])}h.push(m)}i(se(h,[0,.6,c]))}let l=[];for(let c of fe(-1.05,.8,14))l.push(fe(-.82,.82,14).map(u=>[c,wa(c,u)-.05,u]));i(se(l,[0,-1,0]))}function Qu(i,t){let e=(h,d)=>i(h,t,d),n=(h,d,f,g,_,m,p=.008)=>e(ln(d-h,g-f,m-_,p),Ut((h+d)/2,(f+g)/2,(_+m)/2)),s=h=>{h(1),h(-1)},r=X1();e(r),e(r,new Gt().makeScale(1,1,-1)),q1(e);let o=(h,d,f,g,_=.012)=>{let m=new D(...h),p=new D(...d),S=p.clone().sub(m),y=S.length();S.normalize();let x=Math.abs(S.y)>.9?new D(1,0,0):new D(0,1,0),T=x.clone().cross(S).normalize(),A=S.clone().cross(T),w=new Gt().makeBasis(T,A,S);w.setPosition(m.add(p).multiplyScalar(.5)),e(ln(f,g,y,_),w)};s(h=>{let d=[[-1.42,.885],[-1.36,1.02],[1.06,1.02],[1.12,.87]];e(se([[[-1.4,.885,.9*h],[1.12,.87,.9*h]],[[-1.4,.88,.8*h],[1.12,.865,.8*h]]],[0,-1,0])),e(se([[[-1.4,.88,.8*h],[1.12,.865,.8*h]],[[-1.36,1.035,.8*h],[1.1,1.035,.8*h]]],[0,0,-h])),e(se([[[-1.36,1.035,.8*h],[1.1,1.035,.8*h]],[[-1.36,1.035,.885*h],[1.1,1.035,.885*h]]])),e(se([[[-1.36,1.035,.885*h],[1.1,1.035,.885*h]],[[-1.36,.985,.91*h],[1.1,.985,.91*h]]],[0,.3,h]))});let a=h=>.915+.0095*Math.sin((h+1.3)*Math.PI*2/.235),l=fe(-1.27,1.24,98);for(let[h,d]of[[-.8,-.31],[.31,.8]])e(se(l.map(f=>[[f,a(f),h],[f,a(f),(h+d)/2],[f,a(f),d]]),[0,-1,0])),e(se(fe(-1.27,1.24,14).map(f=>fe(h,d,4).map(g=>[f,.94,g])))),e(se([[[-1.27,.94,h],[-1.27,.94,d]],[[-1.27,.9,h],[-1.27,.9,d]]],[-1,0,0]));let c=[[-.31,.94],[-.282,1],[-.235,1.065],[-.17,1.12],[-.09,1.15],[0,1.157],[.09,1.15],[.17,1.12],[.235,1.065],[.282,1],[.31,.94]],u=new ci(c.map(h=>new D(0,h[1],h[0])),!1,"centripetal").getSpacedPoints(24);e(se(fe(-1.18,1.26,20).map(h=>{let d=1+.25*Zn(.7,1.25,h);return u.map(f=>[h,.94+(f.y-.94)*d,f.z])})));for(let h of[-.42,.18,.78])n(h-.035,h+.035,.925,.97,-.32,.32,.006);for(let h of[-.75,-.07,.56])s(d=>n(h-.13,h,.92,.998,d>0?.27:-.81,d>0?.81:-.27,.005));e(se(fe(-1.04,-2.36,6).map(h=>fe(-.82,.82,6).map(d=>[h,1.335,d])))),e(se([[[-1.04,1.335,-.82],[-1.04,1.335,.82]],[[-1.042,1.305,-.82],[-1.042,1.305,.82]],[[-1.1,1.3,-.82],[-1.1,1.3,.82]]],[1,0,0])),s(h=>{e(se([[[-2.34,.95,.7*h],[-1.36,.95,.7*h]],[[-2.36,1.33,.74*h],[-1.1,1.33,.74*h]]],[0,0,h]))}),s(h=>e(se([[[-2.36,1.335,.8*h],[-1.34,1.335,.8*h]],[[-2.36,1.75,.88*h],[-1.34,1.9,.88*h]]],[0,0,-h]))),e(se([[[-1.94,1.765,-.9],[-1.94,1.765,.9]],[[-1.62,1.775,-.9],[-1.62,1.775,.9]]])),e(se([[[-1.94,1.765,-.9],[-1.94,1.765,.9]],[[-1.95,1.7,-.9],[-1.95,1.7,.9]]],[-1,0,0])),e(se([[[-1.62,1.775,-.9],[-1.62,1.775,.9]],[[-1.6,1.66,-.88],[-1.6,1.66,.88]],[[-1.34,1.335,-.82],[-1.34,1.335,.82]]],[1,0,0]));{let h=(d,f)=>{let g=Qe(-2.325,-2.44,Zn(1,1.7,d))+f,_=Wi(-2.4,d)-.06-f*.7,m=[];for(let p of fe(-1,1,30)){let S=Math.abs(p),y=Math.pow(Math.max(0,(S-.8)/.2),2.2);m.push([g-.035*(1-S*S)+.05*y,d,p*_+Math.sign(p)*.035*y])}return m};e(se(fe(1,1.783,10).map(d=>h(d,0)),[-1,0,0])),e(se([h(1.783,0),h(1.79,.02),h(1.785,.07),h(1.73,.075),h(1.7,.035)])),e(se(fe(1.72,1.04,6).map(d=>h(d,.05)),[1,0,0]))}{let h=fe(-1,1,24),d=.955,f=m=>.045*(1-m*m),g=m=>[1.525+f(m),1.767+.012*(1-m*m),m*d],_=m=>[1.305+f(m),1.782+.012*(1-m*m),m*(d-.02)];e(se([h.map(g),h.map(_)])),e(se([h.map(m=>{let p=g(m);return[p[0]-.01,1.66,p[2]]}),h.map(g)],[1,0,0])),e(se([h.map(_),h.map(m=>{let p=_(m);return[p[0]-.01,1.7,p[2]]})],[-1,0,0])),e(se([h.map(m=>[1.27,.93,m*.8]),h.map(m=>[1.33,1.25,m*.86]),h.map(m=>[1.44,1.66,m*.93])],[1,0,0]))}s(h=>{e(Je([[0,-.02],[.15,-.02],[.172,0],[.142,.412],[.136,.42],[.126,.422],[0,.422]],40,28),Ut(1.655,1.289,.7*h)),o([1.5,1.735,.915*h],[1.93,1.69,.915*h],.075,.045),o([1.86,1.678,.862*h],[2.47,1.65,.8*h],.085,.05),o([1.28,1.1,.5*h],[2.44,1.16,.55*h],.11,.13,.02),n(2.42,2.5,1.14,1.66,h>0?.74:-.83,h>0?.83:-.74,.012)}),o([2.45,1.665,-.83],[2.45,1.665,.83],.085,.06),o([2.46,1.17,-.79],[2.46,1.17,.79],.12,.12,.03),n(2.43,2.48,1.2,1.66,-.055,.055,.01)}var Y1={front:2.915,rear:-3.01,L:2.755,w:.534,c:.811,top:3.64},Xi={c:2500909,r:.42},Ts={c:4880548,r:.4},Ia={c:12172481,r:.3,m:.55};function ju(){let i=new Ge,t=new Ge,e=new Ge,n=new Ge,s=Y1;for(let[l,c]of[[s.front,1],[s.rear,-1]]){i.box(l-.143,l+.143,3.35,s.top,-2.1,2.1,Ts,.008),i.box(l-.21,l+.21,3.61,3.94,-.21,.21,Xi,.01),i.add(xe(.15,.15,.085,36,.01),Ia,Ut(l,3.98,0)),i.add(xe(.142,.142,.16,32,.012),Xi,Ut(l,3.275,0)),i.add(xe(.124,.124,1.42,32,.004),Ts,Ut(l,2.61,0));for(let u of[-2,2])i.box(l+c*.15-.075,l+c*.15+.125*c+.075,3.352,3.495,u-.075,u+.07,Xi,.02);t.add(ln(.35,.42,.35,.008),Xi,Ut(l,0,0)),t.add(xe(.22,.22,.13,36,.02),Xi,Ut(l-c*.235,0,0,0,0,Math.PI/2)),t.add(xe(.08,.08,1.12,28,.003),Ia,Ut(l,.77,0)),t.add(xe(.1,.1,.035,28,.006),Xi,Ut(l,1.32,0)),e.add(xe(.096,.096,1,28,.002),Ia,Ut(l,-.5,0))}for(let l of[-1.99,1.99])i.box(s.rear+.1,s.front-.1,3.485,3.61,l-.062,l+.062,Ts,.006);let r=.07,o=-s.c,a=r/2;for(let l of[-s.w,s.w]){n.box(-s.L-a,s.L+a,o-a,o+a,l-a,l+a,Ts,.006);for(let c of[-1.87,-.745,.745,1.87])n.box(c-.07,c+.07,o+a,o+a+.045,l-.05,l+.05,Xi,.006)}for(let l of[-1,1]){n.box(l*s.L-a,l*s.L+a,o-a,o+a,-s.w,s.w,Ts,.006);for(let c of[-s.w,s.w])n.bar([l*s.L,o,c],[l*(s.L-.02),-.06,c*.1],.06,.06,Ts,.006)}return{frame:i,drop:t,stage:e,cradle:n}}var Pa={rest:-5.659,body:-.07,pin:.905};function td(){let i=new Ge,t={c:3816769,r:.45},e=[-1.871,-.809,.809,1.871];for(let n of[-.52,.52]){i.box(-2.58,2.58,.495,.567,n-.0575,n+.0575,t,.006);for(let s of[-1,1])i.bar([s*2.545,.53,n],[s*2.705,.583,n],.115,.072,t,.008)}for(let n of e){i.box(n-.0525,n+.0525,.567,.65,-.72,.72,t,.006);for(let s of[-.7,.7])i.box(n-.0525,n+.0525,.563,.837,s-.0525,s+.0525,t,.008),i.add(xe(.044,.044,.072,20,.01),Ia,Ut(n,.87,s))}return i}var Pe={x:[-1.808,.259,2.326],zn:2.47,zf:-2.39,d1:1.705,a1:.456,a2:1.457,a3:1.593,l5:.632,lt:.56},La=.036,xn={c:16756244,r:.4};var Se={c:3817026,r:.42},mi={c:1513498,r:.4},ed={c:3487804,r:.4},Z1={c:9475226,r:.5},vl={c:16052974,r:.32},yl={c:12172480,r:.24,m:.85},id={c:14869735,r:.3,m:.4},sd={c:15964714,r:.4},$1={c:10118416,r:.7},Mr=(i,t,e,n=14,s=0,r=0)=>{let o=Math.acos((i-e)/t),a=[];for(let l=0;l<=n;l++){let c=-o+2*o*l/n;a.push([t+e*Math.cos(c),r+e*Math.sin(c)])}for(let l=0;l<=n*2;l++){let c=o+(2*Math.PI-2*o)*l/(n*2);a.push([i*Math.cos(c),s+i*Math.sin(c)])}return a},rd=new Gt().makeBasis(new D(0,0,1),new D(0,1,0),new D(-1,0,0)),qi=(i,t,e,n,s,r=.01)=>i.add(gr(t,-n,-e,r),s,rd),Un=(i,t,e,n,s,r,o,a=32,l=.008,c=t)=>i.add(xe(t,c,n-e,a,l),o,Ut((e+n)/2,s,r,0,0,-Math.PI/2)),$n=(i,t,e,n,s,r,o=36,a=.006,l=0,c=0)=>i.add(xe(t,e,s-n,o,a),r,Ut(l,c,(n+s)/2,Math.PI/2)),nd=(i,t,e,n,s,r,o=.012)=>{for(let a=0;a<t;a++){let l=(a+.5)/t*2*Math.PI;Un(i,o,n,n+.012,s+e*Math.sin(l),r+e*Math.cos(l),id,8,.003)}};function J1(i){i.box(-.447,.447,0,.336,-.447,.447,Z1,.008),i.box(-.5,.5,.336,.363,-.5,.5,ed,.004),i.box(-.395,.395,.363,.392,-.395,.395,ed,.004);for(let e of[-.357,.357])for(let n of[-.357,.357])i.add(Sa(.024,14,8),id,Ut(e,.396,n,0,0,0,1,.6,1));let t=new Gt().makeRotationX(-Math.PI/2);i.add(gr(ul([[-.3,-.3,.05],[.3,-.3,.05],[.3,.3,.05],[-.3,.3,.05]],4),.39,.652,.012),Se,t),i.box(.27,.46,.6,.78,-.22,.02,Se,.012);for(let e of[-.15,-.04])Un(i,.035,.46,.53,.69,e,Se,14)}function K1(i){i.add(Je([[.28,.652],[.33,.656],[.352,.675],[.37,.71],[.376,.755],[.366,.82],[.34,.88],[.322,.93],[.319,.96],[.323,.985],[.328,.989],[.332,1],[.35,1.06],[.367,1.12],[.374,1.18],[.366,1.235],[.335,1.274],[.27,1.287],[0,1.287]],56,50),xn),i.add(Je([[.3255,.98],[.3285,.992]],56),$1);let t=[.456,1.705],e=.252,n=[[-.3,1.2],[.375,1.2],[.375,1.285]],s=(c,u,h)=>{let d=t[0]-c,f=t[1]-u,g=Math.hypot(d,f),_=Math.atan2(f,d)+h*Math.asin(e/g),m=Math.sqrt(g*g-e*e);return[c+m*Math.cos(_),u+m*Math.sin(_)]},r=s(.375,1.285,-1),o=s(-.3,1.515,1),a=Math.atan2(r[1]-t[1],r[0]-t[0]),l=Math.atan2(o[1]-t[1],o[0]-t[0]);for(let c=0;c<=20;c++){let u=a+(l-a)*c/20;n.push([t[0]+e*Math.cos(u),t[1]+e*Math.sin(u)])}n.push([-.3,1.515]),qi(i,n,-.27,.108,xn,.012),Un(i,.176,-.285,-.265,t[1],t[0],Se,40,.004),Un(i,.112,-.4,-.28,t[1],t[0]-.01,Se,24,.025),Un(i,.06,-.44,-.39,t[1],t[0]-.01,Se,6,.01),i.add(xe(.122,.122,.43,28,.02),Se,Ut(.2,1.5,-.09)),i.add(xe(.085,.085,.16,20,.02),Se,Ut(.2,1.78,-.09))}function Q1(i){let t=Mr(.255,1.457,.245,16),e=.05,n=Mr(.255-e,1.457,.245-e,16);qi(i,t,.11,.335-e,xn,.006);let s={p:[],n:[],i:[]},r=t.length;for(let a=0;a<r;a++){let l=(a+1)%r,c=t[a],u=t[l],h=n[l],d=n[a],f=u[0]-c[0],g=u[1]-c[1],_=Math.hypot(f,g)||1,m=g/_*Math.SQRT1_2,p=-f/_*Math.SQRT1_2,S=s.p.length/3;for(let[y,x]of[[c,.335-e],[u,.335-e],[h,.335],[d,.335]])s.p.push(x,y[1],y[0]),s.n.push(Math.SQRT1_2,p,m);s.i.push(S,S+2,S+1,S,S+3,S+2)}i.add(s,xn),qi(i,n,.3,.3352,xn,5e-4),Un(i,.172,.333,.352,0,0,Se,40,.004),nd(i,8,.125,.352,0,0),Un(i,.137,.333,.35,0,1.457,Se,36,.004),nd(i,8,.1,.35,0,1.457,.01);let o=.326;i.add(fi([[.2,.4,0],[.215,.5,.1],[.25,.55,.21],[.3,.5,.31],[o,.425,.44],[o,.413,.62],[o,.413,1],[o,.4,1.32],[o,.385,1.475]],.036,12,{seg:48}),mi);for(let a of[.398,.857,1.298])i.at(Ut(.27,.3,a,0,0,-.5),l=>l.add(ln(.1,.23,.07,.01),Se,Ut(0,0,0))),$n(i,.056,.056,a-.036,a+.036,Se,18,.01,o,.413)}function j1(i){qi(i,Mr(.236,.6,.112,12),-.188,.1,xn,.012),qi(i,Mr(.24,.6,.116,12),-.206,-.186,xn,.006),qi(i,[[-.35,.155],[-.35,-.1],[-.12,-.17],[.1,-.15],[.1,.155]],-.19,.07,xn,.008);for(let t of[-.127,.007])i.add(ln(.118,.15,.19,.03),Se,Ut(t,.035,-.44));Un(i,.05,.1,.33,.06,-.19,Se,16),i.add(Je([[0,.3],[.19,.3],[.186,.55],[.172,.74],[.137,1.166],[0,1.166]],44,30),xn,Ut(0,0,0,Math.PI/2)),$n(i,.131,.131,1.16,1.312,Se,44,.004);for(let[t,e]of[[.665,.8],[1,1.105]])i.box(-.125,.125,.02,.152,t,e,Se,.01);i.box(-.2085,-.2,-.072,.13,.441,.459,Se,0),i.add(gr([[.682,.088],[.686,-.012],[.588,-.028],[.603,.022],[.498,.072]],.2065,.2075,0),vl,rd),i.add(fi([[.25,.15,-.135],[.246,.235,-.07],[.22,.285,.04],[.15,.305,.2],[.07,.29,.4],[.01,.25,.6],[0,.21,.8],[0,.185,1.02]],La,12,{seg:48,cap:!0}),mi)}function tx(i){$n(i,.127,.127,-.285,-.19,xn,44,.01);let t=Mr(.112,.152,.112,12).map(e=>[e[0]-.152,e[1]]);for(let e of[-1,1])qi(i,t,e>0?.074:-.142,e>0?.142:-.074,xn,.014),Un(i,.077,e>0?.14:-.146,e>0?.146:-.14,0,0,Se,40,.002)}function ex(i){Un(i,.098,-.074,.074,0,0,xn,32,.004),$n(i,.088,.088,0,.24,sd,36,.004)}function nx(i){let t=Pe.l5;$n(i,.1,.113,.222,.243,yl,44,.003),$n(i,.113,.113,.24,.3,yl,44,.004),$n(i,.125,.125,.298,.354,Se,44,.008),$n(i,.113,.113,.352,.414,yl,44,.006),$n(i,.091,.091,.41,t,Se,36,.004);let e=(n,s,r,o,a,l=.004)=>i.add(xe(s,n,o-r,48,l),a,Ut(0,-(r+o)/2,t));e(.09,.09,-.1,.066,Se,.005),e(.0921,.0921,.066,.372,vl),e(.0948,.0943,.181,.22,Se,.002),i.add(Je([[0,-.3689],[.1165,-.3689],[.1204,-.3705],[.1217,-.3745],[.1217,-.416],[.1207,-.4205],[.1175,-.4238],[.06,-.4465],[0,-.4465]],64,20),vl,Ut(0,0,t)),i.box(.085,.103,-.205,-.09,t-.062,t+.02,sd,.004),i.add(fi([[0,.15,.44],[-.05,.135,.5],[-.085,.07,.535],[-.085,0,t-.085],[-.075,-.08,t-.08],[-.095,-.195,t-.048]],.013,9,{seg:26}),mi),i.add(fi([[0,.15,.44],[.01,.155,.51],[-.03,.13,.575],[-.08,.07,t-.02],[-.098,-.03,t-.02],[-.107,-.238,t+.012]],.013,9,{seg:26}),mi)}function ix(i){let t=i.p.length/3;i.add(Je([[0,-.545],[.095,-.5535],[.1135,-.5605],[.1158,-.5596],[.1164,-.557],[.115,-.548],[.1056,-.531],[.0914,-.507],[.0745,-.478],[.0594,-.452],[.0545,-.443],[0,-.443]],72,26),{c:9539985,r:1,m:0,k:7});for(let e=t;e<i.p.length/3;e++)i.s[e*4]=Math.round(255*Math.max(0,Math.min(1,(-i.p[e*3+1]-.443)/.1175)));for(let e=0;e<6;e++)i.at(Ut(0,0,0,0,e/3*Math.PI),n=>n.add(ln(.028,.025,.023,.002),Se,Ut(.0935,-.482,0,0,0,.62)))}function sx(){let i={};for(let[t,e]of Object.entries({base:J1,link1:K1,link2:Q1,link3:j1,link4:tx,link5:ex,link6:nx,bell:ix})){let n=new Ge;e(n),i[t]=n}return i}var VM=new D(1,0,0),HM=new D(0,0,1),rx=i=>i<3?Ut(Pe.x[i],0,Pe.zf):Ut(Pe.x[i-3],0,Pe.zn,0,Math.PI);function ox(i,t,e={}){let[n,s,r,o,a,l,c=0]=t,u=Pe;e.base=i,e.link1=i.clone().multiply(Ut(0,0,0,0,n)),e.link2=e.link1.clone().multiply(Ut(0,u.d1,u.a1,-s));let h=u.d1+u.a2*Math.sin(s),d=u.a1+u.a2*Math.cos(s);return e.link3=e.link1.clone().multiply(Ut(0,h,d,-r)),e.link4=e.link3.clone().multiply(Ut(0,0,u.a3,0,0,o)),e.link5=e.link4.clone().multiply(Ut(0,0,0,a)),e.link6=e.link5.clone().multiply(Ut(0,0,0,0,0,l)),e.bell=e.link6.clone().multiply(Ut(0,0,u.l5,0,c)),e}function ax(i,t,e,n=null){let s=i.clone().invert(),r=t.clone().applyMatrix4(s),o=e.clone().transformDirection(s).normalize(),a=Pe,l=r.clone().addScaledVector(o,-a.lt),c=n?n.clone().transformDirection(s):new D(0,0,1);c.addScaledVector(o,-c.dot(o)).normalize();let u=l.clone().addScaledVector(c,-a.l5),h=Math.atan2(u.x,u.z),d=Math.hypot(u.x,u.z)-a.a1,f=u.y-a.d1,g=Math.hypot(d,f),_=Math.min(g,a.a2+a.a3-.001),m=Math.atan2(f,d),p=(a.a2*a.a2+_*_-a.a3*a.a3)/(2*a.a2*_),S=m+Math.acos(Math.max(-1,Math.min(1,p))),y=a.a2*Math.sin(S),x=a.a2*Math.cos(S),T=Math.atan2(f-y,d-x),A=new Gt().makeRotationY(h).multiply(new Gt().makeRotationX(-T)),w=c.clone().applyMatrix4(A.clone().invert()),P=o.clone().applyMatrix4(A.clone().invert()),M=Math.acos(Math.max(-1,Math.min(1,w.z))),v=Math.atan2(w.x,-w.y);Math.abs(v)>Math.PI/2&&(v-=Math.sign(v)*Math.PI,M=-M),Math.abs(Math.sin(M))<1e-4&&(v=0);let R=new Gt().makeRotationZ(v).multiply(new Gt().makeRotationX(M)),F=P.applyMatrix4(R.invert()),O=Math.atan2(F.x,-F.y);return{q:[h,S,T,v,M,O],over:g-(a.a2+a.a3)}}var ws={x:[-1.875,.287,2.49],y:2.935,z:.8,tilt:20.5*Vi};function Ua(i,t={p:new D,d:new D,a:new D}){let e=i<3?1:-1,n=i<3?Pe.zf:Pe.zn,s=ws.x[i%3],r=s-Pe.x[i%3],o=Math.hypot(r,ws.z),a=r/o,l=e*ws.z/o,c=ws.tilt;return t.p.set(s,ws.y,n+e*ws.z),t.a.set(a,0,l),t.d.set(-a*Math.sin(c),-Math.cos(c),-l*Math.sin(c)),t}var Ml=class{constructor(t,e=6,n=26,s=10){this.n=e,this.seg=n,this.rad=s;let r=e*(n+1)*s,o=new Fe,a=[];this.pos=new Float32Array(r*3),this.nor=new Float32Array(r*3);for(let u=0;u<e;u++)for(let h=0;h<n;h++)for(let d=0;d<s;d++){let f=u*(n+1)*s,g=f+h*s+d,_=f+h*s+(d+1)%s;a.push(g,_,_+s,g,_+s,g+s)}o.setAttribute("position",new Qt(this.pos,3).setUsage(di)),o.setAttribute("normal",new Qt(this.nor,3).setUsage(di)),o.setIndex(a);let l=new Uint8Array(r*3),c=new Uint8Array(r*4);for(let u=0;u<r;u++)l[u*3]=mi.c>>16,l[u*3+1]=mi.c>>8&255,l[u*3+2]=mi.c&255,c[u*4]=mi.r*255,c[u*4+2]=255;o.setAttribute("color",new Qt(l,3,!0)),o.setAttribute("surf",new Qt(c,4,!0)),o.setAttribute("vis",new Qt(new Uint8Array(r).fill(120),1,!0)),this.mesh=new ge(o,t),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.v=Array.from({length:10},()=>new D)}set(t,e,n,s=1.14){let r=this.v,{seg:o,rad:a,pos:l,nor:c}=this,u=r[5],h=r[6],d=r[7],f=r[8],g=Math.cos(s/2),_=Math.sin(s/2),m=(S,y,x)=>S.set(0,y*g-x*_,Pe.a3+y*_+x*g).applyMatrix4(e);r[0].set(0,.19,1.02).applyMatrix4(e),m(r[1],.26,-.25),m(r[2],.37,0),m(r[3],.32,.235),r[4].set(0,.15,.45).applyMatrix4(n),f.set(1,0,0).transformDirection(e);let p=t*(o+1)*a*3;for(let S=0;S<=o;S++){let y=Math.min(3,Math.floor(S/o*4)),x=S/o*4-y,T=x*x,A=T*x,w=r[y],P=r[y+1],M=y?r[y-1]:w,v=y<3?r[y+2]:P,R=y?.5:1,F=y<3?.5:1;for(let O of["x","y","z"]){let H=(P[O]-M[O])*R,W=(v[O]-w[O])*F;u[O]=(2*A-3*T+1)*w[O]+(A-2*T+x)*H+(3*T-2*A)*P[O]+(A-T)*W,h[O]=(6*T-6*x)*(w[O]-P[O])+(3*T-4*x+1)*H+(3*T-2*x)*W}h.normalize(),f.addScaledVector(h,-f.dot(h)).normalize(),d.crossVectors(h,f);for(let O=0;O<a;O++){let H=2*Math.PI*O/a,W=Math.cos(H),L=Math.sin(H),q=f.x*W+d.x*L,k=f.y*W+d.y*L,j=f.z*W+d.z*L;c[p]=q,c[p+1]=k,c[p+2]=j,l[p]=u.x+q*La,l[p+1]=u.y+k*La,l[p+2]=u.z+j*La,p+=3}}}done(){this.mesh.geometry.attributes.position.needsUpdate=this.mesh.geometry.attributes.normal.needsUpdate=!0}},Da=class{constructor(t,e,n={}){let s=sx();this.links={},this.tris=0;let r=e();for(let o in s){let a=n[o]?s[o].bake(n[o]):s[o],l=new Ri(a.geometry(),r,6);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,this.links[o]=l,t.add(l),this.tris+=a.tris*6}this.hoses=new Ml(e()),t.add(this.hoses.mesh),this.M=[0,1,2,3,4,5].map(rx),this.q=[],this.v=new D,this.off=Array.from({length:6},()=>new Gt)}aim(t,e,n,s=0,r=0){let o=this.M[t],a=o.elements,l=this.v.set(e.x-a[12],e.y-a[13]-Pe.d1,e.z-a[14]);l.addScaledVector(n,-l.dot(n)).normalize(),s&&l.applyAxisAngle(n,s);let c=ax(o,e,n,l);return this.q[t]=c.q,this.pose(t,c.q,r),c}pose(t,e,n=0){let s=ox(this.off[t].clone().multiply(this.M[t]),[...e.slice(0,6),n]);for(let r in this.links)this.links[r].setMatrixAt(t,s[r]);return this.hoses.set(t,s.link3,s.link6,e[4]),s}flush(){for(let t in this.links)this.links[t].instanceMatrix.needsUpdate=!0;this.hoses.done()}};var cx=.259,lx=533,Sl={front:{t0:533.775,T:7.21,e:.055,dt:[-.406,.362],rows:[[[1.173,1.894,1.32,.051,-.927],[2.76,1.848,1.102,-.263,-.838]],[[.977,1.767,1.368,-.021,-.948],[2.54,1.727,1.262,-.117,-.901]],[[1.064,1.578,1.504,.114,-.958],[2.741,1.626,1.052,-.58,-.764]],[[.996,1.579,1.381,.133,-.971],[2.526,1.496,1.037,-.567,-.683]]],phi:[[55,55,25,15,25,161,170,169,168,160,162,146,57,45,65,55,65,45,55,169,158,160,162,162,153,145,330,339,35,55,55],[163,163,165,173,185,185,350,355,2,9,17,51,152,161,158,171,175,155,168,56,27,19,25,18,352,357,178,172,165,155,155]]},mid:{t0:533.793,T:8.689,e:.028,rows:[[[-1.161,2.582,.796,-.021,-.1],[.822,2.612,.801,.019,-.126]],[[-1.151,2.605,.688,-.025,-.06],[.814,2.629,.676,.023,-.149]],[[-1.202,2.629,.494,.008,-.089],[.852,2.639,.553,-.005,-.078]],[[-1.119,2.69,.274,-.006,-.106],[.793,2.613,.404,.012,-.071]]]},rear:{t0:533.74,T:7.393,e:.088,dt:[.374,-.49],rows:[[[1.202,2.259,1.178,-.03,-.683],[2.725,2.242,.92,-.566,-.666]],[[1.014,2.138,1.204,.074,-.651],[2.429,2.158,1.107,-.175,-.766]],[[1.249,1.955,1.328,.073,-.828],[2.652,2.017,1.145,-.235,-.847]],[[1.102,1.792,1.417,.202,-1.01],[2.568,1.748,1.211,-.347,-.658]]],phi:[[331,331,331,318,274,229,185,166,170,165,218,252,297,327,343,359,8,19,2,330,236,195,234,181,165,173,195,35,36,35,35],[161,161,180,219,251,290,320,339,342,340,330,309,281,284,235,190,180,215,241,298,341,0,13,38,44,17,345,292,171,175,175]]}},ld=[Sl.rear,Sl.mid,Sl.front],Fa=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),As=new D,Na=new D,Sr=new D,bl=new D;function hx(i,t,e,n={p:new D,d:new D,r:0}){let s=e>2,r=e%3-1,o=r<0?-1:1,a=s?1:-1,l=s===o>0?0:1,c=s?1:0,u=i.rows.length,h=Math.max(0,Math.min(u-1e-6,(t-i.t0-(i.dt?i.dt[c]:0))/i.T)),d=Math.floor(h),f=h-d,g=i.e,_=Math.max(0,Math.min(1,(f-g)/(1-2*g))),m=l+d&1?1-_:_,p=i.rows[d],S=0,y=p;f>1-g&&d<u-1?(y=i.rows[d+1],S=Fa((f-1+g)/(2*g))):f<g&&d>0&&(y=i.rows[d-1],S=1-Fa((f+g)/(2*g)));let x=w=>{let P=p[0][w]+(p[1][w]-p[0][w])*m,M=y[0][w]+(y[1][w]-y[0][w])*m;return P+(M-P)*S},T=x(3),A=x(4);if(n.p.set(cx+o*x(0),x(1),a*x(2)),n.d.set(o*T,-Math.sqrt(Math.max(.0025,1-T*T-A*A)),a*A).normalize(),n.r=0,r&&i.phi){let{d:w,p:P}=n,M=i.phi[c],v=Math.max(0,Math.min(M.length-1.001,t-lx)),R=Math.floor(v),F=M[R],O=((M[R+1]-F)%360+540)%360-180,H=(F+(Math.abs(O)>100?v-R<.5?0:O:O*(v-R)))*Math.PI/180;As.set(-w.z,0,w.x).normalize(),As.x<0&&As.negate(),Na.crossVectors(As,w).normalize(),Na.y>0&&Na.negate(),bl.copy(As).multiplyScalar(Math.cos(H)).addScaledVector(Na,Math.sin(H)),Sr.set(P.x-Pe.x[e%3],P.y-Pe.d1,P.z-(s?Pe.zn:Pe.zf)),Sr.addScaledVector(w,-Sr.dot(w)).normalize(),n.r=Math.atan2(As.crossVectors(Sr,bl).dot(w),Sr.dot(bl))}return n}var od=[[[282.87,528],[306,576.4]],[[311.4,528],[334,542.15],[336,543],[338,543.65],[340,544.25],[342,544.83],[344,545.4],[346,545.9],[348,546.27],[349,546.3],[472.5,546.9],[497,551.35],[522,576.35]],[[528,528],[582,582]]],ad=528,cd=5.6,ux=7.2;function Jn(i){let t=-1;for(let c=0;c<3;c++)i>=od[c][0][0]&&(t=c);if(t<0)return{coat:-1,t:ad,on:!1};let e=od[t],n=1;for(;n<e.length-1&&i>e[n][0];)n++;let[s,r]=e[n-1],[o,a]=e[n],l=r+(a-r)*Math.min(1,(i-s)/(o-s));return{coat:t,t:l,on:l>ad+.3&&l<575.4}}var Tl=i=>{let t=ld[i%3],e=t.dt?t.dt[i>2?1:0]:0,n=t.t0+e;return{from:n,to:n+t.T*t.rows.length,T:t.T}},dx=[0,1,2,3,4,5].map(i=>{let t=Ua(i);return{p:t.p.clone(),d:t.d.clone()}}),fx=[.093,0,-.094,.05,.03,.385],px=[[-.005,.049,-.007],[0,.034,-.014],[-.083,.035,.023],[-.044,.024,.062],[0,.031,0],[-.013,.011,.016]],mx=[[322,0,.031,0],[328,-.007,.018,0],[332,-.034,-.012,-.004],[338,-.094,-.039,-.012],[341,-.076,-.041,-.0165],[344,-.037,-.031,-.021],[347,-.034,-.024,-.025],[350,-.046,-.023,-.026],[356,-.04,-.024,-.026],[456,-.045,-.018,-.026],[462,-.052,-.006,-.019],[466,-.034,.005,-.013],[470,.004,.022,-.006],[472.5,.03,.032,-.002],[474.2,.104,.039,0],[476,.089,.042,0],[479,.069,.05,0],[482,.025,.05,0],[486,-.018,.04,0],[492,0,.031,0]],El=[1,2,3].map(i=>Ra(mx.map(t=>[t[0],t[i]])));function br(i,t,e={p:new D,d:new D,r:0},n=0){let s=Tl(i),r=dx[i],o=1;t+=fx[i],t<s.from?o=Fa((t-(s.from-cd))/cd):t>s.to&&(o=1-Fa((t-s.to)/ux)),hx(ld[i%3],Math.max(s.from,Math.min(s.to-1e-4,t)),i,e);let[a,l,c]=i===4&&n>322&&n<492?[El[0](n),El[1](n),El[2](n)]:px[i];if(e.p.x+=a,e.p.y+=l,e.p.z+=c,o>=1)return e;let u=(i%3===1?.3:.22)*4*o*(1-o);return e.p.lerpVectors(r.p,e.p,o),e.p.y+=u,e.d.lerpVectors(r.d,e.d,o).normalize(),e.r=(((e.r+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*o,e}var Oa={bare:11843773,ecoat:5922662,primer:14868438,base:2968745},gx=`
varying vec3 vB, vBN; uniform vec4 uCoat; uniform vec3 uBare, uEcoat, uPrimer, uBase;
float h31(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
/** share of each coat (primer, base, clear) that has arrived at p */
vec3 coats(vec3 p, vec3 n, vec3 t){
  float g = vnoise(p * 34.) - .5, g2 = vnoise(p * 7.) - .5, a = abs(p.z), u = (p.z > 0. ? 1. : -1.) * (p.x + .19);
  float hw = .985 - .2 * max(0., p.y - 1.75), ts = p.y > 1.55 ? 541.5 + (2.25 - p.y) * 10.3 : 548.7 + (1.55 - p.y) * 16.; ts += 3.5 * smoothstep(1.5, 2.6, p.x);
  float tt = min(565.2, ts + max(0., hw - a - .035) * (p.y < 1.25 ? 30. : 9.5)) + g2 * .7;
  bool roof = p.y > 2.297 || (a < .8 && p.y > 2.2); if (roof && n.y < -.2) return smoothstep(-1.2, 1.2, t - 565.2);
  vec3 c = smoothstep(-1.1, 1.1, t - tt); if (!roof) return c;
  vec4 r = vec4(538.35, 547., 555.9, 565.) + vec4(4.1, -4.1, 4.1, -4.) * u + g * .22; float s = .34, w = max(fwidth(a) * .7, .0015), q = a + g * .005;
  vec3 k = smoothstep(vec3(.685, .547, .414) - w, vec3(.685, .547, .414) + w, vec3(q));
  for (int i = 0; i < 3; i++) { vec4 v = smoothstep(vec4(-s), vec4(s), t[i] - r); c[i] = mix(mix(mix(v.w, v.z, k.z), v.y, k.y), v.x, k.x); }
  float wx = max(fwidth(p.x) * .7, .0015), head = smoothstep(-wx, wx, p.x + g * .005 - .70), rear = smoothstep(-wx, wx, -1.09 + .24 * pow(a / .84, 2.4) - p.x - g * .005), e = max(head, rear) * (1. - k.x);
  return mix(c, smoothstep(-1.1, 1.1, t - ((p.x > 0. ? 548.5 : 550.5) - 7.5 * a + g * .8)), e);
}
`,xx=`
  vec3 cv = coats(vB, vBN, uCoat.xyz), ink = mix(uBare, uEcoat, uCoat.w); ink = mix(ink, uPrimer, cv.x); ink = mix(ink, uBase, cv.y); base = ink;
  aRough = mix(mix(mix(.36, .62, uCoat.w), .6, cv.x), .52, cv.y); aRough = mix(aRough, .16, cv.z); aMetal = .5 * (1. - uCoat.w) * (1. - cv.x); aSpec = mix(1., mix(.65, 1., cv.z), max(cv.x, cv.y));
`;function hd(i=null){let t={uCoat:{value:new oe(0,0,0,0)},uBare:{value:new Ft(Oa.bare)},uEcoat:{value:new Ft(Oa.ecoat)},uPrimer:{value:new Ft(Oa.primer)},uBase:{value:new Ft(Oa.base)}},e=ml(new Li({vertexColors:!0,roughness:1,metalness:1,side:Ie}),{decl:gx,pre:xx,vdecl:"varying vec3 vB, vBN;",vert:"vB = position; vBN = normal;",uniforms:t,clay:i});return e.userData.u=t,e}var Er=[[.0228,.004,-.1245,.0133,.0746,-.0148,0,.2679,.0227,-.0397,2.361,.3909],[.0751,.004,-.1079,.0253,.0672,-.0227,0,.2989,.0742,.1115,2.36,.429],[.1039,.004,-.0847,-.0023,.0966,.0132,0,.2861,.037,.2241,2.356,.5484],[.1141,.004,-.0721,.1519,-.0256,-.0988,0,.1407,.017,.1775,2.355,.5669],[.0818,.004,-.1037,.1114,-.03,-.1477,0,.1377,.0109,.0895,2.358,.4797],[.1325,.004,-.0333,.1777,-.026,-.0458,0,.16,.0038,.2511,2.335,.6806],[.1362,.004,-.0139,.1227,.0128,-.0124,0,.1916,9e-4,.2078,2.333,.6899],[.0771,.004,-.1067,.0594,.0258,-.0777,0,.162,.0146,-.0395,2.36,.4373],[-.1118,.004,.0174,-.1642,-.03,.0248,0,.2287,.0012,-.2951,2.324,.8306],[-.1126,.004,.0105,-.0564,.0401,.0058,0,.2227,-.0054,-.3502,2.335,.6763],[-.062,.004,.1007,-.1371,-.0772,.2028,0,.1051,.1608,-.1198,2.286,.9181],[-.0881,.004,.0749,-.0448,.0386,.0425,0,.1872,.0204,-.2782,2.317,.7777],[-.1127,.004,-.0087,-.131,-.0078,-.01,0,.1181,.0092,-.2991,2.335,.6751],[-.0315,.004,.1172,-.037,-.0061,.1319,0,.1599,.1015,-.1505,2.31,.8625],[.0105,.004,.125,.0093,-.0635,.2303,0,.1045,.1656,-.0235,2.244,.9172],[.028,.004,.124,.0339,-.0252,.1692,0,.1134,.0638,-.0445,2.313,.8946],[-.0884,.004,-.0744,-.1206,-.0217,-.0983,0,.1646,-.0021,-.3034,2.356,.533],[-.0869,.004,-.0764,-.1177,-.0209,-.1002,0,.1545,-4e-4,-.1797,2.335,.6797],[-.0854,.004,-.0783,-.1175,-.0224,-.1041,0,.1684,-.0047,-.2609,2.355,.5572],[.0581,.004,.1162,.0637,-.0056,.1302,0,.1356,.0196,-.0586,2.317,.7759],[.0661,.004,.1127,.0683,8e-4,.1171,0,.1307,.0043,-.1035,2.329,.7024],[.068,.004,.1118,.0708,-0,.1174,0,.1294,.0152,-.0769,2.327,.7169],[-.0751,.004,-.0896,-.1034,-.022,-.1188,0,.1638,.0013,-.0889,2.334,.7051],[.0801,.004,.1048,.0996,-.019,.1349,0,.0481,.0274,.0552,2.276,.8761],[.0844,.004,.1019,.0959,-.0088,.1181,0,.1319,.0175,.055,2.31,.8619],[.0841,.004,.1021,.1124,-.0274,.142,0,.1737,.0213,-.0521,2.326,.7194],[-.0657,.004,-.0979,-.0919,-.023,-.1309,0,.1709,-.0056,-.1006,2.341,.6546],[.09,.004,.0977,.1213,-.0282,.1369,0,.1514,.0056,.0028,2.319,.7703],[.0947,.004,.0937,.1197,-.0202,.1221,0,.1696,.0048,-.025,2.327,.7204],[-.0544,.004,-.1059,-.0759,-.022,-.1402,0,.1696,.0044,-.0734,2.351,.6294],[.1099,.004,.0777,.1191,-.0035,.085,0,.1645,-6e-4,.0015,2.328,.709],[-.048,.004,-.1096,-.0683,-.023,-.1466,0,.17,7e-4,-.1677,2.358,.4673],[.1199,.004,.0631,.1224,.0022,.0645,0,.1604,.001,.0578,2.323,.7406],[.1229,.004,.0577,.1242,.0031,.0584,0,.1689,.0127,.0218,2.333,.6861],[-.0297,.004,-.1178,-.0369,-.0099,-.1383,0,.1536,.0172,.0398,2.353,.6781],[.1262,.004,.0509,.1401,-.0058,.0571,0,.1618,.001,.1501,2.315,.7867],[.1294,.004,.0428,.111,.0166,.0361,0,.1524,.0062,.0844,2.335,.6805],[.1334,.004,.0296,.1312,.0054,.0291,0,.1589,-.0054,.2103,2.323,.8368],[.0013,.004,-.1245,-3e-4,-.0082,-.1435,0,.1383,.0188,.0336,2.355,.5718],[.1369,.004,.0055,.1312,.0076,.0053,0,.146,.0196,.0899,2.35,.6356],[-.0887,.004,-.074,-.1241,-.0241,-.0999,0,.1815,.0104,-.1802,2.326,.7159],[.0347,.004,.1229,.0405,-.0166,.1545,0,.157,.0211,-.1183,2.32,.761],[.1286,.004,.045,.1798,-.0312,.0648,0,.1577,.0132,.1103,2.341,.7377]];var Tr=(i=0,t=0,e=0)=>new D(i,t,e),Cs=Er.length,gi=30,Ba=96,ud=6,_x=i=>{let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},wl={line:3106530,drop:3948422,primer:15921126,base:3817092,clear:15133947},dd="uniform vec2 uRes; float pxAt(float z){ return 2. * z / (projectionMatrix[1][1] * uRes.y); }";function yx(i){let t=Cs*(gi+1),e=new Fe,n=[],s=new Float32Array(t*2),r=new Float32Array(t*2);for(let u=0;u<Cs;u++)for(let h=0;h<=gi;h++){let d=(u*(gi+1)+h)*2;s[d]=-1,s[d+1]=1,r[d]=r[d+1]=h/gi,h<gi&&n.push(d,d+1,d+2,d+1,d+3,d+2)}let o=new Qt(new Float32Array(t*6),3).setUsage(di),a=new Qt(new Float32Array(t*6),3).setUsage(di);e.setAttribute("position",o),e.setAttribute("tan",a),e.setAttribute("side",new Qt(s,1)),e.setAttribute("u",new Qt(r,1)),e.setIndex(n);let l=new $e({transparent:!0,depthWrite:!1,uniforms:{uRes:i,uCut:{value:new kt(0,1)},uC:{value:new Ft(wl.line)},uW:{value:.00102},uA:{value:1}},vertexShader:`attribute vec3 tan; attribute float side, u; varying float vS, vU, vK; uniform float uW; ${dd}
      void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vec3 t = normalize((modelViewMatrix * vec4(tan, 0.)).xyz), n = normalize(cross(t, -p.xyz)); float px = pxAt(-p.z), w = max(uW, .8 * px); vK = (w + .8 * px) / px; vS = side * vK; vK = w / px; vU = u; p.xyz += n * side * (w + .8 * px); p.xyz *= .9985; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying float vS, vU, vK; uniform vec2 uCut; uniform vec3 uC; uniform float uA; void main(){ if (vU < uCut.x || vU > uCut.y) discard; float a = clamp(vK - abs(vS) + .5, 0., 1.); gl_FragColor = vec4(uC, a * uA); if (a < .01) discard;
      #include <colorspace_fragment>
      }`}),c=new ge(e,l);return c.frustumCulled=!1,c.renderOrder=4,c}function vx(i,t){let e=new rr;e.setAttribute("position",new Qt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let n=(c,u)=>{let h=new Ci(new Float32Array(i*u),u).setUsage(di);return e.setAttribute(c,h),h},s=n("pa",4),r=n("pb",3),o=n("ink",4),a=new $e({transparent:!0,depthWrite:!1,uniforms:{uRes:t},vertexShader:`attribute vec4 pa, ink; attribute vec3 pb; varying vec2 vP; varying vec3 vK; varying vec4 vC; ${dd}
      void main(){ vec4 a = modelViewMatrix * vec4(pa.xyz, 1.), b = modelViewMatrix * vec4(pb, 1.); vec3 m = (a.xyz + b.xyz) * .5; float px = pxAt(-m.z), r = max(pa.w, .62 * px); vec2 d = b.xy - a.xy; float l = length(d) * .5; vec2 e = l > 1e-6 ? d / (2. * l) : vec2(1., 0.);
        vec2 q = vec2(position.x * (l + r + px), position.y * (r + px)); m.xy += e * q.x + vec2(-e.y, e.x) * q.y; m *= .998; vP = q / px; vK = vec3(l / px, r / px, 0.); vC = ink; vC.a *= min(1., pa.w / r) * mix(1., (2. * r) / (2. * r + 2. * l), .85); gl_Position = projectionMatrix * vec4(m, 1.); }`,fragmentShader:`varying vec2 vP; varying vec3 vK; varying vec4 vC; void main(){ vec2 q = vec2(max(abs(vP.x) - vK.x, 0.), vP.y); float d = length(q), a = clamp(vK.y - d + .5, 0., 1.) * vC.a; if (a < .01) discard; vec2 n = vec2(vP.x - clamp(vP.x, -vK.x, vK.x), vP.y) / vK.y; float s = 1. + .30 * smoothstep(3., 12., vK.y) * (n.y * .75 - n.x * .4 - .15); gl_FragColor = vec4(vC.rgb * s, a);
      #include <colorspace_fragment>
      }`}),l=new ge(e,a);return l.frustumCulled=!1,l.renderOrder=5,l.userData={a:s,b:r,c:o,n:i},l}var za=class{constructor(t){this.uRes={value:t.userData.res||new kt(1080,680)},this.lines=yx(this.uRes),this.drops=vx(ud*Ba+Cs*9,this.uRes),t.add(this.lines,this.drops);let e=_x(31);this.mist=Array.from({length:Ba},()=>{let n=e();return{az:e()*6.2832,u:e(),out:.85+.42*Math.sqrt(e()),top:1.02+.14*e(),s:(.0021+.0021*e()*e())*(n>.93?1.35:1),sp:.85+.3*e()}}),this.beads=Er.map((n,s)=>Array.from({length:6+Math.floor(e()*4)},()=>({u:e(),s:.0024+8e-4*e(),sp:1}))),this.C={};for(let n in wl)this.C[n]=new Ft(wl[n]);this.v=Array.from({length:12},()=>Tr()),this.curve=Er.map(()=>[Tr(),Tr(),Tr(),Tr()])}bend(t,e){for(let n=0;n<Cs;n++){let s=Er[n],[r,o,a,l]=this.curve[n];r.set(t.x+s[0],t.y+s[1],t.z+s[2]),o.set(t.x+s[3],t.y+s[4],t.z+s[5]),l.set(e+s[9],s[10],s[11]),a.set(l.x+s[6],l.y+s[7],l.z+s[8])}}at(t,e,n){let[s,r,o,a]=this.curve[t],l=1-e,c=l*l*l,u=3*l*l*e,h=3*l*e*e,d=e*e*e;return n.set(s.x*c+r.x*u+o.x*h+a.x*d,s.y*c+r.y*u+o.y*h+a.y*d,s.z*c+r.z*u+o.z*h+a.z*d)}update(t,e,n,s){let{lines:r,drops:o,C:a,v:l}=this,c=Jn(t),{a:u,b:h,c:d,n:f}=o.userData,g=0,_=(x,T,A,w,P)=>{g>=f||P<.02||(u.setXYZW(g,x.x,x.y,x.z,A),h.setXYZ(g,T.x,T.y,T.z),d.setXYZW(g,w.r,w.g,w.b,P),g++)},m=Me(337.2,350.2,t),p=Wu(471.4,478,t),S=m>0&&p<1;if(r.visible=S,S){this.bend(e[4].p,s),r.material.uniforms.uCut.value.set(p,m+.001);let x=r.geometry.attributes.position,T=r.geometry.attributes.tan,[A,w,P]=[l[0],l[1],l[2]];for(let M=0;M<Cs;M++)for(let v=0;v<=gi;v++){let R=v/gi,F=(M*(gi+1)+v)*2;this.at(M,R,A),this.at(M,Math.min(1,R+.01),w),this.at(M,Math.max(0,R-.01),P),P.subVectors(w,P),x.setXYZ(F,A.x,A.y,A.z),x.setXYZ(F+1,A.x,A.y,A.z),T.setXYZ(F,P.x,P.y,P.z),T.setXYZ(F+1,P.x,P.y,P.z)}x.needsUpdate=T.needsUpdate=!0}if(t>=351&&t<471){let x=a.drop,[T,A]=l;for(let w=0;w<Cs;w++)for(let P of this.beads[w]){let M=(P.u+(t-351)*.0255)%1;this.at(w,M,T),this.at(w,Math.min(1,M+.004),A),_(T,A,P.s,x,Wt((1-M)*14,0,1)*Wt(M*40,0,1))}}if(c.on){let x=[a.primer,a.base,a.clear][c.coat],T=Jn(t+.5).t-Jn(t-.5).t,A=.05+.1*Math.min(1,T),w=[.75,.95,.9][c.coat]*Wt((c.t-534.6)*1.6,0,1),P=l[4],M=l[5],v=l[6].set(1,0,0);for(let R=0;R<ud;R++){if(R===4&&t>347.5&&t<476.6)continue;let F=e[R],O=n[R],H=w*Wt((Tl(R).to+.3-c.t)*2,0,1);if(!(H<.02))for(let W=0;W<Ba;W++){let L=this.mist[(W+R*17)%Ba],q=L.u+R*.37+c.t*0+this.run(t)*L.sp,k=q-Math.floor(q),j=(tt,ht,Rt)=>{P.crossVectors(tt.d,v).normalize(),M.crossVectors(tt.d,P);let St=Mx*(L.top+(L.out*1.2-.25)*Math.pow(ht,.75)*.62),jt=Math.cos(L.az+R),At=Math.sin(L.az+R);return Rt.copy(tt.p).addScaledVector(tt.d,ht*Sx).addScaledVector(P,St*jt).addScaledVector(M,St*At)};j(F,k,l[0]),j(O,Math.min(1,k+A*.25),l[1]),_(l[0],l[1],L.s*(c.coat===1?1:1.05),x,H*Wt((1-k)*9,0,1)*Wt(k*14,0,1))}}}o.geometry.instanceCount=g,o.visible=g>0,u.needsUpdate=h.needsUpdate=d.needsUpdate=!0}run(t){let e=Math.floor(t*2),n=this.T??=(()=>{let s=[0];for(let r=1;r<=1700;r++){let o=r/2,a=Wt(Jn(o).t-Jn(o-.5).t,0,.5)*2;s.push(s[r-1]+.5*(.035+.13*Math.min(1,a)))}return s})();return n[e]+(n[e+1]-n[e])*(t*2-e)}},Mx=.119,Sx=.3;var fd=new D(-.158,2.334,.644),Al=1e3,Cl=36;function bx(){let i=213549,t=()=>{i=i+1831565813|0;let n=Math.imul(i^i>>>15,1|i);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},e=[];for(let n=0;n<Cl;n++){let s=196.2+n/Cl*16.5+(t()-.5)*1.1,r=-1.9+t()*3.8,a=(t()<.5?-1:1)*(.48+t()*.44),l=.8+t()*.42,c=.14+t()*.06;e.push({f0:s,lx:r,lz:a,sz:l,g:c})}return e}var ka=class{constructor(t,e={}){let n=(f,g=Gi({side:Ie}))=>{let _=new ge(f.geometry(),g);return _.castShadow=_.receiveShadow=!0,_},s=new Ge;Qu((f,g,_)=>s.add(f,g,_),{c:16777215,r:.16,m:0}),s.bake(e.body),s.v=s.v.map(f=>160+f*.37),this.S=t,this.body=n(s,hd(ae.uBodyClay)),this.coat=this.body.material.userData.u.uCoat.value,t.add(this.body);let o=td(),a=o.geometry(),l=Gi({side:Ie},{clay:ae.uSkidClay});this.skids=[0,1].map(()=>{let f=new ge(a,l);return f.castShadow=f.receiveShadow=!0,t.add(f),f});let c=ju(),u=Gi({side:Ie},{clay:ae.uCarClay});this.car={root:new Hn};for(let f in c)e.carrier&&e.carrier[f]&&c[f].bake(e.carrier[f]),this.car[f]=n(c[f],u),this.car.root.add(this.car[f]);t.add(this.car.root),this.robots=new Da(t,()=>Gi({side:Ie},{clay:ae.uRobClay}),e.robot);for(let f=0;f<6;f++){let g=Ua(f);this.robots.aim(f,g.p,g.d)}this.robots.flush();let h=new er(.0785,.0905,72).rotateX(-Math.PI/2+.185);this.ring=new ge(h,new Ai({color:16777215,side:Ie,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.ring.position.copy(fd).add(new D(0,.006,0)),this.body.add(this.ring);let d=new Ge;d.add(Sa(1,10,8),{c:7764352,r:.22,m:.06}),this.drips=new Ri(d.geometry(),this.robots.links.base.material,Cl),this.drips.castShadow=!1,this.drips.receiveShadow=!1,this.drips.frustumCulled=!1,this.drips.visible=!1,t.add(this.drips),this.dripSpecs=bx(),this._dm=new Gt,this._dv=new D,this._dq=new rn,this._ds=new D,this.spray=new za(t),this.now=[0,1,2,3,4,5].map(f=>br(f,0)),this.next=[0,1,2,3,4,5].map(f=>br(f,0)),this.tris=s.tris+o.tris*2+this.robots.tris,this.place={car:null,body:null},this._robL3=Array.from({length:6},()=>new Gt)}update(t){let{robots:e,body:n,car:s,skids:r,place:o}=this,a=this.ck=Jn(t),l=180/Math.PI,c=qu(t,Dn),u=Jn(t+.25),h=t*.11;for(let x=0;x<6;x++){c.active?c.robVis[x]?e.off[x].makeTranslation(c.robOffs[x][0],c.robOffs[x][1],c.robOffs[x][2]):e.off[x].makeTranslation(0,-400,0):e.off[x].identity();let T=br(x,a.t,this.now[x],t);br(x,u.t,this.next[x],t+.25);let A=e.aim(x,T.p,T.d,T.r,h+x);A&&A.link3&&this._robL3[x].copy(A.link3)}e.flush();let d=this.coat,f=t<24;d.set(f||a.coat>0?Al:a.coat===0?a.t:0,f||a.coat>1?Al:a.coat===1?a.t:0,f||t>584?Al:a.coat===2?a.t:0,f||t>=160?1:0);let g=ba(t),_=Xu(t);o.car!==null&&(g.x=o.car,_.on=!0),o.body!==null&&(_.on=!1,_.x=o.body),o.y!==void 0&&(g.y=o.y),o.r!==void 0&&(g.r=o.r),s.root.visible=c.carVis,s.root.position.set(g.x+(c.carOff?c.carOff[0]:0),c.carOff?c.carOff[1]:0,c.carOff?c.carOff[2]:0),s.drop.position.y=s.cradle.position.y=g.y,s.cradle.rotation.x=-g.r/l;let m=2-(g.y+1.32);if(s.stage.visible=m>.02,s.stage.position.y=2,s.stage.scale.y=Math.max(m,.02),n.visible=c.bodyVis,_.on){let x=-g.r/l,T=1.63;n.rotation.x=x,n.position.set(g.x-.1+(c.bodyOff?c.bodyOff[0]:0),g.y-T*Math.cos(x)+(c.bodyOff?c.bodyOff[1]:0),-T*Math.sin(x)+(c.bodyOff?c.bodyOff[2]:0))}else n.rotation.x=0,n.position.set(_.x+(c.bodyOff?c.bodyOff[0]:0),c.bodyOff?c.bodyOff[1]:0,c.bodyOff?c.bodyOff[2]:0);n.updateMatrixWorld(!0);let p=_.on?We-(g.y-.55):-10,S=t>112&&t<200?Wt(1-Math.abs(p-.35)/.85,0,1)*(t>130&&t<185?.55:1):0;Dn.uSub.value.set(g.x-.1,g.y,0,S),r[0].visible=c.skidVis,r[0].position.set((_.on?Pa.rest:_.x+Pa.body)+(c.skidOff?c.skidOff[0]:0),c.skidOff?c.skidOff[1]:0,c.skidOff?c.skidOff[2]:0),r[1].position.x=Pa.rest,r[1].visible=c.skidVis&&(t>330||t<24),r[1].visible&&t>300?r[1].position.y=6*(1-Me(330,352,t)):r[1].position.y=c.skidOff?c.skidOff[1]:0;let y=0;if(t>=196&&t<=219)for(let x of this.dripSpecs){let T=t-x.f0;if(T<0||T>7.5)continue;let A=ba(x.f0),w=A.x-.1+x.lx;if(w>xr.x1-.25||w<xr.x0+.25)continue;let M=Math.max(.22,A.y-.72)-.5*x.g*T*T-.04*T;if(M<=We+.01)continue;let v=1+Math.min(.65,T*.14);this._dv.set(w,M,x.lz),this._ds.set(.027*x.sz,.039*x.sz*v,.027*x.sz),this._dm.compose(this._dv,this._dq,this._ds),this.drips.setMatrixAt(y++,this._dm)}this.drips.count=y,this.drips.visible=y>0,y>0&&(this.drips.instanceMatrix.needsUpdate=!0),this.ring.visible=c.bodyVis&&(t<24||t>160),this.spray.update(t,this.now,this.next,n.position.x)}getAnchors(t){let e=ba(t),n=fd.clone().applyMatrix4(this.body.matrixWorld),s=this.now[4].p.clone().add(new D(-.08,.09,.02)),r=new D(0,.28,.25).applyMatrix4(this._robL3[3]),o=new D(0,.12,.35).applyMatrix4(this._robL3[5]);return{spot:n,carrier:new D(e.x+2.35,e.y+1.92,.35),tank:new D(-11.09,-.41,1.515),v300:new D(-9.31,-.285,.435),oven1:new D(-4.92,2.955,1.77),oven2:new D(6.71,2.95,1.77),robot1:o,robot2:r,bell:s,layers:n}}};var Rl=[{id:1,code:"01",name:"Body shell",desc:"Bare steel in, glossy blue out.",focusFrame:690},{id:2,code:"02",name:"Dip carrier",desc:"Rolls the body under the paint.",focusFrame:124},{id:3,code:"03",name:"E-coat tank",desc:"300 V: paint grows on all steel.",focusFrame:155},{id:4,code:"04",name:"Ovens",desc:"180 \xB0C, later 140 \xB0C: paint cures.",focusFrame:210},{id:5,code:"05",name:"Paint robots",desc:"Six arms weave around each other.",focusFrame:556},{id:6,code:"06",name:"Rotary bell",desc:"Spins 40,000 rpm, flings a mist.",focusFrame:410},{id:7,code:"07",name:"Downdraft grate",desc:"Air pulls overspray down and out.",focusFrame:568},{id:8,code:"08",name:"Paint layers",desc:"Four coats, 112 \xB5m in all.",focusFrame:448}],Va=[{id:"overview",label:"Overview",frame:3},{id:"dip",label:"1 E-Coat",frame:155},{id:"oven1",label:"Oven 1",frame:210},{id:"primer",label:"2 Primer",frame:292},{id:"field",label:"3 Field",frame:410},{id:"clear",label:"4 Clear",frame:556},{id:"oven2",label:"5 Bake",frame:660}],Ex=[[0,112],[28,0],[140,6],[147,12],[154,15],[161,17],[168,18],[287,20],[294,36],[301,51],[308,53],[350,54],[364,55],[392,56],[413,57],[434,58],[462,59],[476,60],[504,62],[511,65],[518,67],[539,74],[546,82],[553,92],[560,101],[567,111],[574,112]],Tx=[[338,0],[347,1],[364,1.6],[375,1.9],[380,2.1],[390,2.6],[400,3],[410,3.5],[420,3.9],[425,4.2],[440,4.8],[450,5.2],[455,5.4],[460,5.6],[475,7],[501,8],[504,9],[506,10],[509,11],[511,12],[514,13],[516,14]];function wr(i,t){if(t<=i[0][0])return i[0][1];if(t>=i[i.length-1][0])return i[i.length-1][1];for(let e=0;e<i.length-1;e++)if(t<=i[e+1][0]){let n=(t-i[e][0])/(i[e+1][0]-i[e][0]);return i[e][1]+(i[e+1][1]-i[e][1])*n}return i[i.length-1][1]}function wx(i,t){let e=i[0][1];for(let n=0;n<i.length&&t>=i[n][0];n++)e=i[n][1];return e}var Ax=[[79,107,"TIME-LAPSE \xD723"],[108,131,"TIME-LAPSE \xD719"],[132,136,"TIME-LAPSE \xD713"],[137,179,"TIME-LAPSE \xD7120"],[180,184,"TIME-LAPSE \xD713"],[185,200,"TIME-LAPSE \xD727"],[201,215,"TIME-LAPSE \xD760"],[216,248,"TIME-LAPSE \xD71,100"],[249,256,"TIME-LAPSE \xD7120"],[257,260,"TIME-LAPSE \xD770"],[261,277,"TIME-LAPSE \xD750"],[278,281,"TIME-LAPSE \xD730"],[282,305,"TIME-LAPSE \xD723"],[306,308,"TIME-LAPSE \xD7220"],[309,335,"TIME-LAPSE \xD77"],[336,347,"TIME-LAPSE \xD73"],[348,473,"SLOW MOTION \xD718"],[474,497,"TIME-LAPSE \xD72"],[498,521,"TIME-LAPSE \xD711"],[522,526,"TIME-LAPSE \xD7140"],[527,575,"TIME-LAPSE \xD711"],[576,580,"TIME-LAPSE \xD7110"],[581,602,"TIME-LAPSE \xD740"],[603,665,"TIME-LAPSE \xD7570"],[666,698,"TIME-LAPSE \xD723"]],Cx=[[140.5,0],[141,.02],[142,.11],[143,.25],[144,.3],[145,.38],[146,.64],[147,.8],[148,.94],[149,1]],Rx=[[366,0],[367,.26],[368,.45],[369,.61],[370,.71],[371,.87],[372,1]],Ix=[[462,1],[463,.8],[464,.6],[465,.3],[466,0]],Px=[[136.5,0],[137.5,.82],[140,.68],[142,.55],[148,.3],[155,.15],[165,.05],[179,.02],[180,0]];function Il(i){let t=(i%750+750)%750,e=Math.floor(t),n=Math.floor(t/7)*7,s,r,o,a,l;t<28?(s=18,r=13.5,o=35,a=14,l=45):(s=t<136?0:Math.min(18,18.7*(1-Math.exp(-(t-136)/10))),r=t<136?0:Math.min(13.5,13.5*(1-Math.exp(-(t-136)/19))),o=t<285.9?0:t>=301.9?35:35*(t-285.9)/16,a=t<338?0:wr(Tx,t),l=t<534.6?0:t>=568?45:45*(t-534.6)/33.4);let c=Math.round(t<28?112:s+o+a+l),u=Math.min(18,Math.round(s)),h=Math.min(14,Math.round(r)),d=Math.min(35,Math.round(o)),f=Math.min(14,Math.floor(a+.05)),g=Math.min(45,Math.round(l)),_=t<28?112:u+d+f+g,m=0;n>=287&&n<=307||n>=315&&n<=524||n>=532&&n<=573?m=4e4:n>=574&&n<=580&&(m=29673);let p=0;n>=140&&n<=181?p=.3:(n>=287&&n<=307||n>=322&&n<=517||n>=539&&n<=573)&&(p=70);let S=wx(Ex,n),y=n<28?4:n<140?0:n<287?1:n<350?2:n<539?3:4,x=85,T=n>=28&&n<=265?180:140,A="";for(let[At,Z,U]of Ax)if(e>=At&&e<=Z){A=U;break}let w="MODEL 1:20 \xB7 BELLS \xD73 \xB7 LAYERS DRAWN THICK";e>=91&&e<=194?w="TANK CUT OPEN \xB7 FILM DRAWN THICK":e>=337&&e<=500&&(w="BELL \xD73 \xB7 DROPLETS DRAWN LARGE \xB7 SPIN SHOWN SLOW");let P=null;e>=110&&e<=140?P={num:"STAGE 1 / 5",title:"DIVE INTO THE PAINT",orange:"ROLLED OVER, FULLY UNDER",black:"PAINT BATH: WATER + RESIN"}:e>=141&&e<=191?P={num:"STAGE 1 / 5",title:"300 V \xB7 EVEN INSIDE",orange:`OUTSIDE ${u} \xB5m \xB7 IN THE SILL ${h} \xB5m`,black:"THE FILM INSULATES, CURRENT FALLS"}:e>=192&&e<=226?P={num:"STAGE 1 / 5",title:"BAKED 180 \xB0C",orange:"THE E-COAT CURES",black:"20 MIN IN THE OVEN \xB7 MODEL"}:e>=281&&e<=301?P={num:"STAGE 2 / 5",title:"PRIMER",orange:"SIX BELLS, ONE RASTER EACH",black:`${_} \xB5m AT THE SPOT`}:e>=356&&e<=466?P={num:"STAGE 3 / 5",title:"THE FIELD PULLS THE PAINT ON",orange:"40 000 rpm \xB7 EDGE 136 m/s \xB7 70 kV",black:e>=420?"85 % LANDS ON THE CAR \xB7 MODEL":"DROPLETS ~20 \xB5m \xB7 MODEL"}:e>=548&&e<=580?P={num:"STAGE 4 / 5",title:"BASE, THEN CLEAR",orange:"PATHS WEAVE, ARMS NEVER TOUCH",black:`${_} \xB5m AT THE SPOT`}:e>=623&&e<=694&&(P={num:"STAGE 5 / 5",title:"BAKED 140 \xB0C",orange:"THE CLEARCOAT HARDENS",black:"112 \xB5m \xB7 4 LAYERS"});let M=0;t>=140.5&&t<=184.5&&(M=t<149?wr(Cx,t):t<=179?1:Wt((184-t)/5,0,1));let v=0;t>=366&&t<=466&&(v=t<372?wr(Rx,t):t<=462?1:wr(Ix,t));let R=0;e>=91&&e<=140?R=2:e>=141&&e<=191?R=3:e>=192&&e<=253?R=4:e>=254&&e<=328?R=5:e>=329&&e<=428?R=6:e>=429&&e<=507?R=8:e>=508&&e<=563?R=5:e>=564&&e<=601?R=7:e>=602&&e<=710&&(R=4);let F=new Set;R===3&&F.add("voltage"),R===4&&F.add("oven"),R===5&&F.add("bell"),R===6&&(F.add("bell"),F.add("voltage"),F.add("transfer")),R===7&&F.add("transfer"),R===8&&(F.add("thickness"),F.add("layers"));let O="ONE BODY, FOUR COATS";e>=91&&e<=140?O="INTO THE E-COAT TANK":e>=141&&e<=191?O="300 V \xB7 PAINT GROWS ON THE STEEL":e>=192&&e<=253?O="OVEN 1 \xB7 180 \xB0C":e>=254&&e<=328?O="PRIMER":e>=329&&e<=507?O="THE FIELD PULLS THE PAINT ON":e>=508&&e<=601?O="BASE, THEN CLEAR":e>=602&&e<=710&&(O="OVEN 2 \xB7 140 \xB0C");let H=e>=27&&e<=203,W=e>=137&&e<=179,L=W?"300 V ON":"OFF",q=W?wr(Px,t):0,k="IDLE";H||(e>=282&&e<=305?k="PRIMER":e>=309&&e<=521?k="BASE":e>=527&&e<=575&&(k="CLEAR"));let j=m>0,tt=t<27||t>=527,ht=(At,Z,U,Y,ot)=>t<28||t>=ot?{status:"done",text:`${At} ${U} \xB5m`,val:U}:t>=Y&&Z>0?{status:"active",text:`${At} ${Z}/${U}`,val:Z}:{status:"pending",text:`${At} ${U} \xB5m`,val:0},Rt={clear:ht("CLEAR",g,45,534,574),base:ht("BASE",f,14,338,522),primer:ht("PRIMER",d,35,285,306),ecoat:ht("E-COAT",u,18,137,184)},St=(At,Z,U=3)=>t<At-U||t>Z+U?0:Wt((t-(At-U))/U,0,1)*Wt((Z+U-t)/U,0,1),jt={spot:St(270,590,4),carrier:St(115,132,2.5),tank:St(153,181,2.5),v300:St(140,178,2),oven1:St(209,225,2.5),oven2:St(631,689,3),robot1:St(287,299,2),robot2:St(554,562,2),bell:St(363,434,3),layers:St(441,462,2.5)};return{f:t,fi:e,q:n,bellSpeed:m,voltage:p,thicknessQ:S,layersQ:y,transferQ:x,ovenQ:T,ecoatOut:s,ecoatIn:r,primer:o,base:a,clear:l,ecoatDisp:u,ecoatInDisp:h,primerDisp:d,baseDisp:f,clearDisp:g,spotTotal:_,contTotal:c,timeBadge:A,caption:w,stageCard:P,sillAlpha:M,spotAlpha:v,activePart:R,activeMetrics:F,footerStatus:O,isDipPanel:H,dipOn:W,dipStatus:L,amps:q,bellStatus:k,bellSpinning:j,bellBaseCore:tt,layerRows:Rt,callouts:jt}}var Lx="http://www.w3.org/2000/svg",mt=(i,t={})=>{let e=document.createElementNS(Lx,i);for(let[n,s]of Object.entries(t))e.setAttribute(n,String(s));return e},pd=[[57.3,169.3],[105.3,169.3],[153.3,169.3],[200.6,169.3],[247.9,169.3],[297.9,169.3],[349.9,169.3],[403.6,178],[422.6,198]],Pl=pd.map(([i,t],e)=>{let n=e/(pd.length-1),s=174+n*74,r=94.5,o=i-s,a=s+o*.45,l=r+2+Math.abs(n-.45)*10,c=i-o*.08,u=t-32-(1-Math.abs(n-.5))*8;return{sx:s,sy:r,c1x:a,c1y:l,c2x:c,c2y:u,ex:i,ey:t}});function Dx(i,t){let e=1-t,n=e*e,s=t*t;return[n*e*i.sx+3*n*t*i.c1x+3*e*s*i.c2x+s*t*i.ex,n*e*i.sy+3*n*t*i.c1y+3*e*s*i.c2y+s*t*i.ey]}var Ll=(()=>{let i=310300,t=()=>{i=i+1831565813|0;let n=Math.imul(i^i>>>15,1|i);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296},e=[[60,70,1],[60,122,1],[60,172,1],[400,70,-1],[400,122,-1],[400,172,-1]];return Array.from({length:25},(n,s)=>{let[r,o,a]=e[s%6],l=135+t()*200,c=94+t()*52;return{ax:r,ay:o,dir:a,tx:l,ty:c,phase:t(),speed:.022+t()*.015}})})(),Dl=[[21,108,12,.3],[26,152,8,.7],[30,198,6,.1],[152,122,-10,.5],[148,170,-8,.85],[142,212,-5,.2],[66,154,4,.4],[98,178,-3,.65],[116,142,-5,.15],[76,188,2,.9]];function Ux(i){let t=mt("svg",{viewBox:"0 0 551 239",class:"panel-svg","aria-label":"One bell, one field electrostatic diagram"}),e=mt("text",{x:22.2,y:32.6,class:"svg-head"});e.textContent="ONE BELL, ONE FIELD";let n=mt("text",{x:529.9,y:32.6,"text-anchor":"end",class:"svg-status"});n.textContent="IDLE";let s=mt("g"),r=Pl.map(p=>{let S=mt("path",{d:`M${p.sx.toFixed(1)},${p.sy.toFixed(1)} C${p.c1x.toFixed(1)},${p.c1y.toFixed(1)} ${p.c2x.toFixed(1)},${p.c2y.toFixed(1)} ${p.ex.toFixed(1)},${p.ey.toFixed(1)}`,fill:"none",stroke:"#B8CCE8","stroke-width":"1.5"});return s.appendChild(S),S}),o=mt("g"),a=[];for(let p=0;p<Pl.length;p++)for(let S=0;S<4;S++){let y=mt("circle",{r:"2.8",fill:"#1E3A8A",stroke:"#FFFFFF","stroke-width":"1.2",visibility:"hidden"});o.appendChild(y),a.push({el:y,line:p,offset:(S+p%3*.28)/4})}let l=mt("rect",{x:194.5,y:50.4,width:32.3,height:20,fill:"#D9DEE3",stroke:"#4A4C50","stroke-width":"1.5"}),c=mt("polygon",{points:"194.5,70.4 226.8,70.4 250.9,94.5 170.0,94.5",fill:"#D9DEE3",stroke:"#4A4C50","stroke-width":"1.5","stroke-linejoin":"round"}),u=mt("text",{x:304,y:69,class:"svg-bold"});u.textContent="BELL -70 kV";let h=mt("text",{x:304,y:92.5,class:"svg-muted"});h.textContent="STOPPED";let d="M37.2,172.2 L380.6,172.2 Q410.0,172.2 427.6,204.1",f=mt("path",{d,fill:"none",stroke:"#474A4F","stroke-width":"6.5","stroke-linecap":"round"}),g=mt("path",{d,fill:"none",stroke:"#1E3A8A","stroke-width":"2.8","stroke-linecap":"round",opacity:"1"}),_=mt("text",{x:42.3,y:196.6,class:"svg-muted"});_.textContent="BODY \xB7 EARTHED";let m=mt("text",{x:21.6,y:220.6,class:"svg-cap"});return m.textContent="Charged droplets ride the field lines onto the body \xB7 model",t.append(e,n,s,o,l,c,u,h,f,g,_,m),i.appendChild(t),{svg:t,update(p,S){n.textContent=p.bellStatus,h.textContent=p.bellSpinning?"40,000 rpm":"STOPPED";let y=p.bellStatus!=="IDLE",x=y?"#5B93E0":"#BCCEE6";for(let w of r)w.setAttribute("stroke",x);g.setAttribute("opacity",p.bellBaseCore?"1":"0");let T=p.bellStatus==="PRIMER"?"#8C8B86":p.bellStatus==="CLEAR"?"#5B8FD6":"#1E3A8A",A=S>=348&&S<=473?.015:.042;for(let w of a){if(!y){w.el.setAttribute("visibility","hidden");continue}let P=(w.offset+S*A)%1;if(P<.04||P>.97){w.el.setAttribute("visibility","hidden");continue}let[M,v]=Dx(Pl[w.line],P);w.el.setAttribute("cx",M.toFixed(1)),w.el.setAttribute("cy",v.toFixed(1)),w.el.setAttribute("fill",T),w.el.setAttribute("visibility","visible")}}}}function Nx(i){let t=mt("svg",{viewBox:"0 0 551 239",class:"panel-svg","aria-label":"E-coat dip tank 300V diagram"}),e=mt("text",{x:21.6,y:32.6,class:"svg-head"});e.textContent="THE DIP: PAINT GROWS ON STEEL";let n=mt("text",{x:529.9,y:32.6,"text-anchor":"end",class:"svg-status"});n.textContent="OFF";let s=mt("rect",{x:40,y:47.7,width:381.3,height:151.4,rx:4,fill:"#D9DEE3",stroke:"#3B4044","stroke-width":"2"});t.append(e,n,s);let r=[56.8,108.6,158.6];for(let g of r){t.append(mt("rect",{x:48.6,y:g,width:8.2,height:27.5,fill:"#4A4F57"}),mt("rect",{x:400.4,y:g,width:8.2,height:27.5,fill:"#4A4F57"}));let _=g+13.5;for(let m of[69.1,389.1])t.append(mt("line",{x1:m-5.5,y1:_,x2:m+5.5,y2:_,stroke:"#D8433F","stroke-width":"2.2"}),mt("line",{x1:m,y1:_-5.5,x2:m,y2:_+5.5,stroke:"#D8433F","stroke-width":"2.2"}))}let o=mt("polygon",{points:"108.1,89.5 363.6,89.5 361.8,127.2 330.4,127.2 291.3,150.9 180.4,150.9 151.8,127.2 110.0,127.2",fill:"#AAB2BB",stroke:"#3B4044","stroke-width":"1.6","stroke-linejoin":"round"}),a=mt("rect",{x:231.6,y:114.6,width:9,height:3,fill:"#181816"}),l=mt("g"),c=Ll.map(()=>{let g=mt("circle",{r:"3.2",fill:"#FFFFFF",stroke:"#3B4044","stroke-width":"1.2",visibility:"hidden"});return l.appendChild(g),g}),u=mt("text",{x:467.7,y:64.6,"text-anchor":"middle",class:"svg-muted-sm"});u.textContent="AMPS";let h=mt("rect",{x:456.3,y:72.6,width:22.8,height:126.5,rx:3,fill:"#FFFFFF",stroke:"#C9C8C4","stroke-width":"1.4"}),d=mt("rect",{x:458,y:197.5,width:19.4,height:0,rx:1.5,fill:"#2F78F0"}),f=mt("text",{x:22.1,y:220.6,class:"svg-cap"});return f.textContent="Body is the minus pole \xB7 model",t.append(o,a,l,u,h,d,f),i.appendChild(t),{svg:t,update(g,_){n.textContent=g.dipStatus,n.setAttribute("fill",g.dipOn?"#3E3D3B":"#878682");let m=Wt(g.ecoatOut/18,0,1),p=Math.round(170+-77*m),S=Math.round(178+-81*m),y=Math.round(187+-81*m);o.setAttribute("fill",`rgb(${p},${S},${y})`),o.setAttribute("stroke-width",(1.5+m*2.6).toFixed(2));let x=Math.max(0,Math.min(123.5,g.amps*123.5));d.setAttribute("y",(197.5-x).toFixed(1)),d.setAttribute("height",x.toFixed(1));for(let T=0;T<Ll.length;T++){let A=c[T];if(!g.dipOn){A.setAttribute("visibility","hidden");continue}let w=Ll[T],P=(w.phase+(_-137)*w.speed)%1,M=w.ax+(w.tx-w.ax)*P,v=w.ay+(w.ty-w.ay)*P+Math.sin(P*Math.PI*2)*3.5;A.setAttribute("cx",M.toFixed(1)),A.setAttribute("cy",v.toFixed(1)),A.setAttribute("visibility","visible")}}}}function Fx(i,t){let e=mt("svg",{viewBox:"0 0 351 239",class:"panel-svg layers-svg","aria-label":"Layers at the spot thickness stack"}),n=mt("text",{x:22.7,y:32.6,class:"svg-head"});n.textContent="LAYERS AT THE SPOT";let s=mt("text",{x:330.6,y:32.6,"text-anchor":"end",class:"svg-total"});s.textContent="112 \xB5m";let r=[{key:"clear",y0:64.6,h:45,fill:"#BFD0EA",textY:93.6,frame:556},{key:"base",y0:109.6,h:14,fill:"#1E3A8A",textY:122.6,frame:410},{key:"primer",y0:123.6,h:35,fill:"#D5D2CA",textY:147.6,frame:292},{key:"ecoat",y0:158.6,h:18,fill:"#5A5E66",textY:173.6,frame:155}],o={};for(let u of r){let h=mt("g",{class:"coat-hit",tabindex:"0",role:"button","aria-label":`Jump to ${u.key} coat`}),d=mt("rect",{x:22.2,y:u.y0,width:118.7,height:u.h,fill:"none",stroke:"#C9C8C4","stroke-width":"1.2","stroke-dasharray":"3.5 3"}),f=mt("rect",{x:22.2,y:u.y0,width:118.7,height:u.h,fill:u.fill}),g=mt("rect",{x:18,y:u.y0-2,width:315,height:Math.max(20,u.h+4),fill:"transparent"}),_=mt("text",{x:154.2,y:u.textY,class:"svg-layer-lbl"});h.append(d,f,_,g),h.addEventListener("click",()=>t?.(u.key,u.frame)),h.addEventListener("keydown",m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),t?.(u.key,u.frame))}),e.appendChild(h),o[u.key]={bg:d,fill:f,txt:_,def:u}}let a=mt("rect",{x:22.2,y:176.6,width:118.7,height:22,fill:"#ADB4BE"}),l=mt("text",{x:154.2,y:193.6,class:"svg-layer-lbl pending"});l.textContent="STEEL 0.7 mm";let c=mt("text",{x:21.7,y:220.6,class:"svg-cap"});return c.textContent="4 coats \u2248 0.1 mm \xB7 patent examples",e.append(n,s,a,l,c),i.appendChild(e),{svg:e,update(u){s.textContent=`${u.spotTotal} \xB5m`;let h={clear:u.clear,base:u.base,primer:u.primer,ecoat:u.ecoatOut};for(let d of r){let f=o[d.key],g=u.layerRows[d.key],_=Wt(h[d.key],0,d.h);f.fill.setAttribute("y",(d.y0+d.h-_).toFixed(2)),f.fill.setAttribute("height",_.toFixed(2)),f.bg.setAttribute("opacity",_>=d.h-.1?"0":"1"),f.txt.textContent=g.text,f.txt.setAttribute("class",`svg-layer-lbl ${g.status}`)}}}}function Ox(i){let t=mt("svg",{viewBox:"0 0 300 258",class:"cut-svg","aria-label":"Cut through a hollow sill"}),e=mt("text",{x:15.7,y:28,class:"cut-title"});e.textContent="CUT THROUGH A SILL";let n=mt("rect",{x:10,y:40,width:156,height:192,rx:5,fill:"#B2AA96"}),s=mt("rect",{x:35.5,y:65.5,width:105,height:141,fill:"#3D4046"}),r=mt("path",{d:"M35.5,65.5 H140.5 V206.5 H97.5 V197 H131 V75 H45 V197 H78.5 V206.5 H35.5 Z",fill:"#C8CDD3"}),o=mt("rect",{x:45,y:75,width:86,height:122,fill:"#3D4046"}),a=mt("rect",{x:45,y:75,width:86,height:122,fill:"#B2AA96"}),l=mt("rect",{x:78.5,y:192,width:19,height:24,fill:"#B2AA96"}),c=mt("g"),u=Dl.map(([_,m])=>{let p=mt("circle",{cx:_,cy:m,r:"2.9",fill:"#FFFFFF",stroke:"#4A4F57","stroke-width":"1.1"});return c.appendChild(p),p}),h=mt("text",{x:185.7,y:68,class:"cut-lbl"});h.textContent="OUTSIDE";let d=mt("text",{x:185.7,y:88,class:"cut-val"});d.textContent="0 \xB5m";let f=mt("text",{x:185.7,y:158,class:"cut-lbl"});f.textContent="INSIDE";let g=mt("text",{x:185.7,y:178,class:"cut-val"});return g.textContent="0 \xB5m",t.append(e,n,s,r,o,a,l,c,h,d,f,g),i.appendChild(t),{update(_,m){let p=_.ecoatOut*.53,S=_.ecoatIn*.53;s.setAttribute("x",(35.5-p).toFixed(2)),s.setAttribute("y",(65.5-p).toFixed(2)),s.setAttribute("width",(105+2*p).toFixed(2)),s.setAttribute("height",(141+2*p).toFixed(2)),a.setAttribute("x",(45+S).toFixed(2)),a.setAttribute("y",(75+S).toFixed(2)),a.setAttribute("width",Math.max(2,86-2*S).toFixed(2)),a.setAttribute("height",Math.max(2,122-2*S).toFixed(2)),d.textContent=`${_.ecoatDisp} \xB5m`,g.textContent=`${_.ecoatInDisp} \xB5m`;for(let y=0;y<Dl.length;y++){let[x,T,A,w]=Dl[y],P=(w+(m-140)*.03)%1;u[y].setAttribute("cx",(x+A*P).toFixed(1)),u[y].setAttribute("cy",(T+Math.sin(P*Math.PI*2)*3.5).toFixed(1))}}}}function Bx(i){let t=mt("svg",{viewBox:"0 0 300 300",class:"cut-svg","aria-label":"Cut at the spot paint layers"}),e=mt("text",{x:15.7,y:28,class:"cut-title"});e.textContent="CUT AT THE SPOT";let n=mt("rect",{x:18,y:82,width:120,height:73,fill:"none",stroke:"#C9C8C4","stroke-width":"1.3","stroke-dasharray":"4 3"}),s=mt("rect",{x:18,y:177,width:120,height:0,fill:"#1E3A8A"}),r=mt("rect",{x:18,y:177,width:120,height:56.5,fill:"#D5D2CA"}),o=mt("rect",{x:18,y:233.5,width:120,height:28.5,fill:"#5A5E66"}),a="M18,262 H138 V288 ";for(let g=138;g>=18;g-=10){let _=(138-g)%20===0?288:280;a+=`L${g},${_} `}a+="Z";let l=mt("path",{d:a,fill:"#ADB4BE"}),c=mt("text",{x:151.6,y:125,class:"cut-lbl"});c.textContent="CLEAR \xB7 NEXT";let u=mt("text",{x:151.6,y:172,class:"cut-orange"});u.textContent="BASE 0.0 \xB5m";let h=mt("text",{x:151.6,y:211,class:"cut-val"});h.textContent="PRIMER 35 \xB5m";let d=mt("text",{x:151.6,y:254,class:"cut-val"});d.textContent="E-COAT 18 \xB5m";let f=mt("text",{x:151.6,y:280,class:"cut-val"});return f.textContent="STEEL",t.append(e,n,s,r,o,l,c,u,h,d,f),i.appendChild(t),{update(g){let _=Wt(g.base,0,14)*1.614;s.setAttribute("y",(177-_).toFixed(2)),s.setAttribute("height",_.toFixed(2)),u.textContent=`BASE ${g.base.toFixed(1)} \xB5m`}}}function md({onSelectPart:i,onSelectCoat:t}){let e=L=>document.getElementById(L),n=e("hud-stage-card"),s=e("hud-stage-num"),r=e("hud-stage-title"),o=e("hud-stage-orange"),a=e("hud-stage-black"),l=e("hud-time-badge"),c=e("hud-caption-bar"),u=e("hud-callouts"),h=e("hud-cut-sill"),d=e("hud-cut-spot"),f=e("mobile-hud-top"),g=e("mobile-hud-bottom"),_={bell:{val:e("m-bell"),bar:e("b-bell"),lbl:e("l-bell")},voltage:{val:e("m-volt"),bar:e("b-volt"),lbl:e("l-volt")},thickness:{val:e("m-thick"),bar:e("b-thick"),lbl:e("l-thick")},layers:{val:e("m-layers"),bar:e("b-layers"),lbl:e("l-layers")},transfer:{val:e("m-trans"),bar:e("b-trans"),lbl:e("l-trans")},oven:{val:e("m-oven"),bar:e("b-oven"),lbl:e("l-oven")}},m=e("panel-left-svg"),p=e("panel-right-svg"),S=Ux(m),y=Nx(m),x=Fx(p,t),T=Ox(h),A=Bx(d),w=e("parts-grid"),P=Rl.map(L=>{let q=document.createElement("button");return q.type="button",q.className="part-item",q.dataset.partId=String(L.id),q.innerHTML=`<span class="part-num mono">${L.code}</span><span class="part-body"><span class="part-name">${L.name}</span><span class="part-desc">${L.desc}</span></span>`,q.addEventListener("click",()=>i?.(L.id)),w.appendChild(q),q}),M=e("footer-status"),v=(L,q,k=!1)=>{let j=document.createElement("div");return j.className=`callout-node${k?" mirror":""}`,j.innerHTML=`<span class="callout-dot">${L}</span><span class="callout-line"></span><span class="callout-pill mono">${q}</span>`,u.appendChild(j),j},R={carrier:v("2","DIP CARRIER",!0),tank:v("3","E-COAT TANK",!1),oven1:v("4","OVENS",!1),oven2:v("4","OVENS",!1),robot1:v("5","PAINT ROBOTS",!1),robot2:v("5","PAINT ROBOTS",!1),bell:v("6","ROTARY BELL",!1),layers:v("8","PAINT LAYERS",!1),v300:(()=>{let L=document.createElement("div");return L.className="callout-v300 mono",L.textContent="300 V ON",u.appendChild(L),L})(),spot:(()=>{let L=document.createElement("div");return L.className="callout-spot",L.innerHTML='<span class="spot-ring"></span><span class="spot-pill mono">THE SPOT</span>',u.appendChild(L),L})(),focus:v("1","BODY SHELL",!1)},F=new D,O=null;function H(L,q,k,j,tt,ht){if(!q||k<=.01){L.style.opacity="0",L.style.display="none";return}if(F.copy(q).project(j),F.z>1||F.z<-1){L.style.display="none";return}let Rt=(F.x*.5+.5)*tt,St=(-F.y*.5+.5)*ht;if(Rt<-60||Rt>tt+60||St<-40||St>ht+40){L.style.display="none";return}L.style.display="inline-flex",L.style.opacity=k.toFixed(3),L.style.transform=`translate3d(${Rt.toFixed(1)}px, ${St.toFixed(1)}px, 0)`}function W(){let L=window.innerWidth<=767&&!document.documentElement.classList.contains("poster-mode");if(L===O)return;O=L;let q=e("stage-hud");L?(f.appendChild(n),g.appendChild(h),g.appendChild(d)):(q.appendChild(n),q.appendChild(h),q.appendChild(d))}return window.addEventListener("resize",W),W(),{syncMobilePlacement:W,update(L,{cam:q,anchors:k,stageW:j,stageH:tt,focusedPart:ht=null,focusAnchor:Rt=null}){W(),L.stageCard?(n.style.display="block",s.textContent=L.stageCard.num,r.textContent=L.stageCard.title,o.textContent=L.stageCard.orange,a.textContent=L.stageCard.black):n.style.display="none",L.timeBadge?(l.style.display="inline-block",l.textContent=L.timeBadge):l.style.display="none",c.textContent=L.caption,L.sillAlpha>.01?(h.style.display="block",h.style.opacity=L.sillAlpha.toFixed(3),T.update(L,L.f)):h.style.display="none",L.spotAlpha>.01?(d.style.display="block",d.style.opacity=L.spotAlpha.toFixed(3),A.update(L)):d.style.display="none";let St=L.callouts;if(R.spot.classList.toggle("is-closeup",L.f>=338&&L.f<=476),H(R.spot,k.spot,St.spot,q,j,tt),H(R.carrier,k.carrier,St.carrier,q,j,tt),H(R.tank,k.tank,St.tank,q,j,tt),H(R.v300,k.v300,St.v300,q,j,tt),H(R.oven1,k.oven1,St.oven1,q,j,tt),H(R.oven2,k.oven2,St.oven2,q,j,tt),H(R.robot1,k.robot1,St.robot1,q,j,tt),H(R.robot2,k.robot2,St.robot2,q,j,tt),H(R.bell,k.bell,St.bell,q,j,tt),H(R.layers,k.layers,St.layers,q,j,tt),ht&&Rt){let At=Rl[ht-1];R.focus.querySelector(".callout-dot").textContent=String(At.id),R.focus.querySelector(".callout-pill").textContent=At.name.toUpperCase(),H(R.focus,Rt,1,q,j,tt)}else R.focus.style.display="none";_.bell.val.textContent=String(L.bellSpeed),_.bell.bar.style.width=`${(L.bellSpeed/4e4*78).toFixed(1)}%`,_.voltage.val.textContent=L.voltage.toFixed(1),_.voltage.bar.style.width=`${(L.voltage/70*78).toFixed(1)}%`,_.thickness.val.textContent=String(L.thicknessQ),_.thickness.bar.style.width=`${(L.thicknessQ/112*82).toFixed(1)}%`,_.layers.val.textContent=String(L.layersQ),_.layers.bar.style.width=`${(L.layersQ/4*86).toFixed(1)}%`,_.transfer.val.textContent=String(L.transferQ),_.transfer.bar.style.width="82%",_.oven.val.textContent=String(L.ovenQ),_.oven.bar.style.width=`${(L.ovenQ/220*88).toFixed(1)}%`;for(let[At,Z]of Object.entries(_))Z.lbl.classList.toggle("is-active",L.activeMetrics.has(At));S.svg.style.display=L.isDipPanel?"none":"block",y.svg.style.display=L.isDipPanel?"block":"none",L.isDipPanel?y.update(L,L.f):S.update(L,L.f),x.update(L);let jt=ht||L.activePart;w.classList.toggle("has-active",!!jt);for(let At=0;At<P.length;At++){let Z=At+1,U=ht?Z===ht:Z===L.activePart;P[At].classList.toggle("is-active",U),P[At].classList.toggle("is-focused",Z===ht)}M.textContent=L.footerStatus}}}var Ul={1:{target:[10.75,1.55,0],psi:.72,theta:.36,dist:6.8,focal:1650,frame:690},2:{target:[-11.5,1.25,0],psi:.8,theta:.42,dist:9.2,focal:1650,frame:124},3:{target:[-11.4,-.45,.4],psi:.84,theta:.46,dist:9.5,focal:1650,frame:148},4:{target:[-5.6,1.55,0],psi:.78,theta:.44,dist:10.2,focal:1650,frame:210},5:{target:[.25,1.95,0],psi:.76,theta:.56,dist:8.8,focal:1650,frame:556},6:{target:[.1,2.42,.65],psi:.68,theta:.34,dist:2.8,focal:2050,frame:410},7:{target:[.25,.35,0],psi:.78,theta:.62,dist:9.8,focal:1650,frame:568},8:{target:[.1,2.33,.64],psi:.68,theta:.34,dist:3,focal:2050,frame:448}},$t={minDist:2.1,maxDist:44,minTheta:.08,maxTheta:1.42,minX:-19.5,maxX:14.5,minY:.15,maxY:4.4,minZ:-3.8,maxZ:3.8};async function zx(){let[i,t]=await Promise.all([fetch("./assets/scene.bin.gz"),new Promise((m,p)=>{let S=new Image;S.onload=()=>m(S),S.onerror=p,S.src="./assets/floor.webp"})]),e;if(typeof DecompressionStream<"u"){let m=new DecompressionStream("gzip");e=await new Response(i.body.pipeThrough(m)).arrayBuffer()}else e=await i.arrayBuffer();let s=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,s))),o=4+s,a=m=>{let p=r.entries[m];return p?new Uint8Array(e,o+p[0],p[1]):null},l=a("plant"),c=a("body"),u=r.entries.cam,h=new Float32Array(e.slice(o+u[0],o+u[0]+u[1])),d=new Array(750);for(let m=0;m<750;m++)d[m]=[h[m*6],h[m*6+1],h[m*6+2],h[m*6+3],h[m*6+4],h[m*6+5]];let f={},g={};for(let m of["base","link1","link2","link3","link4","link5","link6","bell"]){let p=a("rb_"+m);p&&(f[m]=p)}for(let m of["frame","drop","stage","cradle"]){let p=a("car_"+m);p&&(g[m]=p)}let _=new Ne(t);return _.flipY=!1,_.colorSpace=Tn,_.minFilter=mn,_.magFilter=ke,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,{lens:{cy:r.cy,cam:d},assets:{plant:l,body:c,robot:f,carrier:g,floor:_}}}function kx(i,t){let e=i/Math.max(1,t),n=1080/680;if(e>=n){let s=680*e/2;return[_r/2-s,280,_r/2+s,960]}else{let s=1080/e/2;return[0,620-s,1080,620+s]}}async function Vx(){let i=new URLSearchParams(location.search);i.get("poster")==="1"&&document.documentElement.classList.add("poster-mode"),i.get("audit")==="1"&&document.documentElement.classList.add("audit-mode");let t=document.getElementById("stage-wrap"),e=document.getElementById("stage-section"),n=document.getElementById("stage-canvas"),s=document.getElementById("loading"),r=document.getElementById("btn-play"),o=document.getElementById("btn-speed"),a=document.getElementById("btn-reset"),l=document.getElementById("btn-layout"),c=document.getElementById("btn-full"),u=document.getElementById("scrub"),h=document.getElementById("time-read"),d=document.getElementById("view-chips"),f=new va({canvas:n,antialias:!0,powerPreference:"high-performance"});f.setClearColor(gl,1),f.outputColorSpace=ze;let g=performance.now(),{lens:_,assets:m}=await zx(),p=performance.now(),S=null,y=Yu(f,{lens:_,assets:m,extra:(U,Y)=>(S=new ka(U,Y),ot=>S.update(ot))}),x={frame:0,playing:!0,speed:1,camMode:"film",focusedPart:null,target:new D(0,1.5,0),psi:.907,theta:.523,dist:24,focal:1500,fly:null};function T(U,Y=null){let[ot,pt,Ct,Jt,C,Kt]=U,It=Math.sin(ot),Lt=Math.cos(ot),gt=Math.sin(pt),ce=Math.cos(pt),xt=-It*ce,zt=-gt,be=-Lt*ce,ne;if(Y){let Q=Y.x-Ct,$=Y.y-Jt,bt=Y.z-C,rt=Wt(Q*xt+$*zt+bt*be,$t.minDist,$t.maxDist);ne=new D(Ct+xt*rt,Jt+zt*rt,C+be*rt)}else{let Q=zt<-.05?(1.45-Jt)/zt:16;Q=Wt(Q,$t.minDist,32),ne=new D(Ct+xt*Q,Jt+zt*Q,C+be*Q)}ne.set(Wt(ne.x,$t.minX,$t.maxX),Wt(ne.y,$t.minY,$t.maxY),Wt(ne.z,$t.minZ,$t.maxZ));let I=Ct-ne.x,b=Jt-ne.y,V=C-ne.z,J=Wt(Math.hypot(I,b,V),$t.minDist,$t.maxDist);return{target:ne,psi:ot,theta:Wt(pt,$t.minTheta,$t.maxTheta),dist:J,focal:Kt}}function A(){return S?x.frame>=338&&x.frame<=478?S.getAnchors(x.frame).spot:x.frame>=90&&x.frame<=225?new D(S.car.root.position.x,1.2,0):new D(S.body.position.x,1.5,0):null}function w(){let U=vr(_,x.frame),Y=T(U,A());x.target.copy(Y.target),x.psi=Y.psi,x.theta=Y.theta,x.dist=Y.dist,x.focal=Y.focal,x.camMode="free",x.fly=null}function P(){let U=x.psi,Y=Wt(x.theta,$t.minTheta,$t.maxTheta),ot=Wt(x.dist,$t.minDist,$t.maxDist),pt=Math.sin(U),Ct=Math.cos(U),Jt=Math.sin(Y),C=Math.cos(Y);return[U,Y,x.target.x+pt*C*ot,Math.max(.32,x.target.y+Jt*ot),x.target.z+Ct*C*ot,x.focal]}function M(U,Y="free",ot=.55){let pt=x.camMode==="film"?T(vr(_,x.frame),new D(...U.target)):{target:x.target.clone(),psi:x.psi,theta:x.theta,dist:x.dist,focal:x.focal},Ct=((U.psi-pt.psi)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;x.fly={t:0,dur:ot,toMode:Y,from:pt,to:{target:new D(...U.target),psi:pt.psi+Ct,theta:U.theta,dist:U.dist,focal:U.focal}},x.camMode="fly"}function v(U=!0){if(x.focusedPart=null,!U||x.camMode==="film"){x.camMode="film",x.fly=null;return}let Y=vr(_,x.frame),ot=T(Y,A());M({target:ot.target.toArray(),psi:ot.psi,theta:ot.theta,dist:ot.dist,focal:ot.focal},"film",.45)}let R=md({onSelectPart(U){if(x.focusedPart===U){v(!0);return}let Y=Ul[U];Y&&(x.focusedPart=U,x.frame=Y.frame,M(Y,"free",.55))},onSelectCoat(U,Y){x.focusedPart=null,x.frame=Y,x.camMode="film",x.fly=null}}),F=Va.map(U=>{let Y=document.createElement("button");return Y.type="button",Y.className="chip-btn",Y.textContent=U.label,Y.dataset.frame=String(U.frame),Y.addEventListener("click",()=>{x.focusedPart=null,x.frame=U.frame,x.camMode="film",x.fly=null}),d.appendChild(Y),Y}),O=1,H=1;function W(){let U=t.getBoundingClientRect(),Y=Math.max(1,Math.round(U.width)),ot=Math.max(1,Math.round(U.height));(Y!==O||ot!==H)&&(O=Y,H=ot,f.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),f.setSize(Y,ot,!1))}new ResizeObserver(W).observe(t),W();let L=new Map,q=0,k=null;t.addEventListener("pointerdown",U=>{if(t.setPointerCapture(U.pointerId),x.camMode!=="free"&&w(),L.set(U.pointerId,{x:U.clientX,y:U.clientY}),L.size===2){let[Y,ot]=[...L.values()];q=Math.hypot(Y.x-ot.x,Y.y-ot.y),k=[(Y.x+ot.x)/2,(Y.y+ot.y)/2]}}),t.addEventListener("pointermove",U=>{if(!L.has(U.pointerId))return;let Y=L.get(U.pointerId),ot=U.clientX-Y.x,pt=U.clientY-Y.y;if(Y.x=U.clientX,Y.y=U.clientY,L.size===1)if(U.buttons===2||U.shiftKey){let Ct=x.dist*.0017,Jt=Math.cos(x.psi),C=-Math.sin(x.psi);x.target.x=Wt(x.target.x-ot*Jt*Ct,$t.minX,$t.maxX),x.target.z=Wt(x.target.z-ot*C*Ct,$t.minZ,$t.maxZ),x.target.y=Wt(x.target.y+pt*Ct,$t.minY,$t.maxY)}else x.psi-=ot*.0065,x.theta=Wt(x.theta+pt*.0055,$t.minTheta,$t.maxTheta);else if(L.size===2){let[Ct,Jt]=[...L.values()],C=Math.hypot(Ct.x-Jt.x,Ct.y-Jt.y),Kt=[(Ct.x+Jt.x)/2,(Ct.y+Jt.y)/2];if(q>0&&C>0&&(x.dist=Wt(x.dist*(q/C),$t.minDist,$t.maxDist)),k){let It=Kt[0]-k[0],Lt=Kt[1]-k[1],gt=x.dist*.0017,ce=Math.cos(x.psi),xt=-Math.sin(x.psi);x.target.x=Wt(x.target.x-It*ce*gt,$t.minX,$t.maxX),x.target.z=Wt(x.target.z-It*xt*gt,$t.minZ,$t.maxZ),x.target.y=Wt(x.target.y+Lt*gt,$t.minY,$t.maxY)}q=C,k=Kt}});let j=U=>{L.delete(U.pointerId),L.size<2&&(q=0,k=null)};t.addEventListener("pointerup",j),t.addEventListener("pointercancel",j),t.addEventListener("contextmenu",U=>U.preventDefault()),t.addEventListener("wheel",U=>{U.preventDefault(),x.camMode!=="free"&&w(),x.dist=Wt(x.dist*Math.exp(U.deltaY*.0012),$t.minDist,$t.maxDist)},{passive:!1});let tt=()=>{r.textContent=x.playing?"\u275A\u275A":"\u25B6",r.setAttribute("aria-label",x.playing?"Pause":"Play")};if(r.addEventListener("click",()=>{x.playing=!x.playing,tt()}),o.addEventListener("click",()=>{x.speed=x.speed===1?.5:x.speed===.5?1.5:1,o.textContent=`${x.speed}\xD7`}),a.addEventListener("click",()=>v(!0)),l){let U=()=>{let Y=document.documentElement.classList.contains("poster-mode");l.textContent=Y?"Split":"Poster",l.classList.toggle("is-active",Y)};U(),l.addEventListener("click",()=>{document.documentElement.classList.toggle("poster-mode"),U(),R.syncMobilePlacement(),W()})}c.addEventListener("click",()=>{let U=e;document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):(U.requestFullscreen||t.requestFullscreen)?.call(U).catch(()=>{})}),u.addEventListener("input",()=>{x.frame=Number(u.value)}),window.addEventListener("keydown",U=>{U.target&&["INPUT","TEXTAREA"].includes(U.target.tagName)||(U.code==="Space"?(U.preventDefault(),x.playing=!x.playing,tt()):U.key==="r"||U.key==="R"?v(!0):U.key==="f"||U.key==="F"?c.click():U.key==="ArrowRight"?(x.playing=!1,tt(),x.frame=(x.frame+1)%750):U.key==="ArrowLeft"&&(x.playing=!1,tt(),x.frame=(x.frame+750-1)%750))}),i.has("f")&&(x.frame=(Number(i.get("f"))%750+750)%750,x.playing=!1,tt()),s.style.display="none";let ht=new D;function Rt(U){if(x.playing&&(x.frame=(x.frame+U*30*x.speed)%750),x.camMode==="fly"&&x.fly){let C=x.fly;C.t=Math.min(C.dur,C.t+U);let Kt=C.t/C.dur,It=Kt*Kt*(3-2*Kt);x.target.lerpVectors(C.from.target,C.to.target,It),x.psi=C.from.psi+(C.to.psi-C.from.psi)*It,x.theta=C.from.theta+(C.to.theta-C.from.theta)*It,x.dist=C.from.dist+(C.to.dist-C.from.dist)*It,x.focal=C.from.focal+(C.to.focal-C.from.focal)*It,C.t>=C.dur&&(x.camMode=C.toMode,x.fly=null)}let Y=kx(O,H);x.camMode==="film"?y.film(x.frame,Y):y.free(x.frame,P(),Y);let ot=Il(x.frame),pt=S.getAnchors(x.frame),Ct=null;if(x.focusedPart){let C=Ul[x.focusedPart];Ct=ht.set(C.target[0],C.target[1],C.target[2])}R.update(ot,{cam:y.cam,anchors:pt,stageW:O,stageH:H,focusedPart:x.focusedPart,focusAnchor:Ct}),u.value=x.frame.toFixed(1),h.textContent=`${(x.frame/30).toFixed(1)}s / 25.0s`;let Jt=0;for(let C=0;C<Va.length;C++)x.frame>=Va[C].frame-12&&(Jt=C);for(let C=0;C<F.length;C++)F[C].classList.toggle("is-active",C===Jt&&x.camMode==="film")}let St=performance.now();function jt(U){requestAnimationFrame(jt);let Y=Math.min(.1,(U-St)/1e3);St=U,!document.hidden&&Rt(Y)}let At=performance.now();Rt(0);let Z=performance.now();requestAnimationFrame(jt),window.__PAINT31={ready:!0,state:x,tris:y.tris+S.tris,timings:{fetchMs:Math.round(p-g),buildMs:Math.round(At-p),firstRenderMs:Math.round(Z-At)},setFrame(U,Y=!0){x.frame=(U%750+750)%750,Y&&(x.playing=!1,tt()),Rt(0)},setPlay(U){x.playing=!!U,tt()},resetCam(){v(!1),Rt(0)},focusPart(U){let Y=Ul[U];Y&&(x.focusedPart=U,x.frame=Y.frame,x.target.set(...Y.target),x.psi=Y.psi,x.theta=Y.theta,x.dist=Y.dist,x.focal=Y.focal,x.camMode="free",x.fly=null,Rt(0))},getCam(){return{mode:x.camMode,pos:y.cam.position.toArray(),psi:x.psi,theta:x.theta,dist:x.dist}},getMetrics(){return Il(x.frame)}}}Vx().catch(i=>{console.error(i);let t=document.getElementById("loading");t&&(t.textContent="Error: "+i.message)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
