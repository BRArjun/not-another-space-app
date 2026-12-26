var rh=0,zl=1,nh=2,Zn=1,sh=2,Gr=3,wa=0,Kt=1,qt=2,ur=0,Vr=1,oi=2,kl=3,Gl=4,oh=5,or=100,lh=101,ch=102,hh=103,dh=104,uh=200,ph=201,fh=202,mh=203,j0=204,q0=205,gh=206,vh=207,_h=208,Sh=209,Ah=210,yh=211,Mh=212,xh=213,Th=214,co=0,ho=1,uo=2,Wr=3,po=4,fo=5,mo=6,go=7,Y0=0,Eh=1,bh=2,Zi=0,K0=1,Z0=2,$0=3,Q0=4,e1=5,t1=6,i1=7,a1=300,fr=301,Xr=302,Is=303,Ns=304,Jr=1e3,Ki=1001,vo=1002,Xt=1003,wh=1004,yn=1005,Yt=1006,Ls=1007,ha=1008,fi=1009,r1=1010,n1=1011,jr=1012,Qo=1013,Di=1014,Ii=1015,Ui=1016,el=1017,tl=1018,mr=1020,s1=35902,o1=35899,l1=1021,c1=1022,Ni=1023,ua=1026,da=1027,h1=1028,il=1029,Pa=1030,al=1031,rl=1033,$n=33776,Qn=33777,es=33778,ts=33779,_o=35840,So=35841,Ao=35842,yo=35843,Mo=36196,xo=37492,To=37496,Eo=37488,bo=37489,ss=37490,wo=37491,Po=37808,Co=37809,Ro=37810,Io=37811,No=37812,Lo=37813,Do=37814,Uo=37815,Oo=37816,Fo=37817,Bo=37818,zo=37819,ko=37820,Go=37821,Ho=36492,Vo=36494,Wo=36495,Xo=36283,Jo=36284,os=36285,jo=36286,ls=2300,qo=2301,Ds=2302,Hl=2303,Vl=2400,Wl=2401,Xl=2402,Ph=3200,Jl=0,Ch=1,ca="",ai="srgb",cs="srgb-linear",hs="linear",vt="srgb",Us=7680,Rh=519,Ih=512,Nh=513,Lh=514,d1=515,Dh=516,Uh=517,u1=518,p1=519,f1=35044,gs=35048,jl="300 es",Ei=2e3,ds=2001;function Oh(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Fh(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Bh(){let e=qr("canvas");return e.style.display="block",e}var ql={},gr=null;function us(...e){let t="THREE."+e.shift();gr?gr("log",t,...e):console.log(t,...e)}function m1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ye(...e){e=m1(e);let t="THREE."+e.shift();if(gr)gr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ze(...e){e=m1(e);let t="THREE."+e.shift();if(gr)gr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function is(...e){let t=e.join(" ");t in ql||(ql[t]=!0,Ye(...e))}function zh(e,t,i){return new Promise(function(a,r){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:a()}}setTimeout(n,i)})}var kh={[co]:co,[uo]:mo,[po]:po,[Wr]:fo,[ho]:ho,[mo]:uo,[go]:go,[fo]:Wr},Ca=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,n=a.length;r<n;r++)a[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Os=Math.PI/180,Yo=180/Math.PI;function Ra(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[i&63|128]+Jt[i>>8&255]+"-"+Jt[i>>16&255]+Jt[i>>24&255]+Jt[a&255]+Jt[a>>8&255]+Jt[a>>16&255]+Jt[a>>24&255]).toLowerCase()}function ut(e,t,i){return Math.max(t,Math.min(i,e))}function Gh(e,t){return(e%t+t)%t}function Fs(e,t,i){return(1-i)*e+i*t}function Hh(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function vs(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g1(e,t){if(t.constructor===Float32Array)return e;let i=vs(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function v1(e,t){if(t.constructor===Float32Array)return e;let i=vs(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var ct=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,n=this.y-e.y;return this.x=r*i-n*a+e.x,this.y=r*a+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,n,s){let o=i[a+0],c=i[a+1],h=i[a+2],p=i[a+3],u=r[n+0],d=r[n+1],m=r[n+2],S=r[n+3];if(p!==S||o!==u||c!==d||h!==m){let A=o*u+c*d+h*m+p*S;A<0&&(u=-u,d=-d,m=-m,S=-S,A=-A);let _=1-s;if(A<.9995){let f=Math.acos(A),x=Math.sin(f);_=Math.sin(_*f)/x,s=Math.sin(s*f)/x,o=o*_+u*s,c=c*_+d*s,h=h*_+m*s,p=p*_+S*s}else{o=o*_+u*s,c=c*_+d*s,h=h*_+m*s,p=p*_+S*s;let f=1/Math.sqrt(o*o+c*c+h*h+p*p);o*=f,c*=f,h*=f,p*=f}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,a,r,n){let s=i[a],o=i[a+1],c=i[a+2],h=i[a+3],p=r[n],u=r[n+1],d=r[n+2],m=r[n+3];return e[t]=s*m+h*p+o*d-c*u,e[t+1]=o*m+h*u+c*p-s*d,e[t+2]=c*m+h*d+s*u-o*p,e[t+3]=h*m-s*p-o*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,n=e._order,s=Math.cos,o=Math.sin,c=s(i/2),h=s(a/2),p=s(r/2),u=o(i/2),d=o(a/2),m=o(r/2);switch(n){case"XYZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"YXZ":this._x=u*h*p+c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"ZXY":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p-u*d*m;break;case"ZYX":this._x=u*h*p-c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p+u*d*m;break;case"YZX":this._x=u*h*p+c*d*m,this._y=c*d*p+u*h*m,this._z=c*h*m-u*d*p,this._w=c*h*p-u*d*m;break;case"XZY":this._x=u*h*p-c*d*m,this._y=c*d*p-u*h*m,this._z=c*h*m+u*d*p,this._w=c*h*p+u*d*m;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],n=t[1],s=t[5],o=t[9],c=t[2],h=t[6],p=t[10],u=i+s+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(n-a)*d}else if(i>s&&i>p){let d=2*Math.sqrt(1+i-s-p);this._w=(h-o)/d,this._x=.25*d,this._y=(a+n)/d,this._z=(r+c)/d}else if(s>p){let d=2*Math.sqrt(1+s-i-p);this._w=(r-c)/d,this._x=(a+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+p-i-s);this._w=(n-a)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,s=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+n*s+a*c-r*o,this._y=a*h+n*o+r*s-i*c,this._z=r*h+n*c+i*o-a*s,this._w=n*h-i*s-a*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,r=-r,n=-n,s=-s);let o=1-t;if(s<.9995){let c=Math.acos(s),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,n=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*n,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*n,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,n=e.y,s=e.z,o=e.w,c=2*(n*a-s*i),h=2*(s*t-r*a),p=2*(r*i-n*t);return this.x=t+o*c+n*p-s*h,this.y=i+o*h+s*c-r*p,this.z=a+o*p+r*h-n*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,n=t.x,s=t.y,o=t.z;return this.x=a*o-r*s,this.y=r*n-i*o,this.z=i*s-a*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bs.copy(this).projectOnVector(e),this.sub(Bs)}reflect(e){return this.sub(Bs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bs=new q,Yl=new bi,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,r,n,s,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,n,s,o,c)}set(e,t,i,a,r,n,s,o,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=n,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,n=i[0],s=i[3],o=i[6],c=i[1],h=i[4],p=i[7],u=i[2],d=i[5],m=i[8],S=a[0],A=a[3],_=a[6],f=a[1],x=a[4],P=a[7],M=a[2],C=a[5],E=a[8];return r[0]=n*S+s*f+o*M,r[3]=n*A+s*x+o*C,r[6]=n*_+s*P+o*E,r[1]=c*S+h*f+p*M,r[4]=c*A+h*x+p*C,r[7]=c*_+h*P+p*E,r[2]=u*S+d*f+m*M,r[5]=u*A+d*x+m*C,r[8]=u*_+d*P+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],s=e[5],o=e[6],c=e[7],h=e[8];return t*n*h-t*s*c-i*r*h+i*s*o+a*r*c-a*n*o}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],s=e[5],o=e[6],c=e[7],h=e[8],p=h*n-s*c,u=s*o-h*r,d=c*r-n*o,m=t*p+i*u+a*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/m;return e[0]=p*S,e[1]=(a*c-h*i)*S,e[2]=(s*i-a*n)*S,e[3]=u*S,e[4]=(h*t-a*o)*S,e[5]=(a*r-s*t)*S,e[6]=d*S,e[7]=(i*o-c*t)*S,e[8]=(n*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,n,s){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*n+c*s)+n+e,-a*c,a*o,-a*(-c*n+o*s)+s+t,0,0,1),this}scale(e,t){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zs.makeScale(e,t)),this}rotate(e){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zs.makeRotation(-e)),this}translate(e,t){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zs=new tt,Kl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){let e={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(r,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===vt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ca?hs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[cs]:{primaries:t,whitePoint:a,transfer:hs,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t,whitePoint:a,transfer:vt,toXYZ:Kl,fromXYZ:Zl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),e}var dt=Vh();function $i(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function pr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Va,Wh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Va===void 0&&(Va=qr("canvas")),Va.width=e.width,Va.height=e.height;let a=Va.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let n=0;n<r.length;n++)r[n]=$i(r[n]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xh=0,nl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let n=0,s=a.length;n<s;n++)a[n].isDataTexture?r.push(ks(a[n].image)):r.push(ks(a[n]))}else r=ks(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function ks(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Jh=0,Gs=new q,li=class as extends Ca{constructor(t=as.DEFAULT_IMAGE,i=as.DEFAULT_MAPPING,a=Ki,r=Ki,n=Yt,s=ha,o=Ni,c=fi,h=as.DEFAULT_ANISOTROPY,p=ca){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Ra(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let a=t[i];if(a===void 0){Ye(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){Ye(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&a&&r.isVector2&&a.isVector2||r&&a&&r.isVector3&&a.isVector3||r&&a&&r.isMatrix3&&a.isMatrix3?r.copy(a):this[i]=a}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==a1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jr:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jr:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=a1;li.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*a+n[12]*r,this.y=n[1]*t+n[5]*i+n[9]*a+n[13]*r,this.z=n[2]*t+n[6]*i+n[10]*a+n[14]*r,this.w=n[3]*t+n[7]*i+n[11]*a+n[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,n=e.elements,s=n[0],o=n[4],c=n[8],h=n[1],p=n[5],u=n[9],d=n[2],m=n[6],S=n[10];if(Math.abs(o-h)<.01&&Math.abs(c-d)<.01&&Math.abs(u-m)<.01){if(Math.abs(o+h)<.1&&Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(s+p+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(s+1)/2,f=(p+1)/2,x=(S+1)/2,P=(o+h)/4,M=(c+d)/4,C=(u+m)/4;return _>f&&_>x?_<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(_),a=P/i,r=M/i):f>x?f<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(f),i=P/a,r=C/a):x<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(x),i=M/r,a=C/r),this.set(i,a,r,t),this}let A=Math.sqrt((m-u)*(m-u)+(c-d)*(c-d)+(h-o)*(h-o));return Math.abs(A)<.001&&(A=1),this.x=(m-u)/A,this.y=(c-d)/A,this.z=(h-o)/A,this.w=Math.acos((s+p+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends Ca{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new nl(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Li=class extends jh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_1=class extends li{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qh=class extends li{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mt=class S1{static{this.prototype.isMatrix4=!0}constructor(t,i,a,r,n,s,o,c,h,p,u,d,m,S,A,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,r,n,s,o,c,h,p,u,d,m,S,A,_)}set(t,i,a,r,n,s,o,c,h,p,u,d,m,S,A,_){let f=this.elements;return f[0]=t,f[4]=i,f[8]=a,f[12]=r,f[1]=n,f[5]=s,f[9]=o,f[13]=c,f[2]=h,f[6]=p,f[10]=u,f[14]=d,f[3]=m,f[7]=S,f[11]=A,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new S1().fromArray(this.elements)}copy(t){let i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){let i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,a=t.elements,r=1/Wa.setFromMatrixColumn(t,0).length(),n=1/Wa.setFromMatrixColumn(t,1).length(),s=1/Wa.setFromMatrixColumn(t,2).length();return i[0]=a[0]*r,i[1]=a[1]*r,i[2]=a[2]*r,i[3]=0,i[4]=a[4]*n,i[5]=a[5]*n,i[6]=a[6]*n,i[7]=0,i[8]=a[8]*s,i[9]=a[9]*s,i[10]=a[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,a=t.x,r=t.y,n=t.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(r),h=Math.sin(r),p=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*p,m=s*u,S=o*p,A=o*u;i[0]=c*p,i[4]=-c*u,i[8]=h,i[1]=m+S*h,i[5]=d-A*h,i[9]=-o*c,i[2]=A-d*h,i[6]=S+m*h,i[10]=s*c}else if(t.order==="YXZ"){let d=c*p,m=c*u,S=h*p,A=h*u;i[0]=d+A*o,i[4]=S*o-m,i[8]=s*h,i[1]=s*u,i[5]=s*p,i[9]=-o,i[2]=m*o-S,i[6]=A+d*o,i[10]=s*c}else if(t.order==="ZXY"){let d=c*p,m=c*u,S=h*p,A=h*u;i[0]=d-A*o,i[4]=-s*u,i[8]=S+m*o,i[1]=m+S*o,i[5]=s*p,i[9]=A-d*o,i[2]=-s*h,i[6]=o,i[10]=s*c}else if(t.order==="ZYX"){let d=s*p,m=s*u,S=o*p,A=o*u;i[0]=c*p,i[4]=S*h-m,i[8]=d*h+A,i[1]=c*u,i[5]=A*h+d,i[9]=m*h-S,i[2]=-h,i[6]=o*c,i[10]=s*c}else if(t.order==="YZX"){let d=s*c,m=s*h,S=o*c,A=o*h;i[0]=c*p,i[4]=A-d*u,i[8]=S*u+m,i[1]=u,i[5]=s*p,i[9]=-o*p,i[2]=-h*p,i[6]=m*u+S,i[10]=d-A*u}else if(t.order==="XZY"){let d=s*c,m=s*h,S=o*c,A=o*h;i[0]=c*p,i[4]=-u,i[8]=h*p,i[1]=d*u+A,i[5]=s*p,i[9]=m*u-S,i[2]=S*u-m,i[6]=o*p,i[10]=A*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yh,t,Kh)}lookAt(t,i,a){let r=this.elements;return ni.subVectors(t,i),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),aa.crossVectors(a,ni),aa.lengthSq()===0&&(Math.abs(a.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),aa.crossVectors(a,ni)),aa.normalize(),Mn.crossVectors(ni,aa),r[0]=aa.x,r[4]=Mn.x,r[8]=ni.x,r[1]=aa.y,r[5]=Mn.y,r[9]=ni.y,r[2]=aa.z,r[6]=Mn.z,r[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let a=t.elements,r=i.elements,n=this.elements,s=a[0],o=a[4],c=a[8],h=a[12],p=a[1],u=a[5],d=a[9],m=a[13],S=a[2],A=a[6],_=a[10],f=a[14],x=a[3],P=a[7],M=a[11],C=a[15],E=r[0],g=r[4],T=r[8],R=r[12],G=r[1],I=r[5],F=r[9],Q=r[13],N=r[2],V=r[6],X=r[10],k=r[14],oe=r[3],K=r[7],$=r[11],de=r[15];return n[0]=s*E+o*G+c*N+h*oe,n[4]=s*g+o*I+c*V+h*K,n[8]=s*T+o*F+c*X+h*$,n[12]=s*R+o*Q+c*k+h*de,n[1]=p*E+u*G+d*N+m*oe,n[5]=p*g+u*I+d*V+m*K,n[9]=p*T+u*F+d*X+m*$,n[13]=p*R+u*Q+d*k+m*de,n[2]=S*E+A*G+_*N+f*oe,n[6]=S*g+A*I+_*V+f*K,n[10]=S*T+A*F+_*X+f*$,n[14]=S*R+A*Q+_*k+f*de,n[3]=x*E+P*G+M*N+C*oe,n[7]=x*g+P*I+M*V+C*K,n[11]=x*T+P*F+M*X+C*$,n[15]=x*R+P*Q+M*k+C*de,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[12],s=t[1],o=t[5],c=t[9],h=t[13],p=t[2],u=t[6],d=t[10],m=t[14],S=t[3],A=t[7],_=t[11],f=t[15],x=c*m-h*d,P=o*m-h*u,M=o*d-c*u,C=s*m-h*p,E=s*d-c*p,g=s*u-o*p;return i*(A*x-_*P+f*M)-a*(S*x-_*C+f*E)+r*(S*P-A*C+f*g)-n*(S*M-A*E+_*g)}determinantAffine(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[1],s=t[5],o=t[9],c=t[2],h=t[6],p=t[10];return i*(s*p-o*h)-a*(n*p-o*c)+r*(n*h-s*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=a),this}invert(){let t=this.elements,i=t[0],a=t[1],r=t[2],n=t[3],s=t[4],o=t[5],c=t[6],h=t[7],p=t[8],u=t[9],d=t[10],m=t[11],S=t[12],A=t[13],_=t[14],f=t[15],x=i*o-a*s,P=i*c-r*s,M=i*h-n*s,C=a*c-r*o,E=a*h-n*o,g=r*h-n*c,T=p*A-u*S,R=p*_-d*S,G=p*f-m*S,I=u*_-d*A,F=u*f-m*A,Q=d*f-m*_,N=x*Q-P*F+M*I+C*G-E*R+g*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/N;return t[0]=(o*Q-c*F+h*I)*V,t[1]=(r*F-a*Q-n*I)*V,t[2]=(A*g-_*E+f*C)*V,t[3]=(d*E-u*g-m*C)*V,t[4]=(c*G-s*Q-h*R)*V,t[5]=(i*Q-r*G+n*R)*V,t[6]=(_*M-S*g-f*P)*V,t[7]=(p*g-d*M+m*P)*V,t[8]=(s*F-o*G+h*T)*V,t[9]=(a*G-i*F-n*T)*V,t[10]=(S*E-A*M+f*x)*V,t[11]=(u*M-p*E-m*x)*V,t[12]=(o*R-s*I-c*T)*V,t[13]=(i*I-a*R+r*T)*V,t[14]=(A*P-S*C-_*x)*V,t[15]=(p*C-u*P+d*x)*V,this}scale(t){let i=this.elements,a=t.x,r=t.y,n=t.z;return i[0]*=a,i[4]*=r,i[8]*=n,i[1]*=a,i[5]*=r,i[9]*=n,i[2]*=a,i[6]*=r,i[10]*=n,i[3]*=a,i[7]*=r,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,r))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let a=Math.cos(i),r=Math.sin(i),n=1-a,s=t.x,o=t.y,c=t.z,h=n*s,p=n*o;return this.set(h*s+a,h*o-r*c,h*c+r*o,0,h*o+r*c,p*o+a,p*c-r*s,0,h*c-r*o,p*c+r*s,n*c*c+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,r,n,s){return this.set(1,a,n,0,t,1,s,0,i,r,1,0,0,0,0,1),this}compose(t,i,a){let r=this.elements,n=i._x,s=i._y,o=i._z,c=i._w,h=n+n,p=s+s,u=o+o,d=n*h,m=n*p,S=n*u,A=s*p,_=s*u,f=o*u,x=c*h,P=c*p,M=c*u,C=a.x,E=a.y,g=a.z;return r[0]=(1-(A+f))*C,r[1]=(m+M)*C,r[2]=(S-P)*C,r[3]=0,r[4]=(m-M)*E,r[5]=(1-(d+f))*E,r[6]=(_+x)*E,r[7]=0,r[8]=(S+P)*g,r[9]=(_-x)*g,r[10]=(1-(d+A))*g,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,a){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let n=this.determinantAffine();if(n===0)return a.set(1,1,1),i.identity(),this;let s=Wa.set(r[0],r[1],r[2]).length(),o=Wa.set(r[4],r[5],r[6]).length(),c=Wa.set(r[8],r[9],r[10]).length();n<0&&(s=-s),Mi.copy(this);let h=1/s,p=1/o,u=1/c;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=p,Mi.elements[5]*=p,Mi.elements[6]*=p,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,i.setFromRotationMatrix(Mi),a.x=s,a.y=o,a.z=c,this}makePerspective(t,i,a,r,n,s,o=Ei,c=!1){let h=this.elements,p=2*n/(i-t),u=2*n/(a-r),d=(i+t)/(i-t),m=(a+r)/(a-r),S,A;if(c)S=n/(s-n),A=s*n/(s-n);else if(o===Ei)S=-(s+n)/(s-n),A=-2*s*n/(s-n);else if(o===ds)S=-s/(s-n),A=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,a,r,n,s,o=Ei,c=!1){let h=this.elements,p=2/(i-t),u=2/(a-r),d=-(i+t)/(i-t),m=-(a+r)/(a-r),S,A;if(c)S=1/(s-n),A=s/(s-n);else if(o===Ei)S=-2/(s-n),A=-(s+n)/(s-n);else if(o===ds)S=-1/(s-n),A=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,a=t.elements;for(let r=0;r<16;r++)if(i[r]!==a[r])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){let a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}},Wa=new q,Mi=new mt,Yh=new q(0,0,0),Kh=new q(1,1,1),aa=new q,Mn=new q,ni=new q,$l=new mt,Ql=new bi,Yr=class A1{constructor(t=0,i=0,a=0,r=A1.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,r=this._order){return this._x=t,this._y=i,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){let r=t.elements,n=r[0],s=r[4],o=r[8],c=r[1],h=r[5],p=r[9],u=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ut(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-p,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yr.DEFAULT_ORDER="XYZ";var y1=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zh=0,e0=new q,Xa=new bi,Xi=new mt,xn=new q,Nr=new q,$h=new q,Qh=new bi,t0=new q(1,0,0),i0=new q(0,1,0),a0=new q(0,0,1),r0={type:"added"},ed={type:"removed"},Ja={type:"childadded",child:null},Hs={type:"childremoved",child:null},mi=class rs extends Ca{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rs.DEFAULT_UP.clone();let t=new q,i=new Yr,a=new bi,r=new q(1,1,1);function n(){a.setFromEuler(i,!1)}function s(){i.setFromQuaternion(a,void 0,!1)}i._onChange(n),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new tt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=rs.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Xa.setFromAxisAngle(t,i),this.quaternion.multiply(Xa),this}rotateOnWorldAxis(t,i){return Xa.setFromAxisAngle(t,i),this.quaternion.premultiply(Xa),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(a0,t)}translateOnAxis(t,i){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(a0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?xn.copy(t):xn.set(t,i,a);let r=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Nr,xn,this.up):Xi.lookAt(xn,Nr,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),Xa.setFromRotationMatrix(Xi),this.quaternion.premultiply(Xa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ed),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),Ja.child=t,this.dispatchEvent(Ja),Ja.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,r=this.children.length;a<r;a++){let n=this.children[a].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,$h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,a=t.y,r=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*a-n[8]*r,n[13]+=a-n[1]*i-n[5]*a-n[9]*r,n[14]+=r-n[2]*i-n[6]*a-n[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i,a=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,a)}}toJSON(t){let i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let u=c[h];n(t.shapes,u)}else n(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(n(t.materials,this.material[c]));r.material=o}else r.material=n(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(n(t.animations,c))}}if(i){let o=s(t.geometries),c=s(t.materials),h=s(t.textures),p=s(t.images),u=s(t.shapes),d=s(t.skeletons),m=s(t.animations),S=s(t.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),h.length>0&&(a.textures=h),p.length>0&&(a.images=p),u.length>0&&(a.shapes=u),d.length>0&&(a.skeletons=d),m.length>0&&(a.animations=m),S.length>0&&(a.nodes=S)}return a.object=r,a;function s(o){let c=[];for(let h in o){let p=o[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){let r=t.children[a];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mi.DEFAULT_UP=new q(0,1,0);mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dr=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},td={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,n=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){n=!0;for(let S of e.hand.values()){let A=t.getJointPose(S,i),_=this._getHandJoint(c,S);A!==null&&(_.matrix.fromArray(A.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=A.radius),_.visible=A!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(td)))}return s!==null&&(s.visible=a!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ra={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function Ws(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=dt.workingColorSpace){if(e=Gh(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,n=2*i-r;this.r=Ws(n,r,e+1/3),this.g=Ws(n,r,e),this.b=Ws(n,r,e-1/3)}return dt.colorSpaceToWorking(this,a),this}setStyle(e,t=ai){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,n=a[1],s=a[2];switch(n){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],n=r.length;if(n===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){let i=M1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return dt.workingToColorSpace(jt.copy(this),e),Math.round(ut(jt.r*255,0,255))*65536+Math.round(ut(jt.g*255,0,255))*256+Math.round(ut(jt.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),t);let i=jt.r,a=jt.g,r=jt.b,n=Math.max(i,a,r),s=Math.min(i,a,r),o,c,h=(s+n)/2;if(s===n)o=0,c=0;else{let p=n-s;switch(c=h<=.5?p/(n+s):p/(2-n-s),n){case i:o=(a-r)/p+(a<r?6:0);break;case a:o=(r-i)/p+2;break;case r:o=(i-a)/p+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=ai){dt.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,a=jt.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ra),this.setHSL(ra.h+e,ra.s+t,ra.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ra),e.getHSL(Tn);let i=Fs(ra.h,Tn.h,t),a=Fs(ra.s,Tn.s,t),r=Fs(ra.l,Tn.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new st;st.NAMES=M1;var x1=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yr,this.environmentIntensity=1,this.environmentRotation=new Yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new q,Ji=new q,Xs=new q,ji=new q,ja=new q,qa=new q,n0=new q,Js=new q,js=new q,qs=new q,Ys=new Ut,Ks=new Ut,Zs=new Ut,lr=class cr{constructor(t=new q,i=new q,a=new q){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,r){r.subVectors(a,i),xi.subVectors(t,i),r.cross(xi);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(t,i,a,r,n){xi.subVectors(r,i),Ji.subVectors(a,i),Xs.subVectors(t,i);let s=xi.dot(xi),o=xi.dot(Ji),c=xi.dot(Xs),h=Ji.dot(Ji),p=Ji.dot(Xs),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,m=(h*c-o*p)*d,S=(s*p-o*c)*d;return n.set(1-m-S,S,m)}static containsPoint(t,i,a,r){return this.getBarycoord(t,i,a,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,i,a,r,n,s,o,c){return this.getBarycoord(t,i,a,r,ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,ji.x),c.addScaledVector(s,ji.y),c.addScaledVector(o,ji.z),c)}static getInterpolatedAttribute(t,i,a,r,n,s){return Ys.setScalar(0),Ks.setScalar(0),Zs.setScalar(0),Ys.fromBufferAttribute(t,i),Ks.fromBufferAttribute(t,a),Zs.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(Ys,n.x),s.addScaledVector(Ks,n.y),s.addScaledVector(Zs,n.z),s}static isFrontFacing(t,i,a,r){return xi.subVectors(a,i),Ji.subVectors(t,i),xi.cross(Ji).dot(r)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,r){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,a,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),xi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return cr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,r,n){return cr.getInterpolation(t,this.a,this.b,this.c,i,a,r,n)}containsPoint(t){return cr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let a=this.a,r=this.b,n=this.c,s,o;ja.subVectors(r,a),qa.subVectors(n,a),Js.subVectors(t,a);let c=ja.dot(Js),h=qa.dot(Js);if(c<=0&&h<=0)return i.copy(a);js.subVectors(t,r);let p=ja.dot(js),u=qa.dot(js);if(p>=0&&u<=p)return i.copy(r);let d=c*u-p*h;if(d<=0&&c>=0&&p<=0&&c-p>0)return s=c/(c-p),i.copy(a).addScaledVector(ja,s);qs.subVectors(t,n);let m=ja.dot(qs),S=qa.dot(qs);if(S>=0&&m<=S)return i.copy(n);let A=m*h-c*S;if(A<=0&&h>=0&&S<=0)return o=h/(h-S),i.copy(a).addScaledVector(qa,o);let _=p*S-m*u;if(_<=0&&u-p>=0&&m-S>=0)return n0.subVectors(n,r),o=(u-p)/(u-p+(m-S)),i.copy(r).addScaledVector(n0,o);let f=1/(_+A+d);return s=A*f,o=d*f,i.copy(a).addScaledVector(ja,s).addScaledVector(qa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kr=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=r.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ti):Ti.fromBufferAttribute(r,n),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),En.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),En.copy(i.boundingBox)),En.applyMatrix4(e.matrixWorld),this.union(En)}let a=e.children;for(let r=0,n=a.length;r<n;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),bn.subVectors(this.max,Lr),Ya.subVectors(e.a,Lr),Ka.subVectors(e.b,Lr),Za.subVectors(e.c,Lr),na.subVectors(Ka,Ya),sa.subVectors(Za,Ka),xa.subVectors(Ya,Za);let t=[0,-na.z,na.y,0,-sa.z,sa.y,0,-xa.z,xa.y,na.z,0,-na.x,sa.z,0,-sa.x,xa.z,0,-xa.x,-na.y,na.x,0,-sa.y,sa.x,0,-xa.y,xa.x,0];return!$s(t,Ya,Ka,Za,bn)||(t=[1,0,0,0,1,0,0,0,1],!$s(t,Ya,Ka,Za,bn))?!1:(wn.crossVectors(na,sa),t=[wn.x,wn.y,wn.z],$s(t,Ya,Ka,Za,bn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new q,new q,new q,new q,new q,new q,new q,new q],Ti=new q,En=new Kr,Ya=new q,Ka=new q,Za=new q,na=new q,sa=new q,xa=new q,Lr=new q,bn=new q,wn=new q,Ta=new q;function $s(e,t,i,a,r){for(let n=0,s=e.length-3;n<=s;n+=3){Ta.fromArray(e,n);let o=r.x*Math.abs(Ta.x)+r.y*Math.abs(Ta.y)+r.z*Math.abs(Ta.z),c=t.dot(Ta),h=i.dot(Ta),p=a.dot(Ta);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>o)return!1}return!0}var Dt=new q,Pn=new ct,id=0,Et=class extends Ca{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=f1,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?vs(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXY(t,Pn.x,Pn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):g1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):v1(e,this.array)}},T1=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}},E1=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Zt=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},ad=new Kr,Dr=new q,Qs=new q,Zr=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ad.setFromPoints(e).getCenter(i);let a=0;for(let r=0,n=e.length;r<n;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(Dr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Qs)),this.expandByPoint(Dr.copy(e.center).sub(Qs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rd=0,ui=new mt,eo=new mi,$a=new q,si=new Kr,Ur=new Kr,Ht=new q,wt=class b1 extends Ca{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Oh(t)?E1:T1)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let n=new tt().getNormalMatrix(t);a.applyNormalMatrix(n),a.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,i,a){return ui.makeTranslation(t,i,a),this.applyMatrix4(ui),this}scale(t,i,a){return ui.makeScale(t,i,a),this.applyMatrix4(ui),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($a).negate(),this.translate($a.x,$a.y,$a.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let a=[];for(let r=0,n=t.length;r<n;r++){let s=t[r];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Zt(a,3))}else{let a=Math.min(t.length,i.count);for(let r=0;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,r=i.length;a<r;a++){let n=i[a];si.setFromBufferAttribute(n),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let a=this.boundingSphere.center;if(si.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(si.min,Ur.min),si.expandByPoint(Ht),Ht.addVectors(si.max,Ur.max),si.expandByPoint(Ht)):(si.expandByPoint(Ur.min),si.expandByPoint(Ur.max))}si.getCenter(a);let r=0;for(let n=0,s=t.count;n<s;n++)Ht.fromBufferAttribute(t,n),r=Math.max(r,a.distanceToSquared(Ht));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],c=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Ht.fromBufferAttribute(o,h),c&&($a.fromBufferAttribute(t,h),Ht.add($a)),r=Math.max(r,a.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=i.position,r=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new Et(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let o=[],c=[],h=new Uint8Array(a.count);for(let R=0;R<a.count;R++)o[R]=new q,c[R]=new q;let p=new q,u=new q,d=new q,m=new ct,S=new ct,A=new ct,_=new q,f=new q;function x(R,G,I){h[R]=h[G]=h[I]=1,p.fromBufferAttribute(a,R),u.fromBufferAttribute(a,G),d.fromBufferAttribute(a,I),m.fromBufferAttribute(n,R),S.fromBufferAttribute(n,G),A.fromBufferAttribute(n,I),u.sub(p),d.sub(p),S.sub(m),A.sub(m);let F=1/(S.x*A.y-A.x*S.y);isFinite(F)&&(_.copy(u).multiplyScalar(A.y).addScaledVector(d,-S.y).multiplyScalar(F),f.copy(d).multiplyScalar(S.x).addScaledVector(u,-A.x).multiplyScalar(F),o[R].add(_),o[G].add(_),o[I].add(_),c[R].add(f),c[G].add(f),c[I].add(f))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let R=0,G=P.length;R<G;++R){let I=P[R],F=I.start,Q=I.count;for(let N=F,V=F+Q;N<V;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new q,C=new q,E=new q,g=new q;function T(R){E.fromBufferAttribute(r,R),g.copy(E);let G=o[R];M.copy(G),M.sub(E.multiplyScalar(E.dot(G))).normalize(),C.crossVectors(g,G);let I=C.dot(c[R])<0?-1:1;s.setXYZW(R,M.x,M.y,M.z,I)}for(let R=0,G=a.count;R<G;++R)h[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==i.count)a=new Et(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let d=0,m=a.count;d<m;d++)a.setXYZ(d,0,0,0);let r=new q,n=new q,s=new q,o=new q,c=new q,h=new q,p=new q,u=new q;if(t)for(let d=0,m=t.count;d<m;d+=3){let S=t.getX(d+0),A=t.getX(d+1),_=t.getX(d+2);r.fromBufferAttribute(i,S),n.fromBufferAttribute(i,A),s.fromBufferAttribute(i,_),p.subVectors(s,n),u.subVectors(r,n),p.cross(u),o.fromBufferAttribute(a,S),c.fromBufferAttribute(a,A),h.fromBufferAttribute(a,_),o.add(p),c.add(p),h.add(p),a.setXYZ(S,o.x,o.y,o.z),a.setXYZ(A,c.x,c.y,c.z),a.setXYZ(_,h.x,h.y,h.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),p.subVectors(s,n),u.subVectors(r,n),p.cross(u),a.setXYZ(d+0,p.x,p.y,p.z),a.setXYZ(d+1,p.x,p.y,p.z),a.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)Ht.fromBufferAttribute(t,i),Ht.normalize(),t.setXYZ(i,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(o,c){let h=o.array,p=o.itemSize,u=o.normalized,d=new h.constructor(c.length*p),m=0,S=0;for(let A=0,_=c.length;A<_;A++){o.isInterleavedBufferAttribute?m=c[A]*o.data.stride+o.offset:m=c[A]*p;for(let f=0;f<p;f++)d[S++]=h[m++]}return new Et(d,p,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new b1,a=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=t(c,a);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let c=[],h=n[o];for(let p=0,u=h.length;p<u;p++){let d=h[p],m=t(d,a);c.push(m)}i.morphAttributes[o]=c}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let a=this.attributes;for(let c in a){let h=a[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},n=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];p.push(m.toJSON(t.data))}p.length>0&&(r[c]=p,n=!0)}n&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let r=t.attributes;for(let h in r){let p=r[h];this.setAttribute(h,p.clone(i))}let n=t.morphAttributes;for(let h in n){let p=[],u=n[h];for(let d=0,m=u.length;d<m;d++)p.push(u[d].clone(i));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,p=s.length;h<p;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=f1,this.updateRanges=[],this.version=0,this.uuid=Ra()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function s0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ra()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var ti=new q,o0=class w1{constructor(t,i,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=a,this.normalized=r,this._normalizationScale=t!==void 0?vs(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,a=this.data.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix4(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.applyNormalMatrix(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)ti.fromBufferAttribute(this,i),ti.transformDirection(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}getComponent(t,i){let a=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,i,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+i]=a,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=a,this}setXYZ(t,i,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=r,this}setXYZW(t,i,a,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a),r=this._normalize(r),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=r,this.data.array[t+3]=n,this}clone(t){if(t===void 0){us("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let r=a*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[r+n])}return new Et(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new w1(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){us("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let r=a*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):g1(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):v1(t,this.data.array)}},to=new q,sd=new q,od=new tt,la=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=to.subVectors(i,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(to),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(a,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||od.getNormalMatrix(e),a=this.coplanarPoint(to).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ld=0,Ia=class extends Ca{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=Vr,this.side=wa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=j0,this.blendDst=q0,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let n=[];for(let s in r){let o=r[s];delete o.metadata,n.push(o)}return n}if(t){let r=a(e.textures),n=a(e.images);r.length>0&&(i.textures=r),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new la().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$r=class extends Ia{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qa,Or=new q,er=new q,tr=new q,ir=new ct,Fr=new ct,P1=new mt,Cn=new q,Br=new q,Rn=new q,l0=new ct,io=new ct,c0=new ct,_s=class extends mi{constructor(e=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Qa===void 0){Qa=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nd(t,5);Qa.setIndex([0,1,2,0,2,3]),Qa.setAttribute("position",new o0(i,3,0,!1)),Qa.setAttribute("uv",new o0(i,2,3,!1))}this.geometry=Qa,this.material=e,this.center=new ct(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),P1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-tr.z);let i=this.material.rotation,a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));let n=this.center;In(Cn.set(-.5,-.5,0),tr,n,er,a,r),In(Br.set(.5,-.5,0),tr,n,er,a,r),In(Rn.set(.5,.5,0),tr,n,er,a,r),l0.set(0,0),io.set(1,0),c0.set(1,1);let s=e.ray.intersectTriangle(Cn,Br,Rn,!1,Or);if(s===null&&(In(Br.set(-.5,.5,0),tr,n,er,a,r),io.set(0,1),s=e.ray.intersectTriangle(Cn,Rn,Br,!1,Or),s===null))return;let o=e.ray.origin.distanceTo(Or);o<e.near||o>e.far||t.push({distance:o,point:Or.clone(),uv:lr.getInterpolation(Or,Cn,Br,Rn,l0,io,c0,new ct),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function In(e,t,i,a,r,n){ir.subVectors(e,i).addScalar(.5).multiply(a),r!==void 0?(Fr.x=n*ir.x-r*ir.y,Fr.y=r*ir.x+n*ir.y):Fr.copy(ir),e.copy(t),e.x+=Fr.x,e.y+=Fr.y,e.applyMatrix4(P1)}var Yi=new q,ao=new q,Nn=new q,Ln=new q,sl=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){ao.copy(e).add(t).multiplyScalar(.5),Nn.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(ao);let r=e.distanceTo(t)*.5,n=-this.direction.dot(Nn),s=Ln.dot(this.direction),o=-Ln.dot(Nn),c=Ln.lengthSq(),h=Math.abs(1-n*n),p,u,d,m;if(h>0)if(p=n*o-s,u=n*s-o,m=r*h,p>=0)if(u>=-m)if(u<=m){let S=1/h;p*=S,u*=S,d=p*(p+n*u+2*s)+u*(n*p+u+2*o)+c}else u=r,p=Math.max(0,-(n*u+s)),d=-p*p+u*(u+2*o)+c;else u=-r,p=Math.max(0,-(n*u+s)),d=-p*p+u*(u+2*o)+c;else u<=-m?(p=Math.max(0,-(-n*r+s)),u=p>0?-r:Math.min(Math.max(-r,-o),r),d=-p*p+u*(u+2*o)+c):u<=m?(p=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(p=Math.max(0,-(n*r+s)),u=p>0?r:Math.min(Math.max(-r,-o),r),d=-p*p+u*(u+2*o)+c);else u=n>0?-r:r,p=Math.max(0,-(n*u+s)),d=-p*p+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(ao).addScaledVector(Nn,u),d}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),a=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(a>r)return null;let n=Math.sqrt(r-a),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,n,s,o,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||r>a||((r>i||isNaN(i))&&(i=r),(n<a||isNaN(a))&&(a=n),p>=0?(s=(e.min.z-u.z)*p,o=(e.max.z-u.z)*p):(s=(e.max.z-u.z)*p,o=(e.min.z-u.z)*p),i>o||s>a)||((s>i||i!==i)&&(i=s),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,a,r){let n=this.origin,s=this.direction,o=s.x,c=s.y,h=s.z,p=e.x-n.x,u=e.y-n.y,d=e.z-n.z,m=t.x-n.x,S=t.y-n.y,A=t.z-n.z,_=i.x-n.x,f=i.y-n.y,x=i.z-n.z,P=Math.abs(o),M=Math.abs(c),C=Math.abs(h),E,g,T,R,G,I,F,Q,N,V,X,k;if(P>=M&&P>=C?(T=o,I=p,N=m,k=_,o>=0?(E=c,g=h,R=u,G=d,F=S,Q=A,V=f,X=x):(E=h,g=c,R=d,G=u,F=A,Q=S,V=x,X=f)):M>=C?(T=c,I=u,N=S,k=f,c>=0?(E=h,g=o,R=d,G=p,F=A,Q=m,V=x,X=_):(E=o,g=h,R=p,G=d,F=m,Q=A,V=_,X=x)):(T=h,I=d,N=A,k=x,h>=0?(E=o,g=c,R=p,G=u,F=m,Q=S,V=_,X=f):(E=c,g=o,R=u,G=p,F=S,Q=m,V=f,X=_)),T===0)return null;let oe=E/T,K=g/T,$=1/T,de=R-oe*I,fe=G-K*I,ee=F-oe*N,ne=Q-K*N,se=V-oe*k,ge=X-K*k,Pe=se*ne-ge*ee,me=de*ge-fe*se,ue=ee*fe-ne*de;if(a){if(Pe<0||me<0||ue<0)return null}else if((Pe<0||me<0||ue<0)&&(Pe>0||me>0||ue>0))return null;let Le=Pe+me+ue;if(Le===0)return null;let Me=$*(Pe*I+me*N+ue*k);return(Le>0?Me<0:Me>0)?null:this.at(Me/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ol=class extends Ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.combine=Y0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},h0=new mt,Ea=new sl,Dn=new Zr,d0=new q,Un=new q,On=new q,Fn=new q,ro=new q,Bn=new q,u0=new q,zn=new q,$t=class extends mi{constructor(e=new wt,t=new ol){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(r&&s){Bn.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=s[o],p=r[o];h!==0&&(ro.fromBufferAttribute(p,e),n?Bn.addScaledVector(ro,h):Bn.addScaledVector(ro.sub(t),h))}t.add(Bn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dn.copy(i.boundingSphere),Dn.applyMatrix4(r),Ea.copy(e.ray).recast(e.near),!(Dn.containsPoint(Ea.origin)===!1&&(Ea.intersectSphere(Dn,d0)===null||Ea.origin.distanceToSquared(d0)>(e.far-e.near)**2))&&(h0.copy(r).invert(),Ea.copy(e.ray).applyMatrix4(h0),!(i.boundingBox!==null&&Ea.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ea)))}_computeIntersections(e,t,i){let a,r=this.geometry,n=this.material,s=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,S=u.length;m<S;m++){let A=u[m],_=n[A.materialIndex],f=Math.max(A.start,d.start),x=Math.min(s.count,Math.min(A.start+A.count,d.start+d.count));for(let P=f,M=x;P<M;P+=3){let C=s.getX(P),E=s.getX(P+1),g=s.getX(P+2);a=kn(this,_,e,i,c,h,p,C,E,g),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=A.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),S=Math.min(s.count,d.start+d.count);for(let A=m,_=S;A<_;A+=3){let f=s.getX(A),x=s.getX(A+1),P=s.getX(A+2);a=kn(this,n,e,i,c,h,p,f,x,P),a&&(a.faceIndex=Math.floor(A/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,S=u.length;m<S;m++){let A=u[m],_=n[A.materialIndex],f=Math.max(A.start,d.start),x=Math.min(o.count,Math.min(A.start+A.count,d.start+d.count));for(let P=f,M=x;P<M;P+=3){let C=P,E=P+1,g=P+2;a=kn(this,_,e,i,c,h,p,C,E,g),a&&(a.faceIndex=Math.floor(P/3),a.face.materialIndex=A.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let A=m,_=S;A<_;A+=3){let f=A,x=A+1,P=A+2;a=kn(this,n,e,i,c,h,p,f,x,P),a&&(a.faceIndex=Math.floor(A/3),t.push(a))}}}};function cd(e,t,i,a,r,n,s,o){let c;if(t.side===Kt?c=a.intersectTriangle(s,n,r,!0,o):c=a.intersectTriangle(r,n,s,t.side===wa,o),c===null)return null;zn.copy(o),zn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(zn);return h<i.near||h>i.far?null:{distance:h,point:zn.clone(),object:e}}function kn(e,t,i,a,r,n,s,o,c,h){e.getVertexPosition(o,Un),e.getVertexPosition(c,On),e.getVertexPosition(h,Fn);let p=cd(e,t,i,a,Un,On,Fn,u0);if(p){let u=new q;lr.getBarycoord(u0,Un,On,Fn,u),r&&(p.uv=lr.getInterpolatedAttribute(r,o,c,h,u,new ct)),n&&(p.uv1=lr.getInterpolatedAttribute(n,o,c,h,u,new ct)),s&&(p.normal=lr.getInterpolatedAttribute(s,o,c,h,u,new q),p.normal.dot(a.direction)>0&&p.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new q,materialIndex:0};lr.getNormal(Un,On,Fn,d.normal),p.face=d,p.barycoord=u}return p}var hd=class extends li{constructor(e=null,t=1,i=1,a,r,n,s,o,c=Xt,h=Xt,p,u){super(null,n,s,o,c,h,a,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ba=new Zr,dd=new ct(.5,.5),Gn=new q,ps=class{constructor(e=new la,t=new la,i=new la,a=new la,r=new la,n=new la){this.planes=[e,t,i,a,r,n]}set(e,t,i,a,r,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(r),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let a=this.planes,r=e.elements,n=r[0],s=r[1],o=r[2],c=r[3],h=r[4],p=r[5],u=r[6],d=r[7],m=r[8],S=r[9],A=r[10],_=r[11],f=r[12],x=r[13],P=r[14],M=r[15];if(a[0].setComponents(c-n,d-h,_-m,M-f).normalize(),a[1].setComponents(c+n,d+h,_+m,M+f).normalize(),a[2].setComponents(c+s,d+p,_+S,M+x).normalize(),a[3].setComponents(c-s,d-p,_-S,M-x).normalize(),i)a[4].setComponents(o,u,A,P).normalize(),a[5].setComponents(c-o,d-u,_-A,M-P).normalize();else if(a[4].setComponents(c-o,d-u,_-A,M-P).normalize(),t===Ei)a[5].setComponents(c+o,d+u,_+A,M+P).normalize();else if(t===ds)a[5].setComponents(o,u,A,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ba.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ba.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ba)}intersectsSprite(e){ba.center.set(0,0,0);let t=dd.distanceTo(e.center);return ba.radius=.7071067811865476+t,ba.applyMatrix4(e.matrixWorld),this.intersectsSphere(ba)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Gn.x=a.normal.x>0?e.max.x:e.min.x,Gn.y=a.normal.y>0?e.max.y:e.min.y,Gn.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Gn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},p0=new mt,ud=class C1{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,a=this._frustums;for(let r=0;r<i.length;r++){let n=i[r];p0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),a[r]===void 0&&(a[r]=new ps),a[r].setFromProjectionMatrix(p0,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,a=t._frustums;for(let r=0;r<t._count;r++)i[r]===void 0&&(i[r]=new ps),i[r].copy(a[r]);return this._count=t._count,this}clone(){return new C1().copy(this)}},ll=class extends Ia{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fs=new q,ms=new q,f0=new mt,zr=new sl,Hn=new Zr,no=new q,m0=new q,Ss=class extends mi{constructor(e=new wt,t=new ll){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,r=t.count;a<r;a++)fs.fromBufferAttribute(t,a-1),ms.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=fs.distanceTo(ms);e.setAttribute("lineDistance",new Zt(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(a),Hn.radius+=r,e.ray.intersectsSphere(Hn)===!1)return;f0.copy(a).invert(),zr.copy(e.ray).applyMatrix4(f0);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let m=u,S=d-1;m<S;m+=c){let A=h.getX(m),_=h.getX(m+1),f=Vn(this,e,zr,o,A,_,m);f&&t.push(f)}if(this.isLineLoop){let m=h.getX(d-1),S=h.getX(u),A=Vn(this,e,zr,o,m,S,d-1);A&&t.push(A)}}else{let u=Math.max(0,n.start),d=Math.min(p.count,n.start+n.count);for(let m=u,S=d-1;m<S;m+=c){let A=Vn(this,e,zr,o,m,m+1,m);A&&t.push(A)}if(this.isLineLoop){let m=Vn(this,e,zr,o,d-1,u,d-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}};function Vn(e,t,i,a,r,n,s){let o=e.geometry.attributes.position;if(fs.fromBufferAttribute(o,r),ms.fromBufferAttribute(o,n),i.distanceSqToSegment(fs,ms,no,m0)>a)return;no.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(no);if(!(c<t.near||c>t.far))return{distance:c,point:m0.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var pd=class extends Ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},g0=new mt,Ko=new sl,Wn=new Zr,Xn=new q,Na=class extends mi{constructor(e=new wt,t=new pd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wn.copy(i.boundingSphere),Wn.applyMatrix4(a),Wn.radius+=r,e.ray.intersectsSphere(Wn)===!1)return;g0.copy(a).invert(),Ko.copy(e.ray).applyMatrix4(g0);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let d=p,m=u;d<m;d++){let S=c.getX(d);Xn.fromBufferAttribute(h,S),v0(Xn,S,o,a,e,t,this)}}else{let p=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=p,m=u;d<m;d++)Xn.fromBufferAttribute(h,d),v0(Xn,d,o,a,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}};function v0(e,t,i,a,r,n,s){let o=Ko.distanceSqToPoint(e);if(o<i){let c=new q;Ko.closestPointToPoint(e,c),c.applyMatrix4(a);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var R1=class extends li{constructor(e=[],t=fr,i,a,r,n,s,o,c,h){super(e,t,i,a,r,n,s,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},As=class extends li{constructor(e,t,i,a,r,n,s,o,c){super(e,t,i,a,r,n,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vr=class extends li{constructor(e,t,i=Di,a,r,n,s=Xt,o=Xt,c,h=ua,p=1){if(h!==ua&&h!==da)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,a,r,n,s,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},I1=class extends vr{constructor(e,t=Di,i=fr,a,r,n=Xt,s=Xt,o,c=ua){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,a,r,n,s,o,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},N1=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cl=class L1 extends wt{constructor(t=1,i=1,a=1,r=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:r,heightSegments:n,depthSegments:s};let o=this;r=Math.floor(r),n=Math.floor(n),s=Math.floor(s);let c=[],h=[],p=[],u=[],d=0,m=0;S("z","y","x",-1,-1,a,i,t,s,n,0),S("z","y","x",1,-1,a,i,-t,s,n,1),S("x","z","y",1,1,t,a,i,r,s,2),S("x","z","y",1,-1,t,a,-i,r,s,3),S("x","y","z",1,-1,t,i,a,r,n,4),S("x","y","z",-1,-1,t,i,-a,r,n,5),this.setIndex(c),this.setAttribute("position",new Zt(h,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(u,2));function S(A,_,f,x,P,M,C,E,g,T,R){let G=M/g,I=C/T,F=M/2,Q=C/2,N=E/2,V=g+1,X=T+1,k=0,oe=0,K=new q;for(let $=0;$<X;$++){let de=$*I-Q;for(let fe=0;fe<V;fe++){let ee=fe*G-F;K[A]=ee*x,K[_]=de*P,K[f]=N,h.push(K.x,K.y,K.z),K[A]=0,K[_]=0,K[f]=E>0?1:-1,p.push(K.x,K.y,K.z),u.push(fe/g),u.push(1-$/T),k+=1}}for(let $=0;$<T;$++)for(let de=0;de<g;de++){let fe=d+de+V*$,ee=d+de+V*($+1),ne=d+(de+1)+V*($+1),se=d+(de+1)+V*$;c.push(fe,ee,se),c.push(ee,ne,se),oe+=6}o.addGroup(m,oe,R),m+=oe,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new L1(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},D1=class U1 extends wt{constructor(t=1,i=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:r};let n=t/2,s=i/2,o=Math.floor(a),c=Math.floor(r),h=o+1,p=c+1,u=t/o,d=i/c,m=[],S=[],A=[],_=[];for(let f=0;f<p;f++){let x=f*d-s;for(let P=0;P<h;P++){let M=P*u-n;S.push(M,-x,0),A.push(0,0,1),_.push(P/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){let P=x+h*f,M=x+h*(f+1),C=x+1+h*(f+1),E=x+1+h*f;m.push(P,M,E),m.push(M,C,E)}this.setIndex(m),this.setAttribute("position",new Zt(S,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new U1(t.width,t.height,t.widthSegments,t.heightSegments)}},O1=class F1 extends wt{constructor(t=.5,i=1,a=32,r=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:a,phiSegments:r,thetaStart:n,thetaLength:s},a=Math.max(3,a),r=Math.max(1,r);let o=[],c=[],h=[],p=[],u=t,d=(i-t)/r,m=new q,S=new ct;for(let A=0;A<=r;A++){for(let _=0;_<=a;_++){let f=n+_/a*s;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),h.push(0,0,1),S.x=(m.x/i+1)/2,S.y=(m.y/i+1)/2,p.push(S.x,S.y)}u+=d}for(let A=0;A<r;A++){let _=A*(a+1);for(let f=0;f<a;f++){let x=f+_,P=x,M=x+a+1,C=x+a+2,E=x+1;o.push(P,M,E),o.push(M,C,E)}}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new F1(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ys=class B1 extends wt{constructor(t=1,i=32,a=16,r=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:a,phiStart:r,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),h=0,p=[],u=new q,d=new q,m=[],S=[],A=[],_=[];for(let f=0;f<=a;f++){let x=[],P=f/a,M=s+P*o,C=t*Math.cos(M),E=Math.sqrt(t*t-C*C),g=0;f===0&&s===0?g=.5/i:f===a&&c===Math.PI&&(g=-.5/i);for(let T=0;T<=i;T++){let R=T/i,G=r+R*n;u.x=-E*Math.cos(G),u.y=C,u.z=E*Math.sin(G),S.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),_.push(R+g,1-P),x.push(h++)}p.push(x)}for(let f=0;f<a;f++)for(let x=0;x<i;x++){let P=p[f][x+1],M=p[f][x],C=p[f+1][x],E=p[f+1][x+1];(f!==0||s>0)&&m.push(P,M,E),(f!==a-1||c<Math.PI)&&m.push(M,C,E)}this.setIndex(m),this.setAttribute("position",new Zt(S,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new B1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _r(e){let t={};for(let i in e){t[i]={};for(let a in e[i]){let r=e[i][a];if(_0(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=r.clone();else if(Array.isArray(r))if(_0(r[0])){let n=[];for(let s=0,o=r.length;s<o;s++)n[s]=r[s].clone();t[i][a]=n}else t[i][a]=r.slice();else t[i][a]=r}}return t}function ii(e){let t={};for(let i=0;i<e.length;i++){let a=_r(e[i]);for(let r in a)t[r]=a[r]}return t}function _0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fd(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function z1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dt.workingColorSpace}var md={clone:_r,merge:ii},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(a.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(a.value);break;case"v3":this.uniforms[i].value=new q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(a.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_d=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sd=class extends Ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ad=class extends Ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Jn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Qr=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];i:{e:{let n;t:{a:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<r)break a;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=a,a=t[++i],e<a)break e}n=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(a=r,r=t[--i-1],e>=r)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let n=0;n!==a;++n)t[n]=i[r+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yd=class extends Qr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,n=e+1,s=a[r],o=a[n];if(s===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,s=2*t-i;break;case Xl:r=a.length-2,s=t+a[r]-a[r+1];break;default:r=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Wl:n=e,o=2*i-t;break;case Xl:n=1,o=i+a[1]-a[0];break;default:n=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=n*h}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(a-t),S=m*m,A=S*m,_=-u*A+2*u*S-u*m,f=(1+u)*A+(-1.5-2*u)*S+(-.5+u)*m+1,x=(-1-d)*A+(1.5+d)*S+.5*m,P=d*A-d*S;for(let M=0;M!==s;++M)r[M]=_*n[h+M]+f*n[c+M]+x*n[o+M]+P*n[p+M];return r}},Md=class extends Qr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=(i-t)/(a-t),p=1-h;for(let u=0;u!==s;++u)r[u]=n[c+u]*p+n[o+u]*h;return r}},xd=class extends Qr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Td=class extends Qr{interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this.inTangents,p=this.outTangents;if(!h||!p){let m=(i-t)/(a-t),S=1-m;for(let A=0;A!==s;++A)r[A]=n[c+A]*S+n[o+A]*m;return r}let u=s*2,d=e-1;for(let m=0;m!==s;++m){let S=n[c+m],A=n[o+m],_=d*u+m*2,f=p[_],x=p[_+1],P=e*u+m*2,M=h[P],C=h[P+1],E=bd(i,t,f,M,a);r[m]=k1(E,S,x,C,A)}return r}};function k1(e,t,i,a,r){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*a+e*e*e*r}function Ed(e,t,i,a,r){let n=1-e;return 3*n*n*(i-t)+6*n*e*(a-i)+3*e*e*(r-a)}function bd(e,t,i,a,r){let n=(e-t)/(r-t);for(let s=0;s<8;s++){let o=k1(n,t,i,a,r)-e;if(Math.abs(o)<1e-10)break;let c=Ed(n,t,i,a,r);if(Math.abs(c)<1e-10)break;n=Math.max(0,Math.min(1,n-o/c))}return n}var Oi=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),Jn(e.settings)&&(i.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Ds:t=this.InterpolantFactoryMethodSmooth;break;case Hl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Ds;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;Jn(this.settings)&&(S0(this.settings.inTangents,e),S0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;Jn(this.settings)&&(A0(this.settings.inTangents,e),A0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,n=a-1;for(;r!==a&&i[r]<e;)++r;for(;n!==-1&&i[n]>t;)--n;if(++n,r!==0||n!==a){r>=n&&(n=Math.max(n,1),r=n-1);let s=this.getValueSize();this.times=i.slice(r,n),this.values=this.values.slice(r*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==r;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ze("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ze("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(a!==void 0&&Fh(a))for(let s=0,o=a.length;s!==o;++s){let c=a[s];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Ds,r=e.length-1,n=1;for(let s=1;s<r;++s){let o=!1,c=e[s],h=e[s+1];if(c!==h&&(s!==1||c!==e[0]))if(a)o=!0;else{let p=s*i,u=p-i,d=p+i;for(let m=0;m!==i;++m){let S=t[p+m];if(S!==t[u+m]||S!==t[d+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let p=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[p+d]}++n}}if(r>0){e[n]=e[r];for(let s=r*i,o=n*i,c=0;c!==i;++c)t[o+c]=t[s+c];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,Jn(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function S0(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]+=t}function A0(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=qo;var en=class extends Oi{constructor(e,t,i){super(e,t,i)}};en.prototype.ValueTypeName="bool";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=ls;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends Oi{constructor(e,t,i,a){super(e,t,i,a)}};wd.prototype.ValueTypeName="color";var Pd=class extends Oi{constructor(e,t,i,a){super(e,t,i,a)}};Pd.prototype.ValueTypeName="number";var Cd=class extends Qr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(a-t),c=e*s;for(let h=c+s;c!==h;c+=4)bi.slerpFlat(r,0,n,c-s,n,c,o);return r}},G1=class extends Oi{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}};G1.prototype.ValueTypeName="quaternion";G1.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends Oi{constructor(e,t,i){super(e,t,i)}};tn.prototype.ValueTypeName="string";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=ls;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rd=class extends Oi{constructor(e,t,i,a){super(e,t,i,a)}};Rd.prototype.ValueTypeName="vector";var so={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(y0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!y0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function y0(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Id=class{constructor(e,t,i){let a=this,r=!1,n=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,r===!1&&a.onStart!==void 0&&a.onStart(h,n,s),r=!0},this.itemEnd=function(h){n++,a.onProgress!==void 0&&a.onProgress(h,n,s),n===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],m=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new Id,hl=class{constructor(e){this.manager=e!==void 0?e:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,Ld=class extends hl{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,n=so.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(n),r.manager.itemEnd(e)},0);else{let p=rr.get(n);p===void 0&&(p=[],rr.set(n,p)),p.push({onLoad:t,onError:a})}return n}let s=qr("img");function o(){h(),t&&t(this);let p=rr.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onLoad&&d.onLoad(this)}rr.delete(this),r.manager.itemEnd(e)}function c(p){h(),a&&a(p),so.remove(`image:${e}`);let u=rr.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(p)}rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),so.add(`image:${e}`,s),r.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},H1=class extends hl{constructor(e){super(e)}load(e,t,i,a){let r=new li,n=new Ld(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){r.image=s,r.needsUpdate=!0,t!==void 0&&t(r)},i,a),r}},jn=new q,qn=new bi,Pi=new q,V1=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jn,qn,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jn,qn,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jn,qn,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jn,qn,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oa=new q,M0=new ct,x0=new ct,pi=class extends V1{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){oa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oa.x,oa.y).multiplyScalar(-e/oa.z),oa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oa.x,oa.y).multiplyScalar(-e/oa.z)}getViewSize(e,t){return this.getViewBounds(e,M0,x0),t.subVectors(x0,M0)}setViewOffset(e,t,i,a,r,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Os*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,c=n.fullHeight;r+=n.offsetX*a/o,t-=n.offsetY*i/c,a*=n.width/o,i*=n.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dd=class extends V1{constructor(e=-1,t=1,i=1,a=-1,r=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,n=i+e,s=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,n=r+c*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(r,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=-90,sr=1,Zo=class extends mi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new pi(nr,sr,e,t);a.layers=this.layers,this.add(a);let r=new pi(nr,sr,e,t);r.layers=this.layers,this.add(r);let n=new pi(nr,sr,e,t);n.layers=this.layers,this.add(n);let s=new pi(nr,sr,e,t);s.layers=this.layers,this.add(s);let o=new pi(nr,sr,e,t);o.layers=this.layers,this.add(o);let c=new pi(nr,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,n,s,o]=t;for(let c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ds)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,n,s,o,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,a),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ud=class extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dl="\\[\\]\\.:\\/",Od=new RegExp("["+dl+"]","g"),ul="[^"+dl+"]",Fd="[^"+dl.replace("\\.","")+"]",Bd=/((?:WC+[\/:])*)/.source.replace("WC",ul),zd=/(WCOD+)?/.source.replace("WCOD",Fd),kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),Hd=new RegExp("^"+Bd+zd+kd+Gd+"$"),Vd=["material","materials","bones","map"],Wd=class{constructor(e,t,i){let a=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class hr{constructor(t,i,a){this.path=i,this.parsedPath=a||hr.parseTrackName(i),this.node=hr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,a){return t&&t.isAnimationObjectGroup?new hr.Composite(t,i,a):new hr(t,i,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(t){let i=Hd.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=a.nodeName&&a.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=a.nodeName.substring(r+1);Vd.indexOf(n)!==-1&&(a.nodeName=a.nodeName.substring(0,r),a.objectName=n)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(i);if(a!==void 0)return a}if(t.children){let a=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let c=a(o.children);if(c)return c}return null},r=a(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)t[i++]=a[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,a=i.objectName,r=i.propertyName,n=i.propertyIndex;if(t||(t=hr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let h=i.objectIndex;switch(a){case"materials":if(!t.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(h!==void 0){if(t[h]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[r];if(s===void 0){let h=i.nodeName;Ze("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Wd;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ym=new Float32Array(1),Mm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};function T0(e,t,i,a){let r=Xd(a);switch(i){case l1:return e*t;case h1:return e*t/r.components*r.byteLength;case il:return e*t/r.components*r.byteLength;case Pa:return e*t*2/r.components*r.byteLength;case al:return e*t*2/r.components*r.byteLength;case c1:return e*t*3/r.components*r.byteLength;case Ni:return e*t*4/r.components*r.byteLength;case rl:return e*t*4/r.components*r.byteLength;case $n:case Qn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case es:case ts:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case So:case yo:return Math.max(e,16)*Math.max(t,8)/4;case _o:case Ao:return Math.max(e,8)*Math.max(t,8)/2;case Mo:case xo:case Eo:case bo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case To:case ss:case wo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Vo:case Wo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Xo:case Jo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case os:case jo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Xd(e){switch(e){case fi:case r1:return{byteLength:1,components:1};case jr:case n1:case Ui:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case Di:case Qo:case Ii:return{byteLength:4,components:1};case s1:case o1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function W1(){let e=null,t=!1,i=null,a=null;function r(n,s){a=e.requestAnimationFrame(r),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(a=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Jd(e){let t=new WeakMap;function i(o,c){let h=o.array,p=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,h,p),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function a(o,c,h){let p=c.array,u=c.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,p);else{u.sort((m,S)=>m.start-S.start);let d=0;for(let m=1;m<u.length;m++){let S=u[d],A=u[m];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++d,u[d]=A)}u.length=d+1;for(let m=0,S=u.length;m<S;m++){let A=u[m];e.bufferSubData(h,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,o,c),h.version=o.version}}return{get:r,remove:n,update:s}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,au=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,su=`#ifdef USE_IRIDESCENCE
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
#endif`,ou=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gu=`#define PI 3.141592653589793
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
} // validated`,vu=`vec3 transformedNormal = objectNormal;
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
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lu=`#ifdef USE_GRADIENTMAP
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
}`,Du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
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
#endif`,Wu=`uniform sampler2D dfgLUT;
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
}`,Xu=`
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
#endif`,Ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_p=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform float backgroundBlurriness;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,e2=`#define DISTANCE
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
}`,t2=`#define DISTANCE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`uniform float scale;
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
}`,n2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,o2=`uniform vec3 diffuse;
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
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
}`,h2=`#define MATCAP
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
}`,d2=`#define MATCAP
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
}`,u2=`#define NORMAL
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
}`,p2=`#define NORMAL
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
}`,f2=`#define PHONG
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
}`,m2=`#define PHONG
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
}`,g2=`#define STANDARD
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
}`,v2=`#define STANDARD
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
}`,_2=`#define TOON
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
}`,S2=`#define TOON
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
}`,A2=`uniform float size;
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
}`,y2=`uniform vec3 diffuse;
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
}`,M2=`#include <common>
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
}`,x2=`uniform vec3 color;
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
}`,T2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:jd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Kd,alphatest_fragment:Zd,alphatest_pars_fragment:$d,aomap_fragment:Qd,aomap_pars_fragment:eu,batching_pars_vertex:tu,batching_vertex:iu,begin_vertex:au,beginnormal_vertex:ru,bsdfs:nu,iridescence_fragment:su,bumpmap_pars_fragment:ou,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:du,color_fragment:uu,color_pars_fragment:pu,color_pars_vertex:fu,color_vertex:mu,common:gu,defaultnormal_vertex:vu,displacementmap_pars_vertex:_u,displacementmap_vertex:Su,emissivemap_fragment:Au,emissivemap_pars_fragment:yu,colorspace_fragment:Mu,colorspace_pars_fragment:xu,envmap_fragment:Tu,envmap_common_pars_fragment:Eu,envmap_pars_fragment:bu,envmap_pars_vertex:wu,envmap_physical_pars_fragment:Bu,envmap_vertex:Pu,fog_vertex:Cu,fog_pars_vertex:Ru,fog_fragment:Iu,fog_pars_fragment:Nu,gradientmap_pars_fragment:Lu,lightmap_pars_fragment:Du,lights_lambert_fragment:Uu,lights_lambert_pars_fragment:Ou,lights_pars_begin:Fu,lights_toon_fragment:zu,lights_toon_pars_fragment:ku,lights_phong_fragment:Gu,lights_phong_pars_fragment:Hu,lights_physical_fragment:Vu,lights_physical_pars_fragment:Wu,lights_fragment_begin:Xu,lights_fragment_maps:Ju,lights_fragment_end:ju,lightprobes_pars_fragment:qu,logdepthbuf_fragment:Yu,logdepthbuf_pars_fragment:Ku,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:$u,map_fragment:Qu,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:ip,metalnessmap_fragment:ap,metalnessmap_pars_fragment:rp,morphinstance_vertex:np,morphcolor_vertex:sp,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:dp,normal_pars_fragment:up,normal_pars_vertex:pp,normal_vertex:fp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:_p,iridescence_pars_fragment:Sp,opaque_fragment:Ap,packing:yp,premultiplied_alpha_fragment:Mp,project_vertex:xp,dithering_fragment:Tp,dithering_pars_fragment:Ep,roughnessmap_fragment:bp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Ip,skinbase_vertex:Np,skinning_pars_vertex:Lp,skinning_vertex:Dp,skinnormal_vertex:Up,specularmap_fragment:Op,specularmap_pars_fragment:Fp,tonemapping_fragment:Bp,tonemapping_pars_fragment:zp,transmission_fragment:kp,transmission_pars_fragment:Gp,uv_pars_fragment:Hp,uv_pars_vertex:Vp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:Jp,background_frag:jp,backgroundCube_vert:qp,backgroundCube_frag:Yp,cube_vert:Kp,cube_frag:Zp,depth_vert:$p,depth_frag:Qp,distance_vert:e2,distance_frag:t2,equirect_vert:i2,equirect_frag:a2,linedashed_vert:r2,linedashed_frag:n2,meshbasic_vert:s2,meshbasic_frag:o2,meshlambert_vert:l2,meshlambert_frag:c2,meshmatcap_vert:h2,meshmatcap_frag:d2,meshnormal_vert:u2,meshnormal_frag:p2,meshphong_vert:f2,meshphong_frag:m2,meshphysical_vert:g2,meshphysical_frag:v2,meshtoon_vert:_2,meshtoon_frag:S2,points_vert:A2,points_frag:y2,shadow_vert:M2,shadow_frag:x2,sprite_vert:T2,sprite_frag:E2},Ce={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ri={basic:{uniforms:ii([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ii([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ii([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ii([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ii([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ii([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ii([Ce.points,Ce.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ii([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ii([Ce.common,Ce.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ii([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ii([Ce.sprite,Ce.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:ii([Ce.common,Ce.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:ii([Ce.lights,Ce.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ri.physical={uniforms:ii([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Yn={r:0,b:0,g:0},b2=new mt,X1=new tt;X1.set(-1,0,0,0,1,0,0,0,1);function w2(e,t,i,a,r,n){let s=new st(0),o=r===!0?0:1,c,h,p=null,u=0,d=null;function m(x){let P=x.isScene===!0?x.background:null;if(P&&P.isTexture){let M=x.backgroundBlurriness>0;P=t.get(P,M)}return P}function S(x){let P=!1,M=m(x);M===null?_(s,o):M&&M.isColor&&(_(M,1),P=!0);let C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,n):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||P)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function A(x,P){let M=m(P);M&&M.isCubeTexture?(h===void 0&&(h=new $t(new cl(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:_r(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b2.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(X1),h.material.toneMapped=dt.getTransfer(M.colorSpace)!==vt,(p!==M||u!==M.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,p=M,u=M.version,d=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new $t(new D1(2,2),new bt({name:"BackgroundMaterial",uniforms:_r(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:wa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=dt.getTransfer(M.colorSpace)!==vt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||u!==M.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,p=M,u=M.version,d=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function _(x,P){x.getRGB(Yn,z1(e)),i.buffers.color.setClear(Yn.r,Yn.g,Yn.b,P,n)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,P=1){s.set(x),o=P,_(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,_(s,o)},render:S,addToRenderList:A,dispose:f}}function P2(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=d(null),n=r,s=!1;function o(I,F,Q,N,V){let X=!1,k=u(I,N,Q,F);n!==k&&(n=k,h(n.object)),X=m(I,N,Q,V),X&&S(I,N,Q,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,M(I,F,Q,N),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return e.createVertexArray()}function h(I){return e.bindVertexArray(I)}function p(I){return e.deleteVertexArray(I)}function u(I,F,Q,N){let V=N.wireframe===!0,X=a[F.id];X===void 0&&(X={},a[F.id]=X);let k=I.isInstancedMesh===!0?I.id:0,oe=X[k];oe===void 0&&(oe={},X[k]=oe);let K=oe[Q.id];K===void 0&&(K={},oe[Q.id]=K);let $=K[V];return $===void 0&&($=d(c()),K[V]=$),$}function d(I){let F=[],Q=[],N=[];for(let V=0;V<i;V++)F[V]=0,Q[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Q,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,F,Q,N){let V=n.attributes,X=F.attributes,k=0,oe=Q.getAttributes();for(let K in oe)if(oe[K].location>=0){let $=V[K],de=X[K];if(de===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),$===void 0||$.attribute!==de||de&&$.data!==de.data)return!0;k++}return n.attributesNum!==k||n.index!==N}function S(I,F,Q,N){let V={},X=F.attributes,k=0,oe=Q.getAttributes();for(let K in oe)if(oe[K].location>=0){let $=X[K];$===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let de={};de.attribute=$,$&&$.data&&(de.data=$.data),V[K]=de,k++}n.attributes=V,n.attributesNum=k,n.index=N}function A(){let I=n.newAttributes;for(let F=0,Q=I.length;F<Q;F++)I[F]=0}function _(I){f(I,0)}function f(I,F){let Q=n.newAttributes,N=n.enabledAttributes,V=n.attributeDivisors;Q[I]=1,N[I]===0&&(e.enableVertexAttribArray(I),N[I]=1),V[I]!==F&&(e.vertexAttribDivisor(I,F),V[I]=F)}function x(){let I=n.newAttributes,F=n.enabledAttributes;for(let Q=0,N=F.length;Q<N;Q++)F[Q]!==I[Q]&&(e.disableVertexAttribArray(Q),F[Q]=0)}function P(I,F,Q,N,V,X,k){k===!0?e.vertexAttribIPointer(I,F,Q,V,X):e.vertexAttribPointer(I,F,Q,N,V,X)}function M(I,F,Q,N){A();let V=N.attributes,X=Q.getAttributes(),k=F.defaultAttributeValues;for(let oe in X){let K=X[oe];if(K.location>=0){let $=V[oe];if($===void 0&&(oe==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),oe==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let de=$.normalized,fe=$.itemSize,ee=t.get($);if(ee===void 0)continue;let ne=ee.buffer,se=ee.type,ge=ee.bytesPerElement,Pe=se===e.INT||se===e.UNSIGNED_INT||$.gpuType===Qo;if($.isInterleavedBufferAttribute){let me=$.data,ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Le=$.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)f(K.location+Me,me.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Me=0;Me<K.locationSize;Me++)_(K.location+Me);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let Me=0;Me<K.locationSize;Me++)P(K.location+Me,fe/K.locationSize,se,de,ue*ge,(Le+fe/K.locationSize*Me)*ge,Pe)}else{if($.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)f(K.location+me,$.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<K.locationSize;me++)_(K.location+me);e.bindBuffer(e.ARRAY_BUFFER,ne);for(let me=0;me<K.locationSize;me++)P(K.location+me,fe/K.locationSize,se,de,fe*ge,fe/K.locationSize*me*ge,Pe)}}else if(k!==void 0){let de=k[oe];if(de!==void 0)switch(de.length){case 2:e.vertexAttrib2fv(K.location,de);break;case 3:e.vertexAttrib3fv(K.location,de);break;case 4:e.vertexAttrib4fv(K.location,de);break;default:e.vertexAttrib1fv(K.location,de)}}}}x()}function C(){R();for(let I in a){let F=a[I];for(let Q in F){let N=F[Q];for(let V in N){let X=N[V];for(let k in X)p(X[k].object),delete X[k];delete N[V]}}delete a[I]}}function E(I){if(a[I.id]===void 0)return;let F=a[I.id];for(let Q in F){let N=F[Q];for(let V in N){let X=N[V];for(let k in X)p(X[k].object),delete X[k];delete N[V]}}delete a[I.id]}function g(I){for(let F in a){let Q=a[F];for(let N in Q){let V=Q[N];if(V[I.id]===void 0)continue;let X=V[I.id];for(let k in X)p(X[k].object),delete X[k];delete V[I.id]}}}function T(I){for(let F in a){let Q=a[F],N=I.isInstancedMesh===!0?I.id:0,V=Q[N];if(V!==void 0){for(let X in V){let k=V[X];for(let oe in k)p(k[oe].object),delete k[oe];delete V[X]}delete Q[N],Object.keys(Q).length===0&&delete a[F]}}}function R(){G(),s=!0,n!==r&&(n=r,h(n.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:G,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:A,enableAttribute:_,disableUnusedAttributes:x}}function C2(e,t,i){let a;function r(c){a=c}function n(c,h){e.drawArrays(a,c,h),i.update(h,a,1)}function s(c,h,p){p!==0&&(e.drawArraysInstanced(a,c,h,p),i.update(h,a,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,h,0,p);let u=0;for(let d=0;d<p;d++)u+=h[d];i.update(u,a,1)}this.setMode=r,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function R2(e,t,i,a){let r;function n(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(g){return!(g!==Ni&&a.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==fi&&g!==Ii&&!T&&a.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",p=c(h);p!==h&&(Ye("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&u===!1;i.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),P=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:x,maxVaryings:P,maxFragmentUniforms:M,maxSamples:C,samples:E}}function I2(e){let t=this,i=null,a=0,r=!1,n=!1,s=new la,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||a!==0||r;return r=d,a=u.length,m},this.beginShadows=function(){n=!0,p(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=p(u,d,0)},this.setState=function(u,d,m){let S=u.clippingPlanes,A=u.clipIntersection,_=u.clipShadows,f=e.get(u);if(!r||S===null||S.length===0||n&&!_)n?p(null):h();else{let x=n?0:a,P=x*4,M=f.clippingState||null;c.value=M,M=p(S,d,P,m);for(let C=0;C!==P;++C)M[C]=i[C];f.clippingState=M,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==i&&(c.value=i,c.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function p(u,d,m,S){let A=u!==null?u.length:0,_=null;if(A!==0){if(_=c.value,S!==!0||_===null){let f=m+A*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(_===null||_.length<f)&&(_=new Float32Array(f));for(let P=0,M=m;P!==A;++P,M+=4)s.copy(u[P]).applyMatrix4(x,o),s.normal.toArray(_,M),_[M+3]=s.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,_}}var pl=class extends Li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new R1(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new cl(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:_r(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:ur});r.uniforms.tEquirect.value=t;let n=new $t(a,r),s=t.minFilter;return t.minFilter===ha&&(t.minFilter=Yt),new Zo(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,a);e.setRenderTarget(r)}},E0=256,N2=3,L2=20,J1=256,j1=16,D2=3,U2=new q,O2=new st,b0=class q1{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zo(1,10,null),this._boxMesh=new $t(new cl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,a=.1,r=100,n={}){let{size:s=256,position:o=U2}=n,c=this._renderer;this._setSize(s);let h=this._allocateTarget(),p=this._getSourceTarget(!0);i>0&&(p.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,S=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(O2));let _=new Zo(a,r,p);return _.position.copy(o),_.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=S,t.background=A,i>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(E0,Hh(t))}_fromTexture(t,i){t.mapping===fr||t.mapping===Xr?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,i=w0(t,!1,!1),a=Math.log2(t)-N2;for(let r=0;r<=a;r++)i.texture.mipmaps.push({width:t>>r,height:t>>r});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==i||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=w0(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,a){let r=this._boxMesh,n=this._cubeCamera;r.material=a,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===fr||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=F2(),this._integrationMaterial=B2());let i=this._cubeSize,a=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/j1);for(let s=0;s<=a;s++){let o=q1.lodToRoughness(s,a);if(s>a-D2)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let c=o>0?Math.log2(i)+.5*Math.log2(6/(J1*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=z2());let a=this._blurMaterial,r=a.uniforms,n=this._sourceTarget;r.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,r.envMap.value=n.texture,this._renderCube(t,0,a),r.envMap.value=t.texture,this._renderCube(n,0,a)}};function w0(e,t,i){return new pl(e,{minFilter:ha,generateMipmaps:t,type:Ui,colorSpace:cs,depthBuffer:i})}function an(e,t,i){return new bt({name:e,uniforms:t,vertexShader:rt.cube_vert,fragmentShader:i,side:Kt,blending:ur,depthTest:!1,depthWrite:!1})}function F2(){return an("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J1}u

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
	`)}function B2(){return an("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j1}},`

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
	`)}function z2(){return an("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L2}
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
	`)}function P0(){return an("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function C0(){return an("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k2(e){let t=new WeakMap,i=new WeakMap,a=null;function r(d,m=!1){return d==null?null:m?s(d):n(d)}function n(d){if(d&&d.isTexture){let m=d.mapping;if(m===Is||m===Ns)if(t.has(d)){let S=t.get(d).texture;return o(S,d.mapping)}else{let S=d.image;if(S&&S.height>0){let A=new pl(S.height);return A.fromEquirectangularTexture(e,d),t.set(d,A),d.addEventListener("dispose",h),o(A.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,S=m===Is||m===Ns,A=m===fr||m===Xr;if(S||A){let _=i.get(d),f=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return a===null&&(a=new b0(e)),_=S?a.fromEquirectangular(d,_):a.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,i.set(d,_),_.texture;if(_!==void 0)return _.texture;{let x=d.image;return S&&x&&x.height>0||A&&x&&c(x)?(a===null&&(a=new b0(e)),_=S?a.fromEquirectangular(d):a.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,i.set(d,_),d.addEventListener("dispose",p),_.texture):null}}}return d}function o(d,m){return m===Is?d.mapping=fr:m===Ns&&(d.mapping=Xr),d}function c(d){let m=0,S=6;for(let A=0;A<S;A++)d[A]!==void 0&&m++;return m===S}function h(d){let m=d.target;m.removeEventListener("dispose",h);let S=t.get(m);S!==void 0&&(t.delete(m),S.dispose())}function p(d){let m=d.target;m.removeEventListener("dispose",p);let S=i.get(m);S!==void 0&&(i.delete(m),S.dispose())}function u(){t=new WeakMap,i=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:u}}function G2(e){let t={};function i(a){if(t[a]!==void 0)return t[a];let r=e.getExtension(a);return t[a]=r,r}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){let r=i(a);return r===null&&is("WebGLRenderer: "+a+" extension not supported."),r}}}function H2(e,t,i,a){let r={},n=new WeakMap,s=new FinalizationRegistry(S=>delete r[S]);function o(S){c(S.target)}function c(S){S.index!==null&&t.remove(S.index);for(let _ in S.attributes)t.remove(S.attributes[_]);S.removeEventListener("dispose",o),delete r[S.id],s.unregister(S);let A=n.get(S);A&&(t.remove(A),n.delete(S)),a.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function h(S,A){return r[A.id]!==void 0||(A.addEventListener("dispose",o),r[A.id]=new WeakRef(A),s.register(A,A.id,A),i.memory.geometries++),A}function p(S){let A=S.attributes;for(let _ in A)t.update(A[_],e.ARRAY_BUFFER)}function u(S){let A=S.index,_=S.attributes.position,f=0;if(_===void 0)return;let x=A!==null?A.array.length:_.array.length/3-1,P=_.count>=65535?E1:T1,M=new P(Math.ceil(x/3)*6,1),C=M.array;if(A!==null){let g=A.array;f=A.version;for(let T=0,R=0;T<x;T+=3){let G=g[T+0],I=g[T+1],F=g[T+2];C[R++]=G,C[R++]=I,C[R++]=I,C[R++]=F,C[R++]=F,C[R++]=G}}else{f=_.version;for(let g=0,T=0;g<x;g+=3){let R=g+0,G=g+1,I=g+2;C[T++]=R,C[T++]=G,C[T++]=G,C[T++]=I,C[T++]=I,C[T++]=R}}M.version=f;let E=n.get(S);E&&t.remove(E),n.set(S,M)}function d(S){let A=n.get(S);if(A){let _=S.index;_!==null&&A.version<_.version&&u(S)}else u(S);return n.get(S)}function m(){for(let S in r){let A=r[S].deref();A!==void 0&&c(A)}}return{get:h,update:p,getWireframeAttribute:d,dispose:m}}function V2(e,t,i){let a;function r(u){a=u}let n,s;function o(u){n=u.type,s=u.bytesPerElement}function c(u,d){e.drawElements(a,d,n,u*s),i.update(d,a,1)}function h(u,d,m){m!==0&&(e.drawElementsInstanced(a,d,n,u*s,m),i.update(d,a,m))}function p(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,d,0,n,u,0,m);let S=0;for(let A=0;A<m;A++)S+=d[A];i.update(S,a,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function W2(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ze("WebGLInfo: Unknown draw mode:",s);break}}function r(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:r,update:a}}function X2(e,t,i){let a=new WeakMap,r=new Ut;function n(s,o,c){let h=s.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=p!==void 0?p.length:0,d=a.get(o);if(d===void 0||d.count!==u){let m=function(){T.dispose(),a.delete(o),o.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let S=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],M=0;S===!0&&(M=1),A===!0&&(M=2),_===!0&&(M=3);let C=o.attributes.position.count*M,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let g=new Float32Array(C*E*4*u),T=new _1(g,C,E,u);T.type=Ii,T.needsUpdate=!0;let R=M*4;for(let G=0;G<u;G++){let I=f[G],F=x[G],Q=P[G],N=C*E*4*G;for(let V=0;V<I.count;V++){let X=V*R;S===!0&&(r.fromBufferAttribute(I,V),g[N+X+0]=r.x,g[N+X+1]=r.y,g[N+X+2]=r.z,g[N+X+3]=0),A===!0&&(r.fromBufferAttribute(F,V),g[N+X+4]=r.x,g[N+X+5]=r.y,g[N+X+6]=r.z,g[N+X+7]=0),_===!0&&(r.fromBufferAttribute(Q,V),g[N+X+8]=r.x,g[N+X+9]=r.y,g[N+X+10]=r.z,g[N+X+11]=Q.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new ct(C,E)},a.set(o,d),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let A=0;A<h.length;A++)m+=h[A];let S=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",S),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function J2(e,t,i,a,r){let n=new WeakMap;function s(h){let p=r.render.frame,u=h.geometry,d=t.get(h,u);if(n.get(d)!==p&&(t.update(d),n.set(d,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),n.get(h)!==p&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,p))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==p&&(m.update(),n.set(m,p))}return d}function o(){n=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),a.releaseStatesOfObject(p),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:s,dispose:o}}var j2={[K0]:"LINEAR_TONE_MAPPING",[Z0]:"REINHARD_TONE_MAPPING",[$0]:"CINEON_TONE_MAPPING",[Q0]:"ACES_FILMIC_TONE_MAPPING",[t1]:"AGX_TONE_MAPPING",[i1]:"NEUTRAL_TONE_MAPPING",[e1]:"CUSTOM_TONE_MAPPING"};function q2(e,t,i,a,r,n){let s=new Li(t,i,{type:e,depthBuffer:r,stencilBuffer:n,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,p=new wt;p.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new _d({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(p,u),m=new Dd(-1,1,1,-1,0,1),S=null,A=null,_=!1,f,x=null,P=[],M=!1;this.setSize=function(C,E){s.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let g=0;g<P.length;g++){let T=P[g];T.setSize&&T.setSize(C,E)}},this.setEffects=function(C){P=C,M=P.length>0&&P[0].isRenderPass===!0;let E=s.width,g=s.height;P.length>0&&o===null&&(o=new Li(E,g,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new Li(E,g,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&P.some(R=>R.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&h===null&&(h=new vr(E,g),n===!0&&(h.format=da,h.type=mr)),s.dispose(),s.depthTexture=T?h:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let R=0;R<P.length;R++){let G=P[R];G.setSize&&G.setSize(E,g),T&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(C,E){if(_||C.toneMapping===Zi&&P.length===0)return!1;if(x=E,E!==null){let g=E.width,T=E.height;(s.width!==g||s.height!==T)&&this.setSize(g,T)}return M===!1&&C.setRenderTarget(s),f=C.toneMapping,C.toneMapping=Zi,!0},this.hasRenderPass=function(){return M},this.end=function(C,E){C.toneMapping=f,_=!0;let g=s,T=o;for(let R=0;R<P.length;R++){let G=P[R];G.enabled!==!1&&(G.render(C,T,g,E),G.needsSwap!==!1&&(g=T,T=T===o?c:o))}if(S!==C.outputColorSpace||A!==C.toneMapping){S=C.outputColorSpace,A=C.toneMapping,u.defines={},dt.getTransfer(S)===vt&&(u.defines.SRGB_TRANSFER="");let R=j2[A];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(x),C.render(d,m),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),p.dispose(),u.dispose()}}var Y1=new li,K1=new vr(1,1),Z1=new I1(1),$1=new _1,Q1=new qh,ec=new R1,R0=[],I0=[],N0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function Sr(e,t,i){let a=e[0];if(a<=0||a>0)return e;let r=t*i,n=R0[r];if(n===void 0&&(n=new Float32Array(r),R0[r]=n),t!==0){a.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ft(e,t){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++)if(e[i]!==t[i])return!1;return!0}function Bt(e,t){for(let i=0,a=t.length;i<a;i++)e[i]=t[i]}function Ms(e,t){let i=I0[t];i===void 0&&(i=new Int32Array(t),I0[t]=i);for(let a=0;a!==t;++a)i[a]=e.allocateTextureUnit();return i}function Y2(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function K2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ft(i,t))return;e.uniform2fv(this.addr,t),Bt(i,t)}}function Z2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ft(i,t))return;e.uniform3fv(this.addr,t),Bt(i,t)}}function $2(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ft(i,t))return;e.uniform4fv(this.addr,t),Bt(i,t)}}function Q2(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ft(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bt(i,t)}else{if(Ft(i,a))return;D0.set(a),e.uniformMatrix2fv(this.addr,!1,D0),Bt(i,a)}}function e3(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ft(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bt(i,t)}else{if(Ft(i,a))return;L0.set(a),e.uniformMatrix3fv(this.addr,!1,L0),Bt(i,a)}}function t3(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Ft(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bt(i,t)}else{if(Ft(i,a))return;N0.set(a),e.uniformMatrix4fv(this.addr,!1,N0),Bt(i,a)}}function i3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function a3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ft(i,t))return;e.uniform2iv(this.addr,t),Bt(i,t)}}function r3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ft(i,t))return;e.uniform3iv(this.addr,t),Bt(i,t)}}function n3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ft(i,t))return;e.uniform4iv(this.addr,t),Bt(i,t)}}function s3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function o3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ft(i,t))return;e.uniform2uiv(this.addr,t),Bt(i,t)}}function l3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ft(i,t))return;e.uniform3uiv(this.addr,t),Bt(i,t)}}function c3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ft(i,t))return;e.uniform4uiv(this.addr,t),Bt(i,t)}}function xs(e){return e.version===0&&(e.compareFunction=p1,e.needsUpdate=!0),e}function h3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let n;this.type===e.SAMPLER_2D_SHADOW?n=xs(K1):n=Y1,i.setTexture2D(t||n,r)}function d3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),i.setTexture3D(t||Q1,r)}function u3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=xs(Z1):n=ec,i.setTextureCube(t||n,r)}function p3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),i.setTexture2DArray(t||$1,r)}function f3(e){switch(e){case 5126:return Y2;case 35664:return K2;case 35665:return Z2;case 35666:return $2;case 35674:return Q2;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return i3;case 35667:case 35671:return a3;case 35668:case 35672:return r3;case 35669:case 35673:return n3;case 5125:return s3;case 36294:return o3;case 36295:return l3;case 36296:return c3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return u3;case 36289:case 36303:case 36311:case 36292:return p3}}function m3(e,t){e.uniform1fv(this.addr,t)}function g3(e,t){let i=Sr(t,this.size,2);e.uniform2fv(this.addr,i)}function v3(e,t){let i=Sr(t,this.size,3);e.uniform3fv(this.addr,i)}function _3(e,t){let i=Sr(t,this.size,4);e.uniform4fv(this.addr,i)}function S3(e,t){let i=Sr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function A3(e,t){let i=Sr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function y3(e,t){let i=Sr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function M3(e,t){e.uniform1iv(this.addr,t)}function x3(e,t){e.uniform2iv(this.addr,t)}function T3(e,t){e.uniform3iv(this.addr,t)}function E3(e,t){e.uniform4iv(this.addr,t)}function b3(e,t){e.uniform1uiv(this.addr,t)}function w3(e,t){e.uniform2uiv(this.addr,t)}function P3(e,t){e.uniform3uiv(this.addr,t)}function C3(e,t){e.uniform4uiv(this.addr,t)}function R3(e,t,i){let a=this.cache,r=t.length,n=Ms(i,r);Ft(a,n)||(e.uniform1iv(this.addr,n),Bt(a,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=xs(K1):s=Y1;for(let o=0;o!==r;++o)i.setTexture2D(t[o]||s,n[o])}function I3(e,t,i){let a=this.cache,r=t.length,n=Ms(i,r);Ft(a,n)||(e.uniform1iv(this.addr,n),Bt(a,n));for(let s=0;s!==r;++s)i.setTexture3D(t[s]||Q1,n[s])}function N3(e,t,i){let a=this.cache,r=t.length,n=Ms(i,r);Ft(a,n)||(e.uniform1iv(this.addr,n),Bt(a,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=xs(Z1):s=ec;for(let o=0;o!==r;++o)i.setTextureCube(t[o]||s,n[o])}function L3(e,t,i){let a=this.cache,r=t.length,n=Ms(i,r);Ft(a,n)||(e.uniform1iv(this.addr,n),Bt(a,n));for(let s=0;s!==r;++s)i.setTexture2DArray(t[s]||$1,n[s])}function D3(e){switch(e){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return _3;case 35674:return S3;case 35675:return A3;case 35676:return y3;case 5124:case 35670:return M3;case 35667:case 35671:return x3;case 35668:case 35672:return T3;case 35669:case 35673:return E3;case 5125:return b3;case 36294:return w3;case 36295:return P3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return I3;case 35680:case 36300:case 36308:case 36293:return N3;case 36289:case 36303:case 36311:case 36292:return L3}}var U3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=f3(t.type)}},O3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D3(t.type)}},F3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,n=a.length;r!==n;++r){let s=a[r];s.setValue(e,t[s.id],i)}}},oo=/(\w+)(\])?(\[|\.)?/g;function U0(e,t){e.seq.push(t),e.map[t.id]=t}function B3(e,t,i){let a=e.name,r=a.length;for(oo.lastIndex=0;;){let n=oo.exec(a),s=oo.lastIndex,o=n[1],c=n[2]==="]",h=n[3];if(c&&(o=o|0),h===void 0||h==="["&&s+2===r){U0(i,h===void 0?new U3(o,e,t):new O3(o,e,t));break}else{let p=i.map[o];p===void 0&&(p=new F3(o),U0(i,p)),i=p}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);B3(s,o,this)}let a=[],r=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(n):r.push(n);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,n=t.length;r!==n;++r){let s=t[r],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let n=e[a];n.id in t&&i.push(n)}return i}};function O0(e,t,i){let a=e.createShader(t);return e.shaderSource(a,i),e.compileShader(a),a}var z3=37297,k3=0;function G3(e,t){let i=e.split(`
`),a=[],r=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=r;s<n;s++){let o=s+1;a.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return a.join(`
`)}var F0=new tt;function H3(e){dt._getMatrix(F0,dt.workingColorSpace,e);let t=`mat3( ${F0.elements.map(i=>i.toFixed(4))} )`;switch(dt.getTransfer(e)){case hs:return[t,"LinearTransferOETF"];case vt:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function B0(e,t,i){let a=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(a&&r==="")return"";let n=/ERROR: 0:(\d+)/.exec(r);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+r+`

`+G3(e.getShaderSource(t),s)}else return r}function V3(e,t){let i=H3(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W3={[K0]:"Linear",[Z0]:"Reinhard",[$0]:"Cineon",[Q0]:"ACESFilmic",[t1]:"AgX",[i1]:"Neutral",[e1]:"Custom"};function X3(e,t){let i=W3[t];return i===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Kn=new q;function J3(){dt.getLuminanceCoefficients(Kn);let e=Kn.x.toFixed(4),t=Kn.y.toFixed(4),i=Kn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j3(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function q3(e){let t=[];for(let i in e){let a=e[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function Y3(e,t){let i={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let n=e.getActiveAttrib(t,r),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Hr(e){return e!==""}function z0(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function k0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K3=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(e){return e.replace(K3,Z3)}function Z3(e,t){let i=rt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $o(i)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function G0(e){return e.replace($3,Q3)}function Q3(e,t,i,a){let r="";for(let n=parseInt(t);n<parseInt(i);n++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function H0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ef={[Zn]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function tf(e){return ef[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var af={[Xr]:"ENVMAP_MODE_REFRACTION"};function rf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":af[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nf={[Y0]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function sf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":nf[e.combine]||"ENVMAP_BLENDING_NONE"}function of(e,t,i,a){let r=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,c=tf(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=rf(i),u=sf(i),d=j3(i),m=q3(n),S=r.createProgram(),A,_,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(A=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Hr).join(`
`),A.length>0&&(A+=`
`),_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Hr).join(`
`),_.length>0&&(_+=`
`)):(A=[H0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),_=[H0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+p:"",i.envMap?"#define "+u:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zi?"#define TONE_MAPPING":"",i.toneMapping!==Zi?rt.tonemapping_pars_fragment:"",i.toneMapping!==Zi?X3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,V3("linearToOutputTexel",i.outputColorSpace),J3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Hr).join(`
`)),s=$o(s),s=z0(s,i),s=k0(s,i),o=$o(o),o=z0(o,i),o=k0(o,i),s=G0(s),o=G0(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,A=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,_=["#define varying in",i.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=f+A+s,P=f+_+o,M=O0(r,r.VERTEX_SHADER,x),C=O0(r,r.FRAGMENT_SHADER,P);r.attachShader(S,M),r.attachShader(S,C),i.index0AttributeName!==void 0?r.bindAttribLocation(S,0,i.index0AttributeName):i.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function E(G){if(e.debug.checkShaderErrors){let I=r.getProgramInfoLog(S)||"",F=r.getShaderInfoLog(M)||"",Q=r.getShaderInfoLog(C)||"",N=I.trim(),V=F.trim(),X=Q.trim(),k=!0,oe=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,M,C);else{let K=B0(r,M,"vertex"),$=B0(r,C,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+N+`
`+K+`
`+$)}else N!==""?Ye("WebGLProgram: Program Info Log:",N):(V===""||X==="")&&(oe=!1);oe&&(G.diagnostics={runnable:k,programLog:N,vertexShader:{log:V,prefix:A},fragmentShader:{log:X,prefix:_}})}r.deleteShader(M),r.deleteShader(C),g=new ns(r,S),T=Y3(r,S)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(S,z3)),R},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=k3++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=C,this}var lf=0,cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hf(e),t.set(e,i)),i}},hf=class{constructor(e){this.id=lf++,this.code=e,this.usedTimes=0}};function df(e){return e===Pa||e===ss||e===os}function uf(e,t,i,a,r,n){let s=new y1,o=new cf,c=new Set,h=[],p=new Map,u=a.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function S(g,T,R,G,I,F){let Q=G.fog,N=I.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?G.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||V,X),oe=d[g.type],K=a.precision;g.precision!==null&&(K=a.getMaxPrecision(g.precision),K!==g.precision&&Ye("WebGLProgram.getParameters:",g.precision,"not supported, using",K,"instead."));let $=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=$!==void 0?$.length:0,fe=0;N.morphAttributes.position!==void 0&&(fe=1),N.morphAttributes.normal!==void 0&&(fe=2),N.morphAttributes.color!==void 0&&(fe=3);let ee,ne,se,ge;if(oe){let pe=Ri[oe];ee=pe.vertexShader,ne=pe.fragmentShader}else{ee=g.vertexShader,ne=g.fragmentShader;let pe=o.getVertexShaderStage(g),Ue=o.getFragmentShaderStage(g);o.update(g,pe,Ue),se=pe.id,ge=Ue.id}let Pe=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),ue=I.isInstancedMesh===!0,Le=I.isBatchedMesh===!0,Me=!!g.map,qe=!!g.matcap,Oe=!!k,Ee=Oe&&k.isPMREMTexture===!0,ke=!!g.aoMap,je=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,Be=!!g.normalMap,We=!!g.displacementMap,Xe=!!g.emissiveMap,Ge=!!g.metalnessMap,nt=!!g.roughnessMap,O=g.anisotropy>0,$e=g.clearcoat>0,He=g.diffuseRoughness>0,it=g.dispersion>0,ve=g.retroreflectivity>0,Ke=g.iridescence>0,Re=g.sheen>0,Fe=g.transmission>0,Qe=O&&!!g.anisotropyMap,b=$e&&!!g.clearcoatMap,l=$e&&!!g.clearcoatNormalMap,W=$e&&!!g.clearcoatRoughnessMap,le=He&&!!g.diffuseRoughnessMap,ie=Ke&&!!g.iridescenceMap,Se=Ke&&!!g.iridescenceThicknessMap,_e=Re&&!!g.sheenColorMap,D=Re&&!!g.sheenRoughnessMap,he=!!g.specularMap,Ae=!!g.specularColorMap,v=!!g.specularIntensityMap,w=Fe&&!!g.transmissionMap,L=Fe&&!!g.thicknessMap,z=!!g.gradientMap,H=!!g.alphaMap,J=g.alphaTest>0,ce=!!g.alphaHash,B=!!g.extensions,Z=Zi;g.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Z=e.toneMapping);let ae=Ee?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,we={shaderID:oe,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:ne,defines:g.defines,customVertexShaderID:se,customFragmentShaderID:ge,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:K,batching:Le,batchingColor:Le&&I._colorsTexture!==null,instancing:ue,instancingColor:ue&&I.instanceColor!==null,instancingMorph:ue&&I.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Me,matcap:qe,envMap:Oe,envMapMode:Oe&&k.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?ae.length-1:null,envMapSize:Ee?ae[0].width:null,aoMap:ke,lightMap:je,bumpMap:Je,normalMap:Be,displacementMap:We,emissiveMap:Xe,normalMapObjectSpace:Be&&g.normalMapType===Ch,normalMapTangentSpace:Be&&g.normalMapType===Jl,packedNormalMap:Be&&g.normalMapType===Jl&&df(g.normalMap.format),metalnessMap:Ge,roughnessMap:nt,anisotropy:O,anisotropyMap:Qe,clearcoat:$e,clearcoatMap:b,clearcoatNormalMap:l,clearcoatRoughnessMap:W,diffuseRoughness:He,diffuseRoughnessMap:le,dispersion:it,retroreflection:ve,iridescence:Ke,iridescenceMap:ie,iridescenceThicknessMap:Se,sheen:Re,sheenColorMap:_e,sheenRoughnessMap:D,specularMap:he,specularColorMap:Ae,specularIntensityMap:v,transmission:Fe,transmissionMap:w,thicknessMap:L,gradientMap:z,opaque:g.transparent===!1&&g.blending===Vr&&g.alphaToCoverage===!1,alphaMap:H,alphaTest:J,alphaHash:ce,combine:g.combine,mapUv:Me&&m(g.map.channel),aoMapUv:ke&&m(g.aoMap.channel),lightMapUv:je&&m(g.lightMap.channel),bumpMapUv:Je&&m(g.bumpMap.channel),normalMapUv:Be&&m(g.normalMap.channel),displacementMapUv:We&&m(g.displacementMap.channel),emissiveMapUv:Xe&&m(g.emissiveMap.channel),metalnessMapUv:Ge&&m(g.metalnessMap.channel),roughnessMapUv:nt&&m(g.roughnessMap.channel),anisotropyMapUv:Qe&&m(g.anisotropyMap.channel),clearcoatMapUv:b&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:l&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:D&&m(g.sheenRoughnessMap.channel),specularMapUv:he&&m(g.specularMap.channel),specularColorMapUv:Ae&&m(g.specularColorMap.channel),specularIntensityMapUv:v&&m(g.specularIntensityMap.channel),transmissionMapUv:w&&m(g.transmissionMap.channel),thicknessMapUv:L&&m(g.thicknessMap.channel),alphaMapUv:H&&m(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Be||O),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Me||H),fog:!!Q,useFog:g.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&Be===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(pe=>pe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Z,decodeVideoTexture:Me&&g.map.isVideoTexture===!0&&dt.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:Xe&&g.emissiveMap.isVideoTexture===!0&&dt.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===qt,flipSided:g.side===Kt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:B&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&g.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function A(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)T.push(R),T.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(_(T,g),f(T,g),T.push(e.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function _(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function f(g,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function x(g){let T=d[g.type],R;if(T){let G=Ri[T];R=md.clone(G.uniforms)}else R=g.uniforms;return R}function P(g,T){let R=p.get(T);return R!==void 0?++R.usedTimes:(R=new of(e,T,g,r),h.push(R),p.set(T,R)),R}function M(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),p.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function E(){o.dispose()}return{getParameters:S,getProgramCacheKey:A,getUniforms:x,acquireProgram:P,releaseProgram:M,releaseShaderCache:C,programs:h,dispose:E}}function pf(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function a(s){e.delete(s)}function r(s,o,c){e.get(s)[o]=c}function n(){e=new WeakMap}return{has:t,get:i,remove:a,update:r,dispose:n}}function ff(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function V0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function W0(){let e=[],t=0,i=[],a=[],r=[];function n(){t=0,i.length=0,a.length=0,r.length=0}function s(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,S,A,_,f){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:S,materialVariant:s(d),groupOrder:A,renderOrder:d.renderOrder,z:_,group:f},e[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=S,x.materialVariant=s(d),x.groupOrder=A,x.renderOrder=d.renderOrder,x.z=_,x.group=f),t++,x}function c(d,m,S,A,_,f,x){x.reversedDepth===!0&&(_=-_);let P=o(d,m,S,A,_,f);S.transmission>0?a.push(P):S.transparent===!0?r.push(P):i.push(P)}function h(d,m,S,A,_,f){let x=o(d,m,S,A,_,f);S.transmission>0?a.unshift(x):S.transparent===!0?r.unshift(x):i.unshift(x)}function p(d,m){i.length>1&&i.sort(d||ff),a.length>1&&a.sort(m||V0),r.length>1&&r.sort(m||V0)}function u(){for(let d=t,m=e.length;d<m;d++){let S=e[d];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:a,transparent:r,init:n,push:c,unshift:h,finish:u,sort:p}}function mf(){let e=new WeakMap;function t(a,r){let n=e.get(a),s;return n===void 0?(s=new W0,e.set(a,[s])):r>=n.length?(s=new W0,n.push(s)):s=n[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function gf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new q,color:new st};break;case"SpotLight":i={position:new q,direction:new q,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new st,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new st,groundColor:new st};break;case"RectAreaLight":i={color:new st,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=i,i}}}function vf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var _f=0;function Sf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Af(e){let t=new gf,i=vf(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)a.probe.push(new q);let r=new q,n=new mt,s=new mt;function o(h){let p=0,u=0,d=0;for(let F=0;F<9;F++)a.probe[F].set(0,0,0);let m=0,S=0,A=0,_=0,f=0,x=0,P=0,M=0,C=0,E=0,g=0,T=0,R=0,G=0;h.sort(Sf);for(let F=0,Q=h.length;F<Q;F++){let N=h[F],V=N.color,X=N.intensity,k=N.distance,oe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Pa?oe=N.shadow.map.texture:oe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)p+=V.r*X,u+=V.g*X,d+=V.b*X;else if(N.isLightProbe){for(let K=0;K<9;K++)a.probe[K].addScaledVector(N.sh.coefficients[K],X);G++}else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,de=i.get(N);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),a.sunShadow[S]=de,a.sunShadowMap[S]=oe;let fe=$.getViewportCount();for(let ee=0;ee<fe;ee++)a.sunShadowMatrix[A+ee]=$.getMatrix(ee),a.sunShadowCascade[A+ee]=$._cascadeData[ee];A+=fe,S++}a.sun[m]=K,m++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,de=i.get(N);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,a.directionalShadow[_]=de,a.directionalShadowMap[_]=oe,a.directionalShadowMatrix[_]=N.shadow.matrix,C++}a.directional[_]=K,_++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(V).multiplyScalar(X),K.distance=k,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,a.spot[x]=K;let $=N.shadow;if(N.map&&(a.spotLightMap[T]=N.map,T++,$.updateMatrices(N),N.castShadow&&R++),a.spotLightMatrix[x]=$.matrix,N.castShadow){let de=i.get(N);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,a.spotShadow[x]=de,a.spotShadowMap[x]=oe,g++}x++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(V).multiplyScalar(X),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),a.rectArea[P]=K,P++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let $=N.shadow,de=i.get(N);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,de.shadowCameraNear=$.camera.near,de.shadowCameraFar=$.camera.far,a.pointShadow[f]=de,a.pointShadowMap[f]=oe,a.pointShadowMatrix[f]=N.shadow.matrix,E++}a.point[f]=K,f++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(X),K.groundColor.copy(N.groundColor).multiplyScalar(X),a.hemi[M]=K,M++}}P>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ce.LTC_FLOAT_1,a.rectAreaLTC2=Ce.LTC_FLOAT_2):(a.rectAreaLTC1=Ce.LTC_HALF_1,a.rectAreaLTC2=Ce.LTC_HALF_2)),a.ambient[0]=p,a.ambient[1]=u,a.ambient[2]=d;let I=a.hash;(I.sunLength!==m||I.directionalLength!==_||I.pointLength!==f||I.spotLength!==x||I.rectAreaLength!==P||I.hemiLength!==M||I.numSunShadows!==S||I.numDirectionalShadows!==C||I.numPointShadows!==E||I.numSpotShadows!==g||I.numSpotMaps!==T||I.numLightProbes!==G)&&(a.sun.length=m,a.directional.length=_,a.spot.length=x,a.rectArea.length=P,a.point.length=f,a.hemi.length=M,a.sunShadow.length=S,a.sunShadowMap.length=S,a.sunShadowMatrix.length=A,a.sunShadowCascade.length=A,a.directionalShadow.length=C,a.directionalShadowMap.length=C,a.directionalShadowMatrix.length=C,a.pointShadow.length=E,a.pointShadowMap.length=E,a.pointShadowMatrix.length=E,a.spotShadow.length=g,a.spotShadowMap.length=g,a.spotLightMatrix.length=g+T-R,a.spotLightMap.length=T,a.numSpotLightShadowsWithMaps=R,a.numLightProbes=G,I.sunLength=m,I.directionalLength=_,I.pointLength=f,I.spotLength=x,I.rectAreaLength=P,I.hemiLength=M,I.numSunShadows=S,I.numDirectionalShadows=C,I.numPointShadows=E,I.numSpotShadows=g,I.numSpotMaps=T,I.numLightProbes=G,a.version=_f++)}function c(h,p){let u=0,d=0,m=0,S=0,A=0,_=0,f=p.matrixWorldInverse;for(let x=0,P=h.length;x<P;x++){let M=h[x];if(M.isSunLight){let C=a.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let C=a.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),d++}else if(M.isSpotLight){let C=a.spot[S];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),S++}else if(M.isRectAreaLight){let C=a.rectArea[A];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),s.identity(),n.copy(M.matrixWorld),n.premultiply(f),s.extractRotation(n),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),A++}else if(M.isPointLight){let C=a.point[m];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let C=a.hemi[_];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),_++}}}return{setup:o,setupView:c,state:a}}function X0(e){let t=new Af(e),i=[],a=[],r=[];function n(u){p.camera=u,i.length=0,a.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):i.push(u)}function o(u){a.push(u)}function c(){t.setup(i),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(i,u)}let p={lightsArray:i,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:p,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o}}function yf(e){let t=new WeakMap;function i(r,n=0){let s=t.get(r),o;return s===void 0?(o=new X0(e),t.set(r,[o])):n>=s.length?(o=new X0(e),s.push(o)):o=s[n],o}function a(){t=new WeakMap}return{get:i,dispose:a}}var Mf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xf=`uniform sampler2D shadow_pass;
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
}`,Tf=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ef=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],J0=new mt,kr=new q,lo=new q;function bf(e,t,i){let a=new ps,r=new ct,n=new ct,s=new Ut,o=new Sd,c=new Ad,h={},p=i.maxTextureSize,u={[wa]:Kt,[Kt]:wa,[qt]:qt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Mf,fragmentShader:xf}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let S=new wt;S.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new $t(S,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zn;let f=this.type;this.render=function(E,g,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===sh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zn);let R=e.getRenderTarget(),G=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),F=e.state;F.setBlending(ur),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Q=f!==this.type;Q&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=E.length;N<V;N++){let X=E[N],k=X.shadow;if(k===void 0){Ye("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let oe=k.getFrameExtents();r.multiply(oe),n.copy(k.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(n.x=Math.floor(p/oe.x),r.x=n.x*oe.x,k.mapSize.x=n.x),r.y>p&&(n.y=Math.floor(p/oe.y),r.y=n.y*oe.y,k.mapSize.y=n.y));let K=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||Q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gr){if(X.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Li(r.x,r.y,{format:Pa,type:Ui,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new vr(r.x,r.y,Ii),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ua,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xt,k.map.depthTexture.magFilter=Xt}else X.isPointLight?(k.map=new pl(r.x),k.map.depthTexture=new I1(r.x,Di)):(k.map=new Li(r.x,r.y),k.map.depthTexture=new vr(r.x,r.y,Di)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ua,this.type===Zn?(k.map.depthTexture.compareFunction=K?u1:d1,k.map.depthTexture.minFilter=Yt,k.map.depthTexture.magFilter=Yt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Xt,k.map.depthTexture.magFilter=Xt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,T);let de=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let fe=0;fe<$;fe++){let ee=k.getCamera(fe);if(X.isPointLight){let ne=k.camera,se=k.matrix,ge=X.distance||ne.far;ge!==ne.far&&(ne.far=ge,ne.updateProjectionMatrix()),kr.setFromMatrixPosition(X.matrixWorld),ne.position.copy(kr),lo.copy(ne.position),lo.add(Tf[fe]),ne.up.copy(Ef[fe]),ne.lookAt(lo),ne.updateMatrixWorld(),se.makeTranslation(-kr.x,-kr.y,-kr.z),J0.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),k._frustum.setFromProjectionMatrix(J0,ne.coordinateSystem,ne.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,fe),e.clear();else{fe===0&&(e.setRenderTarget(k.map),e.clear());let ne=k.getViewport(fe);s.set(n.x*ne.x,n.y*ne.y,n.x*ne.z,n.y*ne.w),F.viewport(s)}a=k.getFrustum(fe),M(g,T,ee,X,de,this.type)}k.isPointLightShadow!==!0&&this.type===Gr&&x(k,T),k.needsUpdate=!1}f=this.type,_.needsUpdate=!1,e.setRenderTarget(R,G,I)};function x(E,g){let T=t.update(A);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Li(r.x,r.y,{format:Pa,type:Ui}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,T,d,A,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,T,m,A,null)}function P(E,g,T,R){let G=null,I=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)G=I;else if(G=T.isPointLight===!0?c:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=G.uuid,Q=g.uuid,N=h[F];N===void 0&&(N={},h[F]=N);let V=N[Q];V===void 0&&(V=G.clone(),N[Q]=V,g.addEventListener("dispose",C)),G=V}if(G.visible=g.visible,G.wireframe=g.wireframe,R===Gr?G.side=g.shadowSide!==null?g.shadowSide:g.side:G.side=g.shadowSide!==null?g.shadowSide:u[g.side],G.alphaMap=g.alphaMap,G.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,G.map=g.map,G.clipShadows=g.clipShadows,G.clippingPlanes=g.clippingPlanes,G.clipIntersection=g.clipIntersection,G.displacementMap=g.displacementMap,G.displacementScale=g.displacementScale,G.displacementBias=g.displacementBias,G.wireframeLinewidth=g.wireframeLinewidth,G.linewidth=g.linewidth,T.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let F=e.properties.get(G);F.light=T}return G}function M(E,g,T,R,G,I){if(E.visible===!1)return;if(E.layers.test(G)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===Gr)&&(!E.frustumCulled||E.intersectsFrustum(a))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let Q=t.update(E),N=E.material;if(Array.isArray(N)){let V=Q.groups;for(let X=0,k=V.length;X<k;X++){let oe=V[X],K=N[oe.materialIndex];if(K&&K.visible){let $=P(E,K,R,I);E.onBeforeShadow(e,E,g,T,Q,$,oe),e.renderBufferDirect(T,null,Q,$,E,oe),E.onAfterShadow(e,E,g,T,Q,$,oe)}}}else if(N.visible){let V=P(E,N,R,I);E.onBeforeShadow(e,E,g,T,Q,V,null),e.renderBufferDirect(T,null,Q,V,E,null),E.onAfterShadow(e,E,g,T,Q,V,null)}}let F=E.children;for(let Q=0,N=F.length;Q<N;Q++)M(F[Q],g,T,R,G,I)}function C(E){E.target.removeEventListener("dispose",C);for(let g in h){let T=h[g],R=E.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function wf(e,t){function i(){let v=!1,w=new Ut,L=null,z=new Ut(0,0,0,0);return{setMask:function(H){L!==H&&!v&&(e.colorMask(H,H,H,H),L=H)},setLocked:function(H){v=H},setClear:function(H,J,ce,B,Z){Z===!0&&(H*=B,J*=B,ce*=B),w.set(H,J,ce,B),z.equals(w)===!1&&(e.clearColor(H,J,ce,B),z.copy(w))},reset:function(){v=!1,L=null,z.set(-1,0,0,0)}}}function a(){let v=!1,w=!1,L=null,z=null,H=null;return{setReversed:function(J){if(w!==J){let ce=t.get("EXT_clip_control");J?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),w=J;let B=H;H=null,this.setClear(B)}},getReversed:function(){return w},setTest:function(J){J?me(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(J){L!==J&&!v&&(e.depthMask(J),L=J)},setFunc:function(J){if(w&&(J=kh[J]),z!==J){switch(J){case co:e.depthFunc(e.NEVER);break;case ho:e.depthFunc(e.ALWAYS);break;case uo:e.depthFunc(e.LESS);break;case Wr:e.depthFunc(e.LEQUAL);break;case po:e.depthFunc(e.EQUAL);break;case fo:e.depthFunc(e.GEQUAL);break;case mo:e.depthFunc(e.GREATER);break;case go:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}z=J}},setLocked:function(J){v=J},setClear:function(J){H!==J&&(H=J,w&&(J=1-J),e.clearDepth(J))},reset:function(){v=!1,L=null,z=null,H=null,w=!1}}}function r(){let v=!1,w=null,L=null,z=null,H=null,J=null,ce=null,B=null,Z=null;return{setTest:function(ae){v||(ae?me(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(ae){w!==ae&&!v&&(e.stencilMask(ae),w=ae)},setFunc:function(ae,we,pe){(L!==ae||z!==we||H!==pe)&&(e.stencilFunc(ae,we,pe),L=ae,z=we,H=pe)},setOp:function(ae,we,pe){(J!==ae||ce!==we||B!==pe)&&(e.stencilOp(ae,we,pe),J=ae,ce=we,B=pe)},setLocked:function(ae){v=ae},setClear:function(ae){Z!==ae&&(e.clearStencil(ae),Z=ae)},reset:function(){v=!1,w=null,L=null,z=null,H=null,J=null,ce=null,B=null,Z=null}}}let n=new i,s=new a,o=new r,c={},h=new WeakMap,p={},u={},d={},m=new WeakMap,S=[],A=null,_=!1,f=null,x=null,P=null,M=null,C=null,E=null,g=null,T=new st(0,0,0),R=0,G=!1,I=null,F=null,Q=null,N=null,V=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,oe=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=oe>=1):K.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=oe>=2);let $=null,de={},fe=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),ne=new Ut().fromArray(fe),se=new Ut().fromArray(ee);function ge(v,w,L,z){let H=new Uint8Array(4),J=e.createTexture();e.bindTexture(v,J),e.texParameteri(v,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(v,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<L;ce++)v===e.TEXTURE_3D||v===e.TEXTURE_2D_ARRAY?e.texImage3D(w,0,e.RGBA,1,1,z,0,e.RGBA,e.UNSIGNED_BYTE,H):e.texImage2D(w+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,H);return J}let Pe={};Pe[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),me(e.DEPTH_TEST),s.setFunc(Wr),Je(!1),Be(zl),me(e.CULL_FACE),ke(ur);function me(v){p[v]!==!0&&(e.enable(v),p[v]=!0)}function ue(v){p[v]!==!1&&(e.disable(v),p[v]=!1)}function Le(v,w){return d[v]!==w?(e.bindFramebuffer(v,w),d[v]=w,v===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=w),v===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=w),!0):!1}function Me(v,w){let L=S,z=!1;if(v){L=m.get(w),L===void 0&&(L=[],m.set(w,L));let H=v.textures;if(L.length!==H.length||L[0]!==e.COLOR_ATTACHMENT0){for(let J=0,ce=H.length;J<ce;J++)L[J]=e.COLOR_ATTACHMENT0+J;L.length=H.length,z=!0}}else L[0]!==e.BACK&&(L[0]=e.BACK,z=!0);z&&e.drawBuffers(L)}function qe(v){return A!==v?(e.useProgram(v),A=v,!0):!1}let Oe={[or]:e.FUNC_ADD,[lh]:e.FUNC_SUBTRACT,[ch]:e.FUNC_REVERSE_SUBTRACT};Oe[hh]=e.MIN,Oe[dh]=e.MAX;let Ee={[uh]:e.ZERO,[ph]:e.ONE,[fh]:e.SRC_COLOR,[j0]:e.SRC_ALPHA,[Ah]:e.SRC_ALPHA_SATURATE,[_h]:e.DST_COLOR,[gh]:e.DST_ALPHA,[mh]:e.ONE_MINUS_SRC_COLOR,[q0]:e.ONE_MINUS_SRC_ALPHA,[Sh]:e.ONE_MINUS_DST_COLOR,[vh]:e.ONE_MINUS_DST_ALPHA,[yh]:e.CONSTANT_COLOR,[Mh]:e.ONE_MINUS_CONSTANT_COLOR,[xh]:e.CONSTANT_ALPHA,[Th]:e.ONE_MINUS_CONSTANT_ALPHA};function ke(v,w,L,z,H,J,ce,B,Z,ae){if(v===ur){_===!0&&(ue(e.BLEND),_=!1);return}if(_===!1&&(me(e.BLEND),_=!0),v!==oh){if(v!==f||ae!==G){if((x!==or||C!==or)&&(e.blendEquation(e.FUNC_ADD),x=or,C=or),ae)switch(v){case Vr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oi:e.blendFunc(e.ONE,e.ONE);break;case kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Gl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",v);break}else switch(v){case Vr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case kl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",v);break}P=null,M=null,E=null,g=null,T.set(0,0,0),R=0,f=v,G=ae}return}H=H||w,J=J||L,ce=ce||z,(w!==x||H!==C)&&(e.blendEquationSeparate(Oe[w],Oe[H]),x=w,C=H),(L!==P||z!==M||J!==E||ce!==g)&&(e.blendFuncSeparate(Ee[L],Ee[z],Ee[J],Ee[ce]),P=L,M=z,E=J,g=ce),(B.equals(T)===!1||Z!==R)&&(e.blendColor(B.r,B.g,B.b,Z),T.copy(B),R=Z),f=v,G=!1}function je(v,w){v.side===qt?ue(e.CULL_FACE):me(e.CULL_FACE);let L=v.side===Kt;w&&(L=!L),Je(L),v.blending===Vr&&v.transparent===!1?ke(ur):ke(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),s.setFunc(v.depthFunc),s.setTest(v.depthTest),s.setMask(v.depthWrite),n.setMask(v.colorWrite);let z=v.stencilWrite;o.setTest(z),z&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Xe(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function Je(v){I!==v&&(v?e.frontFace(e.CW):e.frontFace(e.CCW),I=v)}function Be(v){v!==rh?(me(e.CULL_FACE),v!==F&&(v===zl?e.cullFace(e.BACK):v===nh?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ue(e.CULL_FACE),F=v}function We(v){v!==Q&&(k&&e.lineWidth(v),Q=v)}function Xe(v,w,L){v?(me(e.POLYGON_OFFSET_FILL),(N!==w||V!==L)&&(N=w,V=L,s.getReversed()&&(w=-w,L=-L),e.polygonOffset(w,L))):ue(e.POLYGON_OFFSET_FILL)}function Ge(v){v?me(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function nt(v){v===void 0&&(v=e.TEXTURE0+X-1),$!==v&&(e.activeTexture(v),$=v)}function O(v,w,L){L===void 0&&($===null?L=e.TEXTURE0+X-1:L=$);let z=de[L];z===void 0&&(z={type:void 0,texture:void 0},de[L]=z),(z.type!==v||z.texture!==w)&&($!==L&&(e.activeTexture(L),$=L),e.bindTexture(v,w||Pe[v]),z.type=v,z.texture=w)}function $e(){let v=de[$];v!==void 0&&v.type!==void 0&&(e.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function He(){try{e.compressedTexImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function it(){try{e.compressedTexImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function ve(){try{e.texSubImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Ke(){try{e.texSubImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Qe(){try{e.texStorage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function b(){try{e.texStorage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function l(){try{e.texImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function W(){try{e.texImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function le(v){return u[v]!==void 0?u[v]:e.getParameter(v)}function ie(v,w){u[v]!==w&&(e.pixelStorei(v,w),u[v]=w)}function Se(v){ne.equals(v)===!1&&(e.scissor(v.x,v.y,v.z,v.w),ne.copy(v))}function _e(v){se.equals(v)===!1&&(e.viewport(v.x,v.y,v.z,v.w),se.copy(v))}function D(v,w){let L=h.get(w);L===void 0&&(L=new WeakMap,h.set(w,L));let z=L.get(v);z===void 0&&(z=e.getUniformBlockIndex(w,v.name),e.uniformBlockBinding(w,z,z),L.set(v,z))}function he(v,w,L){let z=h.get(w).get(v);c[z]!==L&&(e.bindBufferBase(e.UNIFORM_BUFFER,z,L),c[z]=L)}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),p={},u={},$=null,de={},d={},c={},m=new WeakMap,S=[],A=null,_=!1,f=null,x=null,P=null,M=null,C=null,E=null,g=null,T=new st(0,0,0),R=0,G=!1,I=null,F=null,Q=null,N=null,V=null,ne.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:me,disable:ue,bindFramebuffer:Le,drawBuffers:Me,useProgram:qe,setBlending:ke,setMaterial:je,setFlipSided:Je,setCullFace:Be,setLineWidth:We,setPolygonOffset:Xe,setScissorTest:Ge,activeTexture:nt,bindTexture:O,unbindTexture:$e,compressedTexImage2D:He,compressedTexImage3D:it,texImage2D:l,texImage3D:W,pixelStorei:ie,getParameter:le,updateUBOMapping:D,uniformBlockBinding:he,texStorage2D:Qe,texStorage3D:b,texSubImage2D:ve,texSubImage3D:Ke,compressedTexSubImage2D:Re,compressedTexSubImage3D:Fe,scissor:Se,viewport:_e,reset:Ae}}function Pf(e,t,i,a,r,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,p=new WeakMap,u=new Set,d,m=new WeakMap,S=new Set,A=new FinalizationRegistry(b=>S.delete(b)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,l){return _?new OffscreenCanvas(b,l):qr("canvas")}function x(b,l,W){let le=1,ie=Qe(b);if((ie.width>W||ie.height>W)&&(le=W/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Se=Math.floor(le*ie.width),_e=Math.floor(le*ie.height);d===void 0&&(d=f(Se,_e));let D=l?f(Se,_e):d;return D.width=Se,D.height=_e,D.getContext("2d").drawImage(b,0,0,Se,_e),Ye("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Se+"x"+_e+")."),D}else return"data"in b&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function P(b){return b.generateMipmaps}function M(b){e.generateMipmap(b)}function C(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(b,l,W,le,ie,Se=!1){if(b!==null){if(e[b]!==void 0)return e[b];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let _e;le&&(_e=t.get("EXT_texture_norm16"),_e||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=l;if(l===e.RED&&(W===e.FLOAT&&(D=e.R32F),W===e.HALF_FLOAT&&(D=e.R16F),W===e.UNSIGNED_BYTE&&(D=e.R8),W===e.UNSIGNED_SHORT&&_e&&(D=_e.R16_EXT),W===e.SHORT&&_e&&(D=_e.R16_SNORM_EXT)),l===e.RED_INTEGER&&(W===e.UNSIGNED_BYTE&&(D=e.R8UI),W===e.UNSIGNED_SHORT&&(D=e.R16UI),W===e.UNSIGNED_INT&&(D=e.R32UI),W===e.BYTE&&(D=e.R8I),W===e.SHORT&&(D=e.R16I),W===e.INT&&(D=e.R32I)),l===e.RG&&(W===e.FLOAT&&(D=e.RG32F),W===e.HALF_FLOAT&&(D=e.RG16F),W===e.UNSIGNED_BYTE&&(D=e.RG8),W===e.UNSIGNED_SHORT&&_e&&(D=_e.RG16_EXT),W===e.SHORT&&_e&&(D=_e.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(W===e.UNSIGNED_BYTE&&(D=e.RG8UI),W===e.UNSIGNED_SHORT&&(D=e.RG16UI),W===e.UNSIGNED_INT&&(D=e.RG32UI),W===e.BYTE&&(D=e.RG8I),W===e.SHORT&&(D=e.RG16I),W===e.INT&&(D=e.RG32I)),l===e.RGB_INTEGER&&(W===e.UNSIGNED_BYTE&&(D=e.RGB8UI),W===e.UNSIGNED_SHORT&&(D=e.RGB16UI),W===e.UNSIGNED_INT&&(D=e.RGB32UI),W===e.BYTE&&(D=e.RGB8I),W===e.SHORT&&(D=e.RGB16I),W===e.INT&&(D=e.RGB32I)),l===e.RGBA_INTEGER&&(W===e.UNSIGNED_BYTE&&(D=e.RGBA8UI),W===e.UNSIGNED_SHORT&&(D=e.RGBA16UI),W===e.UNSIGNED_INT&&(D=e.RGBA32UI),W===e.BYTE&&(D=e.RGBA8I),W===e.SHORT&&(D=e.RGBA16I),W===e.INT&&(D=e.RGBA32I)),l===e.RGB&&(W===e.UNSIGNED_SHORT&&_e&&(D=_e.RGB16_EXT),W===e.SHORT&&_e&&(D=_e.RGB16_SNORM_EXT),W===e.UNSIGNED_INT_5_9_9_9_REV&&(D=e.RGB9_E5),W===e.UNSIGNED_INT_10F_11F_11F_REV&&(D=e.R11F_G11F_B10F)),l===e.RGBA){let he=Se?hs:dt.getTransfer(ie);W===e.FLOAT&&(D=e.RGBA32F),W===e.HALF_FLOAT&&(D=e.RGBA16F),W===e.UNSIGNED_BYTE&&(D=he===vt?e.SRGB8_ALPHA8:e.RGBA8),W===e.UNSIGNED_SHORT&&_e&&(D=_e.RGBA16_EXT),W===e.SHORT&&_e&&(D=_e.RGBA16_SNORM_EXT),W===e.UNSIGNED_SHORT_4_4_4_4&&(D=e.RGBA4),W===e.UNSIGNED_SHORT_5_5_5_1&&(D=e.RGB5_A1)}return(D===e.R16F||D===e.R32F||D===e.RG16F||D===e.RG32F||D===e.RGBA16F||D===e.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function g(b,l){let W;return b?l===null||l===Di||l===mr?W=e.DEPTH24_STENCIL8:l===Ii?W=e.DEPTH32F_STENCIL8:l===jr&&(W=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===Di||l===mr?W=e.DEPTH_COMPONENT24:l===Ii?W=e.DEPTH_COMPONENT32F:l===jr&&(W=e.DEPTH_COMPONENT16),W}function T(b,l){return P(b)===!0||b.isFramebufferTexture&&b.minFilter!==Xt&&b.minFilter!==Yt?Math.log2(Math.max(l.width,l.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?l.mipmaps.length:1}function R(b){let l=new WeakRef(b);a.get(b).__ref=l,S.add(l),A.register(b,l,l)}function G(b){let l=a.get(b).__ref;l!==void 0&&(S.delete(l),A.unregister(l))}function I(b){Q(b.target)}function F(b){N(b.target)}function Q(b){b.removeEventListener("dispose",I),G(b),X(b),b.isVideoTexture&&p.delete(b),b.isHTMLTexture&&u.delete(b)}function N(b){b.removeEventListener("dispose",F),G(b),oe(b)}function V(){for(let b of S){let l=b.deref();l!==void 0&&(l.isRenderTarget===!0?N(l):Q(l))}S.clear(),u.clear()}function X(b){let l=a.get(b);if(l.__webglInit===void 0)return;let W=b.source,le=m.get(W);if(le){let ie=le[l.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(b),Object.keys(le).length===0&&m.delete(W)}a.remove(b)}function k(b){let l=a.get(b);e.deleteTexture(l.__webglTexture);let W=b.source,le=m.get(W);delete le[l.__cacheKey],s.memory.textures--}function oe(b){let l=a.get(b);l.__depthDisposeCallback&&l.__depthDisposeCallback();let W=b.depthTexture;if(W&&W.renderTarget===b&&Q(W),b.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(l.__webglFramebuffer[ie]))for(let Se=0;Se<l.__webglFramebuffer[ie].length;Se++)e.deleteFramebuffer(l.__webglFramebuffer[ie][Se]);else e.deleteFramebuffer(l.__webglFramebuffer[ie]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[ie])}else{if(Array.isArray(l.__webglFramebuffer))for(let ie=0;ie<l.__webglFramebuffer.length;ie++)e.deleteFramebuffer(l.__webglFramebuffer[ie]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let ie=0;ie<l.__webglColorRenderbuffer.length;ie++)l.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[ie]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}let le=b.textures;for(let ie=0,Se=le.length;ie<Se;ie++){let _e=a.get(le[ie]);_e.__webglTexture&&(e.deleteTexture(_e.__webglTexture),s.memory.textures--),a.remove(le[ie])}a.remove(b)}let K=0;function $(){K=0}function de(){return K}function fe(b){K=b}function ee(){let b=K;return b>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,b}function ne(b){let l=[];return l.push(b.wrapS),l.push(b.wrapT),l.push(b.wrapR||0),l.push(b.magFilter),l.push(b.minFilter),l.push(b.anisotropy),l.push(b.internalFormat),l.push(b.format),l.push(b.type),l.push(b.generateMipmaps),l.push(b.mipmapsAutoUpdate),l.push(b.premultiplyAlpha),l.push(b.flipY),l.push(b.unpackAlignment),l.push(b.colorSpace),l.join()}function se(b,l){let W=a.get(b);if(b.isVideoTexture&&Re(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&W.__version!==b.version){let le=b.image;if(le===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{je(W,b,l);return}}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,W.__webglTexture,e.TEXTURE0+l)}function ge(b,l){let W=a.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){je(W,b,l);return}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,W.__webglTexture,e.TEXTURE0+l)}function Pe(b,l){let W=a.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){je(W,b,l);return}i.bindTexture(e.TEXTURE_3D,W.__webglTexture,e.TEXTURE0+l)}function me(b,l){let W=a.get(b);if(b.version>0&&W.__version!==b.version){Je(W,b,l);return}i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture,e.TEXTURE0+l)}let ue={[Jr]:e.REPEAT,[Ki]:e.CLAMP_TO_EDGE,[vo]:e.MIRRORED_REPEAT},Le={[Xt]:e.NEAREST,[wh]:e.NEAREST_MIPMAP_NEAREST,[yn]:e.NEAREST_MIPMAP_LINEAR,[Yt]:e.LINEAR,[Ls]:e.LINEAR_MIPMAP_NEAREST,[ha]:e.LINEAR_MIPMAP_LINEAR},Me={[Ih]:e.NEVER,[p1]:e.ALWAYS,[Nh]:e.LESS,[d1]:e.LEQUAL,[Lh]:e.EQUAL,[u1]:e.GEQUAL,[Dh]:e.GREATER,[Uh]:e.NOTEQUAL};function qe(b,l){if(l.type===Ii&&t.has("OES_texture_float_linear")===!1&&(l.magFilter===Yt||l.magFilter===Ls||l.magFilter===yn||l.magFilter===ha||l.minFilter===Yt||l.minFilter===Ls||l.minFilter===yn||l.minFilter===ha)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,ue[l.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,ue[l.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,ue[l.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Le[l.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Le[l.minFilter]),l.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Me[l.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===Xt||l.minFilter!==yn&&l.minFilter!==ha||l.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||a.get(l).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),a.get(l).__currentAnisotropy=l.anisotropy}}}function Oe(b,l){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,l.addEventListener("dispose",I),R(l));let le=l.source,ie=m.get(le);ie===void 0&&(ie={},m.set(le,ie));let Se=ne(l);if(Se!==b.__cacheKey){ie[Se]===void 0&&(ie[Se]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,W=!0),ie[Se].usedTimes++;let _e=ie[b.__cacheKey];_e!==void 0&&(ie[b.__cacheKey].usedTimes--,_e.usedTimes===0&&k(l)),b.__cacheKey=Se,b.__webglTexture=ie[Se].texture}return W}function Ee(b,l,W){return Math.floor(Math.floor(b/W)/l)}function ke(b,l,W,le){let ie=b.updateRanges;if(ie.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,W,le,l.data);else{ie.sort((Ae,v)=>Ae.start-v.start);let Se=0;for(let Ae=1;Ae<ie.length;Ae++){let v=ie[Se],w=ie[Ae],L=v.start+v.count,z=Ee(w.start,l.width,4),H=Ee(v.start,l.width,4);w.start<=L+1&&z===H&&Ee(w.start+w.count-1,l.width,4)===z?v.count=Math.max(v.count,w.start+w.count-v.start):(++Se,ie[Se]=w)}ie.length=Se+1;let _e=i.getParameter(e.UNPACK_ROW_LENGTH),D=i.getParameter(e.UNPACK_SKIP_PIXELS),he=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let Ae=0,v=ie.length;Ae<v;Ae++){let w=ie[Ae],L=Math.floor(w.start/4),z=Math.ceil(w.count/4),H=L%l.width,J=Math.floor(L/l.width),ce=z;i.pixelStorei(e.UNPACK_SKIP_PIXELS,H),i.pixelStorei(e.UNPACK_SKIP_ROWS,J),i.texSubImage2D(e.TEXTURE_2D,0,H,J,ce,1,W,le,l.data)}b.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,_e),i.pixelStorei(e.UNPACK_SKIP_PIXELS,D),i.pixelStorei(e.UNPACK_SKIP_ROWS,he)}}function je(b,l,W){let le=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(le=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(le=e.TEXTURE_3D);let ie=Oe(b,l),Se=l.source;i.bindTexture(le,b.__webglTexture,e.TEXTURE0+W);let _e=a.get(Se);if(Se.version!==_e.__version||ie===!0){if(i.activeTexture(e.TEXTURE0+W),!(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)){let B=dt.getPrimaries(dt.workingColorSpace),Z=l.colorSpace===ca?null:dt.getPrimaries(l.colorSpace),ae=l.colorSpace===ca||B===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}i.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let D=x(l.image,!1,r.maxTextureSize);D=Fe(l,D);let he=n.convert(l.format,l.colorSpace),Ae=n.convert(l.type),v=E(l.internalFormat,he,Ae,l.normalized,l.colorSpace,l.isVideoTexture);qe(le,l);let w,L=l.mipmaps,z=l.isVideoTexture!==!0,H=_e.__version===void 0||ie===!0,J=Se.dataReady,ce=T(l,D);if(l.isDepthTexture)v=g(l.format===da,l.type),H&&(z?i.texStorage2D(e.TEXTURE_2D,1,v,D.width,D.height):i.texImage2D(e.TEXTURE_2D,0,v,D.width,D.height,0,he,Ae,null));else if(l.isDataTexture)if(L.length>0){z&&H&&i.texStorage2D(e.TEXTURE_2D,ce,v,L[0].width,L[0].height);for(let B=0,Z=L.length;B<Z;B++)w=L[B],z?J&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,w.width,w.height,he,Ae,w.data):i.texImage2D(e.TEXTURE_2D,B,v,w.width,w.height,0,he,Ae,w.data);l.generateMipmaps=!1}else z?(H&&i.texStorage2D(e.TEXTURE_2D,ce,v,D.width,D.height),J&&ke(l,D,he,Ae)):i.texImage2D(e.TEXTURE_2D,0,v,D.width,D.height,0,he,Ae,D.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){z&&H&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ce,v,L[0].width,L[0].height,D.depth);for(let B=0,Z=L.length;B<Z;B++)if(w=L[B],l.format!==Ni)if(he!==null)if(z){if(J)if(l.layerUpdates.size>0){let ae=T0(w.width,w.height,l.format,l.type);for(let we of l.layerUpdates){let pe=w.data.subarray(we*ae/w.data.BYTES_PER_ELEMENT,(we+1)*ae/w.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,we,w.width,w.height,1,he,pe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,w.width,w.height,D.depth,he,w.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,B,v,w.width,w.height,D.depth,0,w.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?J&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,B,0,0,0,w.width,w.height,D.depth,he,Ae,w.data):i.texImage3D(e.TEXTURE_2D_ARRAY,B,v,w.width,w.height,D.depth,0,he,Ae,w.data);l.layerUpdates.size>0&&l.clearLayerUpdates()}else{z&&H&&i.texStorage2D(e.TEXTURE_2D,ce,v,L[0].width,L[0].height);for(let B=0,Z=L.length;B<Z;B++)w=L[B],l.format!==Ni?he!==null?z?J&&i.compressedTexSubImage2D(e.TEXTURE_2D,B,0,0,w.width,w.height,he,w.data):i.compressedTexImage2D(e.TEXTURE_2D,B,v,w.width,w.height,0,w.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?J&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,w.width,w.height,he,Ae,w.data):i.texImage2D(e.TEXTURE_2D,B,v,w.width,w.height,0,he,Ae,w.data)}else if(l.isDataArrayTexture)if(z){if(H&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ce,v,D.width,D.height,D.depth),J)if(l.layerUpdates.size>0){let B=T0(D.width,D.height,l.format,l.type);for(let Z of l.layerUpdates){let ae=D.data.subarray(Z*B/D.data.BYTES_PER_ELEMENT,(Z+1)*B/D.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Z,D.width,D.height,1,he,Ae,ae)}l.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,he,Ae,D.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,v,D.width,D.height,D.depth,0,he,Ae,D.data);else if(l.isData3DTexture)z?(H&&i.texStorage3D(e.TEXTURE_3D,ce,v,D.width,D.height,D.depth),J&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,he,Ae,D.data)):i.texImage3D(e.TEXTURE_3D,0,v,D.width,D.height,D.depth,0,he,Ae,D.data);else if(l.isFramebufferTexture){if(H)if(z)i.texStorage2D(e.TEXTURE_2D,ce,v,D.width,D.height);else{let B=D.width,Z=D.height;for(let ae=0;ae<ce;ae++)i.texImage2D(e.TEXTURE_2D,ae,v,B,Z,0,he,Ae,null),B>>=1,Z>>=1}}else if(l.isHTMLTexture){if("texElementImage2D"in e){let B=e.canvas;if(B.hasAttribute("layoutsubtree")||B.setAttribute("layoutsubtree","true"),D.parentNode!==B){B.appendChild(D),u.add(l),B.onpaint=Z=>{let ae=Z.changedElements;for(let we of u)ae.includes(we.image)&&(we.needsUpdate=!0)},B.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,D);else{let Z=e.RGBA,ae=e.RGBA,we=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Z,ae,we,D)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(L.length>0){if(z&&H){let B=Qe(L[0]);i.texStorage2D(e.TEXTURE_2D,ce,v,B.width,B.height)}for(let B=0,Z=L.length;B<Z;B++)w=L[B],z?J&&i.texSubImage2D(e.TEXTURE_2D,B,0,0,he,Ae,w):i.texImage2D(e.TEXTURE_2D,B,v,he,Ae,w);l.generateMipmaps=!1}else if(z){if(H){let B=Qe(D);i.texStorage2D(e.TEXTURE_2D,ce,v,B.width,B.height)}J&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,he,Ae,D)}else i.texImage2D(e.TEXTURE_2D,0,v,he,Ae,D);P(l)&&l.mipmapsAutoUpdate===!0&&M(le),_e.__version=Se.version,l.onUpdate&&l.onUpdate(l)}b.__version=l.version}function Je(b,l,W){if(l.image.length!==6)return;let le=Oe(b,l),ie=l.source;i.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+W);let Se=a.get(ie);if(ie.version!==Se.__version||le===!0){i.activeTexture(e.TEXTURE0+W);let _e=dt.getPrimaries(dt.workingColorSpace),D=l.colorSpace===ca?null:dt.getPrimaries(l.colorSpace),he=l.colorSpace===ca||_e===D?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ae=l.isCompressedTexture||l.image[0].isCompressedTexture,v=l.image[0]&&l.image[0].isDataTexture,w=[];for(let pe=0;pe<6;pe++)!Ae&&!v?w[pe]=x(l.image[pe],!0,r.maxCubemapSize):w[pe]=v?l.image[pe].image:l.image[pe],w[pe]=Fe(l,w[pe]);let L=w[0],z=n.convert(l.format,l.colorSpace),H=n.convert(l.type),J=E(l.internalFormat,z,H,l.normalized,l.colorSpace),ce=l.isVideoTexture!==!0,B=Se.__version===void 0||le===!0,Z=ie.dataReady,ae=T(l,L);qe(e.TEXTURE_CUBE_MAP,l);let we;if(l.isDepthTexture){if(J=g(l.format===da,l.type),B)if(ce)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,J,L.width,L.height);else for(let pe=0;pe<6;pe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,J,L.width,L.height,0,z,H,null)}else if(Ae){ce&&B&&i.texStorage2D(e.TEXTURE_CUBE_MAP,ae,J,L.width,L.height);for(let pe=0;pe<6;pe++){we=w[pe].mipmaps;for(let Ue=0;Ue<we.length;Ue++){let be=we[Ue];l.format!==Ni?z!==null?ce?Z&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue,0,0,be.width,be.height,z,be.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue,J,be.width,be.height,0,be.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Z&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue,0,0,be.width,be.height,z,H,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue,J,be.width,be.height,0,z,H,be.data)}}}else{if(we=l.mipmaps,ce&&B){we.length>0&&ae++;let pe=Qe(w[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,ae,J,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(v){ce?Z&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,w[pe].width,w[pe].height,z,H,w[pe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,J,w[pe].width,w[pe].height,0,z,H,w[pe].data);for(let Ue=0;Ue<we.length;Ue++){let be=we[Ue].image[pe].image;ce?Z&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue+1,0,0,be.width,be.height,z,H,be.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue+1,J,be.width,be.height,0,z,H,be.data)}}else{ce?Z&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,z,H,w[pe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,J,z,H,w[pe]);for(let Ue=0;Ue<we.length;Ue++){let be=we[Ue];ce?Z&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue+1,0,0,z,H,be.image[pe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ue+1,J,z,H,be.image[pe])}}}P(l)&&l.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Se.__version=ie.version,l.onUpdate&&l.onUpdate(l)}b.__version=l.version}function Be(b,l,W,le,ie,Se){let _e=n.convert(W.format,W.colorSpace),D=n.convert(W.type),he=E(W.internalFormat,_e,D,W.normalized,W.colorSpace),Ae=a.get(l),v=a.get(W);if(v.__renderTarget=l,!Ae.__hasExternalTextures){let w=Math.max(1,l.width>>Se),L=Math.max(1,l.height>>Se);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?i.texImage3D(ie,Se,he,w,L,l.depth,0,_e,D,null):i.texImage2D(ie,Se,he,w,L,0,_e,D,null)}i.bindFramebuffer(e.FRAMEBUFFER,b),Ke(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,ie,v.__webglTexture,0,ve(l)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,le,ie,v.__webglTexture,Se),i.bindFramebuffer(e.FRAMEBUFFER,null)}function We(b,l,W){if(e.bindRenderbuffer(e.RENDERBUFFER,b),l.depthBuffer){let le=l.depthTexture,ie=le&&le.isDepthTexture?le.type:null,Se=g(l.stencilBuffer,ie),_e=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ke(l)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(l),Se,l.width,l.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(l),Se,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Se,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,b)}else{let le=l.textures;for(let ie=0;ie<le.length;ie++){let Se=le[ie],_e=n.convert(Se.format,Se.colorSpace),D=n.convert(Se.type),he=E(Se.internalFormat,_e,D,Se.normalized,Se.colorSpace);Ke(l)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(l),he,l.width,l.height):W?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(l),he,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,he,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(b,l,W){let le=l.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,b),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=a.get(l.depthTexture);ie.__renderTarget=l;let Se=le?l.depthTexture.image[0]:l.depthTexture.image;(!ie.__webglTexture||Se.width!==l.width||Se.height!==l.height)&&(Se.width=l.width,Se.height=l.height,l.depthTexture.needsUpdate=!0),le?me(l.depthTexture,0):se(l.depthTexture,0);let _e=ie.__webglTexture,D=ve(l),he=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+W:e.TEXTURE_2D,Ae=l.depthTexture.format===da?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===ua)Ke(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,he,_e,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,he,_e,0);else if(l.depthTexture.format===da)Ke(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,he,_e,0,D):e.framebufferTexture2D(e.FRAMEBUFFER,Ae,he,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(b){let l=a.get(b),W=b.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==b.depthTexture){let le=b.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),le){let ie=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),l.__depthDisposeCallback=ie}l.__boundDepthTexture=le}if(b.depthTexture&&!l.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)Xe(l.__webglFramebuffer[le],b,le);else b.texture.mipmaps.length>0?Xe(l.__webglFramebuffer[0],b,0):Xe(l.__webglFramebuffer,b,0);else if(W){l.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[le]),l.__webglDepthbuffer[le]===void 0)l.__webglDepthbuffer[le]=e.createRenderbuffer(),We(l.__webglDepthbuffer[le],b,!1);else{let ie=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=l.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,Se),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Se)}}else if(b.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),We(l.__webglDepthbuffer,b,!1);else{let le=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,ie)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function nt(b,l,W){let le=a.get(b);l!==void 0&&Be(le.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),W!==void 0&&Ge(b)}function O(b){let l=b.texture,W=a.get(b),le=a.get(l);b.addEventListener("dispose",F),R(b);let ie=b.textures,Se=b.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=e.createTexture()),le.__version=l.version,s.memory.textures++),Se){W.__webglFramebuffer=[];for(let D=0;D<6;D++)if(l.mipmaps.length>0){W.__webglFramebuffer[D]=[];for(let he=0;he<l.mipmaps.length;he++)W.__webglFramebuffer[D][he]=e.createFramebuffer()}else W.__webglFramebuffer[D]=e.createFramebuffer()}else{if(l.mipmaps.length>0){W.__webglFramebuffer=[];for(let D=0;D<l.mipmaps.length;D++)W.__webglFramebuffer[D]=e.createFramebuffer()}else W.__webglFramebuffer=e.createFramebuffer();if(_e)for(let D=0,he=ie.length;D<he;D++){let Ae=a.get(ie[D]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture(),s.memory.textures++)}if(b.samples>0&&Ke(b)===!1){W.__webglMultisampledFramebuffer=e.createFramebuffer(),W.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let D=0;D<ie.length;D++){let he=ie[D];W.__webglColorRenderbuffer[D]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,W.__webglColorRenderbuffer[D]);let Ae=n.convert(he.format,he.colorSpace),v=n.convert(he.type),w=E(he.internalFormat,Ae,v,he.normalized,he.colorSpace,b.isXRRenderTarget===!0),L=ve(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,L,w,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+D,e.RENDERBUFFER,W.__webglColorRenderbuffer[D])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=e.createRenderbuffer(),We(W.__webglDepthRenderbuffer,b,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Se){i.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),qe(e.TEXTURE_CUBE_MAP,l);for(let D=0;D<6;D++)if(l.mipmaps.length>0)for(let he=0;he<l.mipmaps.length;he++)Be(W.__webglFramebuffer[D][he],b,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,he);else Be(W.__webglFramebuffer[D],b,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);P(l)?M(e.TEXTURE_CUBE_MAP):l.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),i.unbindTexture()}else if(_e){for(let D=0,he=ie.length;D<he;D++){let Ae=ie[D],v=a.get(Ae),w=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(w=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(w,v.__webglTexture),qe(w,Ae),Be(W.__webglFramebuffer,b,Ae,e.COLOR_ATTACHMENT0+D,w,0),P(Ae)&&M(w)}i.unbindTexture()}else{let D=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(D,le.__webglTexture),qe(D,l),l.mipmaps.length>0)for(let he=0;he<l.mipmaps.length;he++)Be(W.__webglFramebuffer[he],b,l,e.COLOR_ATTACHMENT0,D,he);else Be(W.__webglFramebuffer,b,l,e.COLOR_ATTACHMENT0,D,0);P(l)?M(D):l.mipmaps.length>0&&e.texParameteri(D,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),i.unbindTexture()}b.depthBuffer&&Ge(b)}function $e(b){let l=b.textures;for(let W=0,le=l.length;W<le;W++){let ie=l[W];if(P(ie)&&ie.mipmapsAutoUpdate===!0){let Se=C(b),_e=a.get(ie).__webglTexture;i.bindTexture(Se,_e),M(Se),i.unbindTexture()}}}let He=[];function it(b){if(b.samples>0){if(Ke(b)===!1){let l=b.textures,W=b.width,le=b.height,ie=e.COLOR_BUFFER_BIT,Se=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=a.get(b),D=l.length>1;if(D)for(let he=0;he<l.length;he++)i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let he=0;he<l.length;he++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),D){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[he]);let Ae=a.get(l[he]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}e.blitFramebuffer(0,0,W,le,0,0,W,le,ie,e.NEAREST),c===!0&&(He.length=0,He.push(e.COLOR_ATTACHMENT0+he),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&He.push(Se),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),D)for(let he=0;he<l.length;he++){i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.RENDERBUFFER,_e.__webglColorRenderbuffer[he]);let Ae=a.get(l[he]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+he,e.TEXTURE_2D,Ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let l=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function ve(b){return Math.min(r.maxSamples,b.samples)}function Ke(b){let l=a.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function Re(b){let l=s.render.frame;p.get(b)!==l&&(p.set(b,l),b.update())}function Fe(b,l){let W=b.colorSpace,le=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==cs&&W!==ca&&(dt.getTransfer(W)===vt?(le!==Ni||ie!==fi)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",W)),l}function Qe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=ee,this.resetTextureUnits=$,this.getTextureUnits=de,this.setTextureUnits=fe,this.setTexture2D=se,this.setTexture2DArray=ge,this.setTexture3D=Pe,this.setTextureCube=me,this.rebindTextures=nt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Ke,this.dispose=V}function Cf(e,t){function i(a,r=ca){let n,s=dt.getTransfer(r);if(a===fi)return e.UNSIGNED_BYTE;if(a===el)return e.UNSIGNED_SHORT_4_4_4_4;if(a===tl)return e.UNSIGNED_SHORT_5_5_5_1;if(a===s1)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===o1)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===r1)return e.BYTE;if(a===n1)return e.SHORT;if(a===jr)return e.UNSIGNED_SHORT;if(a===Qo)return e.INT;if(a===Di)return e.UNSIGNED_INT;if(a===Ii)return e.FLOAT;if(a===Ui)return e.HALF_FLOAT;if(a===l1)return e.ALPHA;if(a===c1)return e.RGB;if(a===Ni)return e.RGBA;if(a===ua)return e.DEPTH_COMPONENT;if(a===da)return e.DEPTH_STENCIL;if(a===h1)return e.RED;if(a===il)return e.RED_INTEGER;if(a===Pa)return e.RG;if(a===al)return e.RG_INTEGER;if(a===rl)return e.RGBA_INTEGER;if(a===$n||a===Qn||a===es||a===ts)if(s===vt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(a===$n)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Qn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===es)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===ts)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(a===$n)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Qn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===es)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===ts)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===_o||a===So||a===Ao||a===yo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(a===_o)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===So)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Ao)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===yo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Mo||a===xo||a===To||a===Eo||a===bo||a===ss||a===wo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(a===Mo||a===xo)return s===vt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(a===To)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(a===Eo)return n.COMPRESSED_R11_EAC;if(a===bo)return n.COMPRESSED_SIGNED_R11_EAC;if(a===ss)return n.COMPRESSED_RG11_EAC;if(a===wo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Po||a===Co||a===Ro||a===Io||a===No||a===Lo||a===Do||a===Uo||a===Oo||a===Fo||a===Bo||a===zo||a===ko||a===Go)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(a===Po)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Co)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Ro)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Io)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===No)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Lo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===Do)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===Uo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Oo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Fo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Bo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===zo)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===ko)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Go)return s===vt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Ho||a===Vo||a===Wo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(a===Ho)return s===vt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Vo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Wo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Xo||a===Jo||a===os||a===jo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(a===Xo)return n.COMPRESSED_RED_RGTC1_EXT;if(a===Jo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===os)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===jo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===mr?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:i}}var Rf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,If=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new N1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:Rf,fragmentShader:If,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new D1(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Ca{constructor(e,t){super();let i=this,a=null,r=1,n=null,s="local-floor",o=1,c=null,h=null,p=null,u=null,d=null,m=null,S=typeof XRWebGLBinding<"u",A=new Nf,_={},f=t.getContextAttributes(),x=null,P=null,M=[],C=[],E=new ct,g=null,T=null,R=new pi;R.viewport=new Ut;let G=new pi;G.viewport=new Ut;let I=[R,G],F=new Ud,Q=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ne=M[ee];return ne===void 0&&(ne=new Vs,M[ee]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ee){let ne=M[ee];return ne===void 0&&(ne=new Vs,M[ee]=ne),ne.getGripSpace()},this.getHand=function(ee){let ne=M[ee];return ne===void 0&&(ne=new Vs,M[ee]=ne),ne.getHandSpace()};function V(ee){let ne=C.indexOf(ee.inputSource);if(ne===-1)return;let se=M[ne];se!==void 0&&(se.update(ee.inputSource,ee.frame,c||n),se.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){a.removeEventListener("select",V),a.removeEventListener("selectstart",V),a.removeEventListener("selectend",V),a.removeEventListener("squeeze",V),a.removeEventListener("squeezestart",V),a.removeEventListener("squeezeend",V),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",k);for(let ee=0;ee<M.length;ee++){let ne=C[ee];ne!==null&&(C[ee]=null,M[ee].disconnect(ne))}Q=null,N=null,A.reset();for(let ee in _)delete _[ee];if(e.setRenderTarget(x),d=null,u=null,p=null,a=null,P=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),T!==null){let ee=T.camera;ee.fov=T.fov,ee.zoom=T.zoom,ee.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){s=ee,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||n},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(a,t)),p},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(x=e.getRenderTarget(),a.addEventListener("select",V),a.addEventListener("selectstart",V),a.addEventListener("selectend",V),a.addEventListener("squeeze",V),a.addEventListener("squeezestart",V),a.addEventListener("squeezeend",V),a.addEventListener("end",X),a.addEventListener("inputsourceschange",k),f.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(E),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,se=null,ge=null;f.depth&&(ge=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=f.stencil?da:ua,se=f.stencil?mr:Di);let Pe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(Pe),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),P=new Li(u.textureWidth,u.textureHeight,{format:Ni,type:fi,depthTexture:new vr(u.textureWidth,u.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,ne),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),P=new Li(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(o),c=null,n=await a.requestReferenceSpace(s),fe.setContext(a),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function k(ee){for(let ne=0;ne<ee.removed.length;ne++){let se=ee.removed[ne],ge=C.indexOf(se);ge>=0&&(C[ge]=null,M[ge].disconnect(se))}for(let ne=0;ne<ee.added.length;ne++){let se=ee.added[ne],ge=C.indexOf(se);if(ge===-1){for(let me=0;me<M.length;me++)if(me>=C.length){C.push(se),ge=me;break}else if(C[me]===null){C[me]=se,ge=me;break}if(ge===-1)break}let Pe=M[ge];Pe&&Pe.connect(se)}}function oe(ee,ne){ne===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ne.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let ne=ee.near,se=ee.far;A.texture!==null&&(A.depthNear>0&&(ne=A.depthNear),A.depthFar>0&&(se=A.depthFar)),F.near=G.near=R.near=ne,F.far=G.far=R.far=se,(Q!==F.near||N!==F.far)&&(a.updateRenderState({depthNear:F.near,depthFar:F.far}),Q=F.near,N=F.far),F.layers.mask=ee.layers.mask|6,R.layers.mask=F.layers.mask&-5,G.layers.mask=F.layers.mask&-3;let ge=ee.parent,Pe=F.cameras;oe(F,ge);for(let me=0;me<Pe.length;me++)oe(Pe[me],ge);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&ee.isPerspectiveCamera&&(T={camera:ee,fov:ee.fov,zoom:ee.zoom}),K(ee,F,ge)};function K(ee,ne,se){se===null?ee.matrix.copy(ne.matrixWorld):(ee.matrix.copy(se.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ne.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Yo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(ee){o=ee,u!==null&&(u.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(F)},this.getCameraTexture=function(ee){return _[ee]};let $=null;function de(ee,ne){if(h=ne.getViewerPose(c||n),m=ne,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(P,d.framebuffer),e.setRenderTarget(P));let ge=!1;se.length!==F.cameras.length&&(F.cameras.length=0,ge=!0);for(let me=0;me<se.length;me++){let ue=se[me],Le=null;if(d!==null)Le=d.getViewport(ue);else{let qe=p.getViewSubImage(u,ue);Le=qe.viewport,me===0&&(e.setRenderTargetTextures(P,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(P))}let Me=I[me];Me===void 0&&(Me=new pi,Me.layers.enable(me),Me.viewport=new Ut,I[me]=Me),Me.matrix.fromArray(ue.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ue.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Le.x,Le.y,Le.width,Le.height),me===0&&(F.matrix.copy(Me.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ge===!0&&F.cameras.push(Me)}let Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let me=p.getDepthInformation(se[0]);me&&me.isValid&&me.texture&&A.init(me,a.renderState)}if(Pe&&Pe.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let me=0;me<se.length;me++){let ue=se[me].camera;if(ue){let Le=_[ue];Le||(Le=new N1,_[ue]=Le);let Me=p.getCameraImage(ue);Le.sourceTexture=Me}}}}for(let se=0;se<M.length;se++){let ge=C[se],Pe=M[se];ge!==null&&Pe!==void 0&&Pe.update(ge,ne,c||n)}$&&$(ee,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}let fe=new W1;fe.setAnimationLoop(de),this.setAnimationLoop=function(ee){$=ee},this.dispose=function(){}}},Df=new mt,tc=new tt;tc.set(-1,0,0,0,1,0,0,0,1);function Uf(e,t){function i(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function a(_,f){f.color.getRGB(_.fogColor.value,z1(e)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function r(_,f,x,P,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(_,f):f.isMeshLambertMaterial?(n(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(_,f),u(_,f)):f.isMeshPhongMaterial?(n(_,f),p(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(_,f),d(_,f),f.isMeshPhysicalMaterial&&m(_,f,M)):f.isMeshMatcapMaterial?(n(_,f),S(_,f)):f.isMeshDepthMaterial?n(_,f):f.isMeshDistanceMaterial?(n(_,f),A(_,f)):f.isMeshNormalMaterial?n(_,f):f.isLineBasicMaterial?(s(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?c(_,f,x,P):f.isSpriteMaterial?h(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,i(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,i(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,i(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Kt&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,i(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Kt&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,i(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,i(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let x=t.get(f),P=x.envMap,M=x.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(Df.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(tc),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,_.aoMapTransform))}function s(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,i(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,x,P){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*x,_.scale.value=P*.5,f.map&&(_.map.value=f.map,i(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,i(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,i(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,i(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function p(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function u(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function d(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function m(_,f,x){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,_.specularIntensityMapTransform))}function S(_,f){f.matcap&&(_.matcap.value=f.matcap)}function A(_,f){let x=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function Of(e,t,i,a){let r={},n={};function s(x,P){let M=P.program;a.uniformBlockBinding(x,M,r[x.id])}function o(x,P){let M=r[x.id];M===void 0&&(S(x),M=c(x),r[x.id]=M,x.addEventListener("dispose",_));let C=P.program;a.updateUBOMapping(x,C);let E=t.render.frame;n[x.id]!==E&&(h(x),n[x.id]=E)}function c(x){let P=e.createBuffer(),M=x.__size,C=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,M,C),e.bindBuffer(e.UNIFORM_BUFFER,null),P}function h(x){let P=r[x.id],M=x.uniforms,C=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let E=0,g=M.length;E<g;E++){let T=M[E];if(Array.isArray(T))for(let R=0,G=T.length;R<G;R++)p(T[R],E,R,C);else p(T,E,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,P,M,C){if(d(x,P,M,C)===!0){let E=x.__offset,g=x.value;if(Array.isArray(g)){let T=0;for(let R=0;R<g.length;R++){let G=g[R],I=A(G,!0);u(G,x.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function u(x,P,M){typeof x=="number"||typeof x=="boolean"?P[M]=x:x.isMatrix3?(P[M]=x.elements[0],P[M+1]=x.elements[1],P[M+2]=x.elements[2],P[M+3]=0,P[M+4]=x.elements[3],P[M+5]=x.elements[4],P[M+6]=x.elements[5],P[M+7]=0,P[M+8]=x.elements[6],P[M+9]=x.elements[7],P[M+10]=x.elements[8],P[M+11]=0):ArrayBuffer.isView(x)?P.set(x.subarray(0,P.length-M),M):x.toArray(P,M)}function d(x,P,M,C){let E=x.value,g=P+"_"+M;if(Array.isArray(E)){C[g]===void 0&&(C[g]=[]);let T=C[g],R=!1;for(let G=0;G<E.length;G++)m(E[G],T,G)===!0&&(R=!0);return R}return m(E,C,g)}function m(x,P,M){if(P[M]===void 0)return typeof x=="number"||typeof x=="boolean"?P[M]=x:ArrayBuffer.isView(x)?P[M]=x.slice():P[M]=x.clone(),!0;{let C=P[M];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return P[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function S(x){let P=x.uniforms,M=0,C=16;for(let g=0,T=P.length;g<T;g++){let R=Array.isArray(P[g])?P[g]:[P[g]];for(let G=0,I=R.length;G<I;G++){let F=R[G],Q=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(P[g])||Array.isArray(F.value),V=M;for(let k=0,oe=Q.length;k<oe;k++){let K=Q[k],$=A(K,N),de=M%C,fe=de%$.boundary,ee=de+fe;M+=fe,ee!==0&&C-ee<$.storage&&(M+=C-ee),k===0&&(V=M),M+=$.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let E=M%C;return E>0&&(M+=C-E),x.__size=M,x.__cache={},this}function A(x,P){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(x){let P=x.target;P.removeEventListener("dispose",_),e.deleteBuffer(r[P.id]),delete r[P.id],delete n[P.id]}function f(){for(let x in r)e.deleteBuffer(r[x]);r={},n={}}return{bind:s,update:o,dispose:f}}var Ff=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Bf(){return Ci===null&&(Ci=new hd(Ff,16,16,Pa,Ui),Ci.name="DFG_LUT",Ci.minFilter=Yt,Ci.magFilter=Yt,Ci.wrapS=Ki,Ci.wrapT=Ki,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ic=class{constructor(e={}){let{canvas:t=Bh(),context:i=null,depth:a=!0,stencil:r=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let S=d,A=new Set([rl,al,il]),_=new Set([fi,Di,jr,mr,el,tl]),f=new Uint32Array(4),x=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},M=null,C=null,E=[],g=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,G=!1,I=null,F=null,Q=null,N=null;this._outputColorSpace=ai;let V=0,X=0,k=null,oe=-1,K=null,$=new Ut,de=new Ut,fe=null,ee=new st(0),ne=0,se=t.width,ge=t.height,Pe=1,me=null,ue=null,Le=new Ut(0,0,se,ge),Me=new Ut(0,0,se,ge),qe=!1,Oe=new ps,Ee=new ud,ke=!1,je=!1,Je=new mt,Be=new q,We=new Ut,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function nt(){return k===null?Pe:1}let O=i;function $e(y,U){return t.getContext(y,U)}let He,it,ve,Ke,Re,Fe,Qe,b,l,W,le,ie,Se,_e,D,he,Ae,v,w,L,z,H,J;try{let y={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",we,!1),O===null){let U="webgl2";if(O=$e(U,y),O===null)throw $e(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(y){throw t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ze("WebGLRenderer: "+y.message),y}function ce(){He=new G2(O),He.init(),z=new Cf(O,He),it=new R2(O,He,e,z),ve=new wf(O,He),it.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),F=O.createFramebuffer(),Q=O.createFramebuffer(),N=O.createFramebuffer(),Ke=new W2(O),Re=new pf,Fe=new Pf(O,He,ve,Re,it,z,Ke),Qe=new k2(R),b=new Jd(O),H=new P2(O,b),l=new H2(O,b,Ke,H),W=new J2(O,l,b,H,Ke),v=new X2(O,it,Fe),D=new I2(Re),le=new uf(R,Qe,He,it,H,D),ie=new Uf(R,Re),Se=new mf,_e=new yf(He),Ae=new w2(R,Qe,ve,W,m,o),he=new bf(R,W,it),J=new Of(O,Ke,it,ve),w=new C2(O,He,Ke),L=new V2(O,He,Ke),Ke.programs=le.programs,R.capabilities=it,R.extensions=He,R.properties=Re,R.renderLists=Se,R.shadowMap=he,R.state=ve,R.info=Ke}S!==fi&&(T=new q2(S,t.width,t.height,s,a,r));let B=new Lf(R,O);this.xr=B,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=He.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=He.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(y){y!==void 0&&(Pe=y,this.setSize(se,ge,!1))},this.getSize=function(y){return y.set(se,ge)},this.setSize=function(y,U,te=!0){if(B.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}se=y,ge=U,t.width=Math.floor(y*Pe),t.height=Math.floor(U*Pe),te===!0&&(t.style.width=y+"px",t.style.height=U+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(se*Pe,ge*Pe).floor()},this.setDrawingBufferSize=function(y,U,te){se=y,ge=U,Pe=te,t.width=Math.floor(y*te),t.height=Math.floor(U*te),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(S===fi){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy($)},this.getViewport=function(y){return y.copy(Le)},this.setViewport=function(y,U,te,Y){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,U,te,Y),ve.viewport($.copy(Le).multiplyScalar(nt()).round())},this.getScissor=function(y){return y.copy(Me)},this.setScissor=function(y,U,te,Y){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,U,te,Y),ve.scissor(de.copy(Me).multiplyScalar(nt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(y){ve.setScissorTest(qe=y)},this.setOpaqueSort=function(y){me=y},this.setTransparentSort=function(y){ue=y},this.getClearColor=function(y){return y.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,te=!0){let Y=0;if(y){let j=!1;if(k!==null){let ye=k.texture.format;j=A.has(ye)}if(j){let ye=k.texture.type,Te=_.has(ye),xe=Ae.getClearColor(),Ie=Ae.getClearAlpha(),Ve=xe.r,et=xe.g,ot=xe.b;Te?(f[0]=Ve,f[1]=et,f[2]=ot,f[3]=Ie,O.clearBufferuiv(O.COLOR,0,f)):(x[0]=Ve,x[1]=et,x[2]=ot,x[3]=Ie,O.clearBufferiv(O.COLOR,0,x))}else Y|=O.COLOR_BUFFER_BIT}U&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),I=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Ae.dispose(),Se.dispose(),_e.dispose(),Fe.dispose(),Re.dispose(),Qe.dispose(),W.dispose(),l.dispose(),H.dispose(),J.dispose(),le.dispose(),B.dispose(),B.removeEventListener("sessionstart",Tt),B.removeEventListener("sessionend",Lt),lt.stop()};function Z(y){y.preventDefault(),us("WebGLRenderer: Context Lost."),G=!0}function ae(){us("WebGLRenderer: Context Restored."),G=!1;let y=Ke.autoReset,U=he.enabled,te=he.autoUpdate,Y=he.needsUpdate,j=he.type;ce(),Ke.autoReset=y,he.enabled=U,he.autoUpdate=te,he.needsUpdate=Y,he.type=j}function we(y){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function pe(y){let U=y.target;U.removeEventListener("dispose",pe),Ue(U)}function Ue(y){be(y),Re.remove(y)}function be(y){let U=Re.get(y).programs;U!==void 0&&(U.forEach(function(te){le.releaseProgram(te)}),y.isShaderMaterial&&le.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,te,Y,j,ye){U===null&&(U=Xe);let Te=j.isMesh&&j.matrixWorld.determinantAffine()<0,xe=Ir(y,U,te,Y,j);ve.setMaterial(Y,Te);let Ie=te.index,Ve=1;if(Y.wireframe===!0){if(Ie=l.getWireframeAttribute(te),Ie===void 0)return;Ve=2}let et=te.drawRange,ot=te.attributes.position,De=et.start*Ve,pt=(et.start+et.count)*Ve;ye!==null&&(De=Math.max(De,ye.start*Ve),pt=Math.min(pt,(ye.start+ye.count)*Ve)),Ie!==null?(De=Math.max(De,0),pt=Math.min(pt,Ie.count)):ot!=null&&(De=Math.max(De,0),pt=Math.min(pt,ot.count));let Mt=pt-De;if(Mt<0||Mt===1/0)return;H.setup(j,Y,xe,te,Ie);let gt,_t=w;if(Ie!==null&&(gt=b.get(Ie),_t=L,_t.setIndex(gt)),j.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*nt()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(j.isLine){let xt=Y.linewidth;xt===void 0&&(xt=1),ve.setLineWidth(xt*nt()),j.isLineSegments?_t.setMode(O.LINES):j.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else j.isPoints?_t.setMode(O.POINTS):j.isSprite&&_t.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(He.get("WEBGL_multi_draw"))_t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let xt=j._multiDrawStarts,ze=j._multiDrawCounts,Vt=j._multiDrawCount,Hi=Ie?b.get(Ie).bytesPerElement:1,Vi=Re.get(Y).currentProgram.getUniforms();for(let Gt=0;Gt<Vt;Gt++)Vi.setValue(O,"_gl_DrawID",Gt),_t.render(xt[Gt]/Hi,ze[Gt])}else if(j.isInstancedMesh)_t.renderInstances(De,Mt,j.count);else if(te.isInstancedBufferGeometry){let xt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,xt);_t.renderInstances(De,Mt,ze)}else _t.render(De,Mt)};function at(y,U,te,Y){I!==null&&y.isNodeMaterial&&I.setObject(Y,y),ke===!0&&D.setState(y,te,!1),y.transparent===!0&&y.side===qt&&y.forceSinglePass===!1?(y.side=Kt,y.needsUpdate=!0,ri(y,U,Y),y.side=wa,y.needsUpdate=!0,ri(y,U,Y),y.side=qt):ri(y,U,Y)}this.compile=function(y,U,te=null){te===null&&(te=y),I!==null&&I.renderStart(y,U,te),C=_e.get(te),C.init(U),g.push(C),te.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),y!==te&&y.traverseVisible(function(j){j.isLight&&j.layers.test(U.layers)&&(C.pushLight(j),j.castShadow&&C.pushShadow(j))}),C.setupLights(),I!==null&&I.updateLights(C.state.lightsArray),je=this.localClippingEnabled,ke=D.init(this.clippingPlanes,je),ke===!0&&D.setGlobalState(this.clippingPlanes,U),I!==null&&he.render(C.state.shadowsArray,te,U);let Y=new Set;return y.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){let xe=ye[Te];at(xe,te,U,j),Y.add(xe)}else at(ye,te,U,j),Y.add(ye)}),C=g.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(y,U,te=null){let Y=this.compile(y,U,te);return new Promise(j=>{function ye(){if(Y.forEach(function(Te){let xe=Re.get(Te).currentProgram;(xe===void 0||xe.isReady())&&Y.delete(Te)}),Y.size===0){j(y);return}setTimeout(ye,10)}He.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let It=null;function di(y){It&&It(y)}function Tt(){lt.stop()}function Lt(){lt.start()}let lt=new W1;lt.setAnimationLoop(di),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(y){It=y,B.setAnimationLoop(y),y===null?lt.stop():lt.start()},B.addEventListener("sessionstart",Tt),B.addEventListener("sessionend",Lt),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;I!==null&&I.renderStart(y,U);let te=B.enabled===!0&&B.isPresenting===!0,Y=T!==null&&(k===null||te)&&T.begin(R,k);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(U),U=B.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,k),C=_e.get(y,g.length),C.init(U),C.state.textureUnits=Fe.getTextureUnits(),g.push(C),Je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ee.setFromArrayCamera(U):Oe.setFromProjectionMatrix(Je,Ei,U.reversedDepth),je=this.localClippingEnabled,ke=D.init(this.clippingPlanes,je),M=Se.get(y,E.length),M.init(),E.push(M),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let ye=R.xr.getDepthSensingMesh();ye!==null&&Pt(ye,U,-1/0,R.sortObjects)}Pt(y,U,0,R.sortObjects),M.finish(),I!==null&&I.updateLights(C.state.lightsArray),R.sortObjects===!0&&M.sort(me,ue),Ge=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Ge&&Ae.addToRenderList(M,y),this.info.autoReset===!0&&this.info.reset(),ke===!0&&D.beginShadows();let j=C.state.shadowsArray;if(he.render(j,y,U),ke===!0&&D.endShadows(),(Y&&T.hasRenderPass())===!1){let ye=M.opaque,Te=M.transmissive;if(C.setupLights(),U.isArrayCamera){let xe=U.cameras;if(Te.length>0)for(let Ie=0,Ve=xe.length;Ie<Ve;Ie++){let et=xe[Ie];Gi(ye,Te,y,et)}Ge&&Ae.render(y);for(let Ie=0,Ve=xe.length;Ie<Ve;Ie++){let et=xe[Ie];ki(M,y,et,et.viewport)}}else Te.length>0&&Gi(ye,Te,y,U),Ge&&Ae.render(y),ki(M,y,U)}k!==null&&X===0&&(Fe.updateMultisampleRenderTarget(k),Fe.updateRenderTargetMipmap(k)),Y&&T.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),H.resetDefaultState(),oe=-1,K=null,g.pop(),g.length>0?(C=g[g.length-1],Fe.setTextureUnits(C.state.textureUnits),ke===!0&&D.setGlobalState(R.clippingPlanes,C.state.camera)):C=null,E.pop(),E.length>0?M=E[E.length-1]:M=null,I!==null&&I.renderEnd()};function Pt(y,U,te,Y){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)te=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)C.pushLight(y),y.castShadow&&C.pushShadow(y);else if(y.isSprite){let ye=U.isArrayCamera?Ee:Oe;if(!y.frustumCulled||y.intersectsFrustum(ye)){Y&&We.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Je);let Te=W.update(y),xe=y.material;xe.visible&&M.push(y,Te,xe,te,We.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let ye=U.isArrayCamera?Ee:Oe;if(!y.frustumCulled||y.intersectsFrustum(ye)){let Te=W.update(y),xe=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),We.copy(y.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),We.copy(Te.boundingSphere.center)),We.applyMatrix4(y.matrixWorld).applyMatrix4(Je)),Array.isArray(xe)){let Ie=Te.groups;for(let Ve=0,et=Ie.length;Ve<et;Ve++){let ot=Ie[Ve],De=xe[ot.materialIndex];De&&De.visible&&M.push(y,Te,De,te,We.z,ot,U)}}else xe.visible&&M.push(y,Te,xe,te,We.z,null,U)}}}let j=y.children;for(let ye=0,Te=j.length;ye<Te;ye++)Pt(j[ye],U,te,Y)}function ki(y,U,te,Y){let{opaque:j,transmissive:ye,transparent:Te}=y;C.setupLightsView(te),ke===!0&&D.setGlobalState(R.clippingPlanes,te),Y&&ve.viewport($.copy(Y)),j.length>0&&Nt(j,U,te),ye.length>0&&Nt(ye,U,te),Te.length>0&&Nt(Te,U,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Gi(y,U,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Y.id]===void 0){let ot=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Y.id]=new Li(1,1,{generateMipmaps:!0,type:ot?Ui:fi,minFilter:ha,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let j=C.state.transmissionRenderTarget[Y.id],ye=Y.viewport||$;j.setSize(ye.z*R.transmissionResolutionScale,ye.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),xe=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(j),R.getClearColor(ee),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),Ge&&Ae.render(te);let Ve=R.toneMapping;R.toneMapping=Zi;let et=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),C.setupLightsView(Y),ke===!0&&D.setGlobalState(R.clippingPlanes,Y),Nt(y,te,Y),Fe.updateMultisampleRenderTarget(j),Fe.updateRenderTargetMipmap(j),He.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let De=0,pt=U.length;De<pt;De++){let Mt=U[De],{object:gt,geometry:_t,material:xt,group:ze}=Mt;if(xt.side===qt&&gt.layers.test(Y.layers)){let Vt=xt.side;xt.side=Kt,xt.needsUpdate=!0,Ot(gt,te,Y,_t,xt,ze),xt.side=Vt,xt.needsUpdate=!0,ot=!0}}ot===!0&&(Fe.updateMultisampleRenderTarget(j),Fe.updateRenderTargetMipmap(j))}R.setRenderTarget(Te,xe,Ie),R.setClearColor(ee,ne),et!==void 0&&(Y.viewport=et),R.toneMapping=Ve}function Nt(y,U,te){let Y=U.isScene===!0?U.overrideMaterial:null;for(let j=0,ye=y.length;j<ye;j++){let Te=y[j],{object:xe,geometry:Ie,group:Ve}=Te,et=Te.material;et.allowOverride===!0&&Y!==null&&(et=Y),xe.layers.test(te.layers)&&Ot(xe,U,te,Ie,et,Ve)}}function Ot(y,U,te,Y,j,ye){I!==null&&j.isNodeMaterial&&I.setObject(y,j),y.onBeforeRender(R,U,te,Y,j,ye),y.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),j.onBeforeRender(R,U,te,Y,y,ye),j.transparent===!0&&j.side===qt&&j.forceSinglePass===!1?(j.side=Kt,j.needsUpdate=!0,R.renderBufferDirect(te,U,Y,j,y,ye),j.side=wa,j.needsUpdate=!0,R.renderBufferDirect(te,U,Y,j,y,ye),j.side=qt):R.renderBufferDirect(te,U,Y,j,y,ye),y.onAfterRender(R,U,te,Y,j,ye)}function At(y){let U=0;for(let te of y)te.texture!==null&&U++;return U}function ri(y,U,te){U.isScene!==!0&&(U=Xe);let Y=Re.get(y),j=C.state.lights,ye=C.state.shadowsArray,Te=j.state.version,xe=le.getParameters(y,j.state,ye,U,te,C.state.lightProbeGridArray),Ie=le.getProgramCacheKey(xe),Ve=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=Qe.get(y.envMap||Y.environment,et),Y.envMapRotation=Y.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ve===void 0&&(y.addEventListener("dispose",pe),Ve=new Map,Y.programs=Ve,Y.programVariants=new Map);let ot=Ve.get(Ie);if(ot!==void 0){if(Y.currentProgram===ot&&Y.lightsStateVersion===Te)return ka(y,xe),ot}else xe.uniforms=le.getUniforms(y),I!==null&&y.isNodeMaterial&&I.build(y,te,xe),y.onBeforeCompile(xe,R),ot=le.acquireProgram(xe,Ie),Ve.set(Ie,ot),Y.uniforms=xe.uniforms;let De=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(De.clippingPlanes=D.uniform),ka(y,xe),Y.needsLights=ya(y),Y.lightsStateVersion=Te,Y.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.lightProbe.value=j.state.probe,De.sunLights.value=j.state.sun,De.sunLightShadows.value=j.state.sunShadow,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.sunShadowMatrix.value=j.state.sunShadowMatrix,De.sunShadowCascade.value=j.state.sunShadowCascade,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=At(C.state.lightProbeGridArray),Y.currentProgram=ot,Y.uniformsList=null,ot}function Rr(y,U,te,Y,j){let ye=Re.get(y),Te=ye.currentProgram.id+","+Y+","+j,xe=ye.programVariants.get(Te);return xe===void 0?(xe=ri(y,U,te),ye.programVariants.set(Te,xe)):(ye.currentProgram=xe,ye.uniformsList=null,ye.outputColorSpace=Y,ye.toneMapping=j),xe}function za(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function ka(y,U){let te=Re.get(y);te.outputColorSpace=U.outputColorSpace,te.batching=U.batching,te.batchingColor=U.batchingColor,te.instancing=U.instancing,te.instancingColor=U.instancingColor,te.instancingMorph=U.instancingMorph,te.skinning=U.skinning,te.morphTargets=U.morphTargets,te.morphNormals=U.morphNormals,te.morphColors=U.morphColors,te.morphTargetsCount=U.morphTargetsCount,te.numClippingPlanes=U.numClippingPlanes,te.numIntersection=U.numClipIntersection,te.vertexAlphas=U.vertexAlphas,te.vertexTangents=U.vertexTangents,te.toneMapping=U.toneMapping}function Ir(y,U,te,Y,j){U.isScene!==!0&&(U=Xe),Fe.resetTextureUnits();let ye=U.fog,Te=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,xe=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:dt.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ve=Qe.get(Y.envMap||Te,Ie),et=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ot=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!te.morphAttributes.position,pt=!!te.morphAttributes.normal,Mt=!!te.morphAttributes.color,gt=Zi;Y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(gt=R.toneMapping);let _t=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,xt=_t!==void 0?_t.length:0,ze=Re.get(Y),Vt=C.state.lights;if(ke===!0&&(je===!0||y!==K)){let yt=y===K&&Y.id===oe;D.setState(Y,y,yt)}let Hi=!1,Vi=!1;Y.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Vt.state.version||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Ve||Y.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==D.numPlanes||ze.numIntersection!==D.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==ot||ze.morphTargets!==De||ze.morphNormals!==pt||ze.morphColors!==Mt||ze.morphTargetsCount!==xt||ze.numLightProbeGrids!==At(C.state.lightProbeGridArray)?Hi=!0:(ze.outputColorSpace!==xe||ze.toneMapping!==gt)&&(Vi=!0):(Hi=!0,ze.__version=Y.version);let Gt=ze.currentProgram;(Hi===!0||Vi===!0)&&(Gt=Vi===!0?Rr(Y,U,j,xe,gt):ri(Y,U,j),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,Gt,ze));let Ha=!1,ia=!1,Ma=!1,ft=Gt.getUniforms(),Wt=ze.uniforms;if(ve.useProgram(Gt.program)&&(Ha=!0,ia=!0,Ma=!0),Y.id!==oe&&(oe=Y.id,ia=!0),Ha||K!==y){ve.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ft.setValue(O,"projectionMatrix",y.projectionMatrix),ft.setValue(O,"viewMatrix",y.matrixWorldInverse);let yt=ft.map.cameraPosition;yt!==void 0&&yt.setValue(O,Be.setFromMatrixPosition(y.matrixWorld)),it.logarithmicDepthBuffer&&ft.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ft.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),K!==y&&(K=y,ia=!0,Ma=!0)}if(ze.needsLights&&(Vt.state.sunShadowMap.length>0&&ft.setValue(O,"sunShadowMap",Vt.state.sunShadowMap,Fe),Vt.state.directionalShadowMap.length>0&&ft.setValue(O,"directionalShadowMap",Vt.state.directionalShadowMap,Fe),Vt.state.spotShadowMap.length>0&&ft.setValue(O,"spotShadowMap",Vt.state.spotShadowMap,Fe),Vt.state.pointShadowMap.length>0&&ft.setValue(O,"pointShadowMap",Vt.state.pointShadowMap,Fe)),j.isSkinnedMesh){ft.setOptional(O,j,"bindMatrix"),ft.setOptional(O,j,"bindMatrixInverse");let yt=j.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ft.setValue(O,"boneTexture",yt.boneTexture,Fe))}j.isBatchedMesh&&(ft.setOptional(O,j,"batchingTexture"),ft.setValue(O,"batchingTexture",j._matricesTexture,Fe),ft.setOptional(O,j,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",j._indirectTexture,Fe),ft.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(O,"batchingColorTexture",j._colorsTexture,Fe));let yi=te.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&v.update(j,te,Gt),(ia||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,ft.setValue(O,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(Wt.envMapIntensity.value=U.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Bf()),ia){if(ft.setValue(O,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&Aa(Wt,Ma),ye&&Y.fog===!0&&ie.refreshFogUniforms(Wt,ye),ie.refreshMaterialUniforms(Wt,Y,Pe,ge,C.state.transmissionRenderTarget[y.id]),ze.needsLights&&ze.numLightProbeGrids>0){let yt=P,ei=0;for(let Wi of C.state.lightProbeGridArray)Wi.texture!==null&&(yt.textures[ei]=Wi.texture,yt.min[ei]=Wi.boundingBox.min,yt.max[ei]=Wi.boundingBox.max,yt.resolution[ei]=Wi.resolution,ei++);for(let Wi in yt)yt[Wi].length=ei;Wt.probesSH.value=yt.textures,Wt.probesMin.value=yt.min,Wt.probesMax.value=yt.max,Wt.probesResolution.value=yt.resolution}ns.upload(O,za(ze),Wt,Fe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ns.upload(O,za(ze),Wt,Fe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ft.setValue(O,"center",j.center),ft.setValue(O,"modelViewMatrix",j.modelViewMatrix),ft.setValue(O,"normalMatrix",j.normalMatrix),ft.setValue(O,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let yt=Y.uniformsGroups;for(let ei=0,Wi=yt.length;ei<Wi;ei++){let Bl=yt[ei];J.update(Bl,Gt),J.bind(Bl,Gt)}}return Gt}function Aa(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function ya(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(y,U,te){let Y=Re.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Re.get(y.texture).__webglTexture=U,Re.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let te=Re.get(y);te.__webglFramebuffer=U,te.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,te=0){k=y,V=U,X=te;let Y=null,j=!1,ye=!1;if(y){let Te=Re.get(y);if(Te.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,Te.__webglFramebuffer),$.copy(y.viewport),de.copy(y.scissor),fe=y.scissorTest,ve.viewport($),ve.scissor(de),ve.setScissorTest(fe),oe=-1;return}else if(Te.__webglFramebuffer===void 0)Fe.setupRenderTarget(y);else if(Te.__hasExternalTextures)Fe.rebindTextures(y,Re.get(y.texture).__webglTexture,Re.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ve=y.depthTexture;if(Te.__boundDepthTexture!==Ve){if(Ve!==null&&Re.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(y)}}let xe=y.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ye=!0);let Ie=Re.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?Y=Ie[U][te]:Y=Ie[U],j=!0):y.samples>0&&Fe.useMultisampledRTT(y)===!1?Y=Re.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?Y=Ie[te]:Y=Ie,$.copy(y.viewport),de.copy(y.scissor),fe=y.scissorTest}else $.copy(Le).multiplyScalar(Pe).floor(),de.copy(Me).multiplyScalar(Pe).floor(),fe=qe;if(te!==0&&(Y=F),ve.bindFramebuffer(O.FRAMEBUFFER,Y)&&ve.drawBuffers(y,Y),ve.viewport($),ve.scissor(de),ve.setScissorTest(fe),j){let Te=Re.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Te.__webglTexture,te)}else if(ye){let Te=U;for(let xe=0;xe<y.textures.length;xe++){let Ie=Re.get(y.textures[xe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xe,Ie.__webglTexture,te,Te)}}else if(y!==null&&te!==0){let Te=Re.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Te.__webglTexture,te)}oe=-1};function Ga(y){let U=Re.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=it.textureFormatReadable(y.format),U.__typeReadable=it.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,te,Y,j,ye,Te,xe=0){if(!(y&&y.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){ve.bindFramebuffer(O.FRAMEBUFFER,Ie);try{let Ve=y.textures[xe],et=Ve.format,ot=Ve.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let De=Ga(Ve);if(De.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-Y&&te>=0&&te<=y.height-j&&O.readPixels(U,te,Y,j,z.convert(et),z.convert(ot),ye)}finally{let Ve=k!==null?Re.get(k).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(y,U,te,Y,j,ye,Te,xe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Re.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(U>=0&&U<=y.width-Y&&te>=0&&te<=y.height-j){ve.bindFramebuffer(O.FRAMEBUFFER,Ie);let Ve=y.textures[xe],et=Ve.format,ot=Ve.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);let De=Ga(Ve);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(U,te,Y,j,z.convert(et),z.convert(ot),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Mt=k!==null?Re.get(k).__webglFramebuffer:null;ve.bindFramebuffer(O.FRAMEBUFFER,Mt);let gt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zh(O,gt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,pt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(pt),O.deleteSync(gt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,te=0){let Y=Math.pow(2,-te),j=Math.floor(y.image.width*Y),ye=Math.floor(y.image.height*Y),Te=U!==null?U.x:0,xe=U!==null?U.y:0;Fe.setTexture2D(y,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Te,xe,j,ye),ve.unbindTexture()},this.copyTextureToTexture=function(y,U,te=null,Y=null,j=0,ye=0){let Te,xe,Ie,Ve,et,ot,De,pt,Mt,gt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(te!==null)Te=te.max.x-te.min.x,xe=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,Ve=te.min.x,et=te.min.y,ot=te.isBox3?te.min.z:0;else{let ft=Math.pow(2,-j);Te=Math.floor(gt.width*ft),xe=Math.floor(gt.height*ft),y.isDataArrayTexture?Ie=gt.depth:y.isData3DTexture?Ie=Math.floor(gt.depth*ft):Ie=1,Ve=0,et=0,ot=0}Y!==null?(De=Y.x,pt=Y.y,Mt=Y.z):(De=0,pt=0,Mt=0);let _t=z.convert(U.format),xt=z.convert(U.type),ze;U.isData3DTexture?(Fe.setTexture3D(U,0),ze=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Fe.setTexture2DArray(U,0),ze=O.TEXTURE_2D_ARRAY):(Fe.setTexture2D(U,0),ze=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Vt=ve.getParameter(O.UNPACK_ROW_LENGTH),Hi=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Vi=ve.getParameter(O.UNPACK_SKIP_PIXELS),Gt=ve.getParameter(O.UNPACK_SKIP_ROWS),Ha=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,gt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,gt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Ve),ve.pixelStorei(O.UNPACK_SKIP_ROWS,et),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,ot);let ia=y.isDataArrayTexture||y.isData3DTexture,Ma=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let ft=Re.get(y),Wt=Re.get(U),yi=Re.get(ft.__renderTarget),yt=Re.get(Wt.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,yi.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ei=0;ei<Ie;ei++)ia&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(y).__webglTexture,j,ot+ei),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,ye,Mt+ei)),O.blitFramebuffer(Ve,et,Ve+Te,et+xe,De,pt,De+Te,pt+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||y.isRenderTargetTexture||Re.has(y)){let ft=Re.get(y),Wt=Re.get(U);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Q),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let yi=0;yi<Ie;yi++)ia?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,j,ot+yi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,j),Ma?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,Mt+yi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Wt.__webglTexture,ye),j!==0?O.blitFramebuffer(Ve,et,Ve+Te,et+xe,De,pt,De+Te,pt+xe,O.COLOR_BUFFER_BIT,O.NEAREST):Ma?O.copyTexSubImage3D(ze,ye,De,pt,Mt+yi,Ve,et,Te,xe):O.copyTexSubImage2D(ze,ye,De,pt,Ve,et,Te,xe);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ma?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(ze,ye,De,pt,Mt,Te,xe,Ie,_t,xt,gt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,ye,De,pt,Mt,Te,xe,Ie,_t,gt.data):O.texSubImage3D(ze,ye,De,pt,Mt,Te,xe,Ie,_t,xt,gt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,De,pt,Te,xe,_t,xt,gt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,De,pt,gt.width,gt.height,_t,gt.data):O.texSubImage2D(O.TEXTURE_2D,ye,De,pt,Te,xe,_t,xt,gt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Vt),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Hi),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Vi),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Ha),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),ve.unbindTexture()},this.initRenderTarget=function(y){Re.get(y).__webglFramebuffer===void 0&&Fe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Fe.setTextureCube(y,0):y.isData3DTexture?Fe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Fe.setTexture2DArray(y,0):Fe.setTexture2D(y,0),ve.unbindTexture()},this.resetState=function(){V=0,X=0,k=null,ve.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var ac=[{id:"inner",name:"Inner solar system",au:1.72,tint:"#f4c98f",line:"The Sun, four rocky planets and the asteroids that wander between them."},{id:"belt",name:"Asteroid belt",au:3.5,tint:"#d9c9b4",line:"The faint dots are real asteroids, drawn far larger than they are. The belt is almost empty."},{id:"outer",name:"Outer solar system",au:31,tint:"#e9d8c4",line:"Four giant planets with their rings and moons."},{id:"kuiper",name:"Kuiper Belt and comets",au:56,tint:"#bcd3ee",line:"Icy worlds past Neptune."}],zf={spin:.05},pa=[{zone:"inner",id:"sun",name:"Sun",r:695700,axis:"Sun",tint:"#ffd37a",line:"It holds almost all the mass in the solar system."},{zone:"inner",id:"mercury",name:"Mercury",r:2439.7,map:"mercury",axis:"Mercury",haze:"#b9b2aa",hazy:.05,tint:"#cfc6bb",line:"The smallest planet, and the fastest round the Sun."},{zone:"inner",id:"venus",name:"Venus",r:6051.8,map:"venus",axis:"Venus",haze:"#fff0c8",hazy:.6,spin:.02,tint:"#f3dca2",line:"Its thick clouds make it the hottest planet."},{zone:"inner",id:"earth",name:"Earth",r:6378.1,flat:.0034,map:"earth",axis:"Earth",haze:"#7fb8ff",hazy:.75,tint:"#a9cff5",line:"The only place where we know that life exists."},{zone:"inner",id:"moon",name:"Moon",of:"earth",r:1737.4,map:"moon",axis:"Moon",haze:"#d8d8d8",hazy:.02,tint:"#d9d6cf",line:"The same side of it always faces Earth."},{zone:"inner",id:"mars",name:"Mars",r:3396.2,flat:.0059,map:"mars",axis:"Mars",haze:"#ffc9a0",hazy:.35,tint:"#f2ac86",line:"Rivers ran here billions of years ago."},{zone:"inner",id:"phobos",name:"Phobos and Deimos",short:"Phobos",of:"mars",r:11.08,shape:[13,9.1,11.4],map:"phobos",tint:"#cbbfb4",line:"Two small, dark moons. This one, Phobos, is slowly falling towards Mars."},{zone:"inner",id:"bennu",name:"Bennu",r:.245,mesh:"bennu",tint:"#bfc3c6",line:"A pile of rubble about 500 metres wide. A piece of it is now on Earth."},{zone:"belt",id:"vesta",name:"Vesta",r:262,mesh:"vesta",span:290,tint:"#d6d0c6",line:"The brightest asteroid seen from Earth."},{zone:"belt",id:"ceres",name:"Ceres",r:469.7,map:"ceres",tint:"#c9c6c2",line:"The largest thing in the belt, with bright patches of salt."},{zone:"belt",id:"psyche",name:"Psyche",r:111,shape:[139,85.5,116],bands:[[0,"#8d8379"],[.5,"#a0958a"],[1,"#857b71"]],tint:"#cdb9a4",line:"It may be rich in metal. A NASA spacecraft should reach it in 2029, so there are no close photos yet. The shape and colour here are a guess."},{zone:"outer",id:"jupiter",name:"Jupiter",r:71492,flat:.0649,map:"jupiter",axis:"Jupiter",haze:"#e9c9a0",...zf,tint:"#f0c9a0",line:"The largest planet, wrapped in bands of cloud."},{zone:"outer",id:"io",name:"Io",of:"jupiter",r:1821.6,map:"io",haze:"#fff3b0",tint:"#f3e07a",line:"The most volcanic world we know."},{zone:"outer",id:"europa",name:"Europa",of:"jupiter",r:1560.8,map:"europa",haze:"#dfe9f5",tint:"#e6ddd0",line:"A shell of ice that probably hides an ocean."},{zone:"outer",id:"ganymede",name:"Ganymede",of:"jupiter",r:2631.2,map:"ganymede",haze:"#d8d2c8",tint:"#cdbfae",line:"The largest moon in the solar system."},{zone:"outer",id:"saturn",name:"Saturn",r:60268,flat:.098,axis:"Saturn",haze:"#f0dcae",spin:.045,rings:[73850,137430],tint:"#f2d798",line:"Its main rings are almost all ice.",bands:[[0,"#8d8f86"],[.08,"#b5a983"],[.2,"#d3bd8c"],[.32,"#e6d0a0"],[.38,"#cfb482"],[.45,"#efdcb2"],[.5,"#f6e7c4"],[.55,"#ecd6a8"],[.62,"#d0b27e"],[.7,"#dcc292"],[.82,"#c3ab7c"],[.93,"#a89a78"],[1,"#8f8a78"]]},{zone:"outer",id:"titan",name:"Titan",of:"saturn",r:2574.7,haze:"#ffb35c",hazy:.85,tint:"#ffbd66",line:"The only moon with a thick atmosphere.",bands:[[0,"#b97a2e"],[.25,"#d6933a"],[.5,"#e2a24a"],[.75,"#d08c36"],[1,"#a96d2a"]]},{zone:"outer",id:"enceladus",name:"Enceladus",of:"saturn",r:252.1,map:"enceladus",haze:"#e4f6ff",tint:"#dcebf2",line:"It sprays ice into space from cracks in the south."},{zone:"outer",id:"uranus",name:"Uranus",r:25559,flat:.0229,axis:"Uranus",haze:"#d9fbff",hazy:.25,spin:.03,thin:[[51149,300,"#9aa7ad",.55]],tint:"#a9e4e6",line:"A planet that lies on its side.",bands:[[0,"#d3f1f0"],[.2,"#bfe6e8"],[.5,"#a5d8de"],[.8,"#93cbd4"],[1,"#86c0cb"]]},{zone:"outer",id:"neptune",name:"Neptune",r:24764,flat:.0171,axis:"Neptune",haze:"#a9ceff",spin:.035,thin:[[62932,260,"#8fa3c9",.28],[53200,200,"#8fa3c9",.16]],tint:"#a3c1ff",line:"The farthest planet from the Sun.",bands:[[0,"#4c78cf"],[.18,"#5d8ee0"],[.34,"#4b7ad6"],[.5,"#6699ea"],[.62,"#4a78d2"],[.72,"#3f6cc6"],[.85,"#5887dc"],[1,"#456fc4"]]},{zone:"kuiper",id:"pluto",name:"Pluto",r:1188.3,map:"pluto",axis:"Pluto",haze:"#a9c8ff",hazy:.3,tint:"#e7cdb4",line:"A dwarf planet with a heart-shaped plain of nitrogen ice."},{zone:"kuiper",id:"charon",name:"Charon",of:"pluto",r:606,map:"charon",haze:"#cfc6c0",tint:"#d4c8c0",line:"Half as wide as Pluto. The two circle each other."},{zone:"kuiper",id:"arrokoth",name:"Arrokoth",r:9,mesh:"arrokoth",span:19.5,warm:"#ffb795",face:1,tint:"#e2a488",line:"Two icy lumps that touched gently and stuck. The most distant world ever visited."},{zone:"kuiper",id:"eris",name:"Eris",r:1163,bands:[[0,"#d9d9da"],[.5,"#e8e6e2"],[1,"#d4d4d6"]],hazy:.05,haze:"#ffffff",tint:"#dfe3e8",line:"A dwarf planet almost as wide as Pluto. No spacecraft has been there, so its surface here is plain."},{zone:"kuiper",id:"halley",name:"Halley",comet:1,visit:"1986-02-09",r:5.5,shape:[7.6,4,4.1],bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.55,tint:"#c4e2dc",line:"It comes back about every 76 years. The next visit is in 2061."},{zone:"kuiper",id:"halebopp",name:"Hale-Bopp",comet:1,visit:"1997-04-01",r:30,bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.95,tint:"#bcd8f2",line:"People could see it without a telescope for about 18 months."},{zone:"kuiper",id:"neowise",name:"Comet NEOWISE",comet:1,visit:"2020-07-12",r:2.5,bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.3,tint:"#f1d2a8",line:"The bright comet of July 2020."}];var ml=[{id:"galaxy",deep:1,name:"Milky Way",tint:"#d5c6ef",line:"Distances are now in light-years. One is about 63,000 times as far as the Sun is from Earth. The glow marks our galaxy."},{id:"deep",deep:1,name:"Deep universe",tint:"#c3d0f4",line:"Our whole galaxy is now one small glow. These are other galaxies, millions of light-years away and more."}],Ar=[{zone:"galaxy",id:"orion",name:"Orion Nebula",short:"Orion",ra:[5,35,9.73],dec:[-5,24,50.32],ly:1400,wide:12,ratio:1,tint:"#f3bfa0",line:"The nearest large place where new stars are forming."},{zone:"galaxy",id:"carina",name:"Carina Nebula",short:"Carina",ra:[10,44,5.06],dec:[-59,29,42.82],ly:7500,wide:10.5,ratio:1,tint:"#b9d2d6",line:"Young, hot stars are carving this cloud into peaks."},{zone:"galaxy",id:"eagle",name:"Eagle Nebula",short:"Eagle",ra:[18,18,55.18],dec:[-13,51,6.26],ly:6500,wide:8,ratio:.58,tint:"#e9b98f",line:"Home of the Pillars of Creation, where stars are still being born."},{zone:"galaxy",id:"crab",name:"Crab Nebula",short:"Crab",ra:[5,34,32.56],dec:[22,0,58.8],ly:6500,wide:11,ratio:1,tint:"#bfd9c6",line:"What is left of a star that people saw explode in 1054."},{zone:"galaxy",id:"centre",name:"Milky Way centre",short:"Centre",ra:[17,45,40],dec:[-29,0,28],ly:26e3,wide:890,ratio:1.39,tint:"#f7b27e",line:"A black hole about four million times as heavy as the Sun sits here, behind thick dust."},{zone:"deep",id:"andromeda",name:"Andromeda Galaxy",short:"Andromeda",ra:[0,42,44.3],dec:[41,16,9],ly:25e5,wide:13e4,ratio:1,tint:"#b4cdf5",line:"The nearest large galaxy to ours. The light in these photos left it 2.5 million years ago."},{zone:"deep",id:"m83",name:"M83",ra:[13,37,.37],dec:[-29,51,47.48],ly:15e6,wide:5e4,ratio:1,tint:"#e6c3d2",line:"A spiral galaxy that we see almost face on."},{zone:"deep",id:"field",name:"Webb's First Deep Field",short:"Deep field",ra:[7,23,19.5],dec:[-73,27,15.6],ly:424e7,wide:3e6,ratio:.98,tint:"#dccfae",line:"Thousands of galaxies in a patch of sky that a grain of sand would cover at arm's length."}],Fi=Math.PI/180,rc=e=>(e[0]<0?-1:1)*(Math.abs(e[0])+e[1]/60+e[2]/3600),kf=94607304725808e-1,gi=(e,t,i)=>{let a=Math.min(1,Math.max(0,(i-e)/(t-e)));return a*a*(3-2*a)};function nc(e,t,i,a){let r=kf*a,n=()=>new q,s=x=>{let P=rc(x.ra)*15*Fi,M=rc(x.dec)*Fi;return i(Math.cos(M)*Math.cos(P),Math.cos(M)*Math.sin(P),Math.sin(M)).normalize()},o={},c=new wt().setAttribute("position",new Et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));c.setIndex(new Et(new Uint16Array([0,1,2,0,2,3]),1));for(let x of Ar){let P=s(x),M=o[x.id]={...x,dir:P,pos:P.clone().multiplyScalar(x.ly*r),half:[x.wide*r/2,x.wide*r/2/x.ratio],px:1,shown:0};M.R=Math.max(...M.half);let C=M.u={map:{value:null},fade:{value:0}},E=M.mesh=new $t(c,new bt({uniforms:C,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform sampler2D map; uniform float fade; void main(){ vec2 a=abs(q); float d=pow(pow(a.x,2.6)+pow(a.y,2.6),1./2.6); float k=1.-smoothstep(.5,1.,d); if(k<=0.) discard; gl_FragColor=vec4(texture2D(map,q*.5+.5).rgb,k*fade);
 #include <colorspace_fragment>
}`}));E.frustumCulled=!1,E.visible=!1,E.renderOrder=2,e.add(E)}let h=!1,p=()=>{if(!h){h=!0;for(let x of Ar)o[x.id].u.map.value=t("deep/"+x.id)}},u=i(Math.cos(27.12825*Fi)*Math.cos(192.85948*Fi),Math.cos(27.12825*Fi)*Math.sin(192.85948*Fi),Math.sin(27.12825*Fi)).normalize(),d=o.centre.dir.clone().addScaledVector(u,-o.centre.dir.dot(u)).normalize(),m=n().crossVectors(d,u).normalize(),S=new $t(c,new bt({transparent:!0,depthTest:!1,depthWrite:!1,side:qt,blending:oi,uniforms:{fade:{value:0}},vertexShader:"varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 q; uniform float fade; void main(){ float r=length(q); if(r>1.) discard; float k=(.34*exp(-r*2.6)+.5*exp(-r*r*46.))*smoothstep(1.,.55,r); vec3 c=mix(vec3(.62,.68,1.),vec3(1.,.8,.58),exp(-r*4.)); gl_FragColor=vec4(c*k*fade,1.); }"}));S.quaternion.setFromRotationMatrix(new mt().makeBasis(m,d,u)),S.frustumCulled=!1,S.renderOrder=-4,e.add(S);let A=Object.fromEntries(ml.map(x=>{let P=Ar.filter(E=>E.zone===x.id),M=new Float32Array(P.length*6);P.forEach((E,g)=>o[E.id].pos.toArray(M,g*6+3));let C=new Ss(new wt().setAttribute("position",new Et(M,3)),new ll({color:"#b9b0e0",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:oi}));return C.frustumCulled=!1,C.renderOrder=-1,e.add(C),[x.id,C]})),_=[{key:"g1",name:"You are here",tag:1,go:"map",on:"galaxy",pos:n()},{key:"g2",name:"Milky Way",tag:1,go:"galaxy",on:"deep",pos:o.centre.pos.clone()}],f=n();return{items:o,LY:r,north:u,centre:d,right:m,marks:_,wake:p,draw(x,P,M,C,E,g,T){let R=M/r,G=gi(2500,9e3,R)*(1-gi(15e4,9e5,R)),I=gi(6e5,4e6,R);for(let V of Ar){let X=o[V.id],k=X.mesh;f.copy(X.pos).sub(P);let oe=x.position.distanceTo(f),K=oe*T*2/g,$=V.zone==="deep"?27:19,de=X.half[1]/K,fe=X.half[0]/K,ee=Math.max(de,fe),ne=Math.max(V.zone==="galaxy"?G:I,gi($*.5,$*1.5,ee)*gi(1,6,R));if(V.zone==="deep"&&R<1e5&&(ne=0),C===V.id&&(ne=Math.max(ne,V.zone==="deep"?gi(1e4,1e5,R):1-gi(15e4,9e5,R),E?0:1)),X.u.map.value||(ne=0),X.shown=E?X.shown+(ne-X.shown)*.14:ne,k.visible=X.shown>.01,X.px=Math.max($,ee),!k.visible)continue;let se=Math.max(1,$/ee);k.position.copy(f),k.quaternion.copy(x.quaternion),k.scale.set(X.half[0]*se,X.half[1]*se,1),X.u.fade.value=X.shown}f.copy(o.centre.pos).sub(P);let F=52e3*r,Q=F/x.position.distanceTo(f)/T*g/2,N=Math.max(1,34/Q);S.position.copy(f),S.scale.set(F*N,F*N,1),S.material.uniforms.fade.value=gi(1500,15e3,R)*(1+1.3*gi(15e4,2e6,R)),S.visible=S.material.uniforms.fade.value>.01;for(let[V,X]of Object.entries(A))X.material.opacity=(V==="galaxy"?G:I)*.16,X.visible=X.material.opacity>.01,X.position.copy(P).negate();for(let V of _)V.show=!E&&C===V.on;return{sun:1-gi(6e4,4e5,R),sky:1-gi(.1,.6,R/(P.length()/r+3)),belt:1-gi(300,3e3,R*63241)}},goal(x,P,M,C,E){let g=P-C.left,T=M-C.bottom-56,R=(F,Q)=>F*M/2/E/Q;if(x==="galaxy"){let F=48*Fi;return{up:u.clone(),focus:d.clone().multiplyScalar(7400*r).addScaledVector(m,1500*r),dir:d.clone().multiplyScalar(-Math.cos(F)).addScaledVector(u,Math.sin(F)).normalize(),dist:Math.max(R(17500*Math.sin(F)*r,T*.35),R(9e3*r,g*.4))}}if(x==="deep"){let F=o.field.dir,Q=o.m83.pos,N=Q.clone().addScaledVector(F,-Q.dot(F)).normalize(),V=n().crossVectors(F,N).normalize(),X=F.clone().addScaledVector(V,-Math.tan(Math.min(5,4.2*g/390)*Fi)).addScaledVector(N,-Math.tan(1.5*Fi)).normalize();return{up:N,focus:Q.clone().multiplyScalar(.36),dir:X.negate(),dist:R(Q.length()*.56,T*.36)}}let G=o[x];return{up:i(0,0,1),focus:G.pos.clone(),dir:G.dir.clone().negate(),dist:Math.max(R(G.half[0],g*.56),R(G.half[1],T*.54))}}}}var La={ceres:[[-18476.5,.0795512,2.5463113,10.5949,81.3848,69.8769,-18542.904],[-17776.5,.0787071,2.549067,10.5926,81.3678,69.893,-18543.448],[-17076.5,.0758787,2.5577065,10.6078,81.1964,70.975,-16856.27],[-16376.5,.075848,2.5579634,10.6076,81.1983,71.4631,-16854.277],[-15676.5,.0759103,2.5576708,10.6066,81.1807,71.8035,-15170.57],[-14976.5,.0762415,2.5571425,10.6082,81.1697,72.2004,-15169.016],[-14276.5,.0780999,2.5500513,10.6123,81.1535,71.7985,-13489.262],[-13576.5,.0783698,2.5504339,10.6103,81.1515,71.3862,-13491.096],[-12876.5,.0786599,2.548933,10.6121,81.1383,71.0288,-13492.441],[-12176.5,.0790889,2.5476515,10.6117,81.1383,70.7002,-11813.58],[-11476.5,.0785861,2.5488335,10.6047,81.0839,69.7814,-11817.455],[-10776.5,.0780641,2.5513425,10.6035,81.073,69.8814,-10136.037],[-10076.5,.0775218,2.5521548,10.6045,81.0691,69.9372,-10135.656],[-9376.5,.0765366,2.5580205,10.5941,81.0309,70.861,-10132.65],[-8676.5,.0763724,2.5551463,10.5995,80.7871,73.1753,-8439.022],[-7976.5,.0767759,2.5551816,10.5992,80.7844,73.4457,-8437.919],[-7276.5,.0771316,2.5535176,10.5984,80.769,73.7543,-6754.851],[-6576.5,.0779421,2.5525484,10.5994,80.7378,73.939,-6754.275],[-5876.5,.0785749,2.5484534,10.607,80.7165,73.0798,-5077.51],[-5176.5,.078394,2.5503803,10.6053,80.716,72.6652,-5079.032],[-4476.5,.0783834,2.5490849,10.6071,80.7033,72.2438,-5080.697],[-3776.5,.078036,2.5521478,10.6075,80.7018,71.3803,-3404.159],[-3076.5,.0767079,2.554432,10.6015,80.6788,70.9191,-3405.951],[-2376.5,.0763426,2.5566771,10.5992,80.6636,71.2602,-1722.732],[-1676.5,.0759902,2.5566083,10.6008,80.659,71.4865,-1721.756],[-976.5,.0763939,2.5587774,10.5856,80.6125,72.9545,-1715.478],[-276.5,.0781027,2.5497048,10.5839,80.4983,73.9441,-28.723],[423.5,.0787268,2.5493692,10.5839,80.4898,73.9708,-28.59],[1123.5,.0793402,2.5463145,10.5837,80.4814,74.0852,1652.715],[1823.5,.0800967,2.5458054,10.5822,80.4288,73.7802,1651.24],[2523.5,.0798509,2.5448547,10.5867,80.4082,73.1829,3328.577],[3223.5,.0794832,2.5468837,10.5858,80.4053,72.9085,3327.718],[3923.5,.0791035,2.5465383,10.5869,80.3934,72.5539,3326.178],[4623.5,.0770393,2.5567698,10.5925,80.3315,71.8752,5004.35],[5323.5,.0758088,2.5573742,10.5938,80.3286,72.4273,5006.74],[6023.5,.0757084,2.5585883,10.5916,80.3154,72.7986,6690.484],[6723.5,.075539,2.5580379,10.5935,80.3101,73.1452,6691.904],[7423.5,.0774325,2.5536421,10.589,80.2903,73.7416,6695.418],[8123.5,.0785331,2.5489318,10.5875,80.2685,73.6134,8375.705],[8823.5,.0790091,2.5485106,10.5875,80.2535,73.3755,8374.753],[9523.5,.0796168,2.5453569,10.588,80.2489,73.3069,10054.941],[10223.5,.0799515,2.5456401,10.5826,80.1881,72.5428,10051.59],[10923.5,.0794292,2.546571,10.5839,80.1746,72.296,11730.738],[11623.5,.0788927,2.548587,10.584,80.1685,72.1793,11730.591],[12323.5,.078294,2.5497027,10.5831,80.1627,72.2137,11730.523],[13023.5,.0757086,2.5595347,10.5923,79.9448,73.5974,13419.057],[13723.5,.0754876,2.5585826,10.5953,79.9433,74.3624,13422.15],[14423.5,.0756243,2.558684,10.5933,79.9297,74.7407,15106.053],[15123.5,.075796,2.557445,10.595,79.9215,75.1203,15107.487],[15823.5,.0775288,2.5520609,10.6012,79.8954,74.6771,15106.333],[16523.5,.0777463,2.5518932,10.6,79.8966,74.2427,16784.91],[17223.5,.0779403,2.5513388,10.6003,79.8797,73.8812,16783.453],[17923.5,.0783884,2.5490759,10.6011,79.8831,73.5067,18462.108],[18623.5,.0777638,2.551642,10.5924,79.8379,72.4203,18457.682],[19323.5,.0772351,2.5536315,10.5911,79.8274,72.5617,20139.424],[20023.5,.0768084,2.5546692,10.5922,79.8171,72.6802,20140.158],[20723.5,.0762842,2.5573559,10.5882,79.8131,73.2591,20142.26],[21423.5,.0764111,2.555442,10.5817,79.5472,75.8122,21836.488],[22123.5,.0768783,2.5545291,10.583,79.5437,76.1991,21837.977],[22823.5,.077342,2.5529875,10.5819,79.5338,76.4105,23520.492],[23523.5,.0778526,2.5516336,10.5819,79.5195,76.5767,23520.942],[24223.5,.0786335,2.5481979,10.5896,79.4732,75.7894,23517.842],[24923.5,.0783802,2.5500968,10.5887,79.4744,75.4352,25196.488],[25623.5,.0782386,2.5496507,10.5892,79.4571,75.0223,25194.799],[26323.5,.0778583,2.5514598,10.5904,79.452,74.4433,26872.317],[27023.5,.0761301,2.5560856,10.5861,79.4324,73.7213,26869.815],[27723.5,.0758794,2.5578797,10.5839,79.4256,74.0534,28552.97],[28423.5,.0755572,2.55812,10.5855,79.4147,74.3098,28554.175],[29123.5,.0758056,2.5602625,10.5798,79.4123,75.3724,28558.547],[29823.5,.0780438,2.5497617,10.5696,79.2894,76.328,30245.133],[30523.5,.0786488,2.5494612,10.5691,79.2796,76.2664,30244.811],[31223.5,.0791991,2.5469816,10.5691,79.2723,76.2801,31925.736],[31923.5,.0799465,2.5460234,10.5668,79.248,76.1632,31924.983],[32623.5,.0798407,2.5446161,10.5715,79.1949,75.4441,31921.864],[33323.5,.0793304,2.5473502,10.5712,79.1928,75.193,33600.942],[34023.5,.0788706,2.5473344,10.5713,79.1821,74.9491,33599.923],[34723.5,.0771075,2.5560821,10.5727,79.1167,74.6444,35279.638],[35423.5,.0752953,2.5585486,10.5812,79.0874,75.2113,35282.463],[36123.5,.0752703,2.5598718,10.5788,79.0815,75.6318,35284.131],[36823.5,.0751699,2.5591185,10.5807,79.0681,76.0348,36968.117]],vesta:[[-18476.5,.0897951,2.1493424,7.1351,104.3899,149.5907,-18487.183],[-17776.5,.0904233,2.147148,7.1332,104.3711,149.0497,-17164.092],[-17076.5,.0901334,2.1484237,7.1327,104.3593,148.7595,-17164.917],[-16376.5,.0892785,2.1513047,7.1326,104.3604,148.6906,-15839.626],[-15676.5,.0888272,2.1517095,7.1301,104.3441,149.1462,-15837.976],[-14976.5,.0891863,2.1506374,7.1306,104.3323,149.2989,-14511.92],[-14276.5,.0894999,2.1499659,7.132,104.3258,148.8943,-14513.245],[-13576.5,.0889858,2.1516,7.1311,104.3263,148.7469,-13188.397],[-12876.5,.088549,2.1521309,7.1313,104.3151,148.7584,-13188.379],[-12176.5,.0881964,2.1532955,7.1356,104.282,149.8937,-11858.167],[-11476.5,.0885411,2.1527786,7.135,104.2777,149.9754,-11857.915],[-10776.5,.0889463,2.1516298,7.1354,104.2662,149.8051,-10532.989],[-10076.5,.0885158,2.1524486,7.1374,104.2433,149.5379,-10533.922],[-9376.5,.0881211,2.1536265,7.137,104.2391,149.7616,-9207.304],[-8676.5,.0884258,2.1541031,7.1368,104.1666,150.5193,-9204.932],[-7976.5,.0895371,2.1499212,7.1416,104.1375,150.709,-7878.227],[-7276.5,.0898389,2.148934,7.1415,104.1325,150.4944,-7878.823],[-6576.5,.0892973,2.1505513,7.1405,104.0928,150.144,-6554.858],[-5876.5,.0890965,2.1514361,7.1409,104.0847,150.3867,-5228.342],[-5176.5,.0891805,2.1507327,7.1411,104.0835,150.6581,-5227.497],[-4476.5,.0905558,2.1468233,7.139,104.0214,150.4736,-3903.003],[-3776.5,.0906286,2.1473575,7.1389,104.0144,150.188,-3903.92],[-3076.5,.0902072,2.1484389,7.1382,104.0159,149.8902,-2579.828],[-2376.5,.0894843,2.1500313,7.1352,103.9823,150.0767,-2579.075],[-1676.5,.0897153,2.1493539,7.1359,103.9719,150.2926,-1252.838],[-976.5,.0903145,2.1481718,7.1351,103.9677,150.063,-1253.546],[-276.5,.0901147,2.1485838,7.134,103.9595,149.6717,70.13],[423.5,.0897646,2.1488502,7.1346,103.9513,149.4563,69.449],[1123.5,.0886163,2.1524565,7.1334,103.9398,150.064,1397.435],[1823.5,.0888374,2.1519718,7.1327,103.9321,150.2713,1398.082],[2523.5,.0892144,2.1507018,7.1335,103.9241,150.2966,2723.677],[3223.5,.0890845,2.1508598,7.1352,103.9146,149.8504,2722.203],[3923.5,.0885531,2.1525943,7.1341,103.9074,149.8582,4047.808],[4623.5,.087985,2.1552357,7.1356,103.8683,150.481,4049.495],[5323.5,.0886456,2.1522074,7.1405,103.8512,151.2103,5378.701],[6023.5,.0890395,2.1511489,7.1403,103.8428,151.1145,5378.529],[6723.5,.0889643,2.1517253,7.1413,103.8121,150.7346,6702.608],[7423.5,.0885246,2.1529137,7.1419,103.8091,150.8635,8028.812],[8123.5,.0882752,2.152951,7.1416,103.804,151.1216,8029.71],[8823.5,.0898586,2.1488776,7.1438,103.7048,151.6868,9357.349],[9523.5,.0901803,2.1485684,7.144,103.7022,151.522,9356.741],[10223.5,.0902216,2.1481948,7.1435,103.6969,151.2336,10680.883],[10923.5,.0895106,2.1498836,7.1423,103.6568,151.1396,10680.623],[11623.5,.0895487,2.1499528,7.1429,103.6482,151.4588,12007.364],[12323.5,.0903225,2.1487417,7.14,103.631,151.5683,12007.728],[13023.5,.0907026,2.1468852,7.1397,103.6027,151.0779,13331.064],[13723.5,.0906264,2.1468016,7.1402,103.5966,150.7849,13330.162],[14423.5,.0895371,2.1503042,7.1363,103.5775,150.7618,14655.459],[15123.5,.0895174,2.1502519,7.1359,103.5621,151.065,14656.396],[15823.5,.0898682,2.148894,7.137,103.5582,151.2223,15982.395],[16523.5,.090162,2.147911,7.1369,103.5519,150.6669,15980.651],[17223.5,.0897183,2.149706,7.1358,103.5434,150.5045,17305.241],[17923.5,.0889585,2.1520418,7.1369,103.5347,150.6373,17305.299],[18623.5,.0885229,2.1523767,7.137,103.527,151.3961,18634.358],[19323.5,.0889616,2.1514363,7.1367,103.5164,151.4218,19960.105],[20023.5,.0892228,2.1511962,7.1385,103.4991,151.101,19958.938],[20723.5,.0887099,2.1523275,7.1388,103.4992,151.0462,21284.36],[21423.5,.088248,2.1529452,7.1385,103.4895,151.1336,21284.722],[22123.5,.0888489,2.1519306,7.1447,103.4147,152.3122,22615.114],[22823.5,.0893422,2.1508539,7.1447,103.4154,152.3715,22615.181],[23523.5,.0895736,2.1498142,7.1448,103.408,152.1723,23939.887],[24223.5,.0890664,2.1510231,7.1455,103.3727,151.8981,23938.985],[24923.5,.0888565,2.152013,7.1455,103.3678,152.1429,25265.645],[25623.5,.0893063,2.1517949,7.1426,103.3331,152.663,25267.25],[26323.5,.0905491,2.1472157,7.1456,103.2724,152.4943,26592.167],[27023.5,.0906794,2.1468607,7.1458,103.268,152.2137,26591.315],[27723.5,.0900628,2.1490943,7.1428,103.2392,151.9165,27915.47],[28423.5,.0898,2.1495963,7.1432,103.2218,152.1846,27916.251],[29123.5,.0899321,2.1485757,7.144,103.2197,152.4568,29242.745],[29823.5,.0908931,2.1460116,7.1415,103.1923,151.9872,29241.409],[30523.5,.0907169,2.1472033,7.1408,103.183,151.688,30565.19],[31223.5,.090296,2.1479951,7.1413,103.1821,151.5232,30564.45],[31923.5,.0893107,2.150359,7.1378,103.1612,151.8731,31891.353],[32623.5,.0896486,2.149711,7.138,103.1485,152.0566,33217.548],[33323.5,.0902072,2.1489131,7.1392,103.1443,151.8917,33216.927],[34023.5,.0897034,2.1496437,7.1386,103.1455,151.5517,34541.036],[34723.5,.0892322,2.1503943,7.1386,103.134,151.4668,34540.843],[35423.5,.0885048,2.1533376,7.1413,103.1118,152.3162,35870.121],[36123.5,.0888334,2.1520936,7.1407,103.109,152.6452,35871.074],[36823.5,.0892601,2.1505105,7.1413,103.0987,152.5955,37196.425]],psyche:[[-18476.5,.1365662,2.5256856,3.0782,151.0927,224.9817,-18147.123],[-17776.5,.1353444,2.5264435,3.0809,151.0822,225.2612,-18145.983],[-17076.5,.1348886,2.5296318,3.0803,151.0737,225.5584,-16318.76],[-16376.5,.1344305,2.5300355,3.0809,151.0587,225.689,-16318.104],[-15676.5,.1339878,2.5336568,3.0814,151.0555,226.1781,-16316.441],[-14976.5,.1346523,2.5296733,3.0788,150.955,227.6551,-14480.703],[-14276.5,.1351103,2.5284295,3.0789,150.941,227.8683,-14480.013],[-13576.5,.1356662,2.5266127,3.0797,150.9364,227.9383,-14479.249],[-12876.5,.1360303,2.5238158,3.0799,150.931,228.2117,-12652.951],[-12176.5,.1378211,2.5206624,3.0831,150.8239,228.2196,-12652.92],[-11476.5,.1390464,2.5136532,3.086,150.8258,227.7735,-10831.697],[-10776.5,.1392765,2.5141962,3.0857,150.8243,227.5809,-10832.478],[-10076.5,.1394823,2.5122999,3.0864,150.8157,227.3467,-10833.269],[-9376.5,.1397715,2.5122074,3.0867,150.8126,227.0668,-9012.763],[-8676.5,.1390553,2.5136841,3.087,150.7961,226.3026,-9015.735],[-7976.5,.1384647,2.516458,3.0865,150.7887,226.338,-7192.862],[-7276.5,.1380173,2.5186356,3.0869,150.7756,226.199,-7193.155],[-6576.5,.1375164,2.5192719,3.0869,150.7763,226.131,-7193.558],[-5876.5,.1346839,2.5324185,3.085,150.6003,226.4163,-5366.472],[-5176.5,.1337592,2.5317741,3.0886,150.5336,227.0513,-5364.01],[-4476.5,.1338245,2.5330978,3.0885,150.5288,227.3302,-5362.881],[-3776.5,.1335285,2.533159,3.0888,150.5078,227.5687,-3534.998],[-3076.5,.1335949,2.5345146,3.0899,150.4918,228.0419,-3533.214],[-2376.5,.1361675,2.5245832,3.0926,150.4816,228.9144,-1701.018],[-1676.5,.1367948,2.5225443,3.0925,150.4721,229.0062,-1700.991],[-976.5,.1372707,2.5211217,3.0932,150.4614,228.9643,-1700.949],[-276.5,.1379848,2.5171312,3.0935,150.4661,229.1173,123.648],[423.5,.1393998,2.5153228,3.0931,150.3813,228.8376,122.3],[1123.5,.1396397,2.5115244,3.0954,150.3556,228.2616,1941.726],[1823.5,.1395245,2.5131813,3.0954,150.3522,228.0301,1940.894],[2523.5,.1395036,2.5123029,3.0957,150.3441,227.8426,1940.19],[3223.5,.13929,2.5138739,3.0959,150.3284,227.5293,3760.685],[3923.5,.1376354,2.518603,3.0994,150.298,226.8894,3758.481],[4623.5,.1370531,2.5215442,3.0988,150.2971,227.0908,3758.887],[5323.5,.13644,2.5242022,3.0988,150.2747,227.1202,5583.97],[6023.5,.1359637,2.5246329,3.0991,150.2761,227.1298,5583.974],[6723.5,.1337252,2.5361649,3.0946,150.1521,228.0587,7416.247],[7423.5,.1335033,2.5324927,3.0966,150.0411,229.0238,7419.755],[8123.5,.1339514,2.5327509,3.0969,150.0323,229.2304,7420.649],[8823.5,.1341881,2.5309098,3.0969,150.0215,229.4927,9248.446],[9523.5,.1345222,2.5307478,3.0975,150.0005,229.8365,9249.715],[10223.5,.1374518,2.5199311,3.1045,149.9686,229.9397,11076.312],[10923.5,.138117,2.5176981,3.1044,149.9686,229.9025,11075.648],[11623.5,.1385005,2.5166312,3.1047,149.9546,229.7489,11075.113],[12323.5,.1391785,2.5130592,3.1053,149.9623,229.6738,12897.461],[13023.5,.1400772,2.5131504,3.1039,149.9301,229.1715,12895.32],[13723.5,.1395556,2.5118852,3.1047,149.8959,228.7297,12893.316],[14423.5,.1391629,2.5145568,3.1047,149.8852,228.5299,14714.648],[15123.5,.1389033,2.5143645,3.1048,149.8827,228.3467,14713.942],[15823.5,.1379872,2.5186982,3.1041,149.8581,228.1993,16536.147],[16523.5,.1354454,2.5260746,3.1096,149.7385,228.0673,16536.305],[17223.5,.135222,2.5277928,3.1094,149.7391,228.3351,16537.241],[17923.5,.1346973,2.5301142,3.1091,149.7168,228.4881,18363.99],[18623.5,.1341995,2.5304163,3.1097,149.715,228.5947,18364.436],[19323.5,.1337057,2.5363063,3.1078,149.6779,229.7978,20199.514],[20023.5,.1348253,2.528333,3.1074,149.5918,230.7212,20202.327],[20723.5,.1353244,2.5280644,3.1076,149.5802,230.7768,20202.573],[21423.5,.1358884,2.5252347,3.1079,149.5804,230.9385,22029.035],[22123.5,.1364491,2.5237416,3.1078,149.5655,231.2007,22029.899],[22823.5,.1387229,2.5151876,3.1141,149.4727,230.7502,22028.888],[23523.5,.1390892,2.5140934,3.1142,149.4753,230.5484,23850.295],[24223.5,.139238,2.5139967,3.1141,149.4667,230.3826,23849.648],[24923.5,.1397139,2.5111781,3.115,149.4696,230.1934,25670.817],[25623.5,.1400143,2.5137462,3.1154,149.4624,229.4759,25667.971],[26323.5,.138879,2.514329,3.115,149.4463,229.1984,25666.639],[27023.5,.1381188,2.5182565,3.1146,149.4277,229.1721,27489.674],[27723.5,.1377462,2.5187416,3.1149,149.4254,229.0646,27489.308],[28423.5,.1366953,2.5234481,3.1137,149.4098,229.1287,29313.872],[29123.5,.133793,2.532082,3.1169,149.1802,229.7827,29317.875],[29823.5,.1337902,2.5326105,3.1173,149.1778,230.0828,29319.043],[30523.5,.1336824,2.5334749,3.117,149.1669,230.3389,31147.052],[31223.5,.1333108,2.5330525,3.1177,149.1588,230.5355,31147.845],[31923.5,.1343544,2.5337981,3.1206,149.144,231.4657,31152.369],[32623.5,.1364339,2.5228649,3.1204,149.1208,231.9411,32981.755],[33323.5,.1369613,2.5225035,3.1203,149.1097,231.9066,32981.582],[34023.5,.1376407,2.5191392,3.1211,149.1107,231.8542,34805.772],[34723.5,.1382819,2.5170369,3.121,149.1087,231.9622,34805.886],[35423.5,.1395207,2.5123981,3.1232,149.0016,231.3165,34803.313],[36123.5,.1395671,2.5122078,3.1236,149.0017,231.0912,36624.09],[36823.5,.1395597,2.5129722,3.1235,148.998,230.8758,36623.292]],bennu:[[-18476.5,.2061234,.8990813,5.9896,2.7843,64.7618,-18553.215],[-18126.5,.2060226,.899164,5.9898,2.7799,64.7557,-18113.019],[-17776.5,.2060829,.8991184,5.9898,2.7791,64.74,-17672.833],[-17426.5,.2061026,.8991262,5.9895,2.7781,64.7462,-17232.585],[-17076.5,.2060881,.8990873,5.9894,2.7747,64.7578,-17232.59],[-16726.5,.2061409,.8990313,5.9891,2.7646,64.7637,-16792.413],[-16376.5,.2060724,.8990897,5.989,2.7608,64.7856,-16352.19],[-16026.5,.2060726,.8991021,5.9892,2.7576,64.7727,-15912.021],[-15676.5,.2061119,.899048,5.9892,2.7564,64.7736,-15471.832],[-15326.5,.2060994,.8991206,5.9889,2.7559,64.7796,-15471.826],[-14976.5,.2060877,.8989265,5.9892,2.7484,64.8078,-15031.601],[-14626.5,.2060968,.8989005,5.9885,2.7381,64.8285,-14591.522],[-14276.5,.2060165,.8990197,5.9884,2.7295,64.8449,-14151.433],[-13926.5,.2060288,.8989399,5.9884,2.7248,64.85,-13711.399],[-13576.5,.205978,.8989974,5.9887,2.7159,64.8624,-13711.381],[-13226.5,.2059611,.8990252,5.9886,2.7155,64.8427,-13271.37],[-12876.5,.2059822,.8985895,5.9918,2.6996,64.9845,-12831.225],[-12526.5,.2057141,.8986061,5.9906,2.6847,64.9989,-12391.702],[-12176.5,.205727,.8985844,5.9906,2.6811,64.9989,-12391.713],[-11826.5,.2057483,.8985483,5.9908,2.6774,65.0009,-11952.181],[-11476.5,.2057494,.8986019,5.9906,2.6753,64.9992,-11512.671],[-11126.5,.2058102,.898556,5.9905,2.6749,64.9855,-11073.127],[-10776.5,.2059312,.8984362,5.9897,2.6668,65.0238,-10633.498],[-10426.5,.206717,.899838,5.9821,2.5559,64.3946,-10634.114],[-10076.5,.2066952,.8997793,5.982,2.5449,64.4242,-10192.832],[-9726.5,.2066174,.8998581,5.982,2.5359,64.4553,-9751.588],[-9376.5,.2065253,.8999481,5.9822,2.5317,64.4358,-9310.438],[-9026.5,.2065535,.899876,5.9822,2.5294,64.4423,-8869.268],[-8676.5,.2065054,.8999765,5.9819,2.5288,64.4349,-8869.271],[-8326.5,.2065283,.8999235,5.9885,2.3878,64.4566,-8428.203],[-7976.5,.2064729,.9000164,5.9881,2.3824,64.4838,-7986.994],[-7626.5,.20642,.9000339,5.9881,2.3767,64.4843,-7545.823],[-7276.5,.206449,.8999871,5.9883,2.3752,64.473,-7104.682],[-6926.5,.2064649,.9000136,5.9882,2.3744,64.4739,-7104.671],[-6576.5,.2064777,.900004,5.9881,2.374,64.4676,-6663.502],[-6226.5,.2066049,.8999124,5.9875,2.3632,64.4628,-6222.332],[-5876.5,.2066392,.9000242,5.9875,2.3454,64.5476,-5780.908],[-5526.5,.2065933,.9001002,5.9874,2.3415,64.5422,-5339.572],[-5176.5,.2065974,.9000598,5.9877,2.3357,64.5589,-5339.554],[-4826.5,.2065398,.9001607,5.9877,2.3335,64.5515,-4898.228],[-4476.5,.2065903,.9000883,5.9876,2.3322,64.549,-4456.874],[-4126.5,.2066,.9000521,5.9872,2.3241,64.562,-4015.54],[-3776.5,.2065774,.9001634,5.9868,2.3194,64.5734,-3574.154],[-3426.5,.2065948,.9000691,5.9871,2.3145,64.5805,-3574.153],[-3076.5,.2065374,.9001492,5.9871,2.3108,64.5914,-3132.797],[-2726.5,.2065104,.9002065,5.9872,2.3084,64.5737,-2691.467],[-2376.5,.206582,.9001301,5.987,2.307,64.5752,-2250.097],[-2026.5,.2065075,.9000637,5.9867,2.2988,64.6034,-1808.823],[-1676.5,.2065407,.9000098,5.9866,2.295,64.6015,-1808.84],[-1326.5,.2065409,.8999949,5.9864,2.285,64.6387,-1367.548],[-976.5,.2064488,.9000976,5.9866,2.2783,64.6412,-926.317],[-626.5,.2064712,.9000858,5.9866,2.277,64.6264,-485.099],[-276.5,.2064916,.9000874,5.9865,2.276,64.6268,-485.089],[73.5,.2046238,.8978704,6.0258,2.1771,65.6626,-43.114],[423.5,.2046984,.8978174,6.0249,2.1687,65.6729,394.962],[773.5,.2046446,.8978464,6.0249,2.1639,65.6939,833.082],[1123.5,.2046581,.8978615,6.0245,2.1545,65.7096,1271.188],[1473.5,.20465,.8978185,6.0245,2.1473,65.7296,1271.205],[1823.5,.2045681,.8979442,6.0244,2.1453,65.7357,1709.285],[2173.5,.203876,.8968201,6.0356,2.0918,66.1969,2147.666],[2523.5,.2038419,.8967534,6.0351,2.0815,66.1944,2584.284],[2873.5,.2037902,.8968144,6.0348,2.0738,66.2141,3020.932],[3223.5,.2038008,.8967629,6.0349,2.0701,66.2124,3020.924],[3573.5,.2037624,.8968288,6.035,2.0613,66.2347,3457.551],[3923.5,.2037246,.8968742,6.035,2.0606,66.2125,3894.133],[4273.5,.2038359,.8966623,6.0356,2.0551,66.2512,4330.782],[4623.5,.2037055,.8966353,6.035,2.0451,66.2681,4767.216],[4973.5,.2036941,.8966769,6.0348,2.0414,66.2766,4767.21],[5323.5,.2037081,.8966035,6.035,2.0364,66.2862,5203.665],[5673.5,.2036458,.8966764,6.035,2.0336,66.291,5640.079],[6023.5,.2036678,.8966805,6.035,2.0325,66.275,6076.477],[6373.5,.2037287,.8966099,6.0348,2.0306,66.2838,6512.916],[6723.5,.2036741,.8965806,6.0344,2.0238,66.3045,6512.924],[7073.5,.2037159,.896538,6.0343,2.0168,66.3043,6949.268],[7423.5,.2036941,.8965788,6.0341,2.0077,66.3409,7385.683],[7773.5,.2036124,.8966625,6.0343,2.0022,66.3366,7822.04],[8123.5,.203667,.8966066,6.0343,1.9994,66.3263,8258.397],[8473.5,.2037261,.8965967,6.0339,1.997,66.3373,8258.415],[8823.5,.2037293,.8965761,6.0333,1.9881,66.3695,8694.84],[9173.5,.203766,.8965351,6.0329,1.9734,66.3835,9131.234],[9523.5,.2036948,.896627,6.0329,1.9687,66.4123,9567.678],[9873.5,.2036498,.8966383,6.033,1.9649,66.403,10004.045],[10223.5,.2036751,.8965741,6.0331,1.964,66.3952,10440.403],[10573.5,.2036536,.8966699,6.0329,1.9635,66.3946,10440.407],[10923.5,.2037097,.8965712,6.0327,1.9613,66.3885,10876.793],[11273.5,.203775,.8965256,6.0321,1.9491,66.4022,11313.18],[11623.5,.2037686,.8967196,6.032,1.933,66.4629,11749.761],[11973.5,.2037669,.8966956,6.0322,1.9304,66.459,12186.268],[12323.5,.2037283,.8967378,6.0324,1.9254,66.4729,12186.291],[12673.5,.203697,.8967724,6.0324,1.9243,66.4554,12622.786],[13023.5,.2037838,.8966938,6.0321,1.9218,66.4649,13059.329],[13373.5,.2037802,.8967034,6.0319,1.9101,66.4779,13495.859],[13723.5,.203896,.8971011,6.0361,1.8423,66.623,13932.819],[14073.5,.2039095,.8970224,6.0364,1.8384,66.6254,13932.82],[14423.5,.2038527,.8970917,6.0365,1.8364,66.6278,14369.704],[14773.5,.2038907,.8970657,6.0365,1.8358,66.6056,14806.558],[15123.5,.2039522,.8969951,6.0362,1.8338,66.6151,15243.463],[15473.5,.2039611,.897024,6.0356,1.8295,66.6285,15680.396],[15823.5,.203949,.8970122,6.0426,1.6947,66.6405,15680.261],[16173.5,.2039562,.8970672,6.042,1.6816,66.693,16117.222],[16523.5,.2038541,.8971519,6.0422,1.6767,66.6914,16554.155],[16873.5,.2038738,.897108,6.0421,1.6684,66.7051,16991.063],[17223.5,.2038342,.8971308,6.0418,1.665,66.7169,17427.977],[17573.5,.2038074,.8971744,6.0415,1.6627,66.7155,17427.967],[17923.5,.2039877,.8971722,6.0397,1.5838,66.6636,17864.755],[18273.5,.2037986,.8972469,6.0403,1.5739,66.6441,18301.678],[18623.5,.2037938,.8972474,6.0405,1.5713,66.6312,18738.608],[18973.5,.2038428,.8971604,6.0405,1.5707,66.6246,19175.534],[19323.5,.2038341,.8972375,6.0403,1.57,66.6297,19175.542],[19673.5,.2038909,.8971546,6.0401,1.5674,66.6225,19612.491],[20023.5,.2045916,.8977557,6.0337,1.4985,66.3197,20049.161],[20373.5,.2042862,.8978497,6.0321,1.4632,66.3182,20486.919],[20723.5,.2042927,.8978193,6.0323,1.4612,66.3159,20924.682],[21073.5,.2042498,.8978511,6.0325,1.4575,66.3252,20924.7],[21423.5,.2042219,.8978772,6.0324,1.4561,66.3066,21362.439],[21773.5,.2043024,.8978255,6.0321,1.4537,66.3156,21800.224],[22123.5,.204301,.8978109,6.032,1.4444,66.3426,22238.028],[22473.5,.198738,.8927065,6.2039,1.2733,69.0972,22669.606],[22823.5,.198768,.8926474,6.2041,1.2697,69.0964,22669.604],[23173.5,.1987522,.892707,6.2041,1.2679,69.1026,23099.133],[23523.5,.1987923,.8926342,6.2036,1.2637,69.0991,23528.653],[23873.5,.1988767,.8925754,6.2033,1.2584,69.1175,23958.219],[24223.5,.1988306,.8926105,6.2028,1.2503,69.1495,24387.793],[24573.5,.1987992,.8926343,6.2027,1.2475,69.1485,24387.779],[24923.5,.1988246,.8929066,6.2163,1.0916,69.312,24817.304],[25273.5,.1986934,.8930736,6.2162,1.0871,69.317,25247.06],[25623.5,.1987291,.8930249,6.2162,1.0868,69.2966,25676.796],[25973.5,.1987899,.8929181,6.216,1.0839,69.3127,26106.559],[26323.5,.1987621,.8930012,6.2155,1.0806,69.3203,26536.329],[26673.5,.1987865,.892955,6.2155,1.0758,69.3262,26536.325],[27023.5,.1987344,.8929644,6.2157,1.0698,69.3574,26966.115],[27373.5,.1986947,.8930155,6.2156,1.0624,69.3291,27395.773],[27723.5,.1987524,.8930132,6.2156,1.0602,69.3314,27825.53],[28073.5,.1988165,.8929103,6.2153,1.058,69.3397,28255.298],[28423.5,.1988565,.89293,6.2147,1.0539,69.3519,28255.302],[28773.5,.1988513,.8928846,6.2144,1.0416,69.3873,28685.116],[29123.5,.1988064,.8929687,6.2143,1.0332,69.4211,29114.919],[29473.5,.1989295,.8927189,6.2218,.9979,69.4916,29544.68],[29823.5,.1971723,.8906663,6.2416,.9368,70.4615,29972.188],[30173.5,.1971606,.8907237,6.2414,.9362,70.4615,29972.195],[30523.5,.1971859,.8906751,6.2411,.9339,70.4623,30399.027],[30873.5,.1972236,.8906008,6.241,.9279,70.4748,30825.864],[31223.5,.1971677,.8906689,6.241,.9239,70.4943,31252.7],[31573.5,.1971398,.8907579,6.241,.9206,70.4819,31679.517],[31923.5,.1971668,.8906972,6.2411,.9196,70.4799,32106.344],[32273.5,.1974586,.8911177,6.2356,.8391,70.2044,32106.046],[32623.5,.1975053,.8911075,6.2351,.8354,70.1991,32533.393],[32973.5,.1975615,.8910017,6.2343,.8235,70.2449,32960.825],[33323.5,.1975087,.8910464,6.2343,.8122,70.289,33388.233],[33673.5,.197423,.8911466,6.2343,.8067,70.2819,33815.565],[34023.5,.1974361,.8911173,6.2345,.8048,70.2811,33815.569],[34373.5,.1973971,.8912149,6.2344,.8043,70.2797,34242.919],[34723.5,.197555,.8911886,6.2333,.735,70.2072,34670.158],[35073.5,.1974551,.8911699,6.2337,.7227,70.1905,35097.531],[35423.5,.1974147,.8912172,6.2336,.7174,70.2024,35524.946],[35773.5,.1973934,.8912176,6.2337,.7145,70.1988,35952.319],[36123.5,.1974153,.8911638,6.2339,.7124,70.1973,35952.325],[36473.5,.1973879,.891246,6.2338,.712,70.1902,36379.687],[36823.5,.1974709,.8911728,6.2335,.7104,70.1831,36807.075]],eris:[[-18476.5,.4362692,38.3223284,44.0393,35.9252,151.6249,-109734.141],[-17776.5,.4337829,38.5412486,43.8854,36.0907,151.316,-110206.56],[-17076.5,.4364734,38.2619295,43.869,36.1084,150.8921,-110336.286],[-16376.5,.4411351,37.8185311,44.0116,35.9613,150.868,-109958.72],[-15676.5,.4429766,37.6599838,44.1571,35.8146,151.2115,-109495.209],[-14976.5,.4407573,37.8870253,44.1851,35.7869,151.6116,-109320.764],[-14276.5,.4358437,38.3600938,44.0622,35.9053,151.765,-109601.39],[-13576.5,.4320047,38.7156565,43.8666,36.0915,151.4705,-110209.581],[-12876.5,.4334179,38.5646945,43.7902,36.1635,150.9697,-110569.126],[-12176.5,.4382878,38.0975232,43.9057,36.0576,150.8099,-110312.475],[-11476.5,.4414367,37.8049738,44.0691,35.9114,151.0527,-109803.345],[-10776.5,.4407664,37.8748357,44.1389,35.8504,151.4077,-109496.484],[-10076.5,.4370293,38.231215,44.0614,35.9164,151.5799,-109633.028],[-9376.5,.4333489,38.5781065,43.8885,36.0615,151.3592,-110178.248],[-8676.5,.4341825,38.4956994,43.8029,36.1325,150.9033,-110601.242],[-7976.5,.4391442,38.0263192,43.9208,36.0375,150.7448,93548.268],[-7276.5,.4430279,37.6605096,44.1151,35.885,151.0159,93342.472],[-6576.5,.4429583,37.6644096,44.2207,35.8043,151.4351,93812.822],[-5876.5,.4391984,38.0150573,44.1637,35.8465,151.6986,94589.239],[-5176.5,.4343685,38.4718746,43.9748,35.9845,151.5764,95083.442],[-4476.5,.4331065,38.5986077,43.8258,36.0919,151.1362,94777.558],[-3776.5,.4367388,38.262272,43.8796,36.0543,150.8845,94044.69],[-3076.5,.4406334,37.8928299,44.0486,35.9388,151.0573,93722.503],[-2376.5,.4412043,37.8284366,44.1566,35.8669,151.4095,94010.16],[-1676.5,.4381494,38.1055675,44.1133,35.8946,151.6368,94631.252],[-976.5,.4335037,38.5454831,43.9299,36.0107,151.5051,95091.127],[-276.5,.4316651,38.7388291,43.7573,36.1182,151.0281,94853.594],[423.5,.4352088,38.4247495,43.7898,36.0988,150.6887,94075.147],[1123.5,.4402334,37.9515171,43.9836,35.9849,150.8172,93564.326],[1823.5,.4424069,37.7281116,44.1506,35.8898,151.2031,93656.265],[2523.5,.4406863,37.8661911,44.1728,35.8773,151.5266,94173.909],[3223.5,.4364265,38.2585266,44.0325,35.9524,151.5331,94709.756],[3923.5,.4335356,38.5517771,43.8509,36.0477,151.1638,94731.62],[4623.5,.4356056,38.3868896,43.8398,36.0536,150.8272,94174.998],[5323.5,.4400466,37.9722007,44.0079,35.9708,150.9243,93715.646],[6023.5,.4422847,37.7359169,44.1711,35.8931,151.3007,93770.507],[6723.5,.4407503,37.8455933,44.1959,35.8815,151.6312,94241.731],[7423.5,.436313,38.247124,44.0494,35.9464,151.6512,94795.005],[8123.5,.4323469,38.6472856,43.8287,36.0418,151.2552,94941.194],[8823.5,.4330889,38.6282041,43.7526,36.074,150.7919,94472.922],[9523.5,.4373859,38.2445103,43.8869,36.02,150.7495,93927.541],[10223.5,.4405735,37.9226439,44.0643,35.9515,151.06,93796.536],[10923.5,.4404309,37.8955746,44.1339,35.9256,151.3949,94074.541],[11623.5,.4372629,38.1682406,44.0427,35.9577,151.4777,94507.293],[12323.5,.4336991,38.5261833,43.8557,36.0214,151.166,94684.314],[13023.5,.4340027,38.5576822,43.7765,36.0476,150.7277,94325.182],[13723.5,.4383014,38.1826447,43.9159,36.0043,150.689,93806.57],[14423.5,.4420967,37.7959649,44.1248,35.9427,151.0596,93641.748],[15123.5,.4425693,37.6906306,44.2301,35.9132,151.4945,93895.374],[15823.5,.439572,37.9231777,44.1593,35.9317,151.6859,94362.44],[16523.5,.4351811,38.3433222,43.9539,35.9828,151.4446,94683.371],[17223.5,.4336384,38.5577461,43.8044,36.0183,150.9448,94519.206],[17923.5,.436565,38.3367493,43.872,36.0036,150.7496,94073.425],[18623.5,.4401523,37.9836323,44.0506,35.967,151.0102,93853.301],[19323.5,.441093,37.8342419,44.1586,35.9465,151.4044,94000.981],[20023.5,.4387664,37.9972838,44.1078,35.9551,151.6021,94369.895],[20723.5,.4346633,38.3870274,43.9166,35.9853,151.3801,94665.727],[21423.5,.4326349,38.6627448,43.749,36.0096,150.8303,94551.046],[22123.5,.4352983,38.4976033,43.7967,36.0038,150.5239,94100.272],[22823.5,.4396379,38.0890461,43.9986,35.981,150.7502,93786.301],[23523.5,.4418987,37.8060599,44.1642,35.9649,151.2175,93817.737],[24223.5,.4408804,37.8191568,44.1806,35.9633,151.5625,94107.311],[24923.5,.4374099,38.1154283,44.0361,35.9726,151.5151,94423.881],[25623.5,.4347021,38.4358125,43.8595,35.9816,151.0596,94449.815],[26323.5,.4360607,38.4027941,43.8581,35.982,150.7049,94138.951],[27023.5,.43965,38.0751515,44.0236,35.9791,150.8657,93877.519],[27723.5,.4417122,37.8049674,44.174,35.9787,151.3201,93904.689],[28423.5,.4407401,37.7980442,44.1869,35.9786,151.6877,94170.576],[29123.5,.4371951,38.0859949,44.0377,35.9738,151.6691,94487.158],[29823.5,.4337535,38.4794652,43.829,35.9639,151.1694,94570.753],[30523.5,.4340781,38.5845333,43.771,35.9605,150.6343,94304.848],[31223.5,.4374695,38.3219314,43.9087,35.9719,150.6183,93999.672],[31923.5,.4402101,38.0082434,44.0763,35.9882,151.0117,93926.971],[32623.5,.4403626,37.8915145,44.1362,35.995,151.4208,94082.176],[33323.5,.4379516,38.0535015,44.0444,35.9827,151.514,94323.152],[34023.5,.4349738,38.3850929,43.8692,35.9563,151.1221,94416.745],[34723.5,.4349525,38.531616,43.8034,35.9455,150.5815,94212.757],[35423.5,.4381684,38.3035122,43.935,35.9703,150.5266,93934.478],[36123.5,.4411788,37.9541694,44.1197,36.0079,150.9728,93857.115],[36823.5,.4417295,37.7624454,44.2063,36.0268,151.5141,94004.995]],arrokoth:[[-18476.5,.0377192,42.6377886,2.4508,159.076,179.8383,21680.342],[-17776.5,.0402903,42.3339885,2.4537,159.1397,185.5784,23181.243],[-17076.5,.0383382,42.4309826,2.4522,159.1033,188.2024,24057.755],[-16376.5,.0341205,42.8169616,2.4482,158.9991,184.264,23169.877],[-15676.5,.032484,43.0755685,2.4458,158.9313,176.9411,21147.388],[-14976.5,.0344258,43.0220686,2.4465,158.9523,173.5412,20075.6],[-14276.5,.0381584,42.7001231,2.4496,159.0551,177.0059,20881.497],[-13576.5,.0412222,42.3112894,2.4526,159.1646,184.4629,22829.358],[-12876.5,.040715,42.214727,2.4526,159.1636,189.7914,24347.88],[-12176.5,.0370695,42.4962003,2.4502,159.0574,188.3393,24123.156],[-11476.5,.0345861,42.8142265,2.4483,158.9673,181.5599,22329.957],[-10776.5,.0352834,42.906879,2.4482,158.9673,176.123,20774.421],[-10076.5,.0378452,42.7423495,2.4498,159.0592,176.9558,20917.345],[-9376.5,.0400892,42.4351374,2.4515,159.1743,183.4448,22637.407],[-8676.5,.0397613,42.2780542,2.4517,159.183,189.8397,24412.074],[-7976.5,.0365829,42.4801729,2.4503,159.0597,189.3565,24399.625],[-7276.5,.0342332,42.8092924,2.4491,158.9339,181.5482,22308.93],[-6576.5,.0352059,42.9704203,2.4488,158.9036,173.5889,20057.988],[-5876.5,.0380226,42.8940039,2.4493,158.9831,172.011,19553.475],[-5176.5,.0401521,42.6416334,2.4498,159.1144,177.5075,21029.159],[-4476.5,.040043,42.4051889,2.45,159.1669,185.5547,23236.665],[-3776.5,.0377447,42.4336315,2.4499,159.0773,188.3857,24065.718],[-3076.5,.035881,42.6562372,2.4501,158.96,183.3842,22732.2],[-2376.5,.0367885,42.8138565,2.4501,158.9272,176.2955,20752.957],[-1676.5,.0394473,42.7956608,2.4498,159.0027,173.7308,20005.537],[-976.5,.0412821,42.6141669,2.4489,159.1393,177.8371,21120.009],[-276.5,.0406347,42.3795157,2.4483,159.2159,186.3629,23464.763],[423.5,.0378652,42.3208564,2.449,159.143,192.0829,25067.205],[1123.5,.0352733,42.4958577,2.4506,159.0101,189.293,24347.355],[1823.5,.0355347,42.694045,2.4516,158.9407,181.2537,22127.779],[2523.5,.038462,42.7624327,2.4511,158.9735,175.5775,20527.506],[3223.5,.0411438,42.685211,2.4491,159.079,176.1829,20679.467],[3923.5,.0408237,42.5246454,2.4475,159.1586,182.3355,22380.627],[4623.5,.0378638,42.43908,2.4486,159.1134,188.3693,24057.657],[5323.5,.0353745,42.5286575,2.4514,158.9988,187.3855,23804.245],[6023.5,.0360534,42.669855,2.4533,158.9312,180.6706,21938.962],[6723.5,.039693,42.7314844,2.4525,158.9544,175.219,20405.995],[7423.5,.0433292,42.6877107,2.4494,159.0497,174.9846,20332.572],[8123.5,.0435159,42.5658507,2.4461,159.1413,180.0439,21738.059],[8823.5,.0398577,42.4580436,2.4464,159.1357,186.9414,23653.246],[9523.5,.0360163,42.4699936,2.4499,159.0539,189.2686,24309.583],[10223.5,.0352322,42.5620343,2.4527,158.9925,185.2408,23199.244],[10923.5,.037924,42.6271707,2.4525,158.9961,180.0337,21747.707],[11623.5,.0417573,42.6235768,2.4492,159.055,178.4395,21300.694],[12323.5,.0429247,42.5595308,2.4453,159.1193,181.5554,22165.986],[13023.5,.0394552,42.4864433,2.4454,159.1188,187.1937,23731.56],[13723.5,.034657,42.4859605,2.4501,159.055,189.7732,24454.227],[14423.5,.0330534,42.5524784,2.4547,158.9988,185.9815,23405.665],[15123.5,.0359241,42.6063223,2.4556,158.9887,180.258,21809.688],[15823.5,.04116,42.615442,2.4523,159.0204,177.929,21158.3],[16523.5,.0446325,42.5875919,2.4472,159.0641,179.9476,21717.16],[17223.5,.042822,42.5445237,2.4454,159.0778,184.396,22949.837],[17923.5,.0377092,42.5290125,2.4492,159.0543,187.1821,23725.946],[18623.5,.0347789,42.5510661,2.4539,159.0298,185.2951,23206.353],[19323.5,.0363703,42.5726157,2.4551,159.0247,181.3731,22117.304],[20023.5,.0410873,42.5770769,2.4517,159.0345,179.8304,21688.425],[20723.5,.0452986,42.5702814,2.446,159.046,181.8489,22245.199],[21423.5,.0446331,42.55613,2.4431,159.0494,185.922,23368.851],[22123.5,.0389627,42.5473359,2.4464,159.05,188.6431,24124.928],[22823.5,.0338394,42.5517918,2.452,159.056,186.9302,23656.465],[23523.5,.033213,42.550877,2.4549,159.0616,182.4526,22417.755],[24223.5,.0368447,42.5437066,2.4534,159.0563,180.1432,21780.447],[24923.5,.0418115,42.5490638,2.4487,159.0364,181.8253,22245.485],[25623.5,.0435454,42.5664495,2.4454,159.0194,185.6031,23284.35],[26323.5,.0398032,42.5775096,2.4477,159.035,187.7486,23876.336],[27023.5,.0349641,42.5692058,2.4529,159.074,185.4866,23254.226],[27723.5,.0338628,42.5381613,2.4557,159.098,180.9449,22002.399],[28423.5,.0370288,42.5110777,2.4542,159.0827,179.1938,21526.206],[29123.5,.0422667,42.5237426,2.4494,159.0288,181.8839,22270.863],[29823.5,.0456121,42.5742753,2.4451,158.9753,186.8101,23620.959],[30523.5,.0434536,42.6191698,2.4457,158.9846,190.0429,24505.85],[31223.5,.0381766,42.6197593,2.45,159.0495,188.572,24099.2],[31923.5,.0351192,42.5725668,2.4531,159.1008,183.6797,22749.424],[32623.5,.0361028,42.5171445,2.4527,159.0948,180.5003,21879.607],[33323.5,.0397901,42.5139946,2.4495,159.0296,182.2732,22373.743],[34023.5,.0431198,42.5803347,2.446,158.9547,187.4633,23796.809],[34723.5,.0422013,42.657871,2.4463,158.9607,191.3498,24859.197],[35423.5,.0374412,42.6674317,2.4499,159.0562,189.5807,24366.681],[36123.5,.0339739,42.5847343,2.4531,159.1459,182.7347,22478.106],[36823.5,.034451,42.4671011,2.4536,159.1597,177.1755,20965.705]],halley:[[-18476.5,.9666394,.5980271,162.2699,58.4971,111.6024,-5065.823],[-17776.5,.9668612,.5939081,162.1806,59.1987,112.2959,-5044.752],[-17076.5,.96771,.5784428,162.1279,59.5914,112.6886,-5051.06],[-16376.5,.9681632,.5704052,162.1802,59.2164,112.3229,-5073.778],[-15676.5,.9678316,.576732,162.2749,58.5349,111.6376,-5087.844],[-14976.5,.9670541,.5909882,162.3303,58.136,111.2128,-5084.863],[-14276.5,.9664108,.6023774,162.3023,58.3299,111.3768,-5069.713],[-13576.5,.966508,.5999458,162.1974,59.0257,112.0771,-5055.951],[-12876.5,.9673119,.5850361,162.1094,59.5752,112.6778,-5057.132],[-12176.5,.9679178,.5745586,162.1299,59.4543,112.5998,-5068.442],[-11476.5,.9678536,.5765825,162.2146,58.9585,112.0911,-5076.36],[-10776.5,.9673614,.5859962,162.2787,58.588,111.6633,-5076.448],[-10076.5,.9668901,.5941466,162.2736,58.6155,111.6369,-5071.464],[-9376.5,.966886,.5930427,162.1969,59.0191,112.054,-5067.219],[-8676.5,.9674005,.5831801,162.1214,59.3914,112.5143,-5068.429],[-7976.5,.9678522,.5763782,162.1314,59.3477,112.5283,-5072.625],[-7276.5,.9678952,.5780289,162.1967,59.0687,112.2091,-5075.006],[-6576.5,.9676778,.5835186,162.2504,58.8575,111.9048,-5074.939],[-5876.5,.9674275,.5871963,162.2601,58.8221,111.8058,-5074.216],[-5176.5,.9672617,.5871111,162.2422,58.8591,111.8651,-5074.04],[-4476.5,.9674204,.5866216,162.248,58.9182,111.9171,-5073.936],[-3776.5,.9675709,.5829188,162.2492,58.9402,111.8487,-5073.668],[-3076.5,.9675367,.5807026,162.2522,58.7493,111.5999,-5074.667],[-2376.5,.9672695,.5838305,162.2605,58.4782,111.3633,-5076.906],[-1676.5,.9668539,.5914681,162.2633,58.4048,111.3843,-5078.51],[-976.5,.9666255,.5969719,162.245,58.7479,111.7897,-5076.652],[-276.5,.9669854,.5916464,162.2076,59.3426,112.3318,-5070.874],[423.5,.9677127,.5782078,162.1923,59.5602,112.428,-5067.754],[1123.5,.9680607,.5707999,162.2245,59.1471,111.9559,-5072.795],[1823.5,.9677739,.5751537,162.2739,58.5263,111.3682,-5082.302],[2523.5,.9671045,.5871371,162.301,58.1932,111.1108,-5088.773],[3223.5,.9665749,.5972154,162.2793,58.4421,111.4119,-5085.27],[3923.5,.9667812,.5940257,162.2158,59.1224,112.0701,-5072.152],[4623.5,.9675811,.5795131,162.1803,59.4774,112.3588,-5065.196],[5323.5,.9680191,.5711868,162.2226,59.074,111.9281,-5076.112],[6023.5,.967694,.5767896,162.2961,58.3726,111.2511,-5095.104],[6723.5,.9669008,.5911377,162.3378,57.974,110.8918,-5106.008],[7423.5,.9662265,.6035119,162.3107,58.2229,111.1615,-5096.434],[8123.5,.9663507,.601375,162.2177,59.0285,111.9556,-5067.488],[8823.5,.9672697,.5846976,162.1412,59.6484,112.5521,22530.674],[9523.5,.9679744,.5719414,162.164,59.4732,112.3719,22504.572],[10223.5,.9678955,.5734896,162.2457,58.8452,111.7493,22482.468],[10923.5,.9672736,.5848613,162.3062,58.3788,111.2789,22479.501],[11623.5,.9666539,.5959952,162.2965,58.45,111.3356,22493.192],[12323.5,.9666731,.595302,162.2116,59.0593,111.941,22509.163],[13023.5,.9674562,.58092,162.1305,59.6101,112.5187,22508.637],[13723.5,.96813,.5691006,162.1547,59.4545,112.3952,22492.904],[14423.5,.9680584,.5710921,162.254,58.8162,111.751,22479.877],[15123.5,.9674306,.5829315,162.3369,58.2835,111.1694,22478.13],[15823.5,.9667437,.5951667,162.3466,58.2209,111.0481,22485.497],[16523.5,.9665489,.5977352,162.272,58.6671,111.4823,22494.335],[17223.5,.96705,.5878644,162.1771,59.2021,112.0815,22495.914],[17923.5,.967632,.5778337,162.1651,59.2676,112.2159,22490.549],[18623.5,.967717,.5776793,162.2293,58.9417,111.8817,22486.057],[19323.5,.9674029,.5843651,162.2922,58.6344,111.5016,22485.648],[20023.5,.9670197,.5909181,162.3041,58.5777,111.3723,22487.659],[20723.5,.9668659,.5917093,162.2568,58.7723,111.57,22489.318],[21423.5,.967036,.5870753,162.1968,58.989,111.8755,22489.183],[22123.5,.9674103,.5893943,162.1541,59.0862,111.8275,22488.738],[22823.5,.9664911,.5932972,161.9683,59.4275,112.1036,22489.175],[23523.5,.9658854,.595209,162.0019,60.0636,112.7093,22488.121],[24223.5,.9655231,.5997928,162.0014,60.0773,112.788,22486.797],[24923.5,.9652799,.6050493,161.9949,60.269,113.0584,22486.539],[25623.5,.9654332,.6038874,161.9752,60.6775,113.4553,22488.854],[26323.5,.9659398,.5948934,161.9625,60.893,113.5657,22491.078],[27023.5,.9662105,.5888279,161.9824,60.6108,113.2174,22488.702],[27723.5,.9659432,.5924959,162.0195,60.1144,112.7522,22482.707],[28423.5,.9653064,.603589,162.0415,59.8329,112.5585,22477.999],[29123.5,.9647483,.6141527,162.0213,60.0675,112.8652,22480.092],[29823.5,.964863,.6130232,161.9553,60.7756,113.5608,22490.703],[30523.5,.9656804,.5987389,161.8996,61.3238,114.0227,22499.613],[31223.5,.9663167,.5869947,161.9163,61.1715,113.8105,22494.9],[31923.5,.9662352,.5879587,161.9785,60.608,113.2538,22480.888],[32623.5,.9656238,.5986288,162.0253,60.1869,112.8733,22469.823],[33323.5,.9649993,.6098421,162.0139,60.2851,113.0025,22472.494],[34023.5,.9650294,.6095402,161.9363,60.9251,113.6346,22491.252],[34723.5,.9658703,.5946929,161.8621,61.4995,114.1734,22506.603],[35423.5,.9665994,.5817164,161.8856,61.3271,113.9832,22494.789],[36123.5,.966511,.5832823,161.9808,60.6265,113.29,49014.376],[36823.5,.9657724,.5964105,162.0618,60.0264,112.698,49008.132]],halebopp:[[-18476.5,.996559,.9127997,88.1806,283.0681,130.4577,-1002.722],[-17776.5,.9966859,.8953863,88.7794,282.6117,130.5706,-1023.07],[-17076.5,.9966376,.9021257,89.6849,281.9261,130.5393,-1015.904],[-16376.5,.9964745,.9233842,89.8147,281.8281,130.4136,-992.466],[-15676.5,.9963706,.9361697,89.1753,282.3044,130.334,-978.362],[-14976.5,.9964076,.9318691,88.365,282.9036,130.3469,-983.012],[-14276.5,.9965664,.9135206,87.9779,283.1878,130.4499,-1002.36],[-13576.5,.9967287,.8948946,88.4244,282.8642,130.5774,-1021.406],[-12876.5,.9967311,.8948583,89.3297,282.2142,130.5895,-1021.823],[-12176.5,.9965851,.9107438,89.7131,281.9416,130.4872,-1006.952],[-11476.5,.9964562,.923763,89.3845,282.1716,130.3997,-994.868],[-10776.5,.9964467,.9248435,88.7993,282.5763,130.3859,-993.981],[-10076.5,.9965599,.915027,88.4454,282.8179,130.4463,-1002.83],[-9376.5,.9967051,.9029254,88.6789,282.6619,130.5342,-1013.347],[-8676.5,.9967199,.9020503,89.3323,282.2319,130.5467,-1014.421],[-7976.5,.9965716,.9132816,89.6653,282.0167,130.4652,-1005.923],[-7276.5,.9964182,.9235707,89.4179,282.1717,130.3872,-998.267],[-6576.5,.9963885,.9255768,88.9184,282.4772,130.3672,-996.905],[-5876.5,.9965081,.9199041,88.5472,282.6974,130.405,-1001.01],[-5176.5,.9967047,.9117094,88.5712,282.6848,130.4685,-1006.633],[-4476.5,.9968018,.9086662,88.9437,282.4845,130.4948,-1008.844],[-3776.5,.9967005,.9124597,89.2151,282.3468,130.4608,-1007.1],[-3076.5,.9965475,.9167935,89.1599,282.3705,130.4181,-1005.23],[-2376.5,.9965282,.9180826,88.9624,282.4464,130.399,-1004.917],[-1676.5,.9968335,.9176526,88.8662,282.4748,130.3801,-1005.468],[-976.5,.995138,.9141695,89.4301,282.4706,130.5873,-1005.367],[-276.5,.9949633,.9135296,89.4236,282.4071,130.5567,-1005.408],[423.5,.994945,.9170266,89.4428,282.2438,130.6224,-1005.803],[1123.5,.994998,.9256175,89.4412,282.2441,130.7674,-1006.59],[1823.5,.9950185,.9314237,89.371,282.4879,130.8516,-1007.163],[2523.5,.9949959,.9284033,89.2643,282.8148,130.8054,-1007.104],[3223.5,.9949583,.916425,89.2193,282.9428,130.6498,-1006.496],[3923.5,.9949365,.9057752,89.34,282.6298,130.5237,-1006.072],[4623.5,.9949287,.9113234,89.5339,282.1484,130.5893,-1006.617],[5323.5,.9949194,.9283729,89.5556,282.0949,130.7726,-1007.62],[6023.5,.9949107,.9393345,89.367,282.5269,130.881,-1008.185],[6723.5,.9949139,.93441,89.1096,283.1004,130.8249,-1008.15],[7423.5,.9949406,.9141919,88.9863,283.3691,130.6268,-1007.846],[8123.5,.9949765,.8931603,89.1894,282.9391,130.4363,-1007.796],[8823.5,.9949678,.8947076,89.5974,282.0902,130.4576,-1008.183],[9523.5,.9949103,.9174284,89.769,281.7383,130.6582,-1008.464],[10223.5,.9948622,.9368327,89.5828,282.112,130.8206,-1008.414],[10923.5,.9948602,.9375736,89.2435,282.7845,130.8201,-1008.482],[11623.5,.9949114,.918554,89.0311,283.2004,130.6603,-1009.166],[12323.5,.9949808,.8946881,89.219,282.8385,130.4751,-1010.363],[13023.5,.994976,.8950687,89.7284,281.8663,130.4857,-1010.838],[13723.5,.9948787,.9244465,89.972,281.4056,130.7102,-1009.607],[14423.5,.9947882,.9528307,89.7025,281.9087,130.9188,-1007.821],[15123.5,.9947739,.957632,89.1762,282.8831,130.9444,-1007.337],[15823.5,.9948495,.9350661,88.761,283.6459,130.7706,-1009.157],[16523.5,.9949739,.8997011,88.8304,283.5203,130.5231,-1012.576],[17223.5,.9950229,.8859728,89.4312,282.435,130.4422,-1014.419],[17923.5,.9949303,.9100114,89.8899,281.6123,130.6121,-1012.257],[18623.5,.994813,.9414179,89.736,281.8858,130.822,-1008.608],[19323.5,.9947809,.9502439,89.2081,282.8193,130.8716,-1007.363],[20023.5,.9948612,.9290459,88.74,283.6426,130.7197,-1010.349],[20723.5,.9950122,.8904829,88.7824,283.5691,130.4715,-1016.447],[21423.5,.9950892,.8711238,89.509,282.3073,130.3643,-1020.315],[22123.5,.994976,.8978986,90.2111,281.0944,130.5366,-1016.779],[22823.5,.994795,.9423091,90.1684,281.1671,130.8115,-1009.223],[23523.5,.9947034,.9654964,89.5636,282.2003,130.9493,-1004.603],[24223.5,.9947521,.9535826,88.89,283.3462,130.8636,-1006.609],[24923.5,.9949122,.9148412,88.6672,283.7241,130.6259,-1014.534],[25623.5,.9950387,.8849501,89.2296,282.7765,130.465,-1021.383],[26323.5,.9949648,.9016543,89.9877,281.5047,130.5714,-1018.396],[27023.5,.994783,.9441587,90.0168,281.4556,130.8158,-1008.681],[27723.5,.9946842,.9678336,89.3777,282.5183,130.9436,-1002.545],[28423.5,.9947433,.9539977,88.6053,283.7987,130.8447,-1005.795],[29123.5,.9949403,.9084279,88.2789,284.3386,130.577,-1017.971],[29823.5,.9951316,.865415,88.8736,283.3602,130.3599,-1030.354],[30523.5,.9950996,.8720754,89.9397,281.6134,130.4144,-1029.575],[31223.5,.9948882,.9188242,90.3061,281.0148,130.6684,-1016.536],[31923.5,.9947267,.9554427,89.819,281.8068,130.8644,-1005.181],[32623.5,.9947286,.9551783,89.0386,283.0723,130.8508,-1004.857],[33323.5,.9948906,.9188824,88.5897,283.7986,130.6462,-1016.62],[34023.5,.9950844,.876337,89.0354,283.0805,130.4369,-1031.484],[34723.5,.9950686,.8793333,90.1165,281.344,130.4646,-1031.958],[35423.5,.9948312,.9306652,90.5577,280.6369,130.7242,-1014.87],[36123.5,.9946247,.9765647,89.9829,281.5545,130.9586,-997.699],[36823.5,.9946029,.9817121,88.9677,283.171,130.9697,-994.775]],neowise:[[-18476.5,.9989214,.3013009,128.0894,60.0865,36.6457,7468.295],[-17776.5,.998857,.3167124,129.5846,61.8897,37.6299,7486.622],[-17076.5,.9988639,.306801,130.41,62.9362,38.4166,7519.001],[-16376.5,.9989347,.2841314,129.6658,61.988,38.0464,7526.81],[-15676.5,.9989877,.2732129,128.1874,60.1865,37.0239,7506.765],[-14976.5,.9989852,.2810595,127.3016,59.1544,36.2925,7478.443],[-14276.5,.9989314,.3023321,127.7519,59.6765,36.3706,7463.007],[-13576.5,.9988591,.3213252,129.2365,61.4685,37.2892,7475.267],[-12876.5,.998837,.3179538,130.3811,62.9316,38.2784,7504.077],[-12176.5,.9988877,.2974792,130.1526,62.6322,38.3188,7517.874],[-11476.5,.9989459,.2830215,129.037,61.2104,37.5733,7508.741],[-10776.5,.9989642,.2842709,128.1396,60.1108,36.8612,7490.213],[-10076.5,.9989366,.2983521,128.2138,60.2008,36.742,7478.042],[-9376.5,.9988821,.3134375,129.2429,61.4786,37.3683,7483.992],[-8676.5,.9988548,.3118421,130.2173,62.7452,38.2118,7503.524],[-7976.5,.9988929,.2938145,130.0634,62.5402,38.3076,7514.191],[-7276.5,.9989511,.2792693,129.0016,61.1599,37.6081,7507.188],[-6576.5,.9989807,.2788511,128.0114,59.9224,36.8298,7491.82],[-5876.5,.9989698,.291066,127.8362,59.708,36.5247,7479.846],[-5176.5,.9989256,.306926,128.5913,60.6504,36.8978,7480.075],[-4476.5,.9988822,.3114364,129.5543,61.9023,37.6401,7491.636],[-3776.5,.9988869,.3004318,129.7279,62.1343,37.949,7500.326],[-3076.5,.9989261,.288813,129.1048,61.3015,37.5825,7498.081],[-2376.5,.9989578,.287206,128.4237,60.4109,37.0373,7490.12],[-1676.5,.9989625,.2955172,128.272,60.2151,36.7804,7483.816],[-976.5,.9989343,.307468,128.8025,60.9138,37.0335,7484.25],[-276.5,.998887,.3117735,129.5861,61.985,37.6574,7491.241],[423.5,.9988673,.3031463,129.8488,62.3558,38.0471,7497.041],[1123.5,.9988927,.2920527,129.4435,61.7765,37.8651,7496.498],[1823.5,.9989342,.2880115,128.8771,60.9754,37.42,7492.414],[2523.5,.9989674,.291772,128.5983,60.5831,37.0914,7488.84],[3223.5,.9989736,.299269,128.7637,60.8212,37.0889,7488.105],[3923.5,.9989406,.3033107,129.1697,61.4253,37.3945,7489.948],[4623.5,.998899,.299835,129.3569,61.7147,37.666,7491.399],[5323.5,.9989014,.2945046,129.2061,61.4689,37.6385,7490.949],[6023.5,.9989598,.2927879,129.0004,61.1188,37.4508,7489.909],[6723.5,.9990702,.293803,128.9317,60.9921,37.3185,7489.277],[7423.5,.9991758,.2946431,128.9376,61.0099,37.2795,7489.179],[8123.5,.9991335,.2951188,128.9956,61.0296,37.3057,7489.116],[8823.5,.9992114,.2956303,129.1718,61.1023,37.3839,7489.532],[9523.5,.9992788,.2931074,129.0805,61.0542,37.2984,7490.713],[10223.5,.9992789,.2896741,128.7238,60.8574,37.0895,7491.056],[10923.5,.9992312,.2888016,128.4098,60.6768,36.9441,7489.295],[11623.5,.9991736,.2922138,128.4679,60.7127,37.0226,7486.029],[12323.5,.9991528,.2980491,129.0187,61.0565,37.3484,7484.515],[13023.5,.9991976,.2991915,129.5619,61.409,37.6075,7488.543],[13723.5,.9992595,.2921711,129.3773,61.285,37.4205,7495],[14423.5,.9992774,.2839486,128.5722,60.7472,36.9415,7496.594],[15123.5,.9992457,.2815812,127.8153,60.2474,36.5796,7490.917],[15823.5,.9991862,.2872931,127.7184,60.1838,36.6155,7480.956],[16523.5,.9991392,.2980742,128.5011,60.7126,37.1,7474.512],[17223.5,.9991535,.3036777,129.5166,61.425,37.6419,7480.188],[17923.5,.9992124,.2968016,129.6488,61.5198,37.6199,7493.075],[18623.5,.9992474,.2860706,128.8243,60.9265,37.0953,7498.331],[19323.5,.9992332,.2821967,127.9019,60.277,36.6275,7490.777],[20023.5,.9991818,.2886207,127.7189,60.1498,36.6229,7475.603],[20723.5,.9991282,.3022267,128.6333,60.7991,37.1969,7465.106],[21423.5,.99913,.3108355,130.0059,61.8163,37.962,7473.884],[22123.5,.9991965,.302402,130.4131,62.1284,38.0774,7497.491],[22823.5,.9992563,.2856866,129.4402,61.3844,37.3973,7511.61],[23523.5,.9992652,.2760904,128.0207,60.3367,36.613,7504.907],[24223.5,.9992254,.2794981,127.2905,59.8139,36.3214,7483.388],[24923.5,.9991642,.2936427,127.9064,60.2565,36.7517,7463.44],[25623.5,.9991398,.3061886,129.3875,61.361,37.5928,7466.864],[26323.5,.9991875,.3010016,130.0779,61.8965,37.8921,7493.842],[27023.5,.9992472,.2841462,129.1721,61.1931,37.2573,7512.196],[27723.5,.99926,.2740654,127.617,60.0304,36.4108,7502.921],[28423.5,.9992187,.2787203,126.7805,59.4266,36.0842,7472.888],[29123.5,.9991454,.2964808,127.4929,59.942,36.5806,7442.951],[29823.5,.9990984,.3151842,129.3901,61.3768,37.675,7442.378],[30523.5,.9991361,.3143074,130.7066,62.4304,38.3619,7479.046],[31223.5,.9992134,.2947763,130.2002,62.0177,37.9028,7514.01],[31923.5,.9992528,.2785189,128.5892,60.7497,36.9223,7515.471],[32623.5,.9992338,.2776971,127.3741,59.835,36.3387,7487.217],[33323.5,.9991724,.2922801,127.6606,60.0482,36.6093,7452.559],[34023.5,.9991202,.3112776,129.3906,61.3809,37.6309,7446.705],[34723.5,.9991474,.3120993,130.8525,62.5722,38.4229,7487.322],[35423.5,.9992305,.290156,130.3456,62.1508,37.9451,7532.598],[36123.5,.9992819,.2695588,128.3051,60.5255,36.7035,7535.933],[36823.5,.9992678,.2666407,126.4898,59.1655,35.8341,7496.936]]},yr={phobos:{of:"mars",p:[9379.17339265,.00369483951143,5.75895274748,.0156164769677,.0051294717062,3.00828652711,-.00743129432022,3.03742542256,19.7020576386,1.67996418876,.444852333459,-.0525099431312,1],r:11.08,name:"Phobos",P:.3187},deimos:{of:"mars",p:[23457.2395209,305594175423e-16,.133295840117,154667305981e-16,.031276149347,.227593647186,-.000315464522281,-2.4810229547,4.97701376641,.0150769650874,.432142837719,-.0547595269285,1],r:6.2,name:"Deimos",P:1.2625},enceladus:{of:"saturn",p:[237998.734684,.00460130573109,2.22534584976,.00590067563578,.00177409499749,-1.62247881208,804779670403e-18,2.47972751119,4.58553669436,0,.0838052920471,.462803311325,1,.00124669527308,.00402943472204,.00155890579736],r:252.1,name:"Enceladus",P:1.370218},titan:{of:"saturn",p:[122185980345e-5,.0287215317042,2.86542310194,246993309785e-16,.00588826845574,-.26927718187,-229538709825e-16,-.563678800494,.394042570995,0,.0846230057509,.45231303594,1],r:2574.76,name:"Titan",P:15.945448},charon:{of:"pluto",p:[19595.8014252,0,.0656091448032,-163115244374e-17,.0037115397312,-1.64791725184,-245376050652e-18,-.674691697889,.983711729692,0,-.68047205424,.620853468359,-1],r:606,name:"Charon",P:6.387222},rhea:{of:"saturn",p:[527068.30153,0,-.287652232844,.000502198852725,.00578360104992,-.851921848074,-.000480589955612,.213486314634,1.39085367991,0,.0856424029293,.461929864121,1],r:763.5,name:"Rhea",P:4.517503},iapetus:{of:"saturn",p:[35608790609e-4,.0283522598394,3.62921611177,475476255371e-17,.120812395041,-1.1424348767,-600550693252e-17,.991281417608,.0792020877321,0,.0733933661031,.216838564389,1],r:734.3,name:"Iapetus",P:79.331002},dione:{of:"saturn",p:[377386.355493,0,.438402503781,.00146592172547,.00256337616759,-2.15840792492,31242564726e-17,2.38645217937,2.295717619,0,.0837234177059,.463907064686,1],r:561.4,name:"Dione",P:2.736916},tethys:{of:"saturn",p:[294671.703625,0,-.234167473534,3.4404894962,.0190418288114,-2.44565783827,-.00345312283046,2.59054276228,3.32830641753,0,.0855071929198,.462408218362,1,.0281259034598,-.0231379983518,.000243543488675],r:531.1,name:"Tethys",P:1.887802},triton:{of:"neptune",p:[354751.612389,0,-.162337582002,257879751277e-16,.402646605454,-2.67506944503,-251375071015e-16,1.48736039686,1.06914089886,0,-.357019621332,.308031133297,-1],r:1352.6,name:"Triton",P:5.8792},titania:{of:"uranus",p:[436307.70068,0,-3.98296104611,-290194054567e-16,.00107774290342,-1.62981029376,-.000103814549966,-1.45690948097,.721718325189,0,.211434041913,.967871555754,-1],r:788.9,name:"Titania",P:8.705869},oberon:{of:"uranus",p:[583455.452599,0,.748036843213,.00011651045245,.0013838408823,1.15607892102,-784769195893e-16,-.217950638648,.466691999565,0,.211366252583,.967831022025,-1],r:761.4,name:"Oberon",P:13.463237},umbriel:{of:"uranus",p:[265981.77718,.00390172034051,-.319560417416,.000139956425283,.000267381546498,3.1202452833,.000264754540844,-1.98639447219,1.51614786386,0,.212053090152,.967939162593,-1],r:584.7,name:"Umbriel",P:4.144177},ariel:{of:"uranus",p:[190932.265199,.000281424237679,.101036829024,.000586175655688,.000358130797221,2.81995956388,-404060565849e-18,-2.82673236955,2.49295234137,0,.212140656897,.967895726679,-1],r:578.9,name:"Ariel",P:2.520379}};var Da=1495978707e-1,bs=Math.PI/180,lc=.01720209895,cc=23.4392911*bs,sc=Math.cos(cc),oc=Math.sin(cc),Ts={mercury:"Mercury",venus:"Venus",earth:"Earth",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn",uranus:"Uranus",neptune:"Neptune",pluto:"Pluto"},Gf=new Set(["io","europa","ganymede","callisto"]),gl=e=>[e.x*Da,(sc*e.y+oc*e.z)*Da,(sc*e.z-oc*e.y)*Da];function Hf(e,t){if(t>=1){let a=Math.asinh(e/t);for(let r=0;r<40;r++){let n=(t*Math.sinh(a)-a-e)/(t*Math.cosh(a)-1);if(a-=n,Math.abs(n)<1e-11)break}return a}e-=Math.round(e/(2*Math.PI))*2*Math.PI;let i=t<.8?e:Math.PI*Math.sign(e||1);for(let a=0;a<60;a++){let r=(i-t*Math.sin(i)-e)/(1-t*Math.cos(i));if(i-=r,Math.abs(r)<1e-11)break}return i}function ws(e,t,i,a,r,n){let s=Hf(n,t),o=t<1?e*(Math.cos(s)-t):e*(Math.cosh(s)-t),c=t<1?e*Math.sqrt(1-t*t)*Math.sin(s):-e*Math.sqrt(t*t-1)*Math.sinh(s),h=Math.cos(r),p=Math.sin(r),u=Math.cos(a),d=Math.sin(a),m=Math.cos(i),S=o*h-c*p,A=o*p+c*h;return[S*u-A*m*d,S*d+A*m*u,A*Math.sin(i)]}var Es=(e,t,i=lc)=>{let a=e[2]/(1-e[1]);return ws(a,e[1],e[3]*bs,e[4]*bs,e[5]*bs,i/Math.abs(a)**1.5*(t-e[6]))};function rn(e,t,i=lc){let a=0,r=e.length-1;if(t<=e[0][0])return Es(e[0],t,i);if(t>=e[r][0])return Es(e[r],t,i);for(;r-a>1;){let c=a+r>>1;e[c][0]>t?r=c:a=c}let n=(t-e[a][0])/(e[r][0]-e[a][0]),s=Es(e[a],t,i),o=Es(e[r],t,i);return s.map((c,h)=>c*(1-n)+o[h]*n)}function Vf(e,t){let[i,a,r,n,s,o,c,h,p,u,d,m,S,A,_,f]=e,x=S*Math.sqrt(1-d*d-m*m),P=Math.hypot(d,m),M=[-m/P,d/P,0],C=[-x*M[1],x*M[0],d*M[1]-m*M[0]],E=r+n*t,g=o+c*t,T=h+p*t+u*1e-10*t*t+(f?A*Math.sin(f*t)+_*Math.cos(f*t):0),R=ws(i,a,s,g,E-g,T-E);return[R[0]*M[0]+R[1]*C[0]+R[2]*d,R[0]*M[1]+R[1]*C[1]+R[2]*m,R[1]*C[2]+R[2]*x]}var hc=yr;function dc(e){return{at(t,i){return Ts[t]?gl(e.HelioVector(Ts[t],i)):t==="moon"?gl(e.GeoMoon(i)):Gf.has(t)?gl(e.JupiterMoons(i)[t]):yr[t]?Vf(yr[t].p,i.tt):La[t]?rn(La[t],i.tt).map(a=>a*Da):[0,0,0]},period(t){return Ts[t]?e.PlanetOrbitalPeriod(Ts[t]):t==="moon"?27.32:yr[t]?2*Math.PI/yr[t].p[8]:{io:1.769,europa:3.551,ganymede:7.155,callisto:16.689}[t]}}}var uc=e=>fetch(e).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}),Qi=(e,t,i,a)=>e.setAttribute(t,new Et(i,a)),pc="vec4 sky(vec3 d){ vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*d,1.); return vec4(c.xy,c.w*.999999,c.w); }";async function fc(e,t,i){let a=new mt().makeBasis(i(1,0,0),i(0,1,0),i(0,0,1)),r={milky:null,stars:null,px:{value:2},fade:{value:1}},n=new Float32Array(await uc(t+"data/stars.bin")),s=n.length/5,o=new Float32Array(s*3),c=new Float32Array(s*4),h=new q,p=[[-.3,.62,.75,1],[0,.8,.88,1],[.4,1,.97,.92],[.8,1,.87,.68],[1.4,1,.72,.46],[2,1,.56,.34]];for(let d=0;d<s;d++){h.set(n[d*5],n[d*5+1],n[d*5+2]).applyMatrix4(a).toArray(o,d*3);let m=n[d*5+3],S=Math.min(1.99,Math.max(-.3,n[d*5+4])),A=1;for(;p[A][0]<S;)A++;let _=(S-p[A-1][0])/(p[A][0]-p[A-1][0]);for(let f=0;f<3;f++)c[d*4+f]=p[A-1][f+1]*(1-_)+p[A][f+1]*_;c[d*4+3]=m}let u=new wt;return Qi(u,"position",o,3),Qi(u,"tint",c,4),r.stars=new Na(u,new bt({depthWrite:!1,depthTest:!1,blending:oi,uniforms:{px:r.px,fade:r.fade},vertexShader:`attribute vec4 tint; uniform float px; varying vec4 c; ${pc} void main(){ gl_Position=sky(position); float k=6.2-tint.w; gl_PointSize=px*(.9+.1*k+.022*k*k); c=vec4(tint.rgb,clamp(.12+.15*k,0.,.9)); }`,fragmentShader:"varying vec4 c; uniform float fade; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*fade*smoothstep(1.,.25,d)); }"})),r.stars.frustumCulled=!1,r.stars.renderOrder=-9,e.add(r.stars),r}function mc(e,t,i){let a=new $t(new ys(1,48,32),new bt({side:Kt,depthWrite:!1,depthTest:!1,uniforms:{fade:{value:1},map:{value:t},x:{value:i(1,0,0)},y:{value:i(0,1,0)},z:{value:i(0,0,1)}},vertexShader:`varying vec3 d; ${pc} void main(){ d=position; gl_Position=sky(position); }`,fragmentShader:"varying vec3 d; uniform sampler2D map; uniform float fade; uniform vec3 x,y,z; void main(){ vec3 n=normalize(d); float a=atan(dot(n,y),dot(n,x))/6.2831853; vec2 uv=vec2(fract(.5-a),.5+asin(clamp(dot(n,z),-1.,1.))/3.14159265); vec3 c=textureLod(map,uv,0.).rgb; gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.6)*vec3(.17,.16,.19)*fade+vec3(.012,.008,.018),1.); }"}));return a.frustumCulled=!1,a.renderOrder=-10,e.add(a),a}async function gc(e,t,i){let a=new Float32Array(await uc(t+"data/belt.bin")),r=a.length/8,n=new Float32Array(r*4),s=new Float32Array(r*3),o=new Float32Array(r*3),c=new Float32Array(r*2);for(let d=0;d<r;d++){let[m,S,A,_,f,x,P,M]=a.subarray(d*8,d*8+8),C=Math.cos(f),E=Math.sin(f),g=Math.cos(_),T=Math.sin(_),R=Math.cos(A),G=Math.sin(A),I=Math.sqrt(1-S*S);n.set([S,x,.01720209895/m**1.5,0],d*4),s.set([m*(C*g-E*R*T),m*E*G,-m*(C*T+E*R*g)],d*3),o.set([m*I*(-E*g-C*R*T),m*I*C*G,-m*I*(-E*T+C*R*g)],d*3),c.set([M,M===3?Math.max(0,7.6-P)/4:Math.max(0,(M===2?18:12.6)-P)/5],d*2)}let h=new wt;Qi(h,"position",s,3),Qi(h,"q",o,3),Qi(h,"el",n,4),Qi(h,"kind",c,2);let p={days:{value:0},origin:{value:new q},px:{value:1},fade:{value:1},core:{value:1},scale:{value:i}},u=new Na(h,new bt({transparent:!0,depthWrite:!1,blending:oi,uniforms:p,vertexShader:`attribute vec3 q; attribute vec4 el; attribute vec2 kind; uniform float days,px,fade,scale,core; uniform vec3 origin; varying vec4 c;
void main(){ float M=mod(el.y+el.z*days+3.14159265,6.2831853)-3.14159265, e=el.x, E=M+e*sin(M)*(1.+e*cos(M)); if(e>.75) E=M>0.?max(E,.6):min(E,-.6);
 for(int i=0;i<6;i++) E-=(E-e*sin(E)-M)/(1.-e*cos(E));
 vec3 w=(position*(cos(E)-e)+q*sin(E))*scale-origin; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=px;
 vec3 t=kind.x<.5?vec3(.86,.74,.62):kind.x<1.5?vec3(.62,.78,.7):kind.x<2.5?vec3(1.,.66,.45):vec3(.6,.76,1.); c=vec4(t,fade*(.7+.3*min(kind.y,1.))*(kind.x<2.5?core:1.)); }`,fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*smoothstep(1.,.5,d)); }"}));return u.frustumCulled=!1,u.renderOrder=-3,e.add(u),{mesh:u,u:p,count:r}}function vc(e,t,i,a,r){let n={};for(let s of t){let o=[];for(let[S,A]of Object.entries(hc))A.of===s&&!i.has(S)&&o.push({key:"m:"+S,name:A.name,r:A.r||5,days:A.P,at:_=>a.at(S,_)});if(s==="jupiter"&&o.push({key:"m:callisto",name:"Callisto",r:2410.3,days:16.689,at:S=>a.at("callisto",S)}),!o.length)continue;let c=o.length,h=new Float32Array(c*3),p=new Float32Array(o.map(S=>S.r*r)),u=new wt;Qi(u,"position",h,3),Qi(u,"rad",p,1),u.attributes.position.setUsage(gs);let d={px:{value:2},h:{value:800},sun:{value:new q(1,0,0)},fade:{value:1}},m=new Na(u,new bt({transparent:!0,uniforms:d,vertexShader:"attribute float rad; uniform float px,h; varying float s; varying float a; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float d=rad*2.*projectionMatrix[1][1]*h*.5/max(1e-6,gl_Position.w); s=max(px*(rad>.005?1.6:1.),d); a=rad>.005?1.:.8; gl_PointSize=s; }",fragmentShader:"uniform vec3 sun; uniform float px,fade; varying float s; varying float a; void main(){ vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.); float r=dot(q,q); if(r>1.) discard; vec3 n=vec3(q,sqrt(1.-r)); vec3 l=normalize(mat3(viewMatrix)*sun); float day=mix(1.,smoothstep(-.05,.8,dot(n,l)),smoothstep(px*2.,px*5.,s)); gl_FragColor=vec4(vec3(.93,.9,.84)*(.05+.95*day),a*fade*smoothstep(1.,.7,r)); }"}));m.frustumCulled=!1,e.add(m),n[s]={points:m,u:d,list:o,pos:h,made:null}}return n}function _c(e){let i=new Float32Array(246),a=[];for(let h=0;h<=40;h++)i.set([h/40,-1,0,h/40,1,0],h*6),h<40&&a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);let r=new wt;Qi(r,"position",i,3),r.setIndex(new Et(new Uint16Array(a),1));let n="uniform vec3 head,away,back; uniform float len,wide,bend; varying vec2 q; void main(){ float s=position.x; vec3 p=head+away*len*s+back*len*bend*s*s, t=normalize(away+back*bend*2.*s), side=normalize(cross(t,cameraPosition-p)); p+=side*position.y*len*wide*(.035+.965*pow(s,.8)); q=vec2(s,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",s="uniform vec3 color; uniform float power; varying vec2 q; void main(){ float a=power*pow(1.-q.x,1.7)*exp(-q.y*q.y*4.5)*smoothstep(0.,.02,q.x)*(1.-smoothstep(.75,1.,abs(q.y))); gl_FragColor=vec4(color,a); }",o=(()=>{let h=document.createElement("canvas");h.width=h.height=64;let p=h.getContext("2d"),u=p.createRadialGradient(32,32,0,32,32,32);return u.addColorStop(0,"#fff"),u.addColorStop(.12,"rgba(225,255,240,.75)"),u.addColorStop(.4,"rgba(150,235,205,.18)"),u.addColorStop(1,"rgba(120,220,200,0)"),p.fillStyle=u,p.fillRect(0,0,64,64),new As(h)})();return{make:()=>{let h=(S,A)=>{let _={head:{value:new q},away:{value:new q},back:{value:new q},len:{value:1},wide:{value:A},bend:{value:0},power:{value:1},color:{value:new st(S).convertLinearToSRGB()}},f=new $t(r,new bt({vertexShader:n,fragmentShader:s,uniforms:_,transparent:!0,depthWrite:!1,side:qt,blending:oi}));return f.frustumCulled=!1,e.add(f),{m:f,u:_}},p=h("#7fb4ff",.05),u=h("#ffe9c4",.17),d=new _s(new $r({map:o,blending:oi,transparent:!0,depthWrite:!1}));e.add(d);let m={pos:new q,away:new q,back:new q,len:0,power:0,coma:d,show(S,A,_){if(p.m.visible=u.m.visible=d.visible=S,!!S){for(let[f,x,P]of[[p,1,.02],[u,.8,.32]])f.u.head.value.copy(A),f.u.away.value.copy(m.away),f.u.back.value.copy(m.back),f.u.len.value=m.len*x,f.u.bend.value=P,f.u.power.value=m.power*(f===p?.7:.8);d.position.copy(A),d.scale.setScalar(Math.max(m.len*.1,_*9)),d.material.opacity=Math.min(1,m.power)}}};return m.show(!1),m}}}var Sc={voyager1:[[-8148.5,.7972663,1.0080746,1.0381,343.2082,359.1573,-8153.563],[-7828.5,.7981868,1.0074101,1.0378,343.0108,359.3529,-8153.368],[-7748.5,.7992276,1.0051303,1.0425,342.7457,359.6171,-8152.832],[-7668.5,.8031913,.9934515,1.0643,341.7674,.531,-8150.167],[-7648.5,.8065201,.9827367,1.0841,340.9904,1.2395,-8147.689],[-7628.5,.8153921,.9534569,1.14,339.0564,2.9875,-8140.742],[-7608.5,.9307977,.641429,2.0163,324.5898,17.5483,-8042.269],[-7588.5,2.3776004,5.1638579,2.5046,113.7411,358.3988,-7709.202],[-7568.5,2.3194717,5.1654653,2.4823,113.5735,358.5727,-7710.287],[-7528.5,2.2814664,5.1669408,2.4737,113.494,358.6499,-7711.249],[-7448.5,2.2625949,5.1681246,2.4693,113.438,358.7,-7711.948],[-7288.5,2.2539065,5.1695794,2.4674,113.3981,358.7409,-7712.445],[-7128.5,2.2525139,5.1705743,2.467,113.3846,358.7619,-7712.55],[-7048.5,2.2551566,5.1695371,2.467,113.3858,358.7635,-7712.167],[-7008.5,2.2661622,5.1634168,2.4677,113.4238,358.7248,-7710.403],[-6988.5,6.8125746,6.7931514,31.7997,178.4745,316.5874,-7377.208],[-6968.5,3.7753797,8.7774701,35.8103,178.9876,338.3197,-7315.627],[-6888.5,3.7431609,8.778292,35.7682,178.9761,338.3134,-7317.093],[-6568.5,3.7362627,8.7813754,35.7529,178.9687,338.3436,-7317.298],[-5928.5,3.7324414,8.7857176,35.7654,178.9881,338.3472,-7317.773],[-5288.5,3.7272971,8.7815972,35.789,179.0407,338.278,-7318.799],[-4648.5,3.7213442,8.7657529,35.8003,179.0728,338.1921,-7319.353],[-4008.5,3.7191439,8.751518,35.7855,179.0185,338.1977,-7318.454],[-3368.5,3.7237901,8.7572536,35.7587,178.9075,338.3127,-7316.904],[-2728.5,3.7321887,8.7809994,35.7447,178.8432,338.4304,-7316.336],[-2088.5,3.7386407,8.8061354,35.7541,178.8923,338.4477,-7317.516],[-1448.5,3.7377688,8.8128963,35.7843,179.0598,338.3174,-7320.116],[-808.5,3.7267471,8.7857885,35.8178,179.2558,338.0889,-7322.351],[-168.5,3.7110618,8.7343594,35.8231,179.2874,337.9532,-7321.436],[471.5,3.7050021,8.70462,35.7895,179.0675,338.0806,-7317.254],[1111.5,3.7145987,8.7254382,35.7487,178.7848,338.3641,-7313.493],[1751.5,3.7324254,8.7797209,35.7313,178.6578,338.5786,-7313.002],[2391.5,3.7472698,8.8320536,35.7449,178.7622,338.5896,-7315.997],[3031.5,3.7486853,8.8457491,35.7827,179.0554,338.367,-7320.806],[3671.5,3.7322824,8.7998815,35.8196,179.3442,338.0393,-7323.74],[4311.5,3.7109036,8.7286579,35.8175,179.3271,337.9247,-7321.091],[4951.5,3.707431,8.708036,35.7753,178.9765,338.1827,-7314.924],[5591.5,3.7253162,8.7584115,35.7367,178.641,338.5543,-7311.274],[6231.5,3.7502682,8.8390671,35.7322,178.6006,338.7288,-7313.127],[6871.5,3.7664496,8.8987453,35.7653,178.9037,338.5769,-7319.681],[7511.5,3.7605673,8.8902532,35.8216,179.411,338.1385,-7327.233],[8151.5,3.7299171,8.7970201,35.8634,179.7804,337.6737,-7329.639],[8791.5,3.6977323,8.6885096,35.8481,179.6432,337.6054,-7323.422],[9431.5,3.693921,8.6661763,35.7919,179.1212,338.003,-7314.266],[10071.5,3.717554,8.7356171,35.7488,178.6993,338.4709,-7309.875],[10711.5,3.7476764,8.8330614,35.7456,178.6672,338.658,-7312.514],[11351.5,3.7635271,8.8909277,35.7828,179.0445,338.4378,-7320.292],[11991.5,3.7506416,8.8578563,35.8402,179.6086,337.9166,-7327.853],[12631.5,3.7126337,8.7373488,35.8668,179.8626,337.5124,-7327.163],[13271.5,3.6841496,8.6377801,35.8233,179.4378,337.7031,-7316.467],[13911.5,3.6950591,8.6626551,35.7528,178.7053,338.3512,-7305.632],[14551.5,3.7357458,8.7889817,35.7155,178.2935,338.8951,-7303.437],[15191.5,3.7784899,8.9298025,35.7286,178.4423,338.9921,-7310.613],[15831.5,3.7966404,8.9974592,35.7861,179.0752,338.5719,-7323.103],[16471.5,3.7735763,8.9325908,35.8606,179.8486,337.8335,-7333.059],[17111.5,3.7228745,8.7707316,35.8893,180.135,337.3472,-7331.186],[17751.5,3.6928482,8.6662531,35.8377,179.6106,337.6165,-7318.429],[18391.5,3.7095662,8.7114298,35.7681,178.854,338.3128,-7307.779],[19031.5,3.7527942,8.8480793,35.7422,178.5566,338.7699,-7307.767],[19671.5,3.7906421,8.9748704,35.7726,178.9082,338.6713,-7317.837],[20311.5,3.7955459,9.0000315,35.8464,179.7206,338.0387,-7331.77],[20951.5,3.7526748,8.8688502,35.9211,180.4882,337.2104,-7338.822],[21591.5,3.688387,8.6591136,35.9203,180.4805,336.8965,-7329.776],[22231.5,3.6633295,8.5681565,35.8338,179.5737,337.5016,-7311.167],[22871.5,3.6967758,8.6667856,35.7494,178.6019,338.4562,-7299.068],[23511.5,3.7567488,8.8575508,35.7224,178.2679,339.0213,-7300.457],[24151.5,3.8040891,9.0152281,35.7581,178.7101,338.8898,-7313.244],[24791.5,3.8085615,9.0391788,35.8405,179.6652,338.1385,-7329.678],[25431.5,3.7605306,8.8904837,35.9131,180.4419,337.2828,-7336.276],[26071.5,3.7008994,8.694532,35.8932,180.2336,337.161,-7324.5],[26711.5,3.6927837,8.6590121,35.8025,179.2228,337.9382,-7306.37],[27351.5,3.74168,8.8104114,35.7393,178.4497,338.8021,-7299.349],[27991.5,3.8074695,9.0235283,35.742,178.4849,339.0845,-7307.61],[28631.5,3.8465505,9.1574383,35.8089,179.3058,338.5998,-7326.082],[29271.5,3.826793,9.1041395,35.9188,180.5272,337.5219,-7344.199],[29911.5,3.7502935,8.8620235,35.9958,181.3102,336.5324,-7346.757],[30551.5,3.6798337,8.6289719,35.9491,180.8394,336.572,-7328.551],[31191.5,3.6771941,8.6104291,35.8346,179.5896,337.5696,-7306.975],[31831.5,3.7314869,8.7794351,35.7651,178.745,338.5159,-7299.437],[32471.5,3.7965477,8.9904275,35.7721,178.8339,338.749,-7308.538],[33111.5,3.8287412,9.1015382,35.8452,179.7193,338.1794,-7327.191],[33751.5,3.7964712,9.0054979,35.9473,180.8407,337.1254,-7341.635],[34391.5,3.7141016,8.7406925,35.9838,181.2153,336.4364,-7336.07],[35031.5,3.6617205,8.5636797,35.8923,180.2463,336.966,-7312.137],[35671.5,3.6929925,8.6548284,35.7728,178.8213,338.2715,-7292.272],[36491.5,3.8012131,8.9998098,35.7242,178.171,339.3054,-7294.439]],voyager2:[[-8164.5,.7239629,1.0029581,4.8295,327.7921,11.668,-8159.762],[-7844.5,.7243521,1.0025069,4.8346,327.7498,11.7393,-8159.593],[-7684.5,.7261685,.9976634,4.8722,327.5379,11.929,-8158.528],[-7604.5,.7293833,.9870801,4.9436,327.269,12.1241,-8156.171],[-7564.5,.7334101,.9731576,5.0349,326.9986,12.3036,-8152.924],[-7524.5,.7441901,.9351731,5.2891,326.4048,12.6751,-8143.618],[-7504.5,.7606395,.8773931,5.7061,325.6478,13.1368,-8128.66],[-7484.5,.8555618,.5719756,9.1405,322.4377,15.6987,-8030.997],[-7464.5,1.4960244,4.9903532,2.6529,120.4135,349.9834,-7684.968],[-7444.5,1.3859186,5.0113746,2.6033,120.0127,350.6571,-7688.851],[-7404.5,1.3318039,5.0218056,2.5751,119.7378,350.9908,-7691.825],[-7324.5,1.3050847,5.028427,2.5601,119.5442,351.1928,-7693.936],[-7164.5,1.2928878,5.0342093,2.5528,119.4065,351.3466,-7695.332],[-6844.5,1.2904204,5.0387753,2.5506,119.3348,351.4623,-7695.595],[-6764.5,1.2944431,5.0347659,2.5507,119.3432,351.4701,-7694.079],[-6724.5,1.3077314,5.0176972,2.5513,119.3803,351.4571,-7688.676],[-6704.5,1.4729653,4.8615469,2.5502,119.3004,352.3105,-7624.569],[-6684.5,3.5308872,9.6000156,2.6726,77.1403,112.6945,-6729.573],[-6644.5,3.4774827,9.6002207,2.6658,77.4287,112.4197,-6729.724],[-6484.5,3.4567701,9.6007831,2.664,77.4913,112.3714,-6729.836],[-6164.5,3.4511285,9.6030715,2.6633,77.5064,112.3888,-6729.658],[-5524.5,3.4461677,9.6066961,2.6629,77.5109,112.4065,-6729.994],[-5204.5,3.443729,9.6053499,2.6632,77.5106,112.395,-6730.485],[-5124.5,3.4448623,9.6034114,2.6638,77.5106,112.3894,-6730.181],[-5104.5,3.4483083,9.6006608,2.6648,77.511,112.3863,-6729.283],[-5084.5,5.8338062,14.4075242,2.4972,260.462,313.8033,-6243.757],[-4924.5,5.8067719,14.4050229,2.493,260.4643,313.7728,-6246.674],[-4284.5,5.8034491,14.394117,2.4973,260.4802,313.7161,-6247.341],[-3964.5,5.8019705,14.3870729,2.4979,260.4833,313.6921,-6247.522],[-3804.5,5.8081201,14.3806161,2.4994,260.4967,313.6686,-6246.028],[-3784.5,5.8451487,14.3594833,2.5063,260.5562,313.5936,-6237.351],[-3764.5,6.2949214,21.2430557,78.8355,101.6326,130.0781,-6088.162],[-3444.5,6.2841512,21.2373423,78.8126,101.6327,130.0563,-6090.441],[-2804.5,6.2865837,21.2306031,78.7785,101.6282,130.043,-6089.989],[-2164.5,6.2884247,21.2348582,78.7231,101.6157,130.0546,-6089.538],[-1524.5,6.289178,21.2522216,78.6827,101.6034,130.0855,-6089.948],[-884.5,6.2884458,21.2742321,78.7014,101.6109,130.1146,-6091.531],[-244.5,6.2856943,21.2798745,78.7935,101.6516,130.1116,-6093.186],[395.5,6.2817027,21.2560511,78.8879,101.6976,130.072,-6092.865],[1035.5,6.2788959,21.2213153,78.8981,101.7028,130.0323,-6090.443],[1675.5,6.2790563,21.2022323,78.8241,101.6603,130.0224,-6087.831],[2315.5,6.2825363,21.2116435,78.7211,101.5977,130.0463,-6086.912],[2955.5,6.2882701,21.2477085,78.6573,101.5572,130.0899,-6088.721],[3595.5,6.2926725,21.2875315,78.6936,101.5816,130.1204,-6092.495],[4235.5,6.2906265,21.2900301,78.821,101.6695,130.1029,-6094.686],[4875.5,6.2827794,21.2463375,78.916,101.7368,130.0515,-6092.395],[5515.5,6.2764834,21.1997307,78.8858,101.7146,130.0187,-6087.723],[6155.5,6.2770989,21.1893091,78.7589,101.6193,130.0315,-6084.559],[6795.5,6.285089,21.224677,78.6211,101.5136,130.082,-6085.246],[7435.5,6.2970469,21.2919909,78.5715,101.4748,130.1409,-6090.331],[8075.5,6.3049481,21.3478771,78.6791,101.5609,130.1628,-6097.183],[8715.5,6.300324,21.3372276,78.8821,101.7256,130.1199,-6099.64],[9355.5,6.2864879,21.266778,78.9991,101.8218,130.0506,-6095.01],[9995.5,6.2756193,21.2020422,78.9518,101.7821,130.0147,-6087.988],[10635.5,6.2752871,21.1895843,78.804,101.657,130.0328,-6084.082],[11275.5,6.2857829,21.2366953,78.6629,101.5361,130.0897,-6085.923],[11915.5,6.300669,21.3147913,78.6441,101.5199,130.144,-6092.938],[12555.5,6.3068593,21.3573214,78.8101,101.6655,130.1405,-6099.92],[13195.5,6.2950505,21.3080001,79.0373,101.8661,130.068,-6099.066],[13835.5,6.2748441,21.2061493,79.1027,101.9242,129.9929,-6090.084],[14475.5,6.2629054,21.1368281,78.96,101.796,129.9765,-6080.491],[15115.5,6.267061,21.1452395,78.7237,101.5816,130.0263,-6076.77],[15755.5,6.2860277,21.2310252,78.5419,101.4152,130.1131,-6081.626],[16395.5,6.30929,21.3471777,78.5472,101.4202,130.181,-6093.025],[17035.5,6.3176257,21.3988311,78.7712,101.6283,130.1676,-6102.194],[17675.5,6.3020181,21.3323082,79.0209,101.861,130.0816,-6099.956],[18315.5,6.2792558,21.2216887,79.0635,101.9007,130.0102,-6089.345],[18955.5,6.2696346,21.1671234,78.8931,101.7401,130.0118,-6080.432],[19595.5,6.2794629,21.2044796,78.6541,101.5131,130.0799,-6079.494],[20235.5,6.3039732,21.3169619,78.5221,101.3869,130.1693,-6088.178],[20875.5,6.3277219,21.4355403,78.6391,101.4995,130.2113,-6102.338],[21515.5,6.3279475,21.4492665,78.9748,101.8231,130.1526,-6110.019],[22155.5,6.3001609,21.3260989,79.2446,102.0834,130.034,-6102.238],[22795.5,6.2687759,21.1761781,79.2299,102.069,129.9556,-6086.254],[23435.5,6.2565944,21.1099312,78.9864,101.832,129.967,-6074.583],[24075.5,6.2698188,21.1614524,78.6892,101.5407,130.0541,-6073.958],[24715.5,6.3003996,21.2988805,78.5341,101.3879,130.159,-6084.876],[25355.5,6.3259469,21.4225335,78.6747,101.5272,130.1952,-6100.179],[25995.5,6.3209147,21.4097508,79.0203,101.8695,130.1194,-6105.244],[26635.5,6.289739,21.2703517,79.2183,102.0658,130.0084,-6094.062],[27275.5,6.2631213,21.1428595,79.0928,101.9409,129.9669,-6077.929],[27915.5,6.2616116,21.1259107,78.7732,101.6214,130.0223,-6069.636],[28555.5,6.2879208,21.2374598,78.4784,101.3249,130.1409,-6075.167],[29195.5,6.3293893,21.4253097,78.4148,101.2608,130.2499,-6093.278],[29835.5,6.3557679,21.5541685,78.6959,101.5454,130.2558,-6112.228],[30475.5,6.3407484,21.4974144,79.1341,101.9885,130.1389,-6114.613],[31115.5,6.2998826,21.3160246,79.3428,102.1993,130.0076,-6099.064],[31755.5,6.2701044,21.1765513,79.2006,102.0552,129.9658,-6081.214],[32395.5,6.2697959,21.166367,78.8725,101.7213,130.0268,-6073.512],[33035.5,6.2976098,21.2848147,78.6051,101.4478,130.1412,-6080.532],[33675.5,6.3360332,21.458494,78.6241,101.4673,130.2226,-6099.089],[34315.5,6.3507821,21.5340171,78.9885,101.8417,130.1839,-6114.136],[34955.5,6.3204853,21.4068082,79.3933,102.2567,130.0417,-6108.043],[35595.5,6.2718836,21.1892341,79.4545,102.3193,129.9241,-6085.365],[36475.5,6.2465285,21.0643482,78.9875,101.8383,129.9564,-6062.282]],newhorizons:[[2215.5,1.0328802,.9840054,.859,119.7191,359.8828,2210.377],[2375.5,1.0320952,.9841347,.8705,119.9528,359.6909,2210.409],[2535.5,1.0333389,.9829311,.8698,120.0381,359.6244,2210.749],[2575.5,1.0351226,.9799454,.8677,120.2501,359.4193,2211.504],[2595.5,1.0387109,.9737425,.8614,120.8423,358.8476,2213.197],[2615.5,1.4171549,1.7514764,2.2758,229.0395,279.4456,2250.902],[2635.5,1.4158522,2.2505888,2.3698,229.7523,287.8028,2230.417],[2675.5,1.4067602,2.2629994,2.3489,229.5692,288.0405,2228.36],[2835.5,1.4030812,2.2679608,2.3458,229.5511,288.0655,2227.303],[3155.5,1.402136,2.2698879,2.3443,229.5283,288.0895,2226.786],[3795.5,1.4002324,2.265374,2.3485,229.6264,287.9063,2226.258],[4435.5,1.3979382,2.2531443,2.3534,229.7635,287.6284,2226.852],[5075.5,1.3973313,2.2462713,2.351,229.6877,287.6516,2228.391],[5715.5,1.3966326,2.2401619,2.4242,232.0403,285.255,2229.624],[5875.5,1.4170316,2.3469011,2.234,225.1855,293.1741,2225.86],[6515.5,1.421178,2.3697494,2.2275,224.8981,293.6737,2224.424],[7155.5,1.4242056,2.3881098,2.2342,225.2056,293.5215,2222.163],[7795.5,1.4228874,2.3859747,2.2431,225.627,293.0503,2218.427],[8435.5,1.4165549,2.3537556,2.2586,226.3484,292.0322,2218.004],[9075.5,1.4101845,2.3163815,2.2664,226.7114,291.3592,2222.43],[9715.5,1.4092951,2.3071539,2.2593,226.3765,291.6424,2227.845],[10355.5,1.413853,2.329566,2.2461,225.7238,292.5035,2229.939],[10995.5,1.4204568,2.3665022,2.2372,225.2687,293.2636,2227.131],[11635.5,1.4245782,2.3927054,2.2396,225.3974,293.3275,2220.639],[12275.5,1.4214199,2.3791057,2.2552,226.1993,292.3907,2215.305],[12915.5,1.4112884,2.3233392,2.2733,227.1034,291.0295,2217.709],[13555.5,1.4034653,2.276198,2.2744,227.1544,290.6147,2227.345],[14195.5,1.4053615,2.2824084,2.2557,226.2093,291.6399,2235.673],[14835.5,1.4152753,2.3354658,2.2327,224.9752,293.3177,2236.664],[15475.5,1.4269936,2.402008,2.22,224.2511,294.5584,2229.453],[16115.5,1.433029,2.4399426,2.2254,224.5635,294.5113,2217.305],[16755.5,1.4273087,2.4123864,2.2483,225.8429,292.9925,2208.689],[17395.5,1.4131998,2.333884,2.2707,227.0209,291.2006,2212.75],[18255.5,1.4039536,2.2773617,2.2628,226.6132,291.1913,2229.799]],juno:[[6030.5,.9815749,5044e-7,90.6155,269.2669,174.6981,6029.617],[6062.5,.981605,503e-6,90.5438,269.2553,174.6762,6083.039],[6078.5,.9816142,503e-6,90.7117,269.2538,174.6707,6083.036],[6094.5,.9815649,5029e-7,90.6678,269.2371,173.7893,6083.035],[6126.5,.9815728,5029e-7,90.7768,269.2258,173.7728,6136.258],[6142.5,.9815454,5017e-7,90.9091,269.1876,172.8591,6136.256],[6174.5,.9815272,5022e-7,91.0614,269.1912,172.8528,6189.214],[6182.5,.9815307,5022e-7,90.8891,269.1893,172.8512,6189.213],[6198.5,.981495,5023e-7,90.9726,269.2165,171.9512,6189.21],[6230.5,.9814708,5029e-7,91.3042,269.154,171.943,6242.043],[6246.5,.9814815,503e-6,91.2806,269.2192,171.0347,6242.04],[6278.5,.9816996,4967e-7,91.7524,269.1225,171.0048,6294.872],[6310.5,.9816965,4971e-7,91.9318,269.1358,170.0745,6294.868],[6342.5,.9816746,498e-6,92.4707,269.0667,170.0587,6347.751],[6358.5,.9816584,4978e-7,92.6241,269.0418,169.1469,6347.75],[6390.5,.9816836,4972e-7,93.0422,268.9884,169.1315,6400.58],[6406.5,.9816805,4971e-7,93.1186,269.0405,168.2083,6400.58],[6438.5,.9816668,4974e-7,93.6156,268.9371,168.2006,6453.414],[6446.5,.9816723,4975e-7,93.6379,268.9298,168.1957,6453.41],[6462.5,.9816679,4974e-7,93.7211,268.9998,167.2997,6453.408],[6494.5,.9815559,5005e-7,94.4823,268.8324,167.2877,6506.24],[6510.5,.9815792,5007e-7,94.4021,268.957,166.4025,6506.238],[6542.5,.981566,5014e-7,95.1263,268.7745,166.3758,6559.245],[6574.5,.9814459,5035e-7,95.432,268.8313,165.4986,6559.248],[6606.5,.9816948,4968e-7,96.0715,268.6955,165.4673,6612.078],[6622.5,.981653,4978e-7,96.2894,268.7832,164.6123,6612.078],[6654.5,.9817174,4959e-7,96.7854,268.6521,164.5878,6664.909],[6670.5,.9817071,4962e-7,96.9568,268.835,163.7089,6664.907],[6702.5,.9817435,4952e-7,97.5516,268.6336,163.6897,6717.739],[6710.5,.981709,4961e-7,97.8116,268.5861,163.6767,6717.737],[6726.5,.9817186,4968e-7,97.8553,268.7914,162.8329,6717.736],[6758.5,.9817647,4956e-7,98.6317,268.5592,162.7972,6770.721],[6774.5,.9817097,4963e-7,98.5625,268.8022,161.9418,6770.721],[6806.5,.9817897,494e-6,99.1136,268.6244,161.911,6823.547],[6838.5,.9816375,4982e-7,99.3633,268.8186,161.0714,6823.552],[6870.5,.9817383,4954e-7,99.7793,268.6828,161.0253,6876.38],[6886.5,.9817003,4962e-7,99.8625,268.9612,160.2236,6876.379],[6918.5,.9813814,5049e-7,100.2267,268.8012,160.2125,6929.21],[6934.5,.9814052,5055e-7,100.3965,269.0928,159.4519,6929.209],[6966.5,.9818476,4934e-7,100.8207,268.9037,159.4003,6982.232],[6974.5,.9817762,4951e-7,100.9711,268.8665,159.3854,6982.234],[6990.5,.9816817,4964e-7,101.019,269.1588,158.615,6982.233],[7022.5,.9813288,5061e-7,101.4358,268.9978,158.5981,7035.009],[7054.5,.9811356,5116e-7,101.4196,269.3103,157.9004,7035.014],[7086.5,.9808589,5197e-7,101.7052,269.1863,157.8644,7087.84],[7094.5,.9807942,5207e-7,101.8596,269.4268,157.1677,7087.84],[7126.5,.9806999,5233e-7,101.9543,269.4127,157.1751,7140.669],[7134.5,.9806843,5238e-7,101.7965,269.4544,157.1829,7140.67],[7150.5,.980674,5249e-7,101.9175,269.7617,156.513,7140.668],[7182.5,.9807351,5233e-7,101.9659,269.7293,156.5336,7193.654],[7198.5,.980692,5238e-7,101.9302,270.1098,155.8561,7193.654],[7230.5,.9818374,4923e-7,106.6031,267.6442,155.163,7246.426],[7238.5,.981778,4937e-7,106.5002,267.686,155.1704,7246.431],[7242.5,.9817967,4935e-7,106.4697,267.6943,155.1718,7246.43],[7258.5,.9817276,4952e-7,106.5853,268.1635,154.569,7246.429],[7290.5,.9813358,5059e-7,106.3935,268.2533,154.6156,7299.234],[7306.5,.9814464,504e-6,106.4565,268.7288,154.1129,7299.233],[7338.5,.9815902,5004e-7,106.4903,268.7151,154.1072,7352.241],[7346.5,.9815088,5022e-7,106.3676,268.762,154.1158,7352.246],[7362.5,.9814529,5031e-7,106.2341,269.3482,153.5738,7352.246],[7394.5,.9818355,4926e-7,106.1965,269.3489,153.5616,7405.074],[7410.5,.9817575,4948e-7,106.1603,269.8404,152.9804,7405.076],[7442.5,.9819083,4908e-7,105.8452,270.0179,153.0457,7457.926],[7450.5,.981816,4931e-7,105.7895,270.0366,153.045,7457.932],[7466.5,.9817528,4949e-7,105.7846,270.518,152.437,7457.931],[7498.5,.9818341,4925e-7,105.3049,270.7809,152.5057,7510.763],[7530.5,.9816728,4971e-7,105.2277,271.3234,151.9035,7510.764],[7562.5,.9818288,4927e-7,104.785,271.5394,151.9457,7563.592],[7570.5,.9818417,4934e-7,104.8338,272.0029,151.3079,7563.591],[7602.5,.9818914,492e-6,104.4397,272.2417,151.3742,7616.577],[7610.5,.9818815,4922e-7,104.25,272.3266,151.3931,7616.577],[7626.5,.9818178,4931e-7,104.1931,272.8122,150.7152,7616.577],[7658.5,.9819325,4902e-7,103.3032,273.3412,150.8442,7669.404],[7674.5,.9818483,4921e-7,103.2453,273.7523,150.1107,7669.407],[7706.5,.9816125,4988e-7,102.5203,274.2032,150.2406,7722.234],[7714.5,.9815491,5004e-7,102.3697,274.2644,150.2502,7722.238],[7730.5,.9815836,5022e-7,102.2744,274.6689,149.5337,7722.237],[7762.5,.9816017,5016e-7,101.2163,275.3144,149.6652,7775.484],[7770.5,.9815974,5017e-7,101.1152,275.3546,149.6696,7775.483],[7786.5,.9816121,5019e-7,101.0815,275.7314,148.9164,7775.481],[7818.5,.9813338,5095e-7,100.3919,276.1605,149.0013,7828.824],[7826.5,.981364,5088e-7,100.2502,276.2232,149.0122,7828.822],[7830.5,.9792259,4915e-7,103.6269,276.489,149.0961,7828.825],[7862.5,.9792905,4898e-7,102.8998,276.9763,149.2025,7871.847],[7878.5,.9793956,4918e-7,102.5013,277.4219,148.4009,7871.844],[7910.5,.9794331,4909e-7,101.9636,277.7838,148.4778,7915.448],[7926.5,.9794143,4928e-7,101.8007,278.2178,147.7294,7915.448],[7958.5,.9795143,4909e-7,101.1841,278.5902,147.7878,7959.219],[7966.5,.9795745,4896e-7,101.1459,278.9594,146.9979,7959.218],[7998.5,.9795557,4901e-7,100.5757,279.3373,147.0765,8003.094],[8014.5,.9795163,4909e-7,100.4931,279.7219,146.2809,8003.093],[8046.5,.9795785,4897e-7,99.9691,280.0819,146.3329,8046.941],[8054.5,.9795156,4895e-7,99.9156,280.4249,145.5026,8046.94],[8086.5,.9794725,4907e-7,99.388,280.7533,145.5538,8090.585],[8102.5,.9794956,4893e-7,99.4054,281.069,144.7283,8090.581],[8118.5,.9795263,4886e-7,99.0731,281.3105,144.7717,8134.162],[8126.5,.9794941,4894e-7,98.9992,281.3578,144.7729,8134.161],[8142.5,.9794411,4898e-7,98.9173,281.6769,143.9368,8134.16],[8174.5,.9795039,4884e-7,98.4968,281.9729,143.9643,8177.596],[8182.5,.979453,4884e-7,98.5641,282.1619,143.0781,8177.595],[8214.5,.9794316,4889e-7,98.1547,282.4885,143.1141,8220.889],[8230.5,.9793997,4891e-7,98.2093,282.6639,142.2416,8220.887],[8262.5,.9793715,4897e-7,97.8869,282.9411,142.268,8264.116],[8270.5,.9793365,4898e-7,97.8085,283.2257,141.3951,8264.116],[8302.5,.9794111,4882e-7,97.5375,283.4261,141.4076,8307.216],[8310.5,.977494,4921e-7,98.5266,283.5935,140.5838,8307.217],[8342.5,.9777222,487e-6,98.187,283.8714,140.6119,8345.403],[8350.5,.9777847,4861e-7,98.1873,284.1366,139.7246,8345.402],[8382.5,.977772,4868e-7,98.0929,284.231,139.7257,8383.642],[8390.5,.9777232,4863e-7,98.1135,284.4443,138.8552,8383.642],[8406.5,.9777264,4861e-7,97.9236,284.611,138.8714,8421.745],[8414.5,.9777178,4863e-7,98.0356,284.5195,138.852,8421.741],[8430.5,.9776442,4872e-7,98.0323,284.7366,137.9457,8421.739],[8446.5,.9776978,4859e-7,98.0561,284.7339,137.9348,8459.748],[8454.5,.9777162,4857e-7,97.9343,284.8339,137.9479,8459.747],[8470.5,.9777618,4854e-7,97.8044,285.1799,137.0912,8459.745],[8486.5,.9777923,4847e-7,97.7527,285.2118,137.0882,8497.846],[8502.5,.9778055,4832e-7,97.8458,285.3863,136.1473,8497.843],[8534.5,.9777189,4854e-7,97.8551,285.3764,136.1422,8535.808],[8542.5,.9777248,4853e-7,97.8394,285.6051,135.2929,8535.808],[8558.5,.9778215,483e-6,97.7399,285.6915,135.2947,8573.793],[8566.5,.977834,4829e-7,97.8623,285.5772,135.2764,8573.789],[8582.5,.9777908,4847e-7,97.8757,285.7327,134.3454,8573.788],[8598.5,.9777212,4861e-7,97.8909,285.7446,134.3365,8611.884],[8606.5,.9777686,4853e-7,97.7846,285.8392,134.3485,8611.881],[8622.5,.977886,4828e-7,97.7526,286.1542,133.5246,8611.878],[8638.5,.9779166,4822e-7,97.8422,286.0344,133.5081,8649.999],[8654.5,.9777966,4834e-7,97.9672,286.1409,132.5574,8649.999],[8718.5,.9775385,49e-5,98.0908,286.2272,131.7627,8726.013],[8734.5,.9774841,4907e-7,98.1189,286.4157,130.8755,8726.012],[8750.5,.9774178,4921e-7,98.1301,286.4141,130.8647,8764.031],[8758.5,.9774681,4912e-7,98.0893,286.4471,130.8689,8764.027],[8774.5,.9768258,4814e-7,98.5786,286.5959,130.5051,8764.024],[8790.5,.976765,4827e-7,98.665,286.4834,130.4909,8799.408],[8806.5,.9751091,4912e-7,99.0355,286.6557,129.3155,8799.408],[8822.5,.9756615,4801e-7,99.0227,286.6482,129.2989,8832.156],[8838.5,.9756551,48e-5,99.1309,286.8317,128.3723,8832.155],[8854.5,.9758114,4769e-7,99.2189,286.7057,128.3589,8864.867],[8870.5,.9756277,4813e-7,99.25,286.8974,127.3407,8864.867],[8886.5,.9756973,4798e-7,99.2659,286.8714,127.3282,8897.654],[8902.5,.9756714,4793e-7,99.3565,287.0819,126.403,8897.652],[8918.5,.9756133,4804e-7,99.463,286.9342,126.3805,8930.329],[8934.5,.9754718,4843e-7,99.4704,287.1584,125.4352,8930.33],[8950.5,.9753862,4859e-7,99.5162,287.1103,125.4139,8963.113],[8958.5,.9757041,4797e-7,99.4768,287.1546,125.4457,8963.108],[8974.5,.9757355,478e-6,99.5311,287.4293,124.5393,8963.106],[8990.5,.9757752,4774e-7,99.6562,287.2401,124.512,8995.79],[9006.5,.9757123,4798e-7,99.6065,287.5722,123.5909,8995.789],[9022.5,.9757788,4785e-7,99.6559,287.4807,123.5722,9028.605],[9038.5,.9757573,4773e-7,99.6897,287.7674,122.6566,9028.603],[9054.5,.97578,477e-6,99.8158,287.5654,122.6296,9061.258],[9070.5,.9757432,4789e-7,99.7825,287.8936,121.726,9061.257],[9086.5,.97578,4782e-7,99.8343,287.8151,121.7066,9094.047],[9102.5,.97574,4779e-7,99.8419,288.118,120.8125,9094.045],[9118.5,.9758034,4767e-7,99.9593,287.9281,120.7797,9126.725],[9134.5,.9757254,4788e-7,99.9377,288.2266,119.877,9126.724],[9150.5,.9757718,4778e-7,99.9919,288.1594,119.8521,9159.465],[9166.5,.9757193,4787e-7,99.949,288.5291,118.9824,9159.462],[9182.5,.9758424,4762e-7,100.0407,288.3711,118.9478,9192.171],[9198.5,.9757478,4783e-7,100.0243,288.6656,118.043,9192.17],[9214.5,.9757819,4775e-7,100.0696,288.6075,118.0162,9224.9],[9230.5,.9757696,478e-6,100.0077,289.0331,117.1625,9224.897],[9246.5,.9759296,4746e-7,100.0549,288.9285,117.1334,9257.627],[9262.5,.9758157,477e-6,100.0717,289.1721,116.207,9257.627],[9278.5,.9758639,4759e-7,100.0977,289.1262,116.1961,9290.358],[9294.5,.9758353,4765e-7,100.0743,289.5222,115.3257,9290.356],[9310.5,.975766,4777e-7,100.0755,289.4824,115.3184,9323.07],[9318.5,.9756557,48e-5,100.1358,289.3724,115.2872,9323.07],[9334.5,.9754951,4832e-7,100.1623,289.5373,114.3803,9323.068],[9350.5,.9753082,4869e-7,100.1572,289.5844,114.3642,9355.797],[9366.5,.9752808,4872e-7,100.1543,289.8992,113.5308,9355.795],[9382.5,.9751711,4894e-7,100.1737,289.8662,113.5074,9388.496],[9398.5,.975021,492e-6,100.2045,290.0362,112.6401,9388.494],[9414.5,.9748299,4958e-7,100.196,290.0884,112.6279,9421.172],[9430.5,.9748245,4961e-7,100.2057,290.3717,111.8157,9421.17],[9446.5,.9747374,4978e-7,100.1952,290.3819,111.8047,9453.861],[9462.5,.9746543,4994e-7,100.2263,290.5616,110.9696,9453.86],[9478.5,.9744583,5033e-7,100.2124,290.6052,110.9714,9486.553],[9494.5,.974419,5039e-7,100.2252,290.8727,110.163,9486.552],[9510.5,.9743388,5054e-7,100.1899,290.9253,110.1718,9519.221],[9526.5,.9743246,5057e-7,100.2469,291.086,109.3458,9519.221],[9542.5,.9741323,5096e-7,100.2339,291.1144,109.362,9551.899],[9558.5,.974041,5101e-7,100.2569,291.3505,108.5835,9551.898],[9574.5,.973956,5117e-7,100.2146,291.4352,108.6044,9584.451],[9590.5,.9739838,5125e-7,100.2877,291.5493,107.744,9584.45],[9606.5,.9738045,516e-6,100.2865,291.5544,107.7607,9617.128],[9670.5,.9734199,5231e-7,100.3183,292.015,106.2192,9682.419],[9798.5,.972878,5341e-7,100.286,293.2228,103.2961,9813.122],[10054.5,.9719461,5525e-7,100.1687,295.885,97.8619,10041.817],[10310.5,.9711646,568e-6,100.0887,298.1176,92.6289,10303.177],[10326.5,.9711554,5681e-7,100.0749,298.1566,92.6456,10335.847],[10390.5,.9710183,571e-6,100.0871,298.6675,91.3549,10401.184],[10470.5,.9709678,5717e-7,100.1116,299.3706,89.431,10466.521]],parker:[[6805.5,.6598131,.2077053,5.6218,139.3089,359.493,6884.04],[6837.5,.6600322,.207546,5.6225,139.3073,359.4938,6884.021],[6845.5,.6600517,.2075348,5.6227,139.3087,359.4927,6884.02],[6853.5,.699482,.1658871,3.3632,90.1465,56.7457,6883.644],[7109.5,.6994583,.1658988,3.3609,90.1224,56.7694,7183.244],[7237.5,.6994683,.1658927,3.3609,90.1224,56.7691,7183.245],[7269.5,.6994773,.1658869,3.3609,90.1224,56.7691,7333.041],[7285.5,.6994912,.1658788,3.3609,90.123,56.7685,7333.04],[7293.5,.6995084,.1658687,3.3609,90.1237,56.7681,7333.039],[7301.5,.7418715,.1295991,3.3952,76.6173,77.5091,7332.9],[7429.5,.7418261,.1296249,3.3948,76.6291,77.4943,7462.85],[7493.5,.7418607,.1296103,3.3948,76.6292,77.4933,7462.852],[7501.5,.7922646,.09466,3.3834,76.3434,70.7177,7462.538],[7629.5,.7922875,.0946472,3.3842,76.3639,70.6967,7574.888],[7693.5,.7922848,.094646,3.3842,76.3632,70.6972,7687.236],[7709.5,.7922932,.0946447,3.3842,76.3631,70.6977,7687.237],[7717.5,.7923082,.0946384,3.3842,76.3625,70.6981,7687.237],[7725.5,.8266306,.0742763,3.3969,76.6821,66.0247,7686.438],[7853.5,.8265975,.0742927,3.395,76.6551,66.0529,7891.3],[7917.5,.8265977,.0742921,3.395,76.6542,66.0541,7891.3],[7949.5,.8266087,.0742871,3.395,76.6527,66.0559,7993.731],[7957.5,.8267009,.074245,3.395,76.6524,66.0575,7993.727],[7965.5,.8498289,.0617446,3.3908,76.363,69.3007,7994.851],[8221.5,.8498092,.0617536,3.3908,76.3599,69.3055,8187.452],[8477.5,.8497745,.0617635,3.3907,76.3545,69.312,8476.355],[8605.5,.8497832,.0617648,3.3907,76.3553,69.3115,8572.658],[8621.5,.8497944,.0617599,3.3906,76.3531,69.3137,8668.959],[8629.5,.8498253,.0617462,3.3906,76.3511,69.3159,8668.958],[8637.5,.8667452,.0531699,3.3948,76.6438,71.3877,8670.478],[8893.5,.8667181,.0531802,3.3954,76.6548,71.3756,8854.599],[9021.5,.866715,.0531814,3.3953,76.6468,71.3839,9038.719],[9053.5,.8667152,.0531812,3.3953,76.6466,71.3836,9038.72],[9069.5,.8667288,.0531759,3.3953,76.6467,71.3832,9038.72],[9077.5,.882031,.0458279,3.3954,76.6496,68.4558,9035.546],[9333.5,.8819169,.0458758,3.3913,76.4904,68.6186,9300.896],[9461.5,.8819256,.0458718,3.3912,76.4855,68.6245,9477.794],[9973.5,.8820363,.0458204,3.3911,76.4799,68.6435,10008.381],[10485.5,.8820433,.0458122,3.3909,76.4738,68.6544,10450.454],[10997.5,.8820105,.0458209,3.3908,76.469,68.6606,10980.873],[11253.5,.8819797,.0458344,3.3907,76.4635,68.6675,11246.073],[11765.5,.8819403,.0458545,3.3904,76.4536,68.6849,11776.528],[11893.5,.8819481,.0458519,3.3904,76.4521,68.6866,11864.943],[11957.5,.8819507,.0458494,3.3903,76.4448,68.6941,11953.359],[11989.5,.8819647,.0458449,3.3902,76.4445,68.6944,11953.359],[12021.5,.8818783,.0458853,3.3908,76.4696,68.613,12041.684],[12045.5,.8818743,.0458857,3.3908,76.4695,68.6125,12041.684]],jwst:[[8030.5,21089,259020,-113575],[8038.5,-83545,786858,-325078],[8046.5,-179580,1059168,-406451],[8054.5,-279295,1219805,-425390],[8062.5,-375889,1307312,-400632],[8070.5,-481764,1351146,-340866],[8078.5,-614569,1339871,-253207],[8086.5,-757265,1257949,-146648],[8094.5,-893557,1116106,-29060],[8102.5,-1028602,912803,91862],[8110.5,-1140484,630164,204019],[8118.5,-1190222,284537,293982],[8126.5,-1169918,-85633,351024],[8134.5,-1082435,-462054,366247],[8142.5,-921019,-815050,336753],[8150.5,-706740,-1100105,269565],[8158.5,-486913,-1311090,176735],[8166.5,-276792,-1467329,68077],[8174.5,-78440,-1567960,-46742],[8182.5,83067,-1614285,-157598],[8190.5,199478,-1637465,-258420],[8198.5,290333,-1650004,-345169],[8206.5,358266,-1642280,-412349],[8214.5,394069,-1629865,-456127],[8222.5,420417,-1627994,-476082],[8230.5,457743,-1621203,-471187],[8238.5,496532,-1599504,-440010],[8246.5,544633,-1575053,-385041],[8254.5,623526,-1534155,-309596],[8262.5,725352,-1449485,-215636],[8270.5,832623,-1324526,-107824],[8278.5,952591,-1157434,6145],[8286.5,1076355,-923415,119317],[8294.5,1165235,-621099,223107],[8302.5,1203347,-276781,304470],[8310.5,1186165,97897,351464],[8318.5,1092388,483100,358016],[8326.5,923223,826349,322665],[8334.5,720307,1100116,250939],[8342.5,510306,1314258,154726],[8350.5,298196,1465668,45917],[8358.5,111125,1550038,-67296],[8366.5,-30207,1594403,-176465],[8374.5,-141060,1620693,-273103],[8382.5,-226313,1621986,-352818],[8390.5,-275409,1609656,-412243],[8398.5,-304419,1607174,-446746],[8406.5,-340539,1604061,-454434],[8414.5,-380291,1587901,-436402],[8422.5,-425541,1568624,-392880],[8430.5,-502343,1539726,-324731],[8438.5,-609074,1471064,-236867],[8446.5,-727019,1357960,-134307],[8454.5,-858825,1203841,-21483],[8462.5,-1001234,983427,93137],[8470.5,-1116377,688307,198314],[8478.5,-1178565,343655,283490],[8486.5,-1185149,-32542,337477],[8494.5,-1117555,-423437,350417],[8502.5,-971013,-780765,321488],[8510.5,-784011,-1068730,258762],[8518.5,-588786,-1296255,171161],[8526.5,-389843,-1466148,68195],[8534.5,-206877,-1569554,-39377],[8542.5,-66045,-1627996,-143761],[8550.5,43061,-1666505,-240332],[8558.5,131199,-1680947,-323250],[8566.5,185046,-1674957,-387086],[8574.5,213737,-1674017,-430270],[8582.5,244397,-1676087,-451194],[8590.5,278365,-1664714,-447231],[8598.5,311820,-1650977,-419035],[8606.5,369314,-1635839,-369112],[8614.5,460122,-1593192,-298536],[8622.5,565744,-1512988,-209744],[8630.5,689984,-1401799,-108768],[8638.5,838735,-1238474,-1066],[8646.5,984316,-1001776,107550],[8654.5,1098424,-707019,206533],[8662.5,1175166,-363233,283725],[8670.5,1191752,26033,329511],[8678.5,1119921,420074,336543],[8686.5,980940,767978,303077],[8694.5,808608,1058871,236534],[8702.5,613118,1291506,148307],[8710.5,415292,1449191,47010],[8718.5,249378,1544980,-58765],[8726.5,117644,1608161,-159775],[8734.5,7917,1639990,-250168],[8742.5,-66155,1641947,-326189],[8750.5,-104941,1640529,-382577],[8758.5,-137430,1644275,-415489],[8766.5,-171030,1636911,-424789],[8774.5,-201398,1625242,-409810],[8782.5,-250559,1618047,-369724],[8790.5,-336755,1590086,-307529],[8798.5,-445315,1525470,-227193],[8806.5,-573130,1429348,-131537],[8814.5,-731766,1285393,-25961],[8822.5,-897262,1066456,80599],[8830.5,-1036385,780209,179551],[8838.5,-1138179,442245,260809],[8846.5,-1183442,53779,311298],[8854.5,-1140811,-348972,322678],[8862.5,-1021825,-711339,296116],[8870.5,-866318,-1015474,237702],[8878.5,-686696,-1263796,155558],[8886.5,-498215,-1442002,60601],[8894.5,-334928,-1553753,-37902],[8902.5,-205722,-1630202,-134745],[8910.5,-97065,-1677198,-224056],[8918.5,-17819,-1690559,-299549],[8926.5,23757,-1693800,-358411],[8934.5,53270,-1701494,-398813],[8942.5,83721,-1699885,-417386],[8950.5,106770,-1690478,-412994],[8958.5,139662,-1688360,-387473],[8966.5,205399,-1676522,-341231],[8974.5,295606,-1634533,-275071],[8982.5,404288,-1569855,-193484],[8990.5,547774,-1472323,-100825],[8998.5,716228,-1312689,-703],[9006.5,877817,-1088049,99693],[9014.5,1024818,-808267,190150],[9022.5,1141933,-463473,261428],[9030.5,1187667,-66516,303754],[9038.5,1147159,328575,308541],[9046.5,1044920,688372,276145],[9054.5,895809,1002182,214690],[9062.5,711899,1247040,132732],[9070.5,533374,1414211,38575],[9078.5,382046,1529493,-58094],[9086.5,249801,1606632,-150118],[9094.5,144927,1639066,-233574],[9102.5,82258,1648438,-303047],[9110.5,43639,1657850,-353511],[9118.5,8997,1658821,-383596],[9126.5,-14316,1650042,-392121],[9134.5,-38699,1648959,-377025],[9142.5,-93592,1646954,-339370],[9150.5,-177500,1619328,-282452],[9158.5,-282393,1568860,-207951],[9166.5,-423713,1491777,-118995],[9174.5,-600012,1355960,-22463],[9182.5,-779408,1150898,75164],[9190.5,-946550,886255,166793],[9198.5,-1090989,554388,240936],[9206.5,-1169851,160747,285583],[9214.5,-1158621,-244076,294817],[9222.5,-1078514,-615545,268766],[9230.5,-949469,-943838,211907],[9238.5,-781684,-1208460,134362],[9246.5,-609111,-1395087,46523],[9254.5,-462197,-1525525,-45105],[9262.5,-333387,-1618321,-134739],[9270.5,-225971,-1667499,-215559],[9278.5,-158052,-1685678,-283587],[9286.5,-118284,-1701062,-336993],[9294.5,-84754,-1709068,-372022],[9302.5,-62054,-1703553,-386206],[9310.5,-47203,-1703240,-380484],[9318.5,-9997,-1707767,-355007],[9326.5,55103,-1694280,-309457],[9334.5,137612,-1662008,-246798],[9342.5,253037,-1615489,-171042],[9350.5,410038,-1527179,-84409],[9358.5,585093,-1378746,8487],[9366.5,763856,-1178418,99635],[9374.5,945306,-914382,181813],[9382.5,1094970,-572975,246609],[9390.5,1171200,-183467,282850],[9398.5,1173427,210846,283708],[9406.5,1108182,588887,251180],[9414.5,977690,921790,191546],[9422.5,813170,1176513,112298],[9430.5,654819,1362868,23657],[9438.5,507959,1500436,-65901],[9446.5,374076,1584323,-151711],[9454.5,277984,1622616,-228562],[9462.5,218158,1645419,-290702],[9470.5,172309,1659034,-335548],[9478.5,141978,1654594,-361823],[9486.5,127949,1651536,-366576],[9494.5,101873,1658465,-349267],[9502.5,47223,1654001,-312384],[9510.5,-25923,1632818,-257083],[9518.5,-130102,1601282,-185005],[9526.5,-281875,1536945,-101322],[9534.5,-462004,1413228,-11538],[9542.5,-651899,1234469,79796],[9550.5,-850212,993508,164336],[9558.5,-1028616,670026,230704],[9566.5,-1139027,285332,269904],[9574.5,-1170494,-113885,275890],[9582.5,-1132696,-501084,246740],[9590.5,-1026065,-850345,188912],[9598.5,-875897,-1126466,113239],[9606.5,-725259,-1329489,28052],[9614.5,-585379,-1483682,-60377],[9622.5,-454525,-1586507,-144472],[9630.5,-353688,-1639460,-219128],[9638.5,-291363,-1671361,-282134],[9646.5,-244534,-1693780,-329790],[9654.5,-211108,-1697326,-358613],[9662.5,-198077,-1694918,-368492],[9670.5,-181886,-1704013,-359632],[9678.5,-142216,-1707048,-330793],[9686.5,-86380,-1694855,-283687],[9694.5,-8593,-1678784,-222065],[9702.5,114571,-1644128,-147648],[9710.5,273401,-1563699,-63437],[9718.5,449701,-1437299,24241],[9726.5,648939,-1262919,109357],[9734.5,856803,-1013001,186026],[9742.5,1029740,-686693,244293],[9750.5,1143509,-315805,273926],[9758.5,1192500,80132,270626],[9766.5,1160202,473845,235326],[9774.5,1053692,816189,172839],[9782.5,917827,1085714,93082],[9790.5,775336,1297572,6299],[9798.5,628563,1451801,-81266],[9806.5,501017,1541917,-164314],[9814.5,411467,1594975,-236301],[9822.5,344975,1630364,-293570],[9830.5,294228,1640999,-334570],[9838.5,271295,1637972,-355965],[9846.5,257767,1643751,-355805],[9854.5,226634,1650574,-335566],[9862.5,180826,1643792,-296302],[9870.5,116436,1635600,-238437],[9878.5,8529,1618278,-165881],[9886.5,-144157,1561122,-83790],[9894.5,-320789,1458236,4536],[9902.5,-524313,1308941,93137],[9910.5,-748268,1087277,172593],[9918.5,-948866,780919,234046],[9926.5,-1093927,418789,269265],[9934.5,-1174087,25387,270122],[9942.5,-1174028,-375866,235858],[9950.5,-1092643,-735401,174781],[9958.5,-971234,-1023094,96447],[9966.5,-841279,-1250666,8661],[9974.5,-703739,-1423731,-79857],[9982.5,-577401,-1533027,-162239],[9990.5,-486009,-1598215,-235326],[9998.5,-419277,-1645126,-295545],[10006.5,-366023,-1667618,-338428],[10014.5,-338007,-1670218,-362833],[10022.5,-327278,-1677848,-368833],[10030.5,-304313,-1688824,-354662],[10038.5,-268611,-1687923,-320794],[10046.5,-222620,-1684511,-270501],[10054.5,-141286,-1681997,-205677],[10062.5,-15977,-1652078,-128136],[10070.5,136906,-1584826,-43185],[10078.5,318497,-1485328,43510],[10086.5,536009,-1329915,127734],[10094.5,758071,-1096645,201646],[10102.5,952385,-797768,255037],[10110.5,1108188,-446670,280214],[10118.5,1198074,-50523,272663],[10126.5,1196609,345695,231438],[10134.5,1125801,691738,163421],[10142.5,1021163,981862,80049],[10150.5,890123,1216223,-10201],[10158.5,750341,1379862,-100798],[10166.5,635369,1483383,-184204],[10174.5,545536,1555262,-255244],[10182.5,470039,1596231,-311701],[10190.5,421876,1605877,-350159],[10198.5,401061,1612055,-367255],[10206.5,379540,1622956,-363343],[10214.5,348161,1623808,-339247],[10222.5,312403,1622292,-294489],[10230.5,248104,1627090,-231739],[10238.5,136814,1615120,-155833],[10246.5,-7710,1567850,-69935],[10254.5,-184223,1490838,21678],[10262.5,-402689,1364872,110976],[10270.5,-640164,1160068,189813],[10278.5,-857924,882556,250629],[10286.5,-1041023,546130,282835],[10294.5,-1165229,157605,278571],[10302.5,-1197390,-245363,239224],[10310.5,-1151446,-605828,172380],[10318.5,-1065005,-908885,86894],[10326.5,-950925,-1159400,-6820],[10334.5,-820740,-1342068,-99143],[10342.5,-708031,-1461111,-185113],[10350.5,-621598,-1544912,-260600],[10358.5,-547039,-1599970,-320255],[10366.5,-494648,-1621090,-361579],[10374.5,-471492,-1631415,-384199],[10382.5,-453174,-1647216,-386137],[10390.5,-426243,-1653837,-366409],[10398.5,-398240,-1654488,-327630],[10406.5,-352955,-1664126,-271854],[10414.5,-265484,-1666252,-200107],[10422.5,-144912,-1640996,-116841],[10430.5,3807,-1593688,-27661],[10438.5,197284,-1515196,63625],[10446.5,424585,-1373e3,151018],[10454.5,654378,-1163303,225130],[10462.5,873925,-895187,277401],[10470.5,1066398,-558877,300722],[10478.5,1186624,-171353,288185],[10486.5,1219957,214246,240172],[10494.5,1192012,564257,165817],[10502.5,1114228,872868,75307],[10510.5,997290,1117950,-22795],[10518.5,876273,1289343,-119343],[10526.5,773305,1412517,-206799],[10534.5,679432,1497881,-281723],[10542.5,602928,1539394,-340272],[10550.5,560457,1556453,-377869],[10558.5,533241,1573251,-393434],[10566.5,503588,1581950,-387254],[10574.5,477834,1581154,-358207],[10582.5,444224,1590829,-307324],[10590.5,373383,1602168,-238966],[10598.5,264900,1591696,-156346],[10606.5,127286,1561736,-62632],[10614.5,-57005,1507223,35095],[10622.5,-286478,1395714,129089],[10630.5,-528813,1212695,212574],[10638.5,-767225,967448,275537],[10646.5,-986297,651557,306456],[10654.5,-1142250,272375,299334],[10662.5,-1207758,-116930,255422],[10670.5,-1204626,-475102,180803],[10678.5,-1150675,-793189,86552],[10686.5,-1051885,-1054199,-14701],[10694.5,-941090,-1241509,-114862],[10702.5,-845183,-1375729,-208237],[10710.5,-758645,-1474805,-288339],[10718.5,-683088,-1530258,-350732],[10726.5,-637823,-1556041,-394290],[10734.5,-612428,-1578432,-416657],[10742.5,-584320,-1594868,-415464],[10750.5,-559969,-1598774,-392205],[10758.5,-535012,-1609220,-348765],[10766.5,-480901,-1627546,-285689],[10774.5,-391169,-1629576,-206194],[10782.5,-276103,-1615724,-115907],[10790.5,-121015,-1589092,-18729],[10798.5,84386,-1521737,80637],[10806.5,314957,-1394356,173527],[10814.5,555615,-1212962,251368],[10822.5,802944,-967427,306438],[10830.5,1019597,-644441,328991],[10838.5,1165038,-276730,312435],[10846.5,1238559,92145,259493],[10854.5,1249093,446340,178620],[10862.5,1194643,760318,79197],[10870.5,1101244,1005083,-27661],[10878.5,1006090,1187592,-131522],[10886.5,910841,1327026,-226674],[10894.5,818222,1416029,-308274],[10902.5,750886,1460337,-370560],[10910.5,709755,1490926,-410501],[10918.5,672885,1511925,-427669],[10926.5,642115,1516767,-420161],[10934.5,620512,1523731,-387215],[10942.5,578612,1543328,-332139],[10950.5,501999,1554841,-257873],[10958.5,399064,1551986,-166781],[10966.5,257780,1542638,-64675],[10974.5,61064,1501920,40789],[10982.5,-172961,1402862,143260],[10990.5,-423150,1247518,234113],[10998.5,-687103,1028067,300916],[11006.5,-932715,726857,333470],[11014.5,-1111222,367261,326085],[11022.5,-1214016,-1425,278085],[11030.5,-1251391,-357501,196715],[11038.5,-1222932,-680683,95535],[11046.5,-1147293,-937967,-13819],[11054.5,-1064043,-1130467,-123252],[11062.5,-981998,-1279163,-224368],[11070.5,-897341,-1381708,-310387],[11078.5,-832273,-1437017,-378699],[11086.5,-793470,-1473485,-426303],[11094.5,-760488,-1503384,-449570],[11102.5,-729935,-1515624,-448229],[11110.5,-710045,-1525259,-423787],[11118.5,-678566,-1547872,-376136],[11126.5,-614169,-1567731,-306981],[11134.5,-526547,-1574448,-221526],[11142.5,-408402,-1578624,-123666],[11150.5,-238355,-1566047,-17258],[11158.5,-25551,-1506523,90086],[11166.5,210231,-1400307,189744],[11174.5,471107,-1243424,274106],[11182.5,741271,-1010597,333117],[11190.5,973294,-705291,355754],[11198.5,1145306,-363855,337868],[11206.5,1256747,-8016,282274],[11214.5,1294654,342759,195806],[11222.5,1264613,646839,89604],[11230.5,1203871,887417,-23521],[11238.5,1131066,1080851,-134790],[11246.5,1043817,1224261,-237958],[11254.5,963410,1310781,-325736],[11262.5,908866,1364141,-392931],[11270.5,863881,1403963,-437937],[11278.5,823308,1422338,-457982],[11286.5,798045,1429244,-450604],[11294.5,772236,1449075,-417249],[11302.5,719429,1471978,-360348],[11310.5,642438,1485407,-281183],[11318.5,539659,1499482,-183839],[11326.5,384384,1506628,-75518],[11334.5,177642,1474851,37954],[11342.5,-60346,1395109,149301],[11350.5,-328975,1267150,246839],[11358.5,-617927,1063517,318697],[11366.5,-880338,777687,355036],[11374.5,-1082261,444764,348451],[11382.5,-1222083,93020,298244],[11390.5,-1289409,-258548,214337],[11398.5,-1283342,-571118,109441],[11406.5,-1239418,-819299,-6051],[11414.5,-1182417,-1017751,-121660],[11422.5,-1110430,-1170851,-228046],[11430.5,-1038083,-1267482,-320241],[11438.5,-988829,-1327019,-394467],[11446.5,-951757,-1373119,-445686],[11454.5,-914617,-1400667,-471614],[11462.5,-890583,-1412714,-472934],[11470.5,-870509,-1434100,-448732],[11478.5,-827361,-1463655,-399137],[11486.5,-759978,-1483834,-328050],[11494.5,-672229,-1504946,-239228],[11502.5,-540750,-1527302,-135536],[11510.5,-356128,-1522561,-23074],[11518.5,-138491,-1478047,89769],[11526.5,112693,-1396597,195949],[11534.5,398873,-1255573,286162],[11542.5,684320,-1033575,347852],[11550.5,932626,-752179,371929],[11558.5,1134249,-432316,354946],[11566.5,1273031,-85595,298360],[11574.5,1330191,250147,209756],[11582.5,1329690,536847,102153],[11590.5,1300456,775539,-13404],[11598.5,1243003,970934,-129119],[11606.5,1169894,1106522,-236280],[11614.5,1109950,1192020,-327624],[11622.5,1063109,1254724,-399763],[11630.5,1016263,1293369,-449298],[11638.5,982176,1308087,-472047],[11646.5,961723,1324765,-467309],[11654.5,926363,1352219,-436660],[11662.5,869186,1374849,-380084],[11670.5,795234,1398647,-299718]]};var Wf={voyager1:["map","kuiper"],voyager2:["map","kuiper"],newhorizons:["map","kuiper"],parker:["inner"],juno:["jupiter"],jwst:["earth"]},Xf=Math.sqrt(1266865319e-1*86400**2/1495978707e-1**3),Ac=[["voyager1","Voyager 1",1977,"It flew past Jupiter and Saturn and is now the farthest thing people have ever made."],["voyager2","Voyager 2",1977,"The only spacecraft that has visited Uranus and Neptune."],["newhorizons","New Horizons",2006,"It took the close photos of Pluto, Charon and Arrokoth."],["parker","Parker Solar Probe",2018,"It dives closer to the Sun than anything before it."],["juno","Juno",2011,"It circles Jupiter and took many of the photos here."],["jwst","Webb telescope",2021,"The space telescope behind the Webb photos. It stays about 1.5 million km from Earth."]].map(([e,t,i,a])=>{let r=Sc[e],n=e==="jwst";return{key:"s:"+e,id:e,tag:!0,where:Wf[e],name:t,year:i,line:a,near:n?"earth":e==="juno"?"jupiter":null,from:r[0][0],to:r[r.length-1][0],far:/voyager|pioneer|newhor/.test(e),at(s){if(s<r[0][0]||s>r[r.length-1][0])return null;if(!n)return rn(r,s,e==="juno"?Xf:void 0).map(h=>h*1495978707e-1);let o=Math.min(r.length-2,Math.max(0,Math.floor((s-r[0][0])/(r[1][0]-r[0][0])))),c=(s-r[o][0])/(r[o+1][0]-r[o][0]);return[1,2,3].map(h=>r[o][h]*(1-c)+r[o+1][h]*c)}}});var Bi=Math.PI,Rt=Bi*2,nn=Bi/180,sg=180/Bi,Jf=398600.8,ci=6378.135,ea=60/Math.sqrt(ci*ci*ci/Jf),vl=ci*ea/60,jf=1/ea,Ua=.001082616,qf=-253881e-11,Yf=-165597e-11,Oa=qf/Ua,sn=2/3,_l=1440/(2*Bi);function Kf(e,t){let i=[31,e%4===0?29:28,31,30,31,30,31,31,30,31,30,31],a=Math.floor(t),r=1,n=0;for(;a>n+i[r-1]&&r<12;)n+=i[r-1],r+=1;let s=r,o=a-n,c=(t-a)*24,h=Math.floor(c);c=(c-h)*60;let p=Math.floor(c),u=(c-p)*60;return{mon:s,day:o,hr:h,minute:p,sec:u}}function yc(e,t,i,a,r,n,s=0){return 367*e-Math.floor(7*(e+Math.floor((t+9)/12))*.25)+Math.floor(275*t/9)+i+17210135e-1+((s/6e4+n/60+r)/60+a)/24}function Sl(e,t,i,a,r,n,s=0){if(e instanceof Date){let o=e;return yc(o.getUTCFullYear(),o.getUTCMonth()+1,o.getUTCDate(),o.getUTCHours(),o.getUTCMinutes(),o.getUTCSeconds(),o.getUTCMilliseconds())}return yc(e,t,i,a,r,n,s)}function xc(e,t){let{e3:i,ee2:a,peo:r,pgho:n,pho:s,pinco:o,plo:c,se2:h,se3:p,sgh2:u,sgh3:d,sgh4:m,sh2:S,sh3:A,si2:_,si3:f,sl2:x,sl3:P,sl4:M,t:C,xgh2:E,xgh3:g,xgh4:T,xh2:R,xh3:G,xi2:I,xi3:F,xl2:Q,xl3:N,xl4:V,zmol:X,zmos:k}=e,{init:oe,opsmode:K}=t,{ep:$,inclp:de,nodep:fe,argpp:ee,mp:ne}=t,se,ge,Pe,me,ue,Le,Me,qe,Oe,Ee,ke,je,Je,Be,We,Xe,Ge,nt,O,$e,He,it=119459e-10,ve=.01675,Ke=.00015835218,Re=.0549;He=k+it*C,oe==="y"&&(He=k),$e=He+2*ve*Math.sin(He),Ge=Math.sin($e),Ee=.5*Ge*Ge-.25,ke=-.5*Ge*Math.cos($e);let Fe=h*Ee+p*ke,Qe=_*Ee+f*ke,b=x*Ee+P*ke+M*Ge,l=u*Ee+d*ke+m*Ge,W=S*Ee+A*ke;He=X+Ke*C,oe==="y"&&(He=X),$e=He+2*Re*Math.sin(He),Ge=Math.sin($e),Ee=.5*Ge*Ge-.25,ke=-.5*Ge*Math.cos($e);let le=a*Ee+i*ke,ie=I*Ee+F*ke,Se=Q*Ee+N*ke+V*Ge,_e=E*Ee+g*ke+T*Ge,D=R*Ee+G*ke;return je=Fe+le,We=Qe+ie,Xe=b+Se,Je=l+_e,Be=W+D,oe==="n"&&(je-=r,We-=o,Xe-=c,Je-=n,Be-=s,de+=We,$+=je,me=Math.sin(de),Pe=Math.cos(de),de>=.2?(Be/=me,Je-=Pe*Be,ee+=Je,fe+=Be,ne+=Xe):(Le=Math.sin(fe),ue=Math.cos(fe),se=me*Le,ge=me*ue,Me=Be*ue+We*Pe*Le,qe=-Be*Le+We*Pe*ue,se+=Me,ge+=qe,fe%=Rt,fe<0&&K==="a"&&(fe+=Rt),nt=ne+ee+Pe*fe,Oe=Xe+Je-We*fe*me,nt+=Oe,O=fe,fe=Math.atan2(se,ge),fe<0&&K==="a"&&(fe+=Rt),Math.abs(O-fe)>Bi&&(fe<O?fe+=Rt:fe-=Rt),ne+=Xe,ee=nt-ne-Pe*fe)),{ep:$,inclp:de,nodep:fe,argpp:ee,mp:ne}}function Zf(e){let{epoch:t,ep:i,argpp:a,tc:r,inclp:n,nodep:s,np:o}=e,c,h,p,u,d,m,S,A,_,f,x,P,M,C,E,g,T,R,G,I,F,Q,N,V,X,k,oe,K,$,de,fe,ee,ne,se,ge,Pe,me,ue,Le,Me,qe,Oe,Ee,ke,je,Je,Be,We,Xe,Ge,nt,O,$e,He,it,ve,Ke,Re,Fe,Qe,b,l,W,le=.01675,ie=.0549,Se=29864797e-13,_e=47968065e-14,D=.39785416,he=.91744867,Ae=.1945905,v=-.98088458,w=o,L=i,z=Math.sin(s),H=Math.cos(s),J=Math.sin(a),ce=Math.cos(a),B=Math.sin(n),Z=Math.cos(n),ae=L*L,we=1-ae,pe=Math.sqrt(we),Ue=0,be=0,at=0,It=0,di=0,Tt=t+18261.5+r/1440,Lt=(4.523602-.00092422029*Tt)%Rt,lt=Math.sin(Lt),Pt=Math.cos(Lt),ki=.91375164-.03568096*Pt,Gi=Math.sqrt(1-ki*ki),Nt=.089683511*lt/Gi,Ot=Math.sqrt(1-Nt*Nt),At=5.8351514+.001944368*Tt,ri=.39785416*lt/Gi,Rr=Ot*Pt+.91744867*Nt*lt;ri=Math.atan2(ri,Rr),ri+=At-Lt;let za=Math.cos(ri),ka=Math.sin(ri);I=Ae,F=v,V=he,X=D,Q=H,N=z,x=Se;let Ir=1/w,Aa=0;for(;Aa<2;)Aa+=1,c=I*Q+F*V*N,p=-F*Q+I*V*N,S=-I*N+F*V*Q,A=F*X,_=F*N+I*V*Q,f=I*X,h=Z*S+B*A,u=Z*_+B*f,d=-B*S+Z*A,m=-B*_+Z*f,P=c*ce+h*J,M=p*ce+u*J,C=-c*J+h*ce,E=-p*J+u*ce,g=d*J,T=m*J,R=d*ce,G=m*ce,b=12*P*P-3*C*C,l=24*P*M-6*C*E,W=12*M*M-3*E*E,O=3*(c*c+h*h)+b*ae,$e=6*(c*p+h*u)+l*ae,He=3*(p*p+u*u)+W*ae,it=-6*c*d+ae*(-24*P*R-6*C*g),ve=-6*(c*m+p*d)+ae*(-24*(M*R+P*G)+-6*(C*T+E*g)),Ke=-6*p*m+ae*(-24*M*G-6*E*T),Re=6*h*d+ae*(24*P*g-6*C*R),Fe=6*(u*d+h*m)+ae*(24*(M*g+P*T)-6*(E*R+C*G)),Qe=6*u*m+ae*(24*M*T-6*E*G),O=O+O+we*b,$e=$e+$e+we*l,He=He+He+we*W,Be=x*Ir,Je=-.5*Be/pe,We=Be*pe,je=-15*L*We,Xe=P*C+M*E,Ge=M*C+P*E,nt=M*E-P*C,Aa===1&&(k=je,oe=Je,K=Be,$=We,de=Xe,fe=Ge,ee=nt,ne=O,se=$e,ge=He,Pe=it,me=ve,ue=Ke,Le=Re,Me=Fe,qe=Qe,Oe=b,Ee=l,ke=W,I=za,F=ka,V=ki,X=Gi,Q=Ot*H+Nt*z,N=z*Ot-H*Nt,x=_e);let ya=(4.7199672+(.2299715*Tt-At))%Rt,Ga=(6.2565837+.017201977*Tt)%Rt,y=2*k*fe,U=2*k*ee,te=2*oe*me,Y=2*oe*(ue-Pe),j=-2*K*se,ye=-2*K*(ge-ne),Te=-2*K*(-21-9*ae)*le,xe=2*$*Ee,Ie=2*$*(ke-Oe),Ve=-18*$*le,et=-2*oe*Me,ot=-2*oe*(qe-Le),De=2*je*Ge,pt=2*je*nt,Mt=2*Je*ve,gt=2*Je*(Ke-it),_t=-2*Be*$e,xt=-2*Be*(He-O),ze=-2*Be*(-21-9*ae)*ie,Vt=2*We*l,Hi=2*We*(W-b),Vi=-18*We*ie,Gt=-2*Je*Fe,Ha=-2*Je*(Qe-Re);return{snodm:z,cnodm:H,sinim:B,cosim:Z,sinomm:J,cosomm:ce,day:Tt,e3:pt,ee2:De,em:L,emsq:ae,gam:At,peo:Ue,pgho:It,pho:di,pinco:be,plo:at,rtemsq:pe,se2:y,se3:U,sgh2:xe,sgh3:Ie,sgh4:Ve,sh2:et,sh3:ot,si2:te,si3:Y,sl2:j,sl3:ye,sl4:Te,s1:je,s2:Je,s3:Be,s4:We,s5:Xe,s6:Ge,s7:nt,ss1:k,ss2:oe,ss3:K,ss4:$,ss5:de,ss6:fe,ss7:ee,sz1:ne,sz2:se,sz3:ge,sz11:Pe,sz12:me,sz13:ue,sz21:Le,sz22:Me,sz23:qe,sz31:Oe,sz32:Ee,sz33:ke,xgh2:Vt,xgh3:Hi,xgh4:Vi,xh2:Gt,xh3:Ha,xi2:Mt,xi3:gt,xl2:_t,xl3:xt,xl4:ze,nm:w,z1:O,z2:$e,z3:He,z11:it,z12:ve,z13:Ke,z21:Re,z22:Fe,z23:Qe,z31:b,z32:l,z33:W,zmol:ya,zmos:Ga}}function $f(e){let{cosim:t,argpo:i,s1:a,s2:r,s3:n,s4:s,s5:o,sinim:c,ss1:h,ss2:p,ss3:u,ss4:d,ss5:m,sz1:S,sz3:A,sz11:_,sz13:f,sz21:x,sz23:P,sz31:M,sz33:C,t:E,tc:g,gsto:T,mo:R,mdot:G,no:I,nodeo:F,nodedot:Q,xpidot:N,z1:V,z3:X,z11:k,z13:oe,z21:K,z23:$,z31:de,z33:fe,ecco:ee,eccsq:ne}=e,{emsq:se,em:ge,argpm:Pe,inclm:me,mm:ue,nm:Le,nodem:Me,irez:qe,atime:Oe,d2201:Ee,d2211:ke,d3210:je,d3222:Je,d4410:Be,d4422:We,d5220:Xe,d5232:Ge,d5421:nt,d5433:O,dedt:$e,didt:He,dmdt:it,dnodt:ve,domdt:Ke,del1:Re,del2:Fe,del3:Qe,xfact:b,xlamo:l,xli:W,xni:le}=e,ie,Se,_e,D,he,Ae,v,w,L,z,H,J,ce,B,Z,ae,we,pe,Ue,be,at,It,di,Tt,Lt,lt,Pt,ki,Gi,Nt,Ot,At,ri=17891679e-13,Rr=21460748e-13,za=22123015e-14,ka=17891679e-13,Ir=73636953e-16,Aa=21765803e-16,ya=.0043752690880113,Ga=37393792e-14,y=11428639e-14,U=.00015835218,te=119459e-10;qe=0,Le<.0052359877&&Le>.0034906585&&(qe=1),Le>=.00826&&Le<=.00924&&ge>=.5&&(qe=2);let Y=h*te*m,j=p*te*(_+f),ye=-te*u*(S+A-14-6*se),Te=d*te*(M+C-6),xe=-te*p*(x+P);(me<.052359877||me>Bi-.052359877)&&(xe=0),c!==0&&(xe/=c);let Ie=Te-t*xe;$e=Y+a*U*o,He=j+r*U*(k+oe),it=ye-U*n*(V+X-14-6*se);let Ve=s*U*(de+fe-6),et=-U*r*(K+$);(me<.052359877||me>Bi-.052359877)&&(et=0),Ke=Ie+Ve,ve=xe,c!==0&&(Ke-=t/c*et,ve+=et/c);let ot=0,De=(T+g*ya)%Rt;if(ge+=$e*E,me+=He*E,Pe+=Ke*E,Me+=ve*E,ue+=it*E,qe!==0){if(Nt=(Le/ea)**sn,qe===2){Ot=t*t;let pt=ge;ge=ee;let Mt=se;se=ne,At=ge*se,B=-.306-(ge-.64)*.44,ge<=.65?(Z=3.616-13.247*ge+16.29*se,we=-19.302+117.39*ge-228.419*se+156.591*At,pe=-18.9068+109.7927*ge-214.6334*se+146.5816*At,Ue=-41.122+242.694*ge-471.094*se+313.953*At,be=-146.407+841.88*ge-1629.014*se+1083.435*At,at=-532.114+3017.977*ge-5740.032*se+3708.276*At):(Z=-72.099+331.819*ge-508.738*se+266.724*At,we=-346.844+1582.851*ge-2415.925*se+1246.113*At,pe=-342.585+1554.908*ge-2366.899*se+1215.972*At,Ue=-1052.797+4758.686*ge-7193.992*se+3651.957*At,be=-3581.69+16178.11*ge-24462.77*se+12422.52*At,ge>.715?at=-5149.66+29936.92*ge-54087.36*se+31324.56*At:at=1464.74-4664.75*ge+3763.64*se),ge<.7?(Tt=-919.2277+4988.61*ge-9064.77*se+5542.21*At,It=-822.71072+4568.6173*ge-8491.4146*se+5337.524*At,di=-853.666+4690.25*ge-8624.77*se+5341.4*At):(Tt=-37995.78+161616.52*ge-229838.2*se+109377.94*At,It=-51752.104+218913.95*ge-309468.16*se+146349.42*At,di=-40023.88+170470.89*ge-242699.48*se+115605.82*At),Lt=c*c,ie=.75*(1+2*t+Ot),Se=1.5*Lt,D=1.875*c*(1-2*t-3*Ot),he=-1.875*c*(1+2*t-3*Ot),v=35*Lt*ie,w=39.375*Lt*Lt,L=9.84375*c*(Lt*(1-2*t-5*Ot)+.33333333*(-2+4*t+6*Ot)),z=c*(4.92187512*Lt*(-2-4*t+10*Ot)+6.56250012*(1+2*t-3*Ot)),H=29.53125*c*(2-8*t+Ot*(-12+8*t+10*Ot)),J=29.53125*c*(-2-8*t+Ot*(12+8*t-10*Ot)),ki=Le*Le,Gi=Nt*Nt,Pt=3*ki*Gi,lt=Pt*ka,Ee=lt*ie*B,ke=lt*Se*Z,Pt*=Nt,lt=Pt*Ga,je=lt*D*we,Je=lt*he*pe,Pt*=Nt,lt=2*Pt*Ir,Be=lt*v*Ue,We=lt*w*be,Pt*=Nt,lt=Pt*y,Xe=lt*L*at,Ge=lt*z*di,lt=2*Pt*Aa,nt=lt*H*It,O=lt*J*Tt,l=(R+F+F-(De+De))%Rt,b=G+it+2*(Q+ve-ya)-I,ge=pt,se=Mt}qe===1&&(ce=1+se*(-2.5+.8125*se),we=1+2*se,ae=1+se*(-6+6.60937*se),ie=.75*(1+t)*(1+t),_e=.9375*c*c*(1+3*t)-.75*(1+t),Ae=1+t,Ae=1.875*Ae*Ae*Ae,Re=3*Le*Le*Nt*Nt,Fe=2*Re*ie*ce*ri,Qe=3*Re*Ae*ae*za*Nt,Re=Re*_e*we*Rr*Nt,l=(R+F+i-De)%Rt,b=G+N+it+Ke+ve-(I+ya)),W=l,le=I,Oe=0,Le=I+ot}return{em:ge,argpm:Pe,inclm:me,mm:ue,nm:Le,nodem:Me,irez:qe,atime:Oe,d2201:Ee,d2211:ke,d3210:je,d3222:Je,d4410:Be,d4422:We,d5220:Xe,d5232:Ge,d5421:nt,d5433:O,dedt:$e,didt:He,dmdt:it,dndt:ot,dnodt:ve,domdt:Ke,del1:Re,del2:Fe,del3:Qe,xfact:b,xlamo:l,xli:W,xni:le}}function Mc(e){let t=(e-2451545)/36525,i=-62e-7*t*t*t+.093104*t*t+(876600*3600+8640184812866e-6)*t+67310.54841;return i=i*nn/240%Rt,i<0&&(i+=Rt),i}function Qf(e,t,i,a,r,n,s){return e instanceof Date?Mc(Sl(e)):Mc(t!==void 0?Sl(e,t,i,a,r,n,s):e)}function em(e){let{ecco:t,epoch:i,inclo:a,opsmode:r}=e,{no:n}=e,s=t*t,o=1-s,c=Math.sqrt(o),h=Math.cos(a),p=h*h,u=(ea/n)**sn,d=.75*Ua*(3*p-1)/(c*o),m=d/(u*u),S=u*(1-m*m-m*(1/3+134*m*m/81));m=d/(S*S),n/=1+m;let A=(ea/n)**sn,_=Math.sin(a),f=A*o,x=1-5*p,P=-x-p-p,M=1/A,C=f*f,E=A*(1-t),g="n",T;if(r==="a"){let R=i-7305,G=Math.floor(R+1e-8),I=R-G,F=.017202791694070362,Q=1.7321343856509375,N=5075514194322695e-30,V=F+Rt;T=(Q+F*G+V*I+R*R*N)%Rt,T<0&&(T+=Rt)}else T=Qf(i+24332815e-1);return{no:n,method:g,ainv:M,ao:A,con41:P,con42:x,cosio:h,cosio2:p,eccsq:s,omeosq:o,posq:C,rp:E,rteosq:c,sinio:_,gsto:T}}function tm(e){let{irez:t,d2201:i,d2211:a,d3210:r,d3222:n,d4410:s,d4422:o,d5220:c,d5232:h,d5421:p,d5433:u,dedt:d,del1:m,del2:S,del3:A,didt:_,dmdt:f,dnodt:x,domdt:P,argpo:M,argpdot:C,t:E,tc:g,gsto:T,xfact:R,xlamo:G,no:I}=e,{atime:F,em:Q,argpm:N,inclm:V,xli:X,mm:k,xni:oe,nodem:K,nm:$}=e,de=.13130908,fe=2.8843198,ee=.37448087,ne=5.7686396,se=.95240898,ge=1.8014998,Pe=1.050833,me=4.4108898,ue=.0043752690880113,Le=720,Me=-720,qe=259200,Oe,Ee,ke,je,Je,Be,We,Xe,Ge=0,nt=0,O=(T+g*ue)%Rt;if(Q+=d*E,V+=_*E,N+=P*E,K+=x*E,k+=f*E,t!==0){(F===0||E*F<=0||Math.abs(E)<Math.abs(F))&&(F=0,oe=I,X=G),E>0?Oe=Le:Oe=Me;let $e=381;for(;$e===381;)t!==2?(We=m*Math.sin(X-de)+S*Math.sin(2*(X-fe))+A*Math.sin(3*(X-ee)),Je=oe+R,Be=m*Math.cos(X-de)+2*S*Math.cos(2*(X-fe))+3*A*Math.cos(3*(X-ee)),Be*=Je):(Xe=M+C*F,ke=Xe+Xe,Ee=X+X,We=i*Math.sin(ke+X-ne)+a*Math.sin(X-ne)+r*Math.sin(Xe+X-se)+n*Math.sin(-Xe+X-se)+s*Math.sin(ke+Ee-ge)+o*Math.sin(Ee-ge)+c*Math.sin(Xe+X-Pe)+h*Math.sin(-Xe+X-Pe)+p*Math.sin(Xe+Ee-me)+u*Math.sin(-Xe+Ee-me),Je=oe+R,Be=i*Math.cos(ke+X-ne)+a*Math.cos(X-ne)+r*Math.cos(Xe+X-se)+n*Math.cos(-Xe+X-se)+c*Math.cos(Xe+X-Pe)+h*Math.cos(-Xe+X-Pe)+2*(s*Math.cos(ke+Ee-ge)+o*Math.cos(Ee-ge)+p*Math.cos(Xe+Ee-me)+u*Math.cos(-Xe+Ee-me)),Be*=Je),Math.abs(E-F)>=Le?$e=381:(nt=E-F,$e=0),$e===381&&(X+=Je*Oe+We*qe,oe+=We*Oe+Be*qe,F+=Oe);$=oe+We*nt+Be*nt*nt*.5,je=X+Je*nt+We*nt*nt*.5,t!==1?(k=je-2*K+2*O,Ge=$-I):(k=je-K-N+O,Ge=$-I),$=I+Ge}return{atime:F,em:Q,argpm:N,inclm:V,xli:X,mm:k,xni:oe,nodem:K,dndt:Ge,nm:$}}var fa;(function(e){e[e.None=0]="None",e[e.MeanEccentricityOutOfRange=1]="MeanEccentricityOutOfRange",e[e.MeanMotionBelowZero=2]="MeanMotionBelowZero",e[e.PerturbedEccentricityOutOfRange=3]="PerturbedEccentricityOutOfRange",e[e.SemiLatusRectumBelowZero=4]="SemiLatusRectumBelowZero",e[e.Decayed=6]="Decayed"})(fa||(fa={}));function Al(e,t){let i,a,r,n,s,o,c,h,p,u,d,m,S,A,_,f,x,P,M,C,E,g,T,R,G,I,F;e.t=t,e.error=fa.None;let Q=e.mo+e.mdot*e.t,N=e.argpo+e.argpdot*e.t,V=e.nodeo+e.nodedot*e.t;p=N,E=Q;let X=e.t*e.t;if(T=V+e.nodecf*X,x=1-e.cc1*e.t,P=e.bstar*e.cc4*e.t,M=e.t2cof*X,e.isimp!==1){c=e.omgcof*e.t;let v=1+e.eta*Math.cos(Q);o=e.xmcof*(v*v*v-e.delmo),f=c+o,E=Q+f,p=N-f,m=X*e.t,S=m*e.t,x=x-e.d2*X-e.d3*m-e.d4*S,P+=e.bstar*e.cc5*(Math.sin(E)-e.sinmao),M=M+e.t3cof*m+S*(e.t4cof+e.t*e.t5cof)}e.tempa=x,g=e.no;let k=e.ecco;if(C=e.inclo,e.method==="d"){A=e.t;let v={irez:e.irez,d2201:e.d2201,d2211:e.d2211,d3210:e.d3210,d3222:e.d3222,d4410:e.d4410,d4422:e.d4422,d5220:e.d5220,d5232:e.d5232,d5421:e.d5421,d5433:e.d5433,dedt:e.dedt,del1:e.del1,del2:e.del2,del3:e.del3,didt:e.didt,dmdt:e.dmdt,dnodt:e.dnodt,domdt:e.domdt,argpo:e.argpo,argpdot:e.argpdot,t:e.t,tc:A,gsto:e.gsto,xfact:e.xfact,xlamo:e.xlamo,no:e.no,atime:e.atime,em:k,argpm:p,inclm:C,xli:e.xli,mm:E,xni:e.xni,nodem:T,nm:g},w=tm(v);({em:k,argpm:p,inclm:C,mm:E,nodem:T,nm:g}=w),e.atime=w.atime,e.xli=w.xli,e.xni=w.xni}if(g<=0)return e.error=fa.MeanMotionBelowZero,null;let oe=(ea/g)**sn*x*x;if(g=ea/oe**1.5,k-=P,k>=1||k<-.001)return e.error=fa.MeanEccentricityOutOfRange,null;k<1e-6&&(k=1e-6),E+=e.no*M,G=E+p+T,T%=Rt,p%=Rt,G%=Rt,E=(G-p-T)%Rt;let K={am:oe,em:k,im:C,Om:T,om:p,mm:E,nm:g},$=Math.sin(C),de=Math.cos(C),fe=k;if(R=C,u=p,F=T,I=E,n=$,r=de,e.method==="d"){let v={inclo:e.inclo,init:"n",ep:fe,inclp:R,nodep:F,argpp:u,mp:I,opsmode:e.operationmode},w=xc(e,v);if({ep:fe,nodep:F,argpp:u,mp:I}=w,R=w.inclp,R<0&&(R=-R,F+=Bi,u-=Bi),fe<0||fe>1)return e.error=fa.PerturbedEccentricityOutOfRange,null}e.method==="d"&&(n=Math.sin(R),r=Math.cos(R),e.aycof=-.5*Oa*n,Math.abs(r+1)>15e-13?e.xlcof=-.25*Oa*n*(3+5*r)/(1+r):e.xlcof=-.25*Oa*n*(3+5*r)/15e-13);let ee=fe*Math.cos(u);f=1/(oe*(1-fe*fe));let ne=fe*Math.sin(u)+f*e.aycof,se=(I+u+F+f*e.xlcof*ee-F)%Rt;h=se,_=9999.9;let ge=1;for(;Math.abs(_)>=1e-12&&ge<=10;)a=Math.sin(h),i=Math.cos(h),_=1-i*ee-a*ne,_=(se-ne*i+ee*a-h)/_,Math.abs(_)>=.95&&(_>0?_=.95:_=-.95),h+=_,ge+=1;let Pe=ee*i+ne*a,me=ee*a-ne*i,ue=ee*ee+ne*ne,Le=oe*(1-ue);if(Le<0)return e.error=fa.SemiLatusRectumBelowZero,null;let Me=oe*(1-Pe),qe=Math.sqrt(oe)*me/Me,Oe=Math.sqrt(Le)/Me,Ee=Math.sqrt(1-ue);f=me/(1+Ee);let ke=oe/Me*(a-ne-ee*f),je=oe/Me*(i-ee+ne*f);d=Math.atan2(ke,je);let Je=(je+je)*ke,Be=1-2*ke*ke;f=1/Le;let We=.5*Ua*f,Xe=We*f;e.method==="d"&&(s=r*r,e.con41=3*s-1,e.x1mth2=1-s,e.x7thm1=7*s-1);let Ge=Me*(1-1.5*Xe*Ee*e.con41)+.5*We*e.x1mth2*Be;if(Ge<1)return e.error=fa.Decayed,null;d-=.25*Xe*e.x7thm1*Je;let nt=F+1.5*Xe*r*Je,O=R+1.5*Xe*r*n*Be,$e=qe-g*We*e.x1mth2*Je/ea,He=Oe+g*We*(e.x1mth2*Be+1.5*e.con41)/ea,it=Math.sin(d),ve=Math.cos(d),Ke=Math.sin(nt),Re=Math.cos(nt),Fe=Math.sin(O),Qe=Math.cos(O),b=-Ke*Qe,l=Re*Qe,W=b*it+Re*ve,le=l*it+Ke*ve,ie=Fe*it,Se=b*ve-Re*it,_e=l*ve-Ke*it,D=Fe*ve,he={x:Ge*W*ci,y:Ge*le*ci,z:Ge*ie*ci},Ae={x:($e*W+He*Se)*vl,y:($e*le+He*_e)*vl,z:($e*ie+He*D)*vl};return{position:he,velocity:Ae,meanElements:K}}function im(e,t){let{opsmode:i,satn:a,epoch:r,xbstar:n,xecco:s,xargpo:o,xinclo:c,xmo:h,xno:p,xnodeo:u}=t,d,m,S,A,_,f,x,P,M,C,E,g,T,R,G,I,F,Q,N,V,X,k,oe,K,$,de,fe,ee,ne,se,ge,Pe,me,ue,Le,Me,qe,Oe,Ee,ke,je,Je,Be,We,Xe,Ge,nt,O,$e,He,it,ve,Ke,Re,Fe,Qe,b=15e-13,l=e;l.isimp=0,l.method="n",l.aycof=0,l.con41=0,l.cc1=0,l.cc4=0,l.cc5=0,l.d2=0,l.d3=0,l.d4=0,l.delmo=0,l.eta=0,l.argpdot=0,l.omgcof=0,l.sinmao=0,l.t=0,l.t2cof=0,l.t3cof=0,l.t4cof=0,l.t5cof=0,l.x1mth2=0,l.x7thm1=0,l.mdot=0,l.nodedot=0,l.xlcof=0,l.xmcof=0,l.nodecf=0,l.irez=0,l.d2201=0,l.d2211=0,l.d3210=0,l.d3222=0,l.d4410=0,l.d4422=0,l.d5220=0,l.d5232=0,l.d5421=0,l.d5433=0,l.dedt=0,l.del1=0,l.del2=0,l.del3=0,l.didt=0,l.dmdt=0,l.dnodt=0,l.domdt=0,l.e3=0,l.ee2=0,l.peo=0,l.pgho=0,l.pho=0,l.pinco=0,l.plo=0,l.se2=0,l.se3=0,l.sgh2=0,l.sgh3=0,l.sgh4=0,l.sh2=0,l.sh3=0,l.si2=0,l.si3=0,l.sl2=0,l.sl3=0,l.sl4=0,l.gsto=0,l.xfact=0,l.xgh2=0,l.xgh3=0,l.xgh4=0,l.xh2=0,l.xh3=0,l.xi2=0,l.xi3=0,l.xl2=0,l.xl3=0,l.xl4=0,l.xlamo=0,l.zmol=0,l.zmos=0,l.atime=0,l.xli=0,l.xni=0,l.bstar=n,l.ecco=s,l.argpo=o,l.inclo=c,l.mo=h,l.no=p,l.nokozai=p,l.nodeo=u,l.operationmode=i;let W=78/ci+1,le=42/ci,ie=le*le*le*le;l.init="y",l.t=0;let Se={satn:a,ecco:l.ecco,epoch:r,inclo:l.inclo,no:l.no,method:l.method,opsmode:l.operationmode},_e=em(Se),{ao:D,con42:he,cosio:Ae,cosio2:v,eccsq:w,omeosq:L,posq:z,rp:H,rteosq:J,sinio:ce}=_e;if(l.no=_e.no,l.con41=_e.con41,l.gsto=_e.gsto,l.a=(l.no*jf)**(-2/3),l.alta=l.a*(1+l.ecco)-1,l.altp=l.a*(1-l.ecco)-1,l.error=0,L>=0||l.no>=0){if(l.isimp=0,H<220/ci+1&&(l.isimp=1),fe=W,X=ie,Q=(H-1)*ci,Q<156){fe=Q-78,Q<98&&(fe=20);let Z=(120-fe)/ci;X=Z*Z*Z*Z,fe=fe/ci+1}N=1/z,Ge=1/(D-fe),l.eta=D*l.ecco*Ge,g=l.eta*l.eta,E=l.ecco*l.eta,V=Math.abs(1-g),f=X*Ge**4,x=f/V**3.5,A=x*l.no*(D*(1+1.5*g+E*(4+g))+.375*Ua*Ge/V*l.con41*(8+3*g*(8+g))),l.cc1=l.bstar*A,_=0,l.ecco>1e-4&&(_=-2*f*Ge*Oa*l.no*ce/l.ecco),l.x1mth2=1-v,l.cc4=2*l.no*x*D*L*(l.eta*(2+.5*g)+l.ecco*(.5+2*g)-Ua*Ge/(D*V)*(-3*l.con41*(1-2*E+g*(1.5-.5*E))+.75*l.x1mth2*(2*g-E*(1+g))*Math.cos(2*l.argpo))),l.cc5=2*x*D*L*(1+2.75*(g+E)+E*g),P=v*v,Be=1.5*Ua*N*l.no,We=.5*Be*Ua*N,Xe=-.46875*Yf*N*N*l.no,l.mdot=l.no+.5*Be*J*l.con41+.0625*We*J*(13-78*v+137*P),l.argpdot=-.5*Be*he+.0625*We*(7-114*v+395*P)+Xe*(3-36*v+49*P),O=-Be*Ae,l.nodedot=O+(.5*We*(4-19*v)+2*Xe*(3-7*v))*Ae,nt=l.argpdot+l.nodedot,l.omgcof=l.bstar*_*Math.cos(l.argpo),l.xmcof=0,l.ecco>1e-4&&(l.xmcof=-sn*f*l.bstar/E),l.nodecf=3.5*L*O*l.cc1,l.t2cof=1.5*l.cc1,Math.abs(Ae+1)>15e-13?l.xlcof=-.25*Oa*ce*(3+5*Ae)/(1+Ae):l.xlcof=-.25*Oa*ce*(3+5*Ae)/b,l.aycof=-.5*Oa*ce;let B=1+l.eta*Math.cos(l.mo);if(l.delmo=B*B*B,l.sinmao=Math.sin(l.mo),l.x7thm1=7*v-1,2*Bi/l.no>=225){l.method="d",l.isimp=1,je=0,G=l.inclo;let Z={epoch:r,ep:l.ecco,argpp:l.argpo,tc:je,inclp:l.inclo,nodep:l.nodeo,np:l.no,e3:l.e3,ee2:l.ee2,peo:l.peo,pgho:l.pgho,pho:l.pho,pinco:l.pinco,plo:l.plo,se2:l.se2,se3:l.se3,sgh2:l.sgh2,sgh3:l.sgh3,sgh4:l.sgh4,sh2:l.sh2,sh3:l.sh3,si2:l.si2,si3:l.si3,sl2:l.sl2,sl3:l.sl3,sl4:l.sl4,xgh2:l.xgh2,xgh3:l.xgh3,xgh4:l.xgh4,xh2:l.xh2,xh3:l.xh3,xi2:l.xi2,xi3:l.xi3,xl2:l.xl2,xl3:l.xl3,xl4:l.xl4,zmol:l.zmol,zmos:l.zmos},ae=Zf(Z);l.e3=ae.e3,l.ee2=ae.ee2,l.peo=ae.peo,l.pgho=ae.pgho,l.pho=ae.pho,l.pinco=ae.pinco,l.plo=ae.plo,l.se2=ae.se2,l.se3=ae.se3,l.sgh2=ae.sgh2,l.sgh3=ae.sgh3,l.sgh4=ae.sgh4,l.sh2=ae.sh2,l.sh3=ae.sh3,l.si2=ae.si2,l.si3=ae.si3,l.sl2=ae.sl2,l.sl3=ae.sl3,l.sl4=ae.sl4,{sinim:m,cosim:d,em:M,emsq:C,s1:k,s2:oe,s3:K,s4:$,s5:de,ss1:ee,ss2:ne,ss3:se,ss4:ge,ss5:Pe,sz1:me,sz3:ue,sz11:Le,sz13:Me,sz21:qe,sz23:Oe,sz31:Ee,sz33:ke}=ae,l.xgh2=ae.xgh2,l.xgh3=ae.xgh3,l.xgh4=ae.xgh4,l.xh2=ae.xh2,l.xh3=ae.xh3,l.xi2=ae.xi2,l.xi3=ae.xi3,l.xl2=ae.xl2,l.xl3=ae.xl3,l.xl4=ae.xl4,l.zmol=ae.zmol,l.zmos=ae.zmos,{nm:F,z1:$e,z3:He,z11:it,z13:ve,z21:Ke,z23:Re,z31:Fe,z33:Qe}=ae;let we={inclo:G,init:l.init,ep:l.ecco,inclp:l.inclo,nodep:l.nodeo,argpp:l.argpo,mp:l.mo,opsmode:l.operationmode},pe=xc(l,we);l.ecco=pe.ep,l.inclo=pe.inclp,l.nodeo=pe.nodep,l.argpo=pe.argpp,l.mo=pe.mp,T=0,R=0,I=0;let Ue={cosim:d,emsq:C,argpo:l.argpo,s1:k,s2:oe,s3:K,s4:$,s5:de,sinim:m,ss1:ee,ss2:ne,ss3:se,ss4:ge,ss5:Pe,sz1:me,sz3:ue,sz11:Le,sz13:Me,sz21:qe,sz23:Oe,sz31:Ee,sz33:ke,t:l.t,tc:je,gsto:l.gsto,mo:l.mo,mdot:l.mdot,no:l.no,nodeo:l.nodeo,nodedot:l.nodedot,xpidot:nt,z1:$e,z3:He,z11:it,z13:ve,z21:Ke,z23:Re,z31:Fe,z33:Qe,ecco:l.ecco,eccsq:w,em:M,argpm:T,inclm:G,mm:I,nm:F,nodem:R,irez:l.irez,atime:l.atime,d2201:l.d2201,d2211:l.d2211,d3210:l.d3210,d3222:l.d3222,d4410:l.d4410,d4422:l.d4422,d5220:l.d5220,d5232:l.d5232,d5421:l.d5421,d5433:l.d5433,dedt:l.dedt,didt:l.didt,dmdt:l.dmdt,dnodt:l.dnodt,domdt:l.domdt,del1:l.del1,del2:l.del2,del3:l.del3,xfact:l.xfact,xlamo:l.xlamo,xli:l.xli,xni:l.xni},be=$f(Ue);l.irez=be.irez,l.atime=be.atime,l.d2201=be.d2201,l.d2211=be.d2211,l.d3210=be.d3210,l.d3222=be.d3222,l.d4410=be.d4410,l.d4422=be.d4422,l.d5220=be.d5220,l.d5232=be.d5232,l.d5421=be.d5421,l.d5433=be.d5433,l.dedt=be.dedt,l.didt=be.didt,l.dmdt=be.dmdt,l.dnodt=be.dnodt,l.domdt=be.domdt,l.del1=be.del1,l.del2=be.del2,l.del3=be.del3,l.xfact=be.xfact,l.xlamo=be.xlamo,l.xli=be.xli,l.xni=be.xni}l.isimp!==1&&(S=l.cc1*l.cc1,l.d2=4*D*Ge*S,Je=l.d2*Ge*l.cc1/3,l.d3=(17*D+fe)*Je,l.d4=.5*Je*D*Ge*(221*D+31*fe)*l.cc1,l.t3cof=l.d2+2*S,l.t4cof=.25*(3*l.d3+l.cc1*(12*l.d2+10*S)),l.t5cof=.2*(3*l.d4+12*l.cc1*l.d3+6*l.d2*l.d2+15*S*(2*l.d2+S)))}Al(l,0),l.init="n"}function am(e,t){im(e,{opsmode:t,satn:e.satnum,epoch:e.jdsatepoch-24332815e-1,xbstar:e.bstar,xecco:e.ecco,xargpo:e.argpo,xinclo:e.inclo,xmo:e.mo,xno:e.no,xnodeo:e.nodeo})}function Tc(e,t="i"){let i=e.NORAD_CAT_ID.toString(),a=e.EPOCH.endsWith("Z")?e.EPOCH:`${e.EPOCH}Z`,r=new Date(a),n=/\.(\d+)Z$/.exec(a)?.[1]??"",s=n.length>3?+`0.${n.slice(3)}`/1e3:0,o=r.getUTCFullYear(),c=Number(o.toString().slice(-2)),h=(r.valueOf()-new Date(Date.UTC(o,0,1,0,0,0)).valueOf())/(86400*1e3)+s/86400+1,p=Number(e.MEAN_MOTION_DOT),u=Number(e.MEAN_MOTION_DDOT);p/=_l*1440,u/=_l*1440*1440;let d=Number(e.BSTAR),m=Number(e.INCLINATION)*nn,S=Number(e.RA_OF_ASC_NODE)*nn,A=Number(e.ECCENTRICITY),_=Number(e.ARG_OF_PERICENTER)*nn,f=Number(e.MEAN_ANOMALY)*nn,x=Number(e.MEAN_MOTION)/_l,P=Kf(o,h),{mon:M,day:C,hr:E,minute:g,sec:T}=P,R=Sl(o,M,C,E,g,T),G={error:0,satnum:i,epochyr:c,epochdays:h,ndot:p,nddot:u,bstar:d,inclo:m,nodeo:S,ecco:A,argpo:_,mo:f,no:x,jdsatepoch:R};return am(G,t),G}var og=3*Float64Array.BYTES_PER_ELEMENT;var Ec="2026-12-26",bc=[{id:"iss",name:"Space Station",tag:1,year:1998,line:"People have lived on it since 2000.",gp:{OBJECT_NAME:"ISS (ZARYA)",OBJECT_ID:"1998-067A",EPOCH:"2026-12-25T16:51:43.133184",MEAN_MOTION:15.4999616,ECCENTRICITY:66468e-8,INCLINATION:51.6324,RA_OF_ASC_NODE:72.1812,ARG_OF_PERICENTER:167.1757,MEAN_ANOMALY:192.9402,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:25544,ELEMENT_SET_NO:999,REV_AT_EPOCH:60144,BSTAR:.00011918023,MEAN_MOTION_DOT:6352e-8,MEAN_MOTION_DDOT:0}},{id:"hubble",name:"Hubble",tag:1,year:1990,line:"The telescope behind many of the photos of nebulae and galaxies here.",gp:{OBJECT_NAME:"HST",OBJECT_ID:"1990-037B",EPOCH:"2026-12-25T18:16:00.365376",MEAN_MOTION:15.32690169,ECCENTRICITY:23576e-8,INCLINATION:28.4712,RA_OF_ASC_NODE:209.2904,ARG_OF_PERICENTER:110.7823,MEAN_ANOMALY:249.3026,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:20580,ELEMENT_SET_NO:999,REV_AT_EPOCH:81797,BSTAR:89454532e-12,MEAN_MOTION_DOT:3141e-8,MEAN_MOTION_DDOT:0}},{id:"chandra",name:"Chandra",tag:0,year:1999,line:"A telescope that sees X-rays from very hot things, like exploded stars.",gp:{OBJECT_NAME:"CXO",OBJECT_ID:"1999-040B",EPOCH:"2026-12-25T18:43:02.978112",MEAN_MOTION:.37803664,ECCENTRICITY:.7544235,INCLINATION:58.8025,RA_OF_ASC_NODE:111.73,ARG_OF_PERICENTER:308.2591,MEAN_ANOMALY:.3415,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:25867,ELEMENT_SET_NO:999,REV_AT_EPOCH:1804,BSTAR:0,MEAN_MOTION_DOT:7e-6,MEAN_MOTION_DDOT:0}},{id:"landsat9",name:"Landsat 9",tag:0,year:2021,line:"It photographs the whole of Earth's land every 16 days.",gp:{OBJECT_NAME:"LANDSAT 9",OBJECT_ID:"2021-088A",EPOCH:"2026-12-25T15:32:45.584448",MEAN_MOTION:14.57115813,ECCENTRICITY:12144e-8,INCLINATION:98.2079,RA_OF_ASC_NODE:67.2822,ARG_OF_PERICENTER:103.2699,MEAN_ANOMALY:256.8635,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:49260,ELEMENT_SET_NO:999,REV_AT_EPOCH:27888,BSTAR:42334693e-12,MEAN_MOTION_DOT:145e-8,MEAN_MOTION_DDOT:0}},{id:"goes19",name:"GOES-19",tag:0,year:2024,line:"It watches the weather over the Americas from one fixed spot in the sky.",gp:{OBJECT_NAME:"GOES 19",OBJECT_ID:"2024-119A",EPOCH:"2026-12-25T05:19:12.986112",MEAN_MOTION:1.00270159,ECCENTRICITY:1295e-7,INCLINATION:.0428,RA_OF_ASC_NODE:129.5603,ARG_OF_PERICENTER:184.7866,MEAN_ANOMALY:144.0095,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:60133,ELEMENT_SET_NO:999,REV_AT_EPOCH:888,BSTAR:0,MEAN_MOTION_DOT:-241e-8,MEAN_MOTION_DDOT:0}},{id:"sdo",name:"Solar Dynamics Observatory",tag:0,year:2010,line:"It takes a picture of the Sun every few seconds.",gp:{OBJECT_NAME:"SDO",OBJECT_ID:"2010-005A",EPOCH:"2026-12-25T07:40:44.202720",MEAN_MOTION:1.00268753,ECCENTRICITY:6938e-8,INCLINATION:35.0526,RA_OF_ASC_NODE:83.4492,ARG_OF_PERICENTER:85.6484,MEAN_ANOMALY:297.8362,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:36395,ELEMENT_SET_NO:999,REV_AT_EPOCH:6198,BSTAR:0,MEAN_MOTION_DOT:-93e-8,MEAN_MOTION_DDOT:0}}];var rm=864e5,on=Date.parse(Ec),wc=e=>Math.abs(e-on)<14*rm,yl=bc.map(e=>{let t,i,a=r=>{t=Tc(r),i=Date.parse(r.EPOCH+"Z")};return a(e.gp),{set:a,key:"e:"+e.id,id:e.id,name:e.name,tag:!!e.tag,year:e.year,line:e.line,lap:864e5/e.gp.MEAN_MOTION,at(r){let n=Al(t,(r-i)/6e4);return n&&Number.isFinite(n.position?.x)?n.position:null}}});function Pc(e){let t=Date.parse(e?.made);if(!(t>on))return!1;for(let i of yl){let a=e.gp?.[i.id];a&&Date.parse(a.EPOCH+"Z")>0&&a.MEAN_MOTION>0&&i.set(a)}return on=t,!0}var Ml={deimos:"#848484",jupiter:"#9a9790",arrokoth:"#6f6f6f",europa:"#c8b6a3",ceres:"#727272",mercury:"#777776",moon:"#beb9b6",phobos:"#717171",pluto:"#a59e9c",enceladus:"#b9b8b7",charon:"#927e6e",vesta:"#757575",venus:"#f5e5cb",ganymede:"#867a6b",earth:"#49566a",bennu:"#c5c5c5",mars:"#b27563",io:"#9b8a56"};var ln="webp",Cc={inner:"inner-solar-system",belt:"asteroid-belt",outer:"outer-solar-system",kuiper:"kuiper-belt",galaxy:"milky-way",deep:"deep-universe",halebopp:"hale-bopp",neowise:"comet-neowise",orion:"orion-nebula",carina:"carina-nebula",eagle:"eagle-nebula",crab:"crab-nebula",centre:"milky-way-centre",andromeda:"andromeda-galaxy",field:"webb-first-deep-field"};var ta=[...pa,...Ar],Mr=[...ac,...ml],St=(e=0,t=0,i=0)=>new q(e,t,i),zt=4/71492,vi=Da*zt,_i=St(0,1,0),cn=Math.PI/180,Tl=(e,t,i,a=St())=>a.set(e,i,-t),Fa=(e,t)=>Tl(e[0],e[1],e[2],t).multiplyScalar(zt),xl=`
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vUv=uv; mat3 m=mat3(modelMatrix); vN=normalMatrix*normal; vN=(vec4(vN,0.)*viewMatrix).xyz; vP=m*position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz-cameraPosition;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,nm=`
uniform sampler2D map; uniform sampler2D ringMap; uniform vec3 sun; uniform vec3 haze; uniform vec3 warm; uniform vec3 pole; uniform vec2 ring; uniform float hazy; uniform float plain;
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vec3 n=normalize(vN); float l=dot(n,sun); float day=mix(smoothstep(-.06,.9,l),1.,plain);
 if(ring.y>0.){ float d=dot(sun,pole); float t=-dot(vP,pole)/d; if(t>0.){ float q=(length(vP+sun*t)-ring.x)/(ring.y-ring.x); if(q>0.&&q<1.) day*=1.-.72*texture2D(ringMap,vec2(q,.5)).a; } }
 vec3 c=texture2D(map,vUv).rgb*warm*(day*1.18+.012);
 float rim=pow(1.-max(dot(n,normalize(-vW)),0.),3.5);
 gl_FragColor=vec4(c+haze*rim*hazy*smoothstep(-.18,.55,l),1.);
 #include <colorspace_fragment>
}`,sm=`
uniform sampler2D map; uniform vec3 sun; uniform vec3 pole; uniform vec2 ring; uniform float body; varying vec3 vP; varying vec3 vW;
void main(){ float q=(length(vP)-ring.x)/(ring.y-ring.x); vec4 c=texture2D(map,vec2(q,.5)); float b=dot(vP,sun);
 float m=length(vP-sun*b); float sh=b<0.?smoothstep(body*.96,body*1.0,m):1.;
 float lit=dot(sun,pole)*dot(-vW,pole)>0.?1.:.42;
 gl_FragColor=vec4(c.rgb*(.04+.96*sh)*lit,c.a);
 #include <colorspace_fragment>
}`,om=`
varying vec3 vN; varying vec3 vW; varying vec3 vO; uniform float time,plain;
float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float no(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ float m=max(dot(normalize(vN),normalize(-vW)),0.); float g=.5*no(vO*13.+time)+.3*no(vO*36.-time)+.2*no(vO*90.); float s=smoothstep(.3,.75,g);
 vec3 c=mix(vec3(.97,.5,.12),vec3(1.,.78,.34),s); c+=vec3(.5,.35,.2)*smoothstep(.62,.85,g); gl_FragColor=vec4(mix(c*(.45+.62*pow(m,.55)),vec3(1.,.95,.8),plain),1.); }`,lm="attribute float k; varying float vk; void main(){ vk=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",cm="uniform vec3 color; uniform float now,power,loop; varying float vk; void main(){ float b=loop>.5?fract(now-vk):now-vk; if(b<0.) discard; gl_FragColor=vec4(color,power*(loop>.5?.16+.84*pow(1.-b,2.5):.25+.75*pow(max(0.,1.-b),1.5))); }";function Rc(e,t,i){let a=document.createElement("canvas");a.width=e,a.height=t,i(a.getContext("2d"));let r=new As(a);return r.colorSpace=ai,r}var hm=e=>Rc(4,512,t=>{let i=t.createLinearGradient(0,0,0,512);e.forEach(([a,r])=>i.addColorStop(a,r)),t.fillStyle=i,t.fillRect(0,0,4,512)});function Ic({canvas:e,gl:t,Astronomy:i,date:a=new Date,base:r="./",onChange:n=()=>{}}){let s=new ic({canvas:e,context:t,antialias:!0,powerPreference:"high-performance"});s.setClearColor("#0b0710");let o=new x1,c=new pi(38,1,.01,1e7),h=dc(i),p=new H1,u=[],d=i.Rotation_EQJ_ECL(),m=v=>{let w=i.RotateVector(d,v);return Tl(w.x,w.y,w.z)},S=(v,w,L)=>m(new i.Vector(v,w,L,i.MakeTime(a))),A=v=>_(v+"."+ln),_=v=>{let w,L=new Promise(H=>{w=H}),z=p.load(r+"tex/"+v,()=>{n(),w(!0)},void 0,()=>w(!1));return L.tex=z,z.colorSpace=ai,z.anisotropy=4,u.push(L),z},f=v=>{let w=v.then(L=>(n(),L)).catch(L=>(console.error(L),null));return u.push(w),w},x=i.MakeTime(a),P=+a;function M(v,w,L=!0){let z=new wt,H={color:{value:new st(v).convertLinearToSRGB()},now:{value:0},power:{value:w},loop:{value:L?1:0}},J=new Ss(z,new bt({vertexShader:lm,fragmentShader:cm,uniforms:H,transparent:!0,depthWrite:!1,blending:oi}));return J.frustumCulled=!1,J.visible=!1,J.renderOrder=-2,o.add(J),{l:J,u:H,power:w,t0:null,days:1,set(ce,B){z.setAttribute("position",new Et(ce,3)),z.setAttribute("k",new Et(B,1))}}}let C=(v,w,L)=>{let z=new Float32Array((w+1)*3),H=new Float32Array(w+1),J=St();for(let ce=0;ce<=w;ce++)L(ce/w,J),J.toArray(z,ce*3),H[ce]=ce/w;v.set(z,H)},E={},g=_c(o);for(let v of pa){let w=E[v.id]={...v,pos:St(),off:null,R:(v.span||v.r*(v.shape,1))*zt,pole:_i.clone(),sunDir:St(1,0,0),sunAU:1,s:1,px:1};v.of&&(w.host=E[v.of]);let L=w.group=new dr;o.add(L);let z=v.map||v.mesh,H=v.id==="sun"?null:hm(z?[[0,Ml[z]],[1,Ml[z]]]:v.bands),J=v.rings?_("rings.png"):null,ce={x:0,y:0},B=v.id==="sun"?{time:w.clock={value:0},plain:w.plain={value:0}}:{map:{value:H},ringMap:{value:J||H},plain:w.plain={value:0},sun:{value:w.sunDir},haze:{value:new st(v.haze||"#fff")},warm:{value:new st(v.warm||"#fff")},hazy:{value:v.hazy??(v.haze?v.of?.1:.5:0)},pole:{value:w.pole},ring:{value:ce}};w.ringUniform=ce;let Z=v.id==="sun"?new bt({vertexShader:xl.replace("varying vec3 vN;","varying vec3 vN; varying vec3 vO;").replace("vUv=uv;","vUv=uv; vO=normal;"),fragmentShader:om,uniforms:B}):new bt({vertexShader:xl,fragmentShader:nm,uniforms:B}),ae=w.globe=new $t(new ys(1,v.of?48:72,v.of?32:48),Z);ae.frustumCulled=!1,v.shape?ae.scale.set(...v.shape.map(pe=>pe*zt)):ae.scale.set(w.R,w.R*(1-(v.flat||0)),w.R),w.full=z?()=>{w.full=null;let pe=A(z);v.mesh&&(pe.wrapS=pe.wrapT=Jr,pe.flipY=!1);let Ue=v.mesh?f(fetch(r+`mesh/${v.mesh}.bin`).then(be=>{if(!be.ok)throw Error(v.mesh);return be.arrayBuffer()}).then(be=>{let[at,It]=new Uint32Array(be,0,2),di=new Int16Array(be,8,at*3),Tt=new Int16Array(be,8+at*6,at*2),Lt=new Uint16Array(be.slice(8+at*10,8+at*10+It*2)),lt=new wt;return lt.setAttribute("position",new Et(Float32Array.from(di,Pt=>Pt/32767),3)),lt.setAttribute("uv",new Et(Float32Array.from(Tt,Pt=>Pt/16384),2)),lt.setIndex(new Et(Lt,1)),lt.computeVertexNormals(),lt})):null;Promise.all([u.find(be=>be.tex===pe),Ue]).then(([be,at])=>{!be||v.mesh&&!at||(at&&(ae.geometry=at),B.map.value=pe,n())})}:null,L.add(ae);let we=(pe,Ue,be)=>{let at=new $t(new O1(pe,Ue,128,1),be);at.rotation.x=-Math.PI/2,at.frustumCulled=!1,L.add(at)};v.rings&&(w.ringR=v.rings[1]*zt,w.ringMat=new bt({vertexShader:xl,fragmentShader:sm,side:qt,transparent:!0,depthWrite:!1,uniforms:{map:{value:J},sun:{value:w.sunDir},pole:{value:w.pole},ring:{value:{x:v.rings[0]*zt,y:v.rings[1]*zt}},body:{value:w.R}}}),we(v.rings[0]*zt,v.rings[1]*zt,w.ringMat));for(let[pe,Ue,be,at]of v.thin||[])we((pe-Ue)*zt,(pe+Ue)*zt,new ol({color:be,transparent:!0,opacity:at,side:qt,depthWrite:!1}));v.id!=="sun"&&(w.path=M(v.tint,v.of?.32:.42)),v.comet&&(w.tailOf=g.make())}let T=new _s(new $r({map:Rc(128,128,v=>{let w=v.createRadialGradient(64,64,0,64,64,64);w.addColorStop(0,"#fff"),w.addColorStop(.1,"#fff6dc"),w.addColorStop(.17,"rgba(255,221,150,.5)"),w.addColorStop(.45,"rgba(255,190,110,.13)"),w.addColorStop(1,"rgba(255,170,90,0)"),v.fillStyle=w,v.fillRect(0,0,128,128)}),blending:oi,depthWrite:!1,transparent:!0}));o.add(T);let R=null,G=null,I=null,F=!0,Q=null,N=mc(o,(()=>{let v=A("milkyway");return v.generateMipmaps=!1,v.minFilter=Yt,v.colorSpace="",v})(),S);f(fc(o,r,S).then(v=>{R=v,Fe()})),f(gc(o,r,vi).then(v=>{G=v,Fe(),ge(!0)})),I=vc(o,["jupiter","saturn","uranus","neptune"],new Set(pa.map(v=>v.id)),h,zt);let V=[...Ac.map(v=>({...v,pos:St(),on:!1,trail:v.far?M("#9fe3d0",.5,!1):null})),...yl.map(v=>({...v,pos:St(),near:"earth",where:["earth","moon"],sat:!0}))],X=new mt,k=(()=>{let v=new wt,w=new Float32Array(V.length*3),L=new Et(w,3);L.setUsage(gs),v.setAttribute("position",L);let z=new Na(v,new bt({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{px:{value:9}},vertexShader:"uniform float px; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_PointSize=px; }",fragmentShader:"void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float d=q.x+q.y; if(d>1.) discard; gl_FragColor=vec4(.62,.95,.84,d<.55?1.:.45); }"}));return z.frustumCulled=!1,z.renderOrder=4,o.add(z),{p:z,a:w,b:L}})(),oe=M("#ffffff",.9),K=new Na(new wt().setAttribute("position",new Et(new Float32Array(3),3)),new bt({transparent:!0,depthTest:!1,uniforms:{px:{value:14}},vertexShader:"uniform float px; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=px; }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,1.,1.,smoothstep(1.,.86,d)*(smoothstep(.5,.62,d)+1.-smoothstep(.2,.3,d))); }"}));K.frustumCulled=!1,K.renderOrder=5,K.visible=!1,o.add(K);let $=nc(o,A,S,zt);Object.assign(E,$.items);let de=new mt,fe=St(),ee=St();function ne(v,w){let L=i.RotationAxis(v.axis,w),z=m(L.north).normalize(),H=fe.crossVectors(S(0,0,1),z).normalize(),J=ee.copy(H).applyAxisAngle(z,L.spin*cn);v.pole.copy(z),v.group.quaternion.setFromRotationMatrix(de.makeBasis(J,z,St().crossVectors(J,z)))}let se=null;function ge(v){let w=x,L=w.tt,z=v||se===null||Math.abs(L-se)>.5;z&&(se=L);for(let H of pa){let J=E[H.id];if(H.id!=="sun"&&(J.host?(J.off=Fa(h.at(H.id,w),J.off||St()),J.pos.copy(J.host.pos).add(J.off)):(z||!["pluto","uranus","neptune"].includes(H.id))&&Fa(h.at(H.id,w),J.pos)),J.sunAU=J.pos.length()/vi,H.id!=="sun"&&J.sunDir.copy(J.pos).negate().normalize(),H.axis)ne(J,w);else if(H.face)J.group.quaternion.setFromUnitVectors(fe.set(0,0,1),ee.copy(J.sunDir).applyAxisAngle(_i,-.5));else if(J.host){J.pole.copy(J.host.pole);let ce=fe.copy(J.off).negate().normalize(),B=J.pole.clone().addScaledVector(ce,-J.pole.dot(ce)).normalize();J.group.quaternion.setFromRotationMatrix(de.makeBasis(ce,B,St().crossVectors(ce,B)))}if(H.comet){let ce=J.sunAU<4?H.tail*Math.min(1.25,(1.15/Math.max(.25,J.sunAU))**1.1)*Math.min(1,(4-J.sunAU)/1.6):0,B=J.tailOf;J.L=ce*vi,B.len=J.L,B.power=Math.min(1,ce/H.tail*1.6),B.away.copy(J.pos).normalize(),ce&&(Fa(rn(La[H.id],L+.5).map(Z=>Z*Da),fe).sub(J.pos).negate().normalize(),B.back.copy(fe).addScaledVector(B.away,-fe.dot(B.away)))}}G&&(G.u.days.value=L-9855.5),X.copy(Pe(w));for(let H of V){if(H.sat)continue;let J=H.at(L);H.on=!!J,J&&(Fa(J,H.pos),H.near&&H.pos.add(E[H.near].pos))}if(v)for(let H of Object.values(I))H.made=null}function Pe(v){let w=i.Rotation_EQD_EQJ(v),L=(z,H,J)=>m(i.RotateVector(w,new i.Vector(z,H,J,v)));return new mt().makeBasis(L(1,0,0),L(0,1,0),L(0,0,1))}function me(v,w){let L=v.path,z=x.tt,H=v;if(L.t0!==null&&Math.abs(z-L.t0)<(v.host?40*Math.max(1,L.days/30):9e3)){L.u.now.value=(z-L.t0)/L.days;return}if(L.t0=z,L.u.now.value=0,H.comet||La[w]&&!H.host){let J=La[w],ce=0;for(;ce<J.length-1&&Math.abs(J[ce+1][0]-z)<Math.abs(J[ce][0]-z);)ce++;let B=J[ce],Z=B[1],ae=B[2]/(1-Z),we=160,pe=ae*(1+Z)<we;L.days=365.256*ae**1.5;let Ue=pe?Math.PI:Math.acos((1-we/ae)/Z),be=Tt=>(Tt-Z*Math.sin(Tt))/(2*Math.PI)+(B[6]-z)/L.days,at=360,It=new Float32Array((at+1)*3),di=new Float32Array(at+1);for(let Tt=0;Tt<=at;Tt++){let Lt=Tt/at*2-1,lt=Ue*(Z>.6?Math.sign(Lt)*Math.abs(Lt)**1.5:Lt),Pt=ws(ae,Z,B[3]*cn,B[4]*cn,B[5]*cn,lt-Z*Math.sin(lt));Tl(...Pt,fe).multiplyScalar(vi).toArray(It,Tt*3),di[Tt]=be(lt)}L.set(It,di),pe||(L.u.loop.value=1);return}L.days=h.period(w),C(L,v.host?180:360,(J,ce)=>Fa(h.at(w,x.AddDays(L.days*J)),ce))}let ue={focus:St(),up:_i.clone(),dir:St(0,1,0),dist:1,yaw:0,pitch:0,zoom:1},Le=1,Me=1,qe={left:0,bottom:0},Oe="map",Ee=null,ke=1,je=Math.tan(c.fov*Math.PI/360),Je=(v,w)=>{let L=Le-qe.left,z=Me-qe.bottom-56;return v*Me/je/(w*Math.min(L,z*1.15))},Be=v=>Mr.find(w=>w.id===v);function We(v){let w=Be(v);if(w?.deep||E[v]?.half)return $.goal(v,Le,Me,qe,je);if(v==="map"||w){let H=(v==="map"?34:v==="kuiper"?24:42)*cn,J={map:1.1,inner:.7,belt:1.5,outer:1.1,kuiper:2.2}[v],ce=Le-qe.left,B=(Me-qe.bottom-56)/Math.sin(H),Z=v==="map"?47:w.au;return{focus:St(),dir:St(Math.cos(H)*Math.sin(J),Math.sin(H),Math.cos(H)*Math.cos(J)),dist:Z*vi*Me/je/(.98*Math.min(ce,B))*1.06}}let L=E[v],z=L.sunDir.clone();if(v==="sun")return{focus:St(),dir:St(.5,.22,.84).normalize(),dist:Je(L.R,.62)};if(L.L>.02*vi){let H=L.tailOf.away,J=St().crossVectors(H,L.tailOf.back).normalize();return J.y<0&&J.negate(),J.addScaledVector(H,-.18).normalize(),{focus:L.pos.clone(),look:H.clone().multiplyScalar(L.L*.36),dir:J,dist:Je(L.L*.5,.9)}}if(L.off){let H=L.off.clone().normalize();return H.dot(z)>-.15?z.multiplyScalar(Math.max(0,.75-H.dot(z))).add(H).normalize().applyAxisAngle(_i,L.host.R/L.off.length()*.75+.06).addScaledVector(_i,-.05).normalize():z.multiplyScalar(.85).addScaledVector(H,.8).addScaledVector(L.pole,.1).normalize(),{focus:L.pos.clone(),dir:z,dist:Je(L.R,.5)}}return z.applyAxisAngle(_i,-.62).addScaledVector(L.pole.y<.3?_i:L.pole,L.rings?.3:.12).normalize(),{focus:L.pos.clone(),dir:z,dist:L.rings?Je(L.ringR,.98):Je(L.R,v==="earth"?.62:L.r<1e3?.6:.7)}}function Xe(v,w){let z=v.focus.distanceTo(w.focus),H=v.dist,J=w.dist,ce,B;if(z<1e-9){let Z=Math.log(J/H);ce=Math.abs(Z)/3,B=ae=>[0,H*Math.exp(Math.sign(Z)*3*ae),1]}else{let Z=(pe,Ue)=>(J*J-H*H+(pe?-1:1)*81*z*z)/(2*Ue*3*3*z),ae=-Math.asinh(Z(0,H));ce=(-Math.asinh(Z(1,J))-ae)/3,B=pe=>{let Ue=Math.cosh(3*pe+ae);return[H*Math.sinh(3*pe)/Ue/9/z,H*Math.cosh(ae)/Ue,J*Math.sinh(3*(ce-pe))/Ue/9/z]}}return{S:ce,at:B,ms:Math.min(v.far||w.far?7400:5600,Math.max(900,Math.abs(ce)*580))}}function Ge(v){(v==="galaxy"||E[v]?.half)&&$.wake();for(let w of pa)(w.id===v||w.of===v||E[v]?.of===w.id)&&E[w.id].full?.()}let nt=()=>({focus:ue.focus.clone(),up:ue.up.clone(),far:ue.far,dir:O(),dist:ue.dist*ue.zoom});function O(){let v=ue.dir.clone(),w=St().crossVectors(ue.up,v).normalize(),L=Math.asin(Math.max(-1,Math.min(1,v.dot(ue.up)))),z=Math.max(-1.45,Math.min(1.45,L+ue.pitch))-L;return v.applyAxisAngle(w,-z).applyAxisAngle(ue.up,ue.yaw)}let $e=v=>(v.far=!!v.up,v.up||=_i.clone(),v.focus=v.focus.clone().add(v.look||St()),v);function He(v,{jump:w=!1,t:L=0}={}){(v==="kuiper"||Be(v)?.deep||E[v]?.half)&&$.wake(),Ge(v);let z=nt(),H=$e(We(v));return Oe=v,Object.assign(ue,{yaw:0,pitch:0,zoom:1}),w?(Ee=null,Object.assign(ue,{look:null},H),0):(Ee={...Xe(z,H),a:z,b:H,t0:L,qa:new bi().setFromUnitVectors(z.dir,H.dir)},z.dir.dot(H.dir)<-.999&&Ee.qa.setFromAxisAngle(_i,Math.PI),Ee.ms)}let it=v=>v<.5?4*v**3:1-(2-2*v)**3/2,ve=new bi,Ke=new bi;function Re(v){if(!Ee){let ae=E[Oe];ae&&(ue.look&&ae.tailOf&&ue.look.copy(ae.tailOf.away).multiplyScalar(ae.L*.36),ue.focus.copy(ae.pos),ue.look&&ue.focus.add(ue.look));return}Ee.t0||(Ee.t0=v);let w=Math.min(1,(v-Ee.t0)/Ee.ms),L=Ee.a.focus.distanceTo(Ee.b.focus)>.1*vi?w-.88*Math.sin(4*Math.PI*w)/(4*Math.PI):it(w),[z,H,J]=Ee.at(L*Ee.S),{a:ce,b:B}=Ee;z<.5?ue.focus.copy(B.focus).sub(ce.focus).multiplyScalar(z).add(ce.focus):ue.focus.copy(ce.focus).sub(B.focus).multiplyScalar(J).add(B.focus),ue.up.copy(ce.up).lerp(B.up,l(.15,.85,L)),ue.up.lengthSq()<1e-4&&ue.up.copy(B.up),ue.up.normalize(),ue.dist=H,ue.dir.copy(ce.dir).applyQuaternion(Ke.copy(ve).slerp(Ee.qa,L)).normalize();let Z=ce.far||B.far?0:Math.sin(Math.PI*L)*l(.05,.8,H/vi/Math.max(1,ue.focus.length()/vi/10));Z&&(ue.dir.addScaledVector(_i,(.95-ue.dir.y)*Z).normalize(),ue.focus.multiplyScalar(1-.72*Z)),w===1&&(Ee=null,ue.look=null,Object.assign(ue,B))}function Fe(){let v=ke;R&&(R.px.value=1.15*v),G&&(G.u.px.value=1.25*v);for(let w of Object.values(I||{}))w.u.px.value=1.7*v,w.u.h.value=Me*v;k.p.material.uniforms.px.value=7*v,K.material.uniforms.px.value=20*v}let Qe=St(),b=St(),l=(v,w,L)=>{let z=Math.min(1,Math.max(0,(L-v)/(w-v)));return z*z*(3-2*z)},W=0;function le(v=0,w=!0){w&&!Ee&&v-W<120&&v>W&&Oe!=="map"&&(ue.yaw+=(v-W)*(ue.far?1e-5*Math.cos(v/9e3):Be(Oe)?6e-6:14e-6)),W=v,Re(v),Qe.copy(ue.focus);let L=ue.dist*ue.zoom,z=O();c.position.copy(z).multiplyScalar(L),c.up.copy(ue.up),c.lookAt(0,0,0),c.near=L*.02,c.far=Math.max(L*60,4e6,L>1e5*$.LY?6e9*$.LY:0),c.updateProjectionMatrix(),c.updateMatrixWorld();let H=$.draw(c,Qe,L,Oe,!!Ee,Me,je);N.material.uniforms.fade.value=H.sky,R&&(R.fade.value=H.sky,R.stars.visible=H.sky>0);let J=l(.02,1.2,L/vi);T.position.copy(Qe).negate();let ce=T.position.distanceTo(c.position);T.scale.setScalar(Math.max(ce*(.1-.055*(1-H.belt)),E.sun.R*5.2)),T.material.opacity=(Oe==="sun"&&!Ee?.5:1)*H.sun,T.visible=H.sun>0,G&&(G.u.origin.value.copy(Qe),G.u.fade.value=(Oe==="belt"||Oe==="kuiper"?1:.75)*l(.1,1.6,L/vi)*H.belt,G.mesh.visible=H.belt>0,G.u.core.value=Math.min(1,Math.max(.12,11*vi/L)));for(let B of pa){let Z=E[B.id];b.copy(Z.pos).sub(Qe),Z.group.position.copy(b);let ae=c.position.distanceTo(b);Z.px=Z.R/ae/je*Me/2;let we=Z.host?Z.off.length():Z.pos.length();Z.sep=we/ae/je*Me/2;let be=!(B.id===Oe||B.of===Oe||pa.find(at=>at.id===Oe)?.of===B.id||Z.host&&Z.host.of===Oe)&&J<.5&&!Ee?1.4:B.id==="sun"?7-4*(1-H.belt):Z.host?2.6:Z.rings?6.5:B.comet?1.3:B.r>2e3?4+2.6*Math.min(1,B.r/6e4):B.r>1e3?2.6:2.1;if(Z.s=Math.max(1,be/Z.px),Z.px*=Z.s,Z.full&&Z.px>14&&Z.group.visible&&!Ee&&Z.full(),Z.group.scale.setScalar(Z.s),Z.plain&&(Z.plain.value=Math.min(B.id==="sun"?1:Z.host?.35:.6,(Z.s-1)*.5)),Z.group.visible=B.id==="sun"?H.sun>.5:Oe===B.id||Z.sep>(Z.host?Z.host.px+5:9),Z.ringMat||B.id==="saturn"){let at=Z.s*zt,It=Z.ringMat.uniforms;Z.ringUniform.x=B.rings[0]*at,Z.ringUniform.y=B.rings[1]*at,It.ring.value.x=Z.ringUniform.x,It.ring.value.y=Z.ringUniform.y,It.body.value=Z.R*Z.s}if(B.spin&&w&&(Z.globe.rotation.y=v/1e3*B.spin),Z.clock&&(Z.clock.value=w?v/9e3:0),Z.path){let at=Z.path,It=Z.group.visible&&(Z.host?Z.sep<Me*6&&Oe!==B.id:Z.px<60||Z.s>1)&&(Z.host||B.r>2e3||Oe===B.id||Oe===B.zone);at.l.visible=It,It&&(me(Z,B.id),at.l.position.copy(Z.host?Z.host.pos:_i).sub(Z.host?Qe:_i),Z.host||at.l.position.copy(Qe).negate(),at.u.power.value=at.power*(Z.host?l(6,40,Z.sep)*.8:J)*(B.r<2e3&&!Z.host?.45:1))}Z.tailOf&&Z.tailOf.show(Z.L>0,b,ae/Me*je*2)}for(let[B,Z]of Object.entries(I)){let ae=E[B],we=c.position.distanceTo(ae.group.position),pe=900/we/je*Me/2;Z.points.visible=pe>ae.px+6&&pe>14,Z.points.visible&&((Z.made===null||Math.abs(Z.made-P)>1e3)&&(Z.made=P,Z.list.forEach((Ue,be)=>{Ue.pos||=St(),Fa(Ue.at(x),Ue.pos),Ue.pos.toArray(Z.pos,be*3)}),Z.points.geometry.attributes.position.needsUpdate=!0),Z.points.position.copy(ae.group.position),Z.u.sun.value.copy(ae.sunDir),Z.u.fade.value=l(14,60,pe))}if(V.forEach((B,Z)=>{if(B.sat){let we=E.earth,pe=F&&wc(P)&&we.px>12,Ue=pe&&B.at(P);B.on=!!Ue,Ue&&B.pos.set(Ue.x,Ue.y,Ue.z).applyMatrix4(X).multiplyScalar(zt).add(we.pos)}B.show=F&&B.on&&B.where.includes(Oe)&&!Ee;let ae=B.near?B.pos.distanceTo(E[B.near].pos):B.pos.length();if(b.copy(B.pos).sub(Qe),B.far2=c.position.distanceTo(b),B.show&&ae/B.far2/je*Me/2<16&&(B.show=!1),(B.show?b:fe.set(0,0,0).copy(c.position).addScaledVector(z,L)).toArray(k.a,Z*3),B.trail){let we=B.trail;if(we.l.visible=B.show&&Q===B,we.l.visible){if(we.t0===null){we.t0=B.from,we.days=B.to-B.from,C(we,480,(Ue,be)=>Fa(B.at(Math.min(B.to,B.from+we.days*Ue**1.7))||[0,0,0],be));let pe=we.l.geometry.attributes.k;for(let Ue=0;Ue<=480;Ue++)pe.array[Ue]=(Ue/480)**1.7}we.u.now.value=(x.tt-we.t0)/we.days,we.l.position.copy(Qe).negate(),we.u.power.value=we.power*J}}}),k.b.needsUpdate=!0,k.p.visible=F,K.visible=!1,oe.l.visible=!1,Q){let B=ie(Q);B&&(K.position.copy(B).sub(Qe),K.visible=!0,Q.sat&&(oe.l.visible=!0,oe.l.position.copy(E.earth.group.position)))}s.render(o,c)}function ie(v){if(v.key[0]==="m"){let L=v.host;return I[L].points.visible&&v.pos?St().copy(v.pos).add(E[L].pos):null}return v.show?v.pos:null}for(let[v,w]of Object.entries(I))for(let L of w.list)L.host=v;let Se=St(),_e=(v,w=1)=>(Se.copy(v).sub(Qe).project(c),Se.z>1||Se.z<-1?null:{x:(Se.x+1)/2*Le,y:(1-Se.y)/2*Me,r:w}),D=v=>{let w=E[Oe];if(!w||Oe==="sun"||w.half)return!1;let L=c.position.clone().add(Qe),z=w.pos.clone().sub(L),H=St().copy(v).sub(L),J=z.length();return H.length()>J&&H.angleTo(z)<Math.asin(Math.min(1,w.R/J))};function he(v){let w=E[v];return w.half?w.shown>.5?_e(w.pos,w.px*.8):null:!w.group.visible||v!==Oe&&!Ee&&D(w.pos)?null:_e(w.pos,Math.max(w.px,1))}function Ae(){let v=[];for(let[w,L]of Object.entries(I))if(L.points.visible){for(let z of L.list)if(z.pos){let H=z.pos.length()/c.position.distanceTo(E[w].group.position)/je*Me/2;H>E[w].px*1.15+6&&H<Me*3&&v.push(z)}}return F&&v.push(...V.filter(w=>w.show)),v.push(...$.marks.filter(w=>w.show)),v}return ge(!0),{items:E,renderer:s,render:le,go:He,closer:Ge,spot:he,extras:Ae,screen:_e,where:ie,hidden:D,dots:I,craft:V,ready:()=>Promise.all(u),get at(){return Oe},get flying(){return!!Ee},get ratio(){return ke},get belt(){return G},get starry(){return!!R},get time(){return x},get ms(){return P},get dist(){return ue.dist*ue.zoom},get focus(){return ue.focus},setTime(v,w=!1){let L=Math.abs(v-P)>2592e5;P=v,x=i.MakeTime(new Date(v)),ge(w||L)},get satsOn(){return F},setSats(v){F=v,!v&&/^[es]/.test(Q?.key||"")&&(Q=null),n()},pick(v){if(Q=v,v?.sat){let w=new Float32Array(387),L=new Float32Array(129).map((z,H)=>H/128);for(let z=0;z<=128;z++){let H=v.at(P+v.lap*z/128);H&&fe.set(H.x,H.y,H.z).applyMatrix4(X).multiplyScalar(zt).toArray(w,z*3)}oe.set(w,L),oe.u.now.value=0}n()},get picked(){return Q},size(v,w,L,z){if(Le=v,Me=w,qe=L,ke=z,s.setPixelRatio(z),s.setSize(v,w,!1),c.aspect=v/w,c.setViewOffset(v,w,-qe.left/2,(qe.bottom-56)/2,v,w),Fe(),!Ee){let H=$e(We(Oe));ue.look=null,Object.assign(ue,H)}},turn(v,w){ue.yaw-=v*.006,ue.pitch+=w*.006,E[Oe]?.half&&(ue.yaw=Math.max(-.6,Math.min(.6,ue.yaw)),ue.pitch=Math.max(-.5,Math.min(.5,ue.pitch)))},zoom(v){if(ue.far){ue.zoom=Math.max(.3,Math.min(3,ue.zoom*v));return}ue.zoom=Math.max(Be(Oe)||Oe==="map"?.06:.4,Math.min(Be(Oe)||Oe==="map"?5:60,ue.zoom*v))},calls:()=>s.info.render}}var El={jupiter:[{n:1,id:"PIA26077",title:"Juno images Jupiter's belts and zones",date:"Sept 7, 2023",caption:"Bands of cloud wrap around the giant planet.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Tanya Oleksuik",page:"https://images.nasa.gov/details/PIA26077",lic:"CC BY-NC-SA 3.0"},{n:2,id:"PIA25013",title:"A view of crescent Jupiter from Juno",date:"Jan 12, 2022",caption:"Sunlight catches one edge of Jupiter while the rest stays dark.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Kevin M. Gill",page:"https://images.nasa.gov/details/PIA25013",lic:"CC BY"},{n:3,id:"PIA25020",title:"Juno captures lightning on Jupiter",date:"Dec 30, 2020",caption:"A green glow of lightning inside a swirling storm.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Kevin M. Gill",page:"https://images.nasa.gov/details/PIA25020",lic:"CC BY"},{n:4,id:"PIA26595",title:"Turbulence in Jupiter's atmosphere",date:"Jan 28, 2025",caption:"Tangled clouds in Jupiter's restless atmosphere.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Jackie Branc",page:"https://images.nasa.gov/details/PIA26595",lic:"CC BY"},{n:5,id:"PIA25729",title:"Colourful and chaotic clouds of Jupiter",date:"May 12, 2024",caption:"Clouds and storms twist together in a stormy region.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gary Eason",page:"https://images.nasa.gov/details/PIA25729",lic:"CC BY"},{n:6,id:"PIA25692",title:"Northern cyclones on Jupiter",date:"Sept 29, 2022",caption:"Cyclones crowd Jupiter's far north.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Navaneeth Krishnan S",page:"https://images.nasa.gov/details/PIA25692",lic:"CC BY 3.0"},{n:7,id:"PIA21384",title:"Jupiter cloudscape in high resolution",date:"Dec 11, 2016",caption:"A close look at a cloud pattern from Juno.",credit:"NASA/JPL-Caltech/SwRI/MSSS/Sergey Dushkin",page:"https://images.nasa.gov/details/PIA21384"},{n:8,id:"PIA25725",title:"High-altitude hazes on Jupiter",date:"Mar 1, 2023",caption:"Thin bands of haze float above the clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Bj\xF6rn J\xF3nsson",page:"https://images.nasa.gov/details/PIA25725",lic:"CC BY-NC-SA"},{n:9,id:"PIA21033",title:"Jupiter's southern lights",date:"Aug 27, 2016",caption:"The aurora around Jupiter's south pole, seen in infrared.",credit:"NASA/JPL-Caltech/SwRI/ASI/INAF/JIRAM",page:"https://images.nasa.gov/details/PIA21033"},{n:10,id:"PIA22964",title:"Jupiter's dark side",date:"Feb 7, 2018",caption:"The night side of Jupiter, lit by its moon, with lightning.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA22964"},{n:11,id:"PIA22963",title:"Jupiter's ring",date:"July 16, 2018",caption:"Jupiter's faint ring, which is much harder to see than Saturn's.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA22963"},{n:12,id:"PIA25015",title:"Moon shadow on Jupiter",date:"",caption:"A moon casts a round shadow on the clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25015",lic:"CC BY"},{n:13,id:"PIA22942",title:"Two massive storms on Jupiter",date:"Dec 21, 2018",caption:"Two huge storms in one view, the Great Red Spot among them.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gerald Eichst\xE4dt and Se\xE1n Doran",page:"https://images.nasa.gov/details/PIA22942",lic:"CC BY-NC-SA"},{n:14,id:"PIA25018",title:"Jupiter's complex colours",date:"July 5, 2022",caption:"The subtle colours of Jupiter's clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Bj\xF6rn J\xF3nsson",page:"https://images.nasa.gov/details/PIA25018",lic:"CC BY-NC-SA"},{n:15,id:"jupiter-auroras1",title:"Auroras and hazes",date:"",caption:"Webb's infrared view. Auroras glow at both poles.",credit:"NASA, ESA, Jupiter ERS Team; image processing by Judy Schmidt",page:"https://esawebb.org/images/jupiter-auroras1/",lic:"CC BY 4.0"}],io:[{n:16,id:"PIA01368",title:"Io with a volcanic plume",date:"",caption:"A volcano sends up a plume at the edge of the moon. Colours are enhanced.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01368"},{n:17,id:"PIA25698",title:"Io in infrared light",date:"July 5, 2022",caption:"Brighter spots are hotter: this is a map of Io's volcanoes at work.",credit:"NASA/JPL-Caltech/SwRI/ASI/INAF/JIRAM",page:"https://images.nasa.gov/details/PIA25698"},{n:18,id:"PIA00282",title:"Full disk of Io",date:"",caption:"Io's mottled, sulphur-stained face, centred on Media Regio.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00282"},{n:19,id:"PIA25697",title:"Io's south polar region",date:"Apr 9, 2024",caption:"The first picture of the area around Io's south pole.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gerald Eichst\xE4dt and Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25697",lic:"CC BY"},{n:20,id:"PIA02599",title:"Colourful Tupan Patera",date:"",caption:"A volcanic crater where lava meets sulphur-rich ground.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA02599"},{n:21,id:"PIA09359",title:"Tvashtar volcano plume",date:"Feb 2007",caption:"Several views of one giant plume as it changes shape.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09359"},{n:22,id:"PIA26234",title:"Io's northern volcanoes",date:"2023",caption:"The north of Io, including three peaks new to this camera.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Ted Stryk",page:"https://images.nasa.gov/details/PIA26234"},{n:23,id:"PIA00703",title:"Two active plumes on Io",date:"1997",caption:"Two eruptions caught in one frame, with close-ups.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00703"}],europa:[{n:24,id:"PIA19048",title:"Europa's stunning surface",date:"",caption:"Long cracks cross a shell of ice.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA19048"},{n:25,id:"PIA23873",title:"Chaos near Agenor Linea",date:"Sept 26, 1998",caption:"Broken, jumbled ground that scientists call chaos terrain.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA23873"},{n:26,id:"PIA23871",title:"Chaos transition",date:"Sept 26, 1998",caption:"Ridged ice gives way to broken blocks.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA23871"},{n:27,id:"PIA23166",title:"Rhadamanthys Linea",date:"Sept 26, 1998",caption:"Dark spots line a long crack in the ice.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA23166"},{n:28,id:"PIA20028",title:"Varied surface features",date:"Sept 25, 1998",caption:"Ridges, bands and rough patches side by side.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA20028"},{n:29,id:"PIA00291",title:"Europa's broken ice",date:"June 27, 1996",caption:"Plates of ice that have cracked and shifted.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00291"},{n:30,id:"PIA00294",title:"Europa's active surface",date:"June 27, 1996",caption:"Overlapping ridges show how often the surface has changed.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00294"},{n:31,id:"PIA02528",title:"The side that faces Jupiter",date:"",caption:"The half of Europa that always looks towards Jupiter.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA02528"},{n:32,id:"PIA01295",title:"Europa in natural and enhanced colour",date:"",caption:"The same moon twice: as the eye would see it, and with colours boosted.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA01295"}],ganymede:[{n:33,id:"PIA00716",title:"Ganymede in natural colour",date:"1996",caption:"Dark, old, cratered ground beside lighter, younger regions.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00716"},{n:34,id:"PIA25012",title:"A striking crater on Ganymede",date:"June 7, 2021",caption:"Kittu crater, about 15 km across, with dark rays around it.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25012",lic:"CC BY"},{n:35,id:"PIA24681",title:"Juno's Ganymede close-up",date:"June 7, 2021",caption:"The moon seen from Juno's close flyby.",credit:"NASA/JPL-Caltech/SwRI/MSSS",page:"https://images.nasa.gov/details/PIA24681"},{n:36,id:"PIA09245",title:"Ganymede from New Horizons",date:"",caption:"Seen by the spacecraft that later went on to Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09245"},{n:37,id:"PIA01666",title:"Trailing side in enhanced colour",date:"",caption:"Boosted colours bring out the frosty poles.",credit:"NASA/JPL/DLR",page:"https://images.nasa.gov/details/PIA01666"},{n:38,id:"PIA01090",title:"Khensu Crater",date:"",caption:"A dark-floored crater in brighter ground.",credit:"NASA/JPL/Brown University",page:"https://images.nasa.gov/details/PIA01090"},{n:39,id:"PIA00276",title:"Ridges and grooves of Uruk Sulcus",date:"June 27, 1996",caption:"Grooved ice, craters and smooth patches up close.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00276"},{n:40,id:"PIA24682",title:"Ganymede's dark side",date:"June 7, 2021",caption:"The night side, lit only by light reflected from Jupiter.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA24682"},{n:41,id:"PIA00334",title:"Crater rays on Ganymede",date:"",caption:"Bright streaks thrown out by impacts, in natural and false colour.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00334"}],saturn:[{n:42,id:"PIA06193",title:"The greatest Saturn portrait",date:"Oct 6, 2004",caption:"A natural-colour mosaic made from 126 pictures.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06193"},{n:43,id:"PIA17474",title:"Jewel of the solar system",date:"",caption:"Saturn and its main rings from high above.",credit:"NASA/JPL-Caltech/SSI/Cornell",page:"https://images.nasa.gov/details/PIA17474"},{n:44,id:"PIA14945",title:"Spring at the north pole",date:"",caption:"Spring sunlight reaches the six-sided pattern at the pole.",credit:"NASA/JPL-Caltech/SSI",page:"https://images.nasa.gov/details/PIA14945"},{n:45,id:"PIA18273",title:"The eye of Saturn",date:"Apr 2, 2014",caption:"The great vortex at the north pole, in near-infrared light.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA18273"},{n:46,id:"PIA12826",title:"A storm catching its tail",date:"",caption:"A huge storm wraps around the northern half of the planet.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA12826"},{n:47,id:"PIA12567",title:"Planet six",date:"Jan 2, 2010",caption:"Saturn in half-light, with the dark side of the rings brightened.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA12567"},{n:48,id:"PIA21893",title:"Daphnis makes waves",date:"Sept 13, 2017",caption:"A tiny moon ripples the edge of a gap in the rings.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA21893"},{n:49,id:"PIA14579",title:"Four moons and the rings",date:"",caption:"Moons large and small line up with the rings, Titan behind them.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14579"},{n:50,id:"saturn1",title:"Bright rings, dark planet",date:"June 25, 2023",caption:"Methane makes Saturn look dark to Webb, while the icy rings shine.",credit:"NASA, ESA, CSA, STScI, M. Tiscareno (SETI Institute), M. Hedman (University of Idaho), M. El Moutamid (Cornell University), M. Showalter (SETI Institute), L. Fletcher (University of Leicester), H. Hammel (AURA), J. DePasquale (STScI)",page:"https://esawebb.org/images/saturn1/",lic:"CC BY 4.0"},{n:51,id:"weic2606c",title:"Saturn in infrared",date:"Nov 29, 2024",caption:"Icy rings glow around the banded planet in Webb's view.",credit:"NASA, ESA, CSA, STScI; Image Processing: J. DePasquale (STScI)",page:"https://esawebb.org/images/weic2606c/",lic:"CC BY 4.0"}],titan:[{n:52,id:"PIA14922",title:"Titan in front of Saturn",date:"",caption:"Natural colours as Saturn's seasons change.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14922"},{n:53,id:"PIA14910",title:"Titan and Dione",date:"",caption:"Little Dione peeks through Titan's haze, with Saturn behind.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14910"},{n:54,id:"PIA14924",title:"A ring of colour",date:"",caption:"Sunlight glows through the air around Titan's night side.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14924"},{n:55,id:"PIA21902",title:"Twilight haze",date:"Mar 31, 2005",caption:"Separate layers of haze high above the moon.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA21902"},{n:56,id:"PIA14913",title:"Orange and blue hazes",date:"",caption:"The layers of haze dip near the south pole.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14913"},{n:57,id:"PIA14584",title:"Kraken Mare",date:"",caption:"The dark patch near the top is a sea of liquid methane and ethane.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14584"},{n:58,id:"PIA13172",title:"Ontario Lacus",date:"",caption:"A smooth lake shows up dark in this radar picture. It has a scale bar in it.",credit:"NASA/JPL-Caltech/ASI",page:"https://images.nasa.gov/details/PIA13172"},{n:59,id:"PIA12678",title:"A study in contrasts",date:"",caption:"Crisp Dione below hazy Titan.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA12678"}],enceladus:[{n:60,id:"PIA06254",title:"Enceladus mosaic",date:"",caption:"Blue-tinted cracks known as tiger stripes run across the south.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06254"},{n:61,id:"PIA06249",title:"Enceladus in false colour",date:"",caption:"Added colour brings out fresher ice.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06249"},{n:62,id:"JPL-2015_10_28-PIA17202",title:"Approaching Enceladus",date:"Oct 28, 2015",caption:"Cassini closes in: craters in the north, cracks in the south.",credit:"JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/JPL-2015_10_28-PIA17202"},{n:63,id:"PIA18347",title:"Enceladus, old and new",date:"",caption:"Old, cratered ground next to young, wrinkled ground.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA18347"},{n:64,id:"PIA01950",title:"Surface of Enceladus",date:"",caption:"An older view of craters beside smooth plains.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01950"},{n:65,id:"PIA08321",title:"Ghostly fingers of Enceladus",date:"",caption:"The tiny moon feeds wisps of ice into Saturn's faint E ring.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA08321"},{n:66,id:"PIA17121",title:"Crescent Enceladus",date:"",caption:"A thin crescent of ice in the dark.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA17121"},{n:67,id:"PIA17205",title:"Departing Enceladus",date:"",caption:"Looking back at the moon and the rings after a close flyby.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA17205"}],uranus:[{n:68,id:"PIA18182",title:"Uranus from Voyager 2",date:"1986",caption:"The calm, pale blue-green face of Uranus.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA18182"},{n:69,id:"PIA00143",title:"Farewell to Uranus",date:"Jan 25, 1986",caption:"A thin crescent as Voyager 2 left the planet behind.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00143"},{n:70,id:"PIA00346",title:"Crescent Uranus",date:"Jan 24, 1986",caption:"A view that can never be seen from Earth.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00346"},{n:71,id:"PIA01360",title:"Uranus in true and false colour",date:"Jan 10, 1986",caption:"The same view twice: natural on the left, colours boosted on the right.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01360"},{n:72,id:"PIA00370",title:"A cloud on Uranus",date:"Jan 14, 1986",caption:"A bright streak of cloud. The dark rings are camera marks.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00370"},{n:73,id:"PIA00142",title:"The rings of Uranus",date:"1986",caption:"Lanes of fine dust, with stars drawn out into short lines.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00142"},{n:74,id:"PIA18185",title:"Miranda",date:"Jan 24, 1986",caption:"A small moon with a patchwork surface.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA18185"},{n:75,id:"PIA00037",title:"Ariel",date:"Jan 24, 1986",caption:"Valleys and craters on a busy surface.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00037"},{n:76,id:"weic2310a",title:"Uranus and its rings",date:"Feb 6, 2023",caption:"Webb shows the rings and a bright polar cap.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI)",page:"https://esawebb.org/images/weic2310a/",lic:"CC BY 4.0"},{n:77,id:"weic2332a",title:"Uranus close up",date:"",caption:"The rings, the polar cap and several moons, from Webb.",credit:"NASA, ESA, CSA, STScI",page:"https://esawebb.org/images/weic2332a/",lic:"CC BY 4.0"},{n:78,id:"weic2602a",title:"Auroras on Uranus",date:"Jan 2025",caption:"Two bright bands of aurora near the magnetic poles.",credit:"ESA/Webb, NASA, CSA, STScI, P. Tiranti, H. Melin, M. Zamani (ESA/Webb)",page:"https://esawebb.org/images/weic2602a/",lic:"CC BY 4.0"}],neptune:[{n:79,id:"PIA01492",title:"Neptune's full face",date:"Aug 1989",caption:"The Great Dark Spot and bright clouds, days before the flyby.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01492"},{n:80,id:"PIA00052",title:"The Great Dark Spot",date:"Aug 1989",caption:"White clouds along the edge of a storm.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00052"},{n:81,id:"PIA00058",title:"Clouds with shadows",date:"Aug 1989",caption:"Streaks of cloud cast shadows on the blue below.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00058"},{n:82,id:"PIA00063",title:"Clouds in true colour",date:"Aug 1989",caption:"Trails of cloud east of the Great Dark Spot.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00063"},{n:83,id:"PIA00057",title:"Neptune's haze in false colour",date:"Aug 1989",caption:"Red marks a thin layer of haze around the planet.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00057"},{n:84,id:"PIA01539",title:"Neptune's south pole",date:"Aug 1989",caption:"Looking back after the flyby.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01539"},{n:85,id:"PIA02215",title:"Crescents of Neptune and Triton",date:"Aug 1989",caption:"The planet and its largest moon, about three days after closest approach.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02215"},{n:86,id:"PIA01493",title:"Neptune's rings",date:"Aug 1989",caption:"Material gathers into brighter arcs in the outer ring.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01493"},{n:87,id:"PIA02211",title:"Triton in colour",date:"Aug 22, 1989",caption:"Summer in the south of Neptune's largest moon.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02211"},{n:88,id:"PIA00059",title:"Triton's southern ice",date:"Aug 25, 1989",caption:"Dark streaks left by wind and plumes.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00059"},{n:89,id:"PIA01538",title:"Triton's frozen plains",date:"Aug 1989",caption:"A smooth basin with a single fresh crater.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01538"},{n:90,id:"PIA02247",title:"Parting shot of Triton",date:"Aug 25, 1989",caption:"A thin crescent, shortly after the closest pass.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02247"},{n:91,id:"weic2214c",title:"Neptune's rings from Webb",date:"July 12, 2022",caption:"The clearest view of the rings in more than thirty years.",credit:"NASA, ESA, CSA, and STScI",page:"https://esawebb.org/images/weic2214c/",lic:"CC BY 4.0"}],sun:[{n:92,id:"PIA17669",title:"Pulses from the Sun",date:"Mar 2013",caption:"A dark coronal hole, where fast solar wind streams out.",credit:"NASA/SDO/AIA",page:"https://images.nasa.gov/details/PIA17669"},{n:93,id:"PIA19680",title:"The active Sun",date:"July 6, 2015",caption:"An eruption leaves the Sun at the lower left. The colour is added to ultraviolet light.",credit:"NASA/GSFC/SDO",page:"https://images.nasa.gov/details/PIA19680"},{n:94,id:"PIA17914",title:"A large coronal hole",date:"Jan 29, 2014",caption:"The big dark area at the bottom is a gap in the Sun's hot outer layer.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA17914"},{n:95,id:"PIA22645",title:"Loops above an active region",date:"July 2018",caption:"Glowing gas follows magnetic loops.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22645"},{n:96,id:"PIA22113",title:"A coronal hole spread wide",date:"Nov 2017",caption:"A broad dark opening across the top of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22113"},{n:97,id:"PIA22723",title:"The Moon crosses the Sun",date:"Sept 2018",caption:"The Moon passes in front of a solar observatory's view.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22723"},{n:98,id:"PIA20008",title:"A hefty eruption",date:"Oct 13, 2015",caption:"A twisting mass of hot gas rises from the edge and breaks apart.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA20008"},{n:99,id:"PIA22673",title:"Twisting outburst",date:"Aug 13, 2018",caption:"Charged gas rises, twists and falls back.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22673"},{n:100,id:"PIA21783",title:"A lone group of sunspots",date:"July 2017",caption:"Dark, cooler spots on the visible face of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21783"},{n:101,id:"PIA22050",title:"A quick outburst",date:"Oct 18, 2017",caption:"A broken stream of hot gas is thrown into space.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22050"},{n:102,id:"PIA21552",title:"Delicate ballet",date:"Feb 20, 2017",caption:"A cone of gas lifts off and falls apart.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21552"},{n:103,id:"PIA21584",title:"Flares in profile",date:"Apr 3, 2017",caption:"Medium-sized flares burst from the edge of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21584"},{n:104,id:"PIA18906",title:"The Sun in X-rays",date:"",caption:"High-energy X-rays, in blue and green, laid over an ultraviolet view.",credit:"NASA/JPL-Caltech/GSFC",page:"https://images.nasa.gov/details/PIA18906"}],mercury:[{n:105,id:"PIA10189",title:"Mercury in colour",date:"Jan 14, 2008",caption:"A crescent Mercury about 80 minutes before a close flyby.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10189"},{n:106,id:"PIA12842",title:"Mercury in boosted colour",date:"Jan 2008",caption:"Colours are strengthened to show different kinds of rock.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12842"},{n:107,id:"PIA10179",title:"Crescent Mercury",date:"Jan 14, 2008",caption:"The planet as MESSENGER approached.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10179"},{n:108,id:"PIA10176",title:"Mercury's horizon",date:"",caption:"Craters fade away towards the edge of the planet.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10176"},{n:109,id:"PIA10193",title:"Looking north",date:"Jan 14, 2008",caption:"Smooth plains and craters towards the north.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10193"},{n:110,id:"PIA12054",title:"A cliff through a crater",date:"",caption:"A long cliff cuts straight across an old crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12054"},{n:111,id:"PIA18584",title:"Watchers of the wall",date:"",caption:"The sharp rim of an unnamed crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA18584"},{n:112,id:"PIA19410",title:"Apollodorus Crater",date:"",caption:"Troughs spread out from the crater like spokes.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19410"},{n:113,id:"PIA19445",title:"One of the last",date:"Apr 2015",caption:"Sent home a day before MESSENGER struck the planet.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19445"},{n:114,id:"PIA19024",title:"Han Kan Crater",date:"",caption:"A 50 km crater with a clear central peak.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19024"},{n:115,id:"PIA12998",title:"Rachmaninoff Crater",date:"",caption:"A fresh-looking double-ringed crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12998"},{n:116,id:"PIA18808",title:"Hemingway Crater",date:"",caption:"A 130 km crater in colour.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA18808"},{n:117,id:"PIA12079",title:"Colours reveal what lies beneath",date:"",caption:"The orange floor was probably filled by lava.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12079"}],venus:[{n:118,id:"PIA23791",title:"Venus from Mariner 10",date:"Feb 1974",caption:"The same view twice, with stronger contrast on one side.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA23791"},{n:119,id:"PIA00072",title:"Venus cloud patterns",date:"Feb 14, 1990",caption:"Colour and filtering bring out bands of cloud.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00072"},{n:120,id:"PIA00111",title:"Venus in added colour",date:"Feb 14, 1990",caption:"Galileo's view a few days after its closest pass.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00111"},{n:121,id:"PIA00124",title:"Low clouds on the night side",date:"Feb 10, 1990",caption:"Heat from below glows through gaps in the clouds. The colours are added.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00124"},{n:123,id:"GSFC_20171208_Archive_e001744",title:"Venus transit, close up",date:"June 5, 2012",caption:"Venus as a black dot against the Sun.",credit:"NASA/SDO, HMI",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001744"},{n:124,id:"PIA00214",title:"Three craters in Lavinia",date:"",caption:"A radar view of three large impact craters.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00214"},{n:125,id:"PIA00089",title:"Eistla Region",date:"",caption:"A radar view of a round volcanic feature with ridges like legs.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00089"},{n:126,id:"PIA00487",title:"Domes on Maat Mons",date:"",caption:"Small volcanic domes on the side of a large volcano, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00487"},{n:127,id:"PIA00084",title:"Pancake domes in Eistla",date:"",caption:"Wide, flat volcanic domes, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00084"},{n:128,id:"PIA00242",title:"Ovda Regio",date:"",caption:"Folded highlands near the equator, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00242"},{n:129,id:"PIA00218",title:"Inside Ovda Regio",date:"",caption:"Ridges and dark, flooded valleys, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00218"},{n:130,id:"PIA00259",title:"Bereghinya Planitia",date:"",caption:"Northern plains. The orange is added to a radar image.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00259"},{n:131,id:"PIA00480",title:"Isabella Crater",date:"",caption:"The second largest impact crater on Venus, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00480"}],earth:[{n:132,id:"GSFC_20171208_Archive_e001386",title:"Blue Marble, Americas",date:"Jan 2012",caption:"A composite made from several passes of one satellite.",credit:"NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001386"},{n:133,id:"GSFC_20171208_Archive_e001016",title:"Blue Marble, eastern half",date:"Mar 2014",caption:"Africa and Asia from satellite data.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001016"},{n:134,id:"GSFC_20171208_Archive_e001788",title:"Blue Marble, Africa",date:"2012",caption:"A composite centred on Africa and the Indian Ocean.",credit:"NASA/NOAA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001788"},{n:135,id:"GSFC_20171208_Archive_e001587",title:"The Americas at night",date:"2012",caption:"City lights, combined from many clear nights.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001587"},{n:136,id:"GSFC_20171208_Archive_e001592",title:"Asia and Australia at night",date:"2012",caption:"City lights, combined from many clear nights.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001592"},{n:137,id:"GSFC_20171208_Archive_e002000",title:"Susitna Glacier, Alaska",date:"Aug 27, 2009",caption:"Plants look red in this false-colour view of flowing ice.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002000"},{n:138,id:"GSFC_20171208_Archive_e000534",title:"Hurricane Olaf",date:"",caption:"A clear eye over the Pacific.",credit:"NASA Goddard's MODIS Rapid Response Team",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000534"},{n:139,id:"GSFC_20171208_Archive_e001629",title:"Hurricane Sandy at night",date:"Oct 28, 2012",caption:"Clouds lit by moonlight, with city lights around them.",credit:"NASA Earth Observatory image by Jesse Allen and Robert Simmon, with Suomi NPP data",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001629"},{n:140,id:"GSFC_20171208_Archive_e000028",title:"Hurricane Dora",date:"June 26, 2017",caption:"The storm near its strongest, off Mexico.",credit:"NASA/NOAA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000028"},{n:141,id:"GSFC_20171208_Archive_e000712",title:"Wave clouds by the Kuril Islands",date:"",caption:"Islands stir the air like ships leaving a wake.",credit:"Jeff Schmaltz, MODIS Land Rapid Response Team, NASA GSFC",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000712"},{n:142,id:"GSFC_20171208_Archive_e000856",title:"The Americas from high orbit",date:"Dec 13, 2014",caption:"The full disc from a weather satellite.",credit:"NASA/NOAA GOES Project",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000856"},{n:143,id:"GSFC_20171208_Archive_e001129",title:"Earth from the Moon",date:"Feb 1, 2014",caption:"A small blue Earth above the grey lunar surface.",credit:"NASA/Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001129"},{n:144,id:"PIA00122",title:"India and Australia",date:"Dec 11, 1990",caption:"Earth from Galileo, about 1.5 million miles away.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00122"},{n:145,id:"PIA00127",title:"Northeast Africa and Arabia",date:"Dec 9, 1992",caption:"The Red Sea runs between them.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00127"},{n:146,id:"epic-view-of-africa-and-europe-from-a-million-miles-away_19927967400_o",title:"Africa and Europe from a million miles",date:"",caption:"The sunlit side of Earth from deep space.",credit:"NASA",page:"https://images.nasa.gov/details/epic-view-of-africa-and-europe-from-a-million-miles-away_19927967400_o"},{n:147,id:"sts001-012-0350",title:"The Himalaya",date:"Apr 1981",caption:"Snow and shadow pick out the ridges.",credit:"NASA",page:"https://images.nasa.gov/details/sts001-012-0350"},{n:148,id:"sts087-707-092",title:"Ganges River delta",date:"1997",caption:"River channels branch out before they reach the sea.",credit:"NASA",page:"https://images.nasa.gov/details/sts087-707-092"}],moon:[{n:149,id:"PIA12893",title:"Bright crater rays",date:"",caption:"A young crater with pale streaks of thrown-out rock.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12893"},{n:150,id:"PIA12892",title:"Terraced wall in B\xFCrg Crater",date:"",caption:"The crater wall has slipped down in steps.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12892"},{n:151,id:"PIA12937",title:"Near the north pole",date:"",caption:"Sunlight catches the meeting point of three crater rims.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12937"},{n:152,id:"PIA12915",title:"A crater on a slope",date:"",caption:"A small fresh crater on the rim of a bigger one.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12915"},{n:153,id:"PIA12902",title:"Tsiolkovskiy's peak",date:"",caption:"Boulders sit on top of the central mountain.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12902"},{n:154,id:"PIA12906",title:"Crater rim and debris",date:"",caption:"Bright walls and rough ground thrown out by the impact.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12906"},{n:155,id:"PIA12901",title:"A recent impact",date:"",caption:"Dark streamers are rock that melted and splashed out.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12901"},{n:156,id:"PIA13095",title:"Copernicus Crater's peak",date:"",caption:"Pale bedrock shows on the higher slopes.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA13095"},{n:157,id:"PIA00224",title:"Crescent Moon",date:"",caption:"The western near side as Galileo flew towards Earth.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00224"},{n:158,id:"PIA00130",title:"The Moon's north pole",date:"Dec 1992",caption:"A mosaic of 18 pictures.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00130"},{n:159,id:"GSFC_20171208_Archive_e001939",title:"The far side",date:"",caption:"The half of the Moon we never see from Earth.",credit:"NASA/Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001939"},{n:160,id:"PIA13694",title:"Debris in Tycho Crater",date:"",caption:"Rough rock thrown out inside Tycho.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA13694"},{n:161,id:"GSFC_20171208_Archive_e001873",title:"Sunrise on Tycho's peak",date:"June 10, 2011",caption:"A long shadow falls from the central mountain.",credit:"NASA Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001873"},{n:162,id:"PIA00405",title:"The near side in colour",date:"Dec 7, 1992",caption:"Tycho's bright rays spread across the bottom.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00405"},{n:163,id:"art002e020686",title:"Orientale at the edge of light",date:"Apr 6, 2026",caption:"Low sunlight draws long shadows on the far side.",credit:"NASA",page:"https://images.nasa.gov/details/art002e020686"},{n:164,id:"PIA15515",title:"Far side from MoonKAM",date:"",caption:"Craters in the north of the far side.",credit:"NASA/Caltech-JPL/MIT/SRS",page:"https://images.nasa.gov/details/PIA15515"}],mars:[{n:165,id:"PIA22209",title:"Gale Crater from the ridge",date:"2017",caption:"Curiosity looks back to where its mission began.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA22209"},{n:166,id:"PIA17944",title:"A dune after crossing it",date:"Feb 2014",caption:"Wheel tracks run over a small dune.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA17944"},{n:167,id:"PIA17071",title:"Point Lake outcrop",date:"2013",caption:"Layered, pitted rock in Gale Crater.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA17071"},{n:168,id:"PIA16707",title:"Signs of a stream",date:"",caption:"Tilted layers laid down by flowing water long ago.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA16707"},{n:169,id:"PIA16804",title:"A broken blue rock",date:"",caption:"The inside of the rock is bluer than its dusty surface.",credit:"NASA/JPL-Caltech/MSSS/ASU",page:"https://images.nasa.gov/details/PIA16804"},{n:170,id:"PIA24662",title:"Mother-of-pearl clouds",date:"Mar 5, 2021",caption:"Thin clouds shimmer in the Martian sky.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA24662"},{n:171,id:"PIA24544",title:"Rafael Navarro Mountain",date:"2021",caption:"A hill inside Gale Crater.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA24544"},{n:172,id:"PIA21043",title:"Murray Buttes",date:"Sept 2016",caption:"Thin layers of old sandstone.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA21043"},{n:173,id:"PIA21263",title:"Cracks in dried mud",date:"",caption:"Small shapes that may be mud cracks over 3 billion years old.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA21263"},{n:174,id:"PIA01249",title:"Hubble's sharp view of Mars",date:"",caption:"Dark Syrtis Major and a white polar cap.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01249"},{n:175,id:"PIA01253",title:"Springtime on Mars",date:"",caption:"Hubble shows clouds and the northern ice cap.",credit:"JPL/NASA/STScI",page:"https://images.nasa.gov/details/PIA01253"},{n:176,id:"PIA03154",title:"Mars close to Earth",date:"",caption:"Hubble's view when the planet passed near us.",credit:"NASA and the Hubble Heritage Team STScI/AURA. Acknowledgment: J. Bell Cornell U., P. James U. Toledo, M. Wolff Space Science Institute, A. Lubenow STScI, J. Neubert MIT/Cornell",page:"https://images.nasa.gov/details/PIA03154"},{n:177,id:"PIA23513",title:"A dust tower",date:"2010",caption:"A cloud of dust rises high above the ground.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA23513"},{n:178,id:"PIA24036",title:"A dune and ripples",date:"",caption:"Wind has shaped the sand at two sizes.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA24036"},{n:179,id:"PIA26517",title:"Frosty dunes",date:"",caption:"Dark dunes dusted with frost in the north.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA26517"},{n:180,id:"PIA18244",title:"Dunes of Nili Patera",date:"",caption:"One of the most active dune fields on Mars.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA18244"},{n:181,id:"PIA25899",title:"Waxing and waning winds",date:"",caption:"Sand ridges in rugged Hellespontus Montes.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA25899"},{n:182,id:"PIA21654",title:"Gullies, craters and dunes",date:"",caption:"Channels run down a crater wall towards the sand.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA21654"},{n:183,id:"PIA21063",title:"River of sand",date:"",caption:"Dark sand gathers in a channel. Colours are stretched.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA21063"},{n:184,id:"PIA19308",title:"Gullies and layers",date:"",caption:"Channels start near the top of a long ridge.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA19308"},{n:185,id:"PIA26407",title:"Dusty ice in gullies",date:"",caption:"The pale edges are thought to be water ice mixed with dust.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA26407"}],phobos:[{n:186,id:"PIA10368",title:"Phobos",date:"Mar 23, 2008",caption:"Mars's larger moon, with Stickney Crater at the right.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA10368"},{n:187,id:"PIA01333",title:"Phobos up close",date:"",caption:"Grooves and craters in the dusty surface.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA01333"},{n:188,id:"PIA01335",title:"Stickney Crater",date:"",caption:"Streaks run down the wall of the largest crater on Phobos.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA01335"},{n:189,id:"PIA04521",title:"The edge of Phobos",date:"",caption:"A lumpy moon that is far from round.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA04521"},{n:190,id:"PIA25179",title:"Phobos crosses the Sun",date:"",caption:"A solar eclipse seen by the Perseverance rover.",credit:"NASA/JPL-Caltech/ASU/MSSS/SSI",page:"https://images.nasa.gov/details/PIA25179"},{n:191,id:"PIA08667",title:"Deimos",date:"",caption:"The smaller, smoother moon of Mars.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA08667"},{n:192,id:"PIA26249",title:"Deimos crosses the Sun",date:"Jan 19, 2024",caption:"A tiny dark dot against the Sun.",credit:"NASA/JPL-Caltech/ASU/MSSS/SSI",page:"https://images.nasa.gov/details/PIA26249"},{n:193,id:"PIA21837",title:"Phobos beside Mars",date:"May 12, 2016",caption:"Hubble caught the moon as a row of dots.",credit:"NASA/ESA/STScI",page:"https://images.nasa.gov/details/PIA21837"}],bennu:[{n:194,id:"2019-02-25_regolith_image_compilation",title:"Bennu's rocky ground",date:"Feb 25, 2019",caption:"One wide view and two close-ups of the rubble.",credit:"NASA/Goddard/University of Arizona",page:"https://images.nasa.gov/details/2019-02-25_regolith_image_compilation"},{n:195,id:"bennu-mosaic",title:"The whole of Bennu",date:"Dec 2, 2018",caption:"Twelve pictures joined into one.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/bennu-mosaic/"},{n:196,id:"bennu-four-sides",title:"Four sides of Bennu",date:"Dec 2, 2018",caption:"Four views of the same asteroid.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/four-sides-of-asteroid-bennu/"},{n:197,id:"bennu-boulders",title:"Bennu's boulders",date:"Mar 7, 2019",caption:"Rocks cover the southern half, with space beyond.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/bennus-boulders-and-limb-from-detailed-survey/"}],vesta:[{n:198,id:"PIA14317",title:"The whole of Vesta",date:"July 24, 2011",caption:"Grooves circle this giant asteroid.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA14317"},{n:199,id:"PIA14313",title:"First view from orbit",date:"July 17, 2011",caption:"Taken just after Dawn arrived.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA14313"},{n:200,id:"PIA15675",title:"A last look back",date:"2012",caption:"Vesta's north as Dawn was leaving.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15675"},{n:201,id:"PIA15676",title:"Shadows of the north",date:"",caption:"Low sunlight on the northern craters.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15676"},{n:202,id:"PIA15175",title:"Orbiting over Vesta",date:"",caption:"Overlapping craters from Dawn's orbit.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15175"},{n:203,id:"PIA15551",title:"A chain of craters",date:"",caption:"Made by debris from a larger impact.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15551"},{n:204,id:"PIA15651",title:"Scantia Crater",date:"",caption:"Deep shadows fill the crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15651"},{n:205,id:"PIA15597",title:"Justina Crater",date:"",caption:"A bright, fresh crater in the south.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15597"},{n:206,id:"PIA15646",title:"Lepida Crater",date:"",caption:"A wide, worn-down crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15646"},{n:207,id:"PIA15774",title:"Rows of small craters",date:"",caption:"Chains left by falling debris.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15774"},{n:208,id:"PIA15384",title:"Sunrise on Vesta",date:"",caption:"Long shadows under a low Sun.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15384"}],ceres:[{n:209,id:"PIA19543",title:"Dwarf planet Ceres",date:"May 4, 2015",caption:"Bright spots stand out on a dark world.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19543"},{n:210,id:"PIA19889",title:"Occator Crater",date:"",caption:"Home of the brightest spots on Ceres.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19889"},{n:211,id:"PIA20132",title:"Occator at an angle",date:"",caption:"Salt-bright patches on the crater floor.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20132"},{n:212,id:"PIA22769",title:"Last look at Ahuna Mons",date:"Sept 1, 2018",caption:"One of the final views that Dawn sent home.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22769"},{n:213,id:"PIA19549",title:"Crescent Ceres",date:"Apr 29, 2015",caption:"A thin arc of light over the craters.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19549"},{n:214,id:"PIA19560",title:"Ceres from 4,500 miles",date:"May 16, 2015",caption:"Craters cover the surface.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19560"},{n:215,id:"PIA20679",title:"One crater falls into another",date:"",caption:"A newer rim has partly collapsed next door.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20679"},{n:216,id:"PIA22759",title:"Urvara Crater's ridge",date:"July 24, 2018",caption:"A large block and slides of loose rock, seen from 36 miles up.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22759"},{n:217,id:"PIA20673",title:"Inside Meanderi Crater",date:"",caption:"Smaller craters dot the floor.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20673"},{n:218,id:"PIA20828",title:"Sekhet Crater",date:"June 15, 2016",caption:"A shadowy scene around a 41 km crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20828"},{n:219,id:"PIA22984",title:"Haulani and Oxo",date:"",caption:"Two young craters with bright debris.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22984"}],pluto:[{n:220,id:"PIA20291",title:"Pluto",date:"July 13, 2015",caption:"The pale heart shape is a plain of frozen nitrogen.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20291"},{n:221,id:"PIA09113",title:"Pluto in boosted colour",date:"",caption:"Stronger colours show how varied the surface is.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09113"},{n:222,id:"PIA21590",title:"Blue haze",date:"July 14, 2015",caption:"Sunlight scatters in Pluto's thin air.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA21590"},{n:223,id:"PIA19947",title:"Mountains and frozen plains",date:"July 14, 2015",caption:"A near-sunset view with layers of haze.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19947"},{n:224,id:"PIA20473",title:"Canyons at the north pole",date:"",caption:"Long, wide canyons in boosted colour.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20473"},{n:225,id:"PIA20641",title:"The icy spider",date:"July 14, 2015",caption:"Cracks meet at one point like the legs of a spider.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20641"},{n:226,id:"PIA14458",title:"Pluto's surface up close",date:"July 14, 2015",caption:"Pits and dark hills on the frozen plain.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA14458"},{n:227,id:"PIA20200",title:"Layered craters",date:"",caption:"Layers show in the crater walls.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20200"},{n:228,id:"PIA19934",title:"Broken ground",date:"July 14, 2015",caption:"Jumbled blocks at the edge of the icy plain.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19934"},{n:229,id:"PIA20543",title:"A frozen pond",date:"",caption:"This may once have been a lake of liquid nitrogen.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20543"},{n:230,id:"PIA20199",title:"Pluto's badlands",date:"",caption:"Rugged hills cut by erosion and faults.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20199"},{n:231,id:"PIA20038",title:"Crescent Pluto",date:"July 14, 2015",caption:"Looking back as New Horizons left.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20038"}],charon:[{n:232,id:"PIA19968",title:"Charon in boosted colour",date:"July 14, 2015",caption:"A reddish cap sits over the north pole.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19968"},{n:233,id:"PIA19932",title:"Charon in detail",date:"July 14, 2015",caption:"A belt of canyons runs around the middle.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19932"},{n:234,id:"PIA19709",title:"Charon's surprising face",date:"July 13, 2015",caption:"Cliffs, troughs and a dark polar cap.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19709"},{n:235,id:"PIA21128",title:"Landslides on Charon",date:"July 14, 2015",caption:"Debris spread far across the flat ground.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA21128"},{n:236,id:"PIA19966",title:"Charon and Pluto",date:"July 14, 2015",caption:"A composite that sets the two side by side.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19966"},{n:237,id:"PIA11708",title:"Charon by the light of Pluto",date:"July 2015",caption:"The night side, lit faintly by Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA11708"}],arrokoth:[{n:238,id:"arrokoth-colour",title:"Arrokoth in boosted colour",date:"Jan 1, 2019",caption:"Two lobes that touch, far beyond Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute/Roman Tkachenko",page:"https://science.nasa.gov/resource/enhanced-color-composite-image-of-kuiper-belt-object-arrokoth-2014-mu69/"},{n:239,id:"arrokoth-grey",title:"Arrokoth from New Horizons",date:"Jan 1, 2019",caption:"Seen as the spacecraft flew past.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://science.nasa.gov/resource/kuiper-belt-object-arrokoth-2014-mu69/"},{n:240,id:"arrokoth-first-colour",title:"First colour picture",date:"Jan 1, 2019",caption:"Three versions of one view, taken from 45,601 miles away.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://science.nasa.gov/resource/first-color-image-of-arrokoth-2014-mu69/"}],eris:[{n:241,id:"PIA03034",title:"The discovery of Eris",date:"Oct 21, 2003",caption:"Three frames show a dim dot moving among the stars.",credit:"NASA/JPL/Caltech",page:"https://images.nasa.gov/details/PIA03034"},{n:242,id:"eris-dysnomia",title:"Eris and its moon",date:"Aug 30, 2006",caption:"Tiny Dysnomia sits to the left of Eris in this Hubble view.",credit:"NASA, ESA, and M. Brown (California Institute of Technology)",page:"https://science.nasa.gov/asset/hubble/hubble-view-of-eris-and-dysnomia/"}],halley:[{n:243,id:"PIA17485",title:"The heart of Halley",date:"Mar 1986",caption:"Giotto's view of the dark nucleus and its jets.",credit:"NASA/ESA/Giotto Project",page:"https://images.nasa.gov/details/PIA17485"}],halebopp:[{n:245,id:"KSC-97pc558",title:"Hale-Bopp in the evening",date:"Mar 31, 1997",caption:"Its bright head and dust tail over Florida.",credit:"NASA/George Shelton",page:"https://images.nasa.gov/details/KSC-97pc558"},{n:246,id:"KSC-97pc472",title:"Hale-Bopp before dawn",date:"Mar 9, 1997",caption:"Photographed over Florida.",credit:"NASA",page:"https://images.nasa.gov/details/KSC-97pc472"},{n:247,id:"PIA01291",title:"Hubble's view of Hale-Bopp",date:"",caption:"The comet at left, and its centre up close at right.",credit:"NASA/JPL/H. Weaver (ARC), P. Feldman (JHU)",page:"https://images.nasa.gov/details/PIA01291"},{n:248,id:"sts083-507-023",title:"Hale-Bopp over Earth",date:"Apr 1997",caption:"The comet above the bright edge of our planet.",credit:"NASA",page:"https://images.nasa.gov/details/sts083-507-023"},{n:249,id:"sts083-410-009",title:"Hale-Bopp above the airglow",date:"Apr 1997",caption:"Stars, the comet and city lights in one long exposure.",credit:"NASA",page:"https://images.nasa.gov/details/sts083-410-009"}],neowise:[{n:250,id:"NHQ202007120001",title:"NEOWISE before sunrise",date:"July 12, 2020",caption:"The comet's tail in the dark sky.",credit:"NASA/Bill Ingalls",page:"https://images.nasa.gov/details/NHQ202007120001"},{n:251,id:"iss063e040072",title:"NEOWISE from orbit",date:"July 5, 2020",caption:"The comet above the edge of the Earth.",credit:"NASA",page:"https://images.nasa.gov/details/iss063e040072"},{n:252,id:"PIA23792",title:"The discovery pictures",date:"Mar 27, 2020",caption:"A string of red dots shows the comet moving.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA23792"}],orion:[{n:253,id:"PIA01322",title:"Chaos at the heart of Orion",date:"",caption:"Two space telescopes show young stars shaping the gas.",credit:"NASA/JPL-Caltech/STScI",page:"https://images.nasa.gov/details/PIA01322"},{n:254,id:"PIA04227",title:"A bow shock in Orion",date:"",caption:"Gas piles up in an arc in front of a young star.",credit:"NASA and the Hubble Heritage Team STScI/AURA",page:"https://images.nasa.gov/details/PIA04227"},{n:255,id:"PIA25434",title:"Orion's hollow caverns",date:"",caption:"Giant stars have carved two huge spaces in the dust.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA25434"},{n:256,id:"PIA16684",title:"The cosmic hearth",date:"",caption:"A wide infrared view of the nebula.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA16684"},{n:257,id:"PIA13959",title:"Orion's infrared rainbow",date:"",caption:"Newborn stars hide in the glowing gas.",credit:"NASA/ESA/JPL-Caltech/IRAM",page:"https://images.nasa.gov/details/PIA13959"},{n:258,id:"PIA08653",title:"The sword of Orion",date:"",caption:"The nearest place where massive stars are forming.",credit:"NASA/JPL-Caltech/Univ. of Toledo",page:"https://images.nasa.gov/details/PIA08653"},{n:259,id:"PIA13005",title:"Orion's dreamy stars",date:"",caption:"Hot young stars stir up the cloud.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA13005"},{n:260,id:"PIA21073",title:"The dusty side of Orion",date:"",caption:"Warm dust glows in far infrared light.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA21073"},{n:261,id:"weic2315b",title:"The Orion Bar",date:"",caption:"Fierce starlight wears away a wall of gas and dust.",credit:"ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",page:"https://esawebb.org/images/weic2315b/",lic:"CC BY 4.0"},{n:262,id:"weic2315c",title:"The Orion Bar, closer",date:"",caption:"A small part of the bar in mid-infrared light.",credit:"ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",page:"https://esawebb.org/images/weic2315c/",lic:"CC BY 4.0"}],carina:[{n:263,id:"GSFC_20171208_Archive_e002064",title:"Mystic Mountain, wide",date:"Feb 2010",caption:"The same pillar with its surroundings.",credit:"NASA, ESA, and M. Livio and the Hubble 20th Anniversary Team (STScI)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002064"},{n:264,id:"carina_nebula",title:"Cosmic Cliffs",date:"",caption:"Webb shows the edge of a hollow carved by young stars.",credit:"NASA ESA CSA STScI",page:"https://images.nasa.gov/details/carina_nebula"},{n:265,id:"PIA15985",title:"Mystic Mountain",date:"",caption:"A pillar of gas three light-years tall.",credit:"NASA/ESA/STScI",page:"https://images.nasa.gov/details/PIA15985"},{n:266,id:"GSFC_20171208_Archive_e002076",title:"A landscape in Carina",date:"Feb 2010",caption:"Cold gas rises from a stormy nursery of stars.",credit:"NASA, ESA, and M. Livio and the Hubble 20th Anniversary Team (STScI)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002076"},{n:267,id:"GSFC_20171208_Archive_e001963",title:"Cosmic ice sculptures",date:"",caption:"Dark clouds slowly eaten away by starlight.",credit:"NASA, ESA, and the Hubble Heritage Project (STScI/AURA)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001963"},{n:268,id:"GSFC_20171208_Archive_e002152",title:"Great clouds",date:"",caption:"A detail from Hubble's huge mosaic.",credit:"Hubble: NASA, ESA, N. Smith (University of California, Berkeley), and the Hubble Heritage Team (STScI/AURA). CTIO: N. Smith (University of California, Berkeley) and NOAO/AURA/NSF",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002152",lic:"CC BY 4.0"},{n:269,id:"PIA17257",title:"The tortured clouds of Eta Carinae",date:"",caption:"One massive star has shredded the cloud around it.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA17257"},{n:270,id:"PIA03515",title:"All pillars point to Eta",date:"",caption:"Pillars of dust lean towards one massive star.",credit:"NASA/JPL-Caltech/University of Colorado",page:"https://images.nasa.gov/details/PIA03515"},{n:271,id:"GSFC_20171208_Archive_e000436",title:"A tapestry of stars",date:"",caption:"Trumpler 14, a cluster of brilliant young stars.",credit:"NASA/ESA/J. Ma\xEDz Apell\xE1niz (Institute of Astrophysics of Andalusia, Spain)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000436"},{n:272,id:"GSFC_20171208_Archive_e002153",title:"The Caterpillar",date:"",caption:"A dark, glowing-edged cloud in Carina.",credit:"Hubble: NASA, ESA, N. Smith (University of California, Berkeley), and the Hubble Heritage Team (STScI/AURA). CTIO: N. Smith (University of California, Berkeley) and NOAO/AURA/NSF",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002153",lic:"CC BY 4.0"},{n:273,id:"PIA20294",title:"Eta Carinae",date:"",caption:"Two lobes of gas thrown out by a giant star.",credit:"NASA, ESA and the Hubble SM4 ERO Team",page:"https://images.nasa.gov/details/PIA20294"},{n:274,id:"carinanebula3",title:"Hidden jets",date:"",caption:"Webb picks out jets from young stars that dust had hidden.",credit:"NASA, ESA, CSA, and STScI, J. DePasquale (STScI)",page:"https://esawebb.org/images/carinanebula3/",lic:"CC BY 4.0"}],eagle:[{n:275,id:"weic2216b",title:"The full pillars from Webb",date:"",caption:"Newborn stars show as red points along the edges.",credit:"NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI)",page:"https://esawebb.org/images/weic2216b/",lic:"CC BY 4.0"},{n:276,id:"GSFC_20171208_Archive_e000842",title:"Pillars of Creation in infrared",date:"",caption:"The pillars turn into thin silhouettes among the stars.",credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000842"},{n:277,id:"9514774",title:"Pillars of Creation, 1995",date:"Apr 1995",caption:"The famous first Hubble view of the pillars.",credit:"NASA/J. Hester and P. Scowen (Arizona State University)",page:"https://images.nasa.gov/details/9514774"},{n:278,id:"PIA25433",title:"The dusty Eagle",date:"",caption:"A wide infrared view of the nebula.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA25433"},{n:279,id:"PIA09108",title:"Infrared feathers",date:"",caption:"Warm dust seen by the Spitzer telescope.",credit:"NASA/JPL-Caltech/Institut d'Astrophysique Spatiale",page:"https://images.nasa.gov/details/PIA09108"},{n:280,id:"PIA09107",title:"A cosmic epic",date:"",caption:"Stars are born and die in this busy cloud.",credit:"NASA/JPL-Caltech/STScI/Institut d'Astrophysique Spatiale",page:"https://images.nasa.gov/details/PIA09107"},{n:281,id:"PIA15260",title:"Through the ghostly pillars",date:"",caption:"Very cold gas and dust glow in blue and red.",credit:"Far-infrared: ESA/Herschel/PACS/SPIRE/Hill, Motte, HOBYS Key Programme Consortium; X-ray: ESA/XMM-Newton/EPIC/XMM-Newton-SOC/Boulanger",page:"https://images.nasa.gov/details/PIA15260"},{n:282,id:"pillarsofcreation_composite",title:"Pillars in two kinds of light",date:"",caption:"Webb's near- and mid-infrared views in one picture.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI), A. M. Koekemoer (STScI)",page:"https://esawebb.org/images/pillarsofcreation_composite/",lic:"CC BY 4.0"},{n:283,id:"weic2218a",title:"Ghostly pillars",date:"",caption:"In mid-infrared light most stars vanish and the dust stands out.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI)",page:"https://esawebb.org/images/weic2218a/",lic:"CC BY 4.0"}],crab:[{n:284,id:"PIA03606",title:"The Crab in fine detail",date:"",caption:"Built from 24 separate Hubble pictures.",credit:"NASA/ESA/JPL/Arizona State Univ.",page:"https://images.nasa.gov/details/PIA03606"},{n:285,id:"GSFC_20171208_Archive_e000053",title:"Five telescopes, one Crab",date:"",caption:"Radio to X-ray light in a single picture.",credit:"NASA, ESA, NRAO/AUI/NSF and G. Dubner (University of Buenos Aires)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000053"},{n:286,id:"PIA17563",title:"Dust in the Crab",date:"",caption:"Hubble and Herschel show gas and cold dust.",credit:"ESA/Herschel/PACS/MESS Key Programme Supernova Remnant Team; NASA, ESA and Allison Loll/Jeff Hester Arizona State University",page:"https://images.nasa.gov/details/PIA17563"},{n:287,id:"PIA01320",title:"Celestial havoc",date:"",caption:"The remains of a star that people saw explode in 1054.",credit:"NASA/JPL-Caltech/ESA/CXC/Univ. of Ariz./Univ. of Szeged",page:"https://images.nasa.gov/details/PIA01320"},{n:288,id:"GSFC_20171208_Archive_e000193",title:"A ghostly glow",date:"",caption:"Wisps race out from the dead star at the centre.",credit:"NASA and ESA, Acknowledgment: M. Weisskopf/Marshall Space Flight Center",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000193"},{n:289,id:"GSFC_20171208_Archive_e000273",title:"The Crab's beating heart",date:"",caption:"A close look at the core, where a dead star spins.",credit:"NASA and ESA, Acknowledgment: J. Hester (ASU) and M. Weisskopf (NASA/MSFC)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000273"},{n:290,id:"GSFC_20171208_Archive_e001915",title:"The Crab in X-rays",date:"",caption:"Rings and jets around the spinning star.",credit:"NASA/CXC/SAO/F. Seward et al.",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001915"},{n:291,id:"9905980",title:"Chandra's Crab",date:"",caption:"An early X-ray view that revealed the ring.",credit:"NASA/CXC/SAO",page:"https://images.nasa.gov/details/9905980"},{n:292,id:"weic2417a",title:"The Crab from Webb",date:"",caption:"Warm dust forms a cage around glowing gas.",credit:"NASA, ESA, CSA, STScI, T. Temim (Princeton University)",page:"https://esawebb.org/images/weic2417a/",lic:"CC BY 4.0"}],centre:[{n:293,id:"PIA03653",title:"The centre aglow with dust",date:"",caption:"Infrared light cuts through the dust that hides the centre.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA03653"},{n:294,id:"PIA13932",title:"Downtown Milky Way",date:"",caption:"Crowded stars and dust at the middle of our galaxy.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA13932"},{n:295,id:"PIA14400",title:"A warped ring",date:"",caption:"Cold gas forms a twisted ring around the centre.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA14400"},{n:296,id:"0200010",title:"The centre in X-rays",date:"",caption:"White dwarfs, neutron stars and hot gas light up the scene.",credit:"NASA/UMass/D. Wang et al.",page:"https://images.nasa.gov/details/0200010"},{n:297,id:"0300607",title:"Around the black hole",date:"",caption:"Hot gas near Sagittarius A*, the giant black hole.",credit:"NASA/CXC/MIT/F.K. Baganoff et al.",page:"https://images.nasa.gov/details/0300607"},{n:298,id:"0401556",title:"Hot gas at the centre",date:"",caption:"X-ray view of a 130 light-year wide region.",credit:"NASA/CXC/UCLA/M. Muno et al.",page:"https://images.nasa.gov/details/0401556"},{n:299,id:"weic2328a",title:"Sagittarius C",date:"",caption:"About half a million stars near the heart of our galaxy.",credit:"NASA, ESA, CSA, STScI, S. Crowe (UVA)",page:"https://esawebb.org/images/weic2328a/",lic:"CC BY 4.0"},{n:300,id:"weic2520a",title:"Sagittarius B2",date:"",caption:"Colourful stars crowd a huge cloud near the centre.",credit:"NASA, ESA, CSA, STScI, A. Ginsburg (University of Florida), N. Budaiev (University of Florida), T. Yoo (University of Florida). Image processing: A. Pagan (STScI)",page:"https://esawebb.org/images/weic2520a/",lic:"CC BY 4.0"},{n:301,id:"weic2520b",title:"Sagittarius B2 in mid-infrared",date:"",caption:"The warm dust glows and most of the stars fade.",credit:"NASA, ESA, CSA, STScI, A. Ginsburg (University of Florida), N. Budaiev (University of Florida), T. Yoo (University of Florida). Image processing: A. Pagan (STScI)",page:"https://esawebb.org/images/weic2520b/",lic:"CC BY 4.0"}],andromeda:[{n:302,id:"PIA12832",title:"Our neighbour Andromeda",date:"",caption:"The whole galaxy and its small companions.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA12832"},{n:303,id:"PIA04921",title:"Andromeda in ultraviolet",date:"",caption:"Rings of hot young stars.",credit:"NASA/JPL/California Institute of Technology",page:"https://images.nasa.gov/details/PIA04921"},{n:304,id:"PIA25163",title:"Gas and dust in Andromeda",date:"",caption:"Several telescopes combined.",credit:"ESA/NASA/JPL-Caltech/GBT/WSRT/IRAM/C. Clark (STScI)",page:"https://images.nasa.gov/details/PIA25163"},{n:305,id:"GSFC_20171208_Archive_e000839",title:"Hubble's huge mosaic",date:"",caption:"Part of the galaxy in the sharpest wide view made.",credit:"NASA, ESA, J. Dalcanton, B.F. Williams, and L.C. Johnson (University of Washington), the PHAT team, and R. Gendler",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000839",lic:"CC BY 4.0"},{n:306,id:"PIA26276",title:"Andromeda's infrared face",date:"",caption:"Stars in blue and dust in red.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA26276"},{n:307,id:"PIA16681",title:"Colourful rings",date:"",caption:"Swirls of cold dust.",credit:"ESA/NASA/JPL-Caltech/NHSC",page:"https://images.nasa.gov/details/PIA16681"},{n:308,id:"PIA08506",title:"Fade to red",date:"",caption:"Visible and infrared light in one view.",credit:"NASA/JPL-Caltech/Harvard-Smithsonian CfA/NOAO",page:"https://images.nasa.gov/details/PIA08506"},{n:309,id:"PIA16682",title:"Cool Andromeda",date:"",caption:"Lanes of dust where stars are forming.",credit:"ESA/Herschel/PACS & SPIRE Consortium, O. Krause, HSC, H. Linz",page:"https://images.nasa.gov/details/PIA16682"},{n:310,id:"PIA13771",title:"Hot and cold",date:"",caption:"X-rays from exploded stars inside rings of cool dust.",credit:"ESA/Herschel/PACS/SPIRE/J. Fritz, U. Gent; X-ray: ESA/XMM Newton/EPIC/W. Pietsch, MPE",page:"https://images.nasa.gov/details/PIA13771"},{n:311,id:"GSFC_20171208_Archive_e001792",title:"Andromeda, wide view",date:"",caption:"The bright core and dusty arms.",credit:"T.A. Rector and B.A. Wolpa/NOIRLab/NSF/AURA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001792",lic:"CC BY 4.0"}],m83:[{n:312,id:"GSFC_20171208_Archive_e001262",title:"M83 ablaze",date:"2014",caption:"Pink clouds mark where stars are being born.",credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA) Acknowledgement: W. Blair (STScI/Johns Hopkins University) and R. O'Connell (University of Virginia)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001262"},{n:313,id:"PIA04629",title:"M83 in ultraviolet",date:"June 7, 2003",caption:"A nearly face-on spiral.",credit:"NASA/JPL/Caltech",page:"https://images.nasa.gov/details/PIA04629"},{n:314,id:"PIA10374",title:"Far-reaching arms",date:"",caption:"Young stars far outside the main disc.",credit:"NASA/JPL-Caltech/MPIA",page:"https://images.nasa.gov/details/PIA10374"},{n:315,id:"PIA10373",title:"Beyond the borders",date:"",caption:"Radio light in red shows gas far from the centre.",credit:"NASA/JPL-Caltech/VLA/MPIA",page:"https://images.nasa.gov/details/PIA10373"},{n:316,id:"PIA13117",title:"The Southern Pinwheel",date:"",caption:"M83 in infrared light.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA13117"},{n:317,id:"0300606",title:"M83 in X-rays",date:"",caption:"Dots are neutron stars and black holes.",credit:"NASA/CXC/U.Leicester/U.London/R.Soria & K.Wu",page:"https://images.nasa.gov/details/0300606"},{n:318,id:"potm2310a",title:"M83's dusty arms",date:"",caption:"Webb's mid-infrared view of the spiral.",credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team",page:"https://esawebb.org/images/potm2310a/",lic:"CC BY 4.0"},{n:319,id:"potm2310b",title:"M83 in near-infrared",date:"",caption:"Pink patches mark gas lit by new stars.",credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team",page:"https://esawebb.org/images/potm2310b/",lic:"CC BY 4.0"}],field:[{n:320,id:"webb_first_deep_field",title:"Webb's First Deep Field",date:"",caption:"Galaxy cluster SMACS 0723 bends the light of far older galaxies.",credit:"NASA ESA CSA STScI",page:"https://images.nasa.gov/details/webb_first_deep_field"}]};var re=e=>document.getElementById(e),Qt=(e,t={})=>Object.assign(document.createElement(e),t),Ps=matchMedia("(prefers-reduced-motion:reduce)"),Ba=Object.fromEntries(ta.map(e=>[e.id,e])),Rs=Object.fromEntries(Mr.map(e=>[e.id,e])),hi=Mr.flatMap(e=>[e.id,...ta.filter(t=>t.zone===e.id).map(t=>t.id)]),br={map:"Whole map"};for(let e of[...Mr,...ta])br[e.id]=e.name;var va=e=>El[e]||[],dm=Object.values(El).reduce((e,t)=>e+t.length,0),Gc=864e5,um=Date.UTC(1950,0,1),Cl=Date.UTC(2099,11,31,12),wr=new URL(document.documentElement.dataset.root||"./",location.href).href,Hc=e=>Cc[e]||e,pm=Object.fromEntries(hi.map(e=>[Hc(e),e]));if(!0){let e=Qt("base");e.href=wr,document.head.prepend(e)}var Vc=e=>wr+(e==="map"?"":Hc(e)+"/"),Wc=()=>{let e=pm[location.href.split(/[?#]/)[0].slice(wr.length).replace(/\/(index\.html)?$/,"")];return hi.includes(e)?e:"map"},Ne=null,ht="map",Xc={},xr=[],wi=null,Tr=Math.min(devicePixelRatio||1,2),kt=3,Ll=0;function Jc(e,t,i){let a=va(e).length,r=Qt("button",{className:"th",title:va(e)[t].title});return r.setAttribute("aria-label",va(e)[t].title),r.style.backgroundImage=`url(${wr}thumb/${e}.${ln})`,r.style.backgroundSize=a*100+"% 100%",r.style.backgroundPosition=(a>1?t/(a-1)*100:0)+"% 0",r.onclick=i,r}var pn=[],jc=null;function qc(e,t){jc=document.activeElement,pn=va(e),re("slides").replaceChildren(...pn.map(i=>{let a=Qt("div",{className:"sl"}),r=Qt("img",{alt:i.title+". "+i.caption,loading:"lazy",src:`${wr}img/${i.n}.${ln}`}),n=Qt("div");return n.append(Qt("h2",{textContent:i.title}),Qt("p",{textContent:[i.date,i.caption].filter(Boolean).join(". ")}),Qt("p",{className:"cr",textContent:"Credit: "+i.credit+(i.lic?`. ${i.lic}`:"")}),Qt("a",{href:i.page,target:"_blank",rel:"noopener",textContent:"See it at its source"})),a.append(r,n),a})),re("view").showModal(),mn(t,"instant"),Yc(t)}var fn=()=>Math.round(re("slides").scrollLeft/(re("slides").clientWidth||1)),mn=(e,t=Ps.matches?"instant":"smooth")=>re("slides").scrollTo({left:Math.max(0,Math.min(pn.length-1,e))*re("slides").clientWidth,behavior:t});function Yc(e=fn()){let t=`${e+1} of ${pn.length}`;re("count").textContent!==t&&(re("count").textContent=t),re("vprev").disabled=e===0,re("vnext").disabled=e===pn.length-1}re("slides").onscroll=()=>Yc();re("vprev").onclick=()=>mn(fn()-1);re("vnext").onclick=()=>mn(fn()+1);re("vclose").onclick=()=>re("view").close();re("view").onkeydown=e=>{e.key==="ArrowRight"&&(e.preventDefault(),mn(fn()+1)),e.key==="ArrowLeft"&&(e.preventDefault(),mn(fn()-1))};re("view").onclose=()=>{re("slides").replaceChildren(),jc?.focus?.(),kt=3};var Nc=!1;function Dl(e){if(!Nc){Nc=!0;for(let{id:t}of ta){if(!va(t).length)continue;let i=Qt("div",{className:"g"});i.append(...va(t).map((a,r)=>Jc(t,r,()=>qc(t,r)))),re("all").append(Qt("h3",{textContent:br[t]}),i)}}re("lnote").hidden=!e,re("lnote").textContent=e||"",re("lclose").hidden=!!e&&!Ne,re("list").showModal(),re("list").scrollTop=0}var Pr=(e,t)=>{re(e).onclick=()=>{re("menu").close(),t()}};re("menub").onclick=()=>re("menu").showModal();re("mclose").onclick=()=>re("menu").close();re("menu").onclose=()=>{kt=3};Pr("listb",()=>Dl());Pr("aboutb",()=>{Dl(),re("about").scrollIntoView()});re("lclose").onclick=()=>re("list").close();re("list").onclose=()=>{kt=3};var Si=null,_a=!1,Kc={map:150,inner:6,belt:25,outer:150,kuiper:1500,sun:2,earth:1/240,moon:.4,mars:1/24,phobos:1/48,jupiter:1/6,io:1/24,saturn:1/4,uranus:1/4,neptune:1/2,pluto:1/2,charon:1/2,halley:1,halebopp:1.5,neowise:1},Rl=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Ul=()=>Si??Date.now();function fm(e){let t=(i,a)=>`${Math.round(i*10)/10} ${a}${i>=1.05?"s":""}`;return"One second is "+(e>=360?t(e/365.25,"year"):e>=1?t(e,"day"):e>=1/24?t(e*24,"hour"):t(e*1440,"minute"))}var Ol=()=>!!(Ba[ht]?.ly||Rs[ht]?.deep);function _n(){re("bar").hidden=Si===null||Ol(),re("pause").hidden=!_a;let e=_a?`${Rl(Si)}. ${fm(Kc[ht]??1)}`:Si===null?"":Rl(Si);re("rate").textContent!==e&&(re("rate").textContent=e)}function Sn(e,{go:t=null}={}){_a=!1,Si=e,Ne.setTime(Ul(),!0),_n(),Cr(),t&&t!==ht?Ai(t):Ol()?Ai("map"):(An(),Ne.go(ht)),kt=3}function Fl(){_a=!1,_n()}Pr("play",()=>{Ne&&(Ol()&&Ai("map"),_a=!0,Si=Ul(),_n())});re("pause").onclick=()=>{Fl(),An(!1)};re("today").onclick=()=>Sn(null);var mm=[["1986-02-09","halley","Halley's Comet at its closest to the Sun"],["1989-08-25","outer","Voyager 2 reaches Neptune"],["1997-04-01","halebopp","Hale-Bopp at its brightest"],["2015-07-14","kuiper","New Horizons reaches Pluto"],["2020-07-12","neowise","Comet NEOWISE in the sky"],["2061-07-28","halley","Halley's Comet comes back"]];for(let[e,t,i]of mm){let a=Qt("button");a.append(Qt("b",{textContent:i}),Rl(Date.parse(e+"T12:00Z"))),a.onclick=()=>{re("when").close(),Sn(Date.parse(e+"T12:00Z"),{go:t})},re("moments").append(a)}Pr("dateb",()=>{Ne&&(re("day").value=new Date(Ul()).toISOString().slice(0,10),re("derr").textContent="",re("when").showModal())});re("dgo").onclick=()=>{let e=Date.parse(re("day").value+"T12:00Z");if(!(e>=um&&e<=Cl)){re("derr").textContent="Please pick a day from 1950 to 2099.";return}re("when").close(),Sn(e)};re("dclose").onclick=()=>re("when").close();re("when").onclose=()=>{kt=3};var gn=new Intl.NumberFormat("en"),Lc=e=>{let t=Qt("button",{className:"chip",textContent:Ba[e]?.short||br[e]});return t.onclick=()=>Ai(e),t};function gm(e){return e>=1e9?(e/1e9).toFixed(1)+" billion":e>=1e6?gn.format(e/1e6)+" million":gn.format(e)}function Zc(e,t){if(e.ly)return`About ${gm(e.ly)} light-years from the Sun`;if(e.id==="sun")return"1.4 million km wide";let i=(t.host?t.off.length():t.pos.length())/zt,a=i/1e6;return`${i<1e6?gn.format(Math.round(i/1e3)*1e3):a<1e3?gn.format(a<10?Math.round(a*10)/10:Math.round(a))+" million":(a/1e3).toFixed(1)+" billion"} km from ${t.host?t.host.name:"the Sun"}`}function An(e=!0){let t=Ba[ht],i=Rs[ht],a=hi.indexOf(ht),r=Ne?.items[ht];if(document.documentElement.style.setProperty("--tint",t?.tint||i?.tint||"#e9d8c4"),re("name").textContent=t?.name||i?.name||"The solar system",re("far").textContent=t&&r?Zc(t,r):"",re("far").hidden=!t,re("line").textContent=t?.line||i?.line||`${dm} real photos, each at the place it shows.`,re("visit").hidden=!t?.comet||!Ne,t?.comet){let n=r&&r.sunAU<4;re("visit").textContent=n?"Back to today":`See it near the Sun in ${t.visit.slice(0,4)}`,re("visit").onclick=()=>Sn(n?null:Date.parse(t.visit+"T12:00Z"))}re("prev").hidden=a<0,re("prev").textContent=a>0?Dc(hi[a-1]):"Whole map",re("next").textContent=a<0?"Start at the Sun":a<hi.length-1?Dc(hi[a+1]):"Whole map",e&&(re("strip").replaceChildren(...ht==="map"?Mr.map(n=>Lc(n.id)):i?ta.filter(n=>n.zone===ht).map(n=>Lc(n.id)):va(ht).map((n,s)=>Jc(ht,s,()=>qc(ht,s)))),re("strip").scrollLeft=0,re("strip").setAttribute("aria-label",ht==="map"?"Zones":i?"Places here":`Photos of ${t.name}`))}var Dc=e=>Ba[e]?.short||br[e],Uc=0;function vm(e){clearTimeout(Uc),Uc=setTimeout(()=>{let t=va(e).length;re("say").textContent=[re("name").textContent,re("far").textContent,re("line").textContent,t?`${t} photo${t>1?"s":""}.`:""].filter(Boolean).join(". ").replace(/\.\./g,".");let i=hi[hi.indexOf(e)+1];e!=="map"&&i&&!Rs[i]&&Ne?.closer(i)},1500)}function Ai(e,{jump:t=!1,hash:i=!0}={}){if(!(!Ne||wi||e===ht&&!i)){if(_a&&Fl(),ht=e,_n(),Cr(),An(),Er(!1),i)if(!0)history.pushState(null,"",Vc(e)+location.search);else{let a=e==="map"?"#map":"#"+e;location.hash!==a&&(location.hash=a)}document.title=e==="map"?"Not Another Space App":`${br[e]} \xB7 Not Another Space App`,vm(e),t||Ps.matches?(re("map").style.opacity=0,setTimeout(()=>{Ne.go(e,{jump:!0}),kt=3,re("map").style.opacity=1},t?0:250)):Ne.go(e),kt=3}}var vn=e=>{if(ht==="map"){Ai(e>0?"sun":hi[hi.length-1]);return}let t=hi.indexOf(ht)+e;Ai(t<0||t>=hi.length?"map":hi[t])};re("next").onclick=()=>vn(1);re("prev").onclick=()=>vn(-1);re("home").onclick=()=>Ai("map");addEventListener("popstate",()=>{let e=Wc();e!==ht&&Ai(e,{hash:!1})});addEventListener("keydown",e=>{if(!(document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.("#strip"))){if(e.key==="ArrowRight")vn(1);else if(e.key==="ArrowLeft")vn(-1);else if(e.key==="Escape")Ne?.picked?Cr():Ai("map");else return;e.preventDefault()}});re("satb").onclick=()=>{if(!Ne)return;let e=!Ne.satsOn;Ne.setSats(e),re("satb").setAttribute("aria-checked",e),re("sats").textContent=e?"On":"Off",Ne.picked||Cr(),kt=3};var Il=0;function Cr(){re("card").hidden=!0,Ne?.pick(null),kt=3}re("cclose").onclick=Cr;var bl=e=>gn.format(e>=1e6?Math.round(e/1e5)/10:e>=1e4?Math.round(e/1e3)*1e3:Math.round(e))+(e>=1e6?" million":"");function _m(e){let t=e*24;return t<3?`${Math.round(t*60)} minutes`:t<72?`${Math.round(t*10)/10} hours`:e<900?`${Math.round(e*(e<30?10:1))/(e<30?10:1)} days`:`${Math.round(e/36.525)/10} years`}function $c(e){let t=Ne.items,i=(e.host?e.pos.length():e.near?e.pos.distanceTo(t[e.near].pos):e.pos.length())/zt;return e.sat?[e.name,`${bl(i-6371)} km up`,`${e.line} It circles Earth every ${_m(e.lap/Gc)}.`]:e.key[0]==="s"?[e.name,`${i>5e8?(i/1e9).toFixed(1)+" billion km":bl(i)+" km"} from ${e.near?t[e.near].name:"the Sun"}`,e.line]:[e.name,`Moon of ${t[e.host].name}`,`About ${bl(e.r*2)} km wide. It has no photos here yet.`]}function Qc(e){if(e.go){Ai(e.go);return}Ne.pick(e);let[t,i,a]=$c(e);re("ch").textContent=t,re("ck").textContent=i,re("cf").textContent=a,re("card").hidden=!1,Il=performance.now(),kt=3}var ga=new Map,Cs=0,un=0,Sa=re("map");Sa.onpointerdown=e=>{ga.set(e.pointerId,[e.clientX,e.clientY]),Sa.setPointerCapture(e.pointerId),ga.size===1&&(Cs=0),un=0};Sa.onpointermove=e=>{let t=ga.get(e.pointerId);if(!t||!Ne||wi)return;let i=e.clientX-t[0],a=e.clientY-t[1];if(Cs+=Math.abs(i)+Math.abs(a),ga.set(e.pointerId,[e.clientX,e.clientY]),ga.size===2){let[r,n]=[...ga.values()],s=Math.hypot(r[0]-n[0],r[1]-n[1]);un&&Ne.zoom(un/s),un=s}else Cs>6&&Ne.turn(i,a);kt=3,Ll=performance.now()};function Sm(e,t){if(Ne.flying)return;let i=null,a=30;for(let s of ta){if(s.id===ht)continue;let o=Ne.spot(s.id);if(!o)continue;let c=Math.hypot(o.x-e,o.y-t)-o.r;c<a&&(a=c,i=s.id)}let r=null,n=24;for(let s of Ne.extras()){let o=Ne.where(s);if(!o||Ne.hidden(o))continue;let c=Ne.screen(o);if(!c)continue;let h=Math.hypot(c.x-e,c.y-t);h<n&&(n=h,r=s)}if(i&&a<=n){Ai(i);return}if(r){Qc(r);return}Cr()}Sa.onpointerup=Sa.onpointercancel=e=>{let t=ga.size===1;ga.delete(e.pointerId),un=0,!(e.type!=="pointerup"||!t||Cs>10||!Ne||wi)&&Sm(e.clientX,e.clientY)};Sa.onwheel=e=>{e.preventDefault(),Ne?.zoom(1+Math.max(-60,Math.min(60,e.deltaY))*.003),kt=3,Ll=performance.now()};var dn=null;re("head").onpointerdown=e=>{dn=e.clientX};re("head").onpointerup=e=>{dn!==null&&Math.abs(e.clientX-dn)>50&&vn(e.clientX<dn?1:-1),dn=null};var Oc="";function Er(e=!0){if(!Ne)return;let t=re("panel").getBoundingClientRect(),i=innerWidth>=820,a=i?{left:t.width,bottom:0}:{left:0,bottom:t.height},r=[innerWidth,innerHeight,a.left,Math.round(a.bottom),Tr].join();!e&&r===Oc||(Oc=r,Ne.size(innerWidth,innerHeight,a,Tr),kt=3)}addEventListener("resize",()=>Er());function Am(){let e=[],t=re("panel").getBoundingClientRect(),i=innerWidth>=820,a=Rs[ht],r=Ba[ht],n=u=>Ne.flying?u.id===ht:ht==="map"?u.r>2e4&&u.id!=="sun"||u.id==="pluto":a?u.zone===ht&&!u.of:u.of===ht||u.id===r.of||r.of&&u.of===r.of,s=(u,d,m)=>u>0&&u<innerWidth-m&&d>40&&(i?u>t.right:d<t.top-96)&&!e.some(S=>u<S[0]+S[2]&&S[0]<u+m&&Math.abs(S[1]-d)<21),o=(u,d,m)=>{let S=d.y-22,A=d.x+d.r;return!s(A,S,m)&&(A=d.x-d.r-m,!s(A,S,m))?!1:(e.push([A,S,m]),u.style.transform=`translate(${A.toFixed(1)}px,${S.toFixed(1)}px)`,!0)},c=0,h=Ne.flying?[]:Ne.extras(),p=u=>{if(c>=xr.length||!u.tag&&u!==Ne.picked)return;let d=Ne.where(u);if(!d||Ne.hidden(d))return;let m=Ne.screen(d,3);if(!m)return;let S=xr[c];o(S,m,20+u.name.length*7)&&(S.x!==u&&(S.x=u,S.textContent=u.name),S.hidden=!1,c++)};for(let u of h)u.go&&p(u);for(let u of ta){let d=Xc[u.id],m=n(u)&&(u.id!==ht||Ne.flying)?Ne.spot(u.id):null,S=!!m&&m.r<90&&o(d,m,20+(u.short||u.name).length*8);d.hidden===S&&(d.hidden=!S)}for(let u of h)u.go||p(u);for(;c<xr.length;c++)xr[c].hidden||(xr[c].hidden=!0)}var ma=0,hn=0,wl=!1,Fc=0;function eh(e){if(requestAnimationFrame(eh),!Ne||document.hidden||document.querySelector("dialog[open]")){ma=0;return}let t=wi||_a||Ne.flying||kt>0||e-Ll<400;if(!t&&(wl=!wl,wl||Ps.matches)){ma=0;return}if(t&&ma){let i=e-ma;wi?.d.push(i),hn=i>30?hn+1:Math.max(0,hn-.25),hn>24&&Tr>1&&(Tr=Math.max(1,Tr-.5),hn=0,Er())}_a&&!Ne.flying&&ma?(Si+=Math.min(100,e-ma)/1e3*(Kc[ht]??1)*Gc,Si>=Cl&&(Si=Cl,Fl()),Ne.setTime(Si),e-Fc>250&&(Fc=e,_n(),Ba[ht]&&(re("far").textContent=Zc(Ba[ht],Ne.items[ht])))):Si===null&&!Ne.flying&&Ne.setTime(Date.now()),ma=t?e:0,kt>0&&kt--,Ne.picked&&e-Il>1e3&&(Il=e,re("ck").textContent=$c(Ne.picked)[1]),Ne.render(e,!Ps.matches),Am()}var Bc=e=>new Promise(t=>setTimeout(t,e)),Pl=["belt","earth","saturn","galaxy","orion","map"],Nl=null;async function th(){if(!Ne||wi)return;Sn(null),re("status").textContent="Getting the test ready\u2026",Pl.forEach(c=>Ne.closer(c)),await Ne.ready();for(let c of Pl)Ne.go(c,{jump:!0}),Ne.render(performance.now());Ne.go("map",{jump:!0}),Ne.render(performance.now()),await Bc(400),wi={d:[],stopped:!1},re("panel").inert=!0,ma=0;let e=()=>{document.hidden&&(wi.stopped=!0)};document.addEventListener("visibilitychange",e);for(let c of Pl){if(wi.stopped)break;re("status").textContent="Speed test: "+(c==="map"?"back to the map":br[c]),await Bc(Ne.go(c)+500)}document.removeEventListener("visibilitychange",e);let{d:t,stopped:i}=wi;if(wi=null,re("panel").inert=!1,re("status").textContent="",ht="map",An(),Er(),i||t.length<60){Ne.go("map",{jump:!0}),zc("The test stopped early","Keep this page in front until it finishes, about half a minute.","");return}let a=[...t].sort((c,h)=>c-h),r=1e3*t.length/t.reduce((c,h)=>c+h,0),n=1e3/a[Math.floor(a.length*.95)],s=Ne.renderer.getContext().getExtension("WEBGL_debug_renderer_info"),o={version:6,at:new Date().toISOString(),fps:+r.toFixed(1),low:+n.toFixed(1),frames:t.length,over50ms:t.filter(c=>c>50).length,satellites:Ne.satsOn,layers:[Ne.belt&&"belts",Ne.starry&&"stars","calm"].filter(Boolean).join(),ratio:Tr,w:innerWidth,h:innerHeight,ua:navigator.userAgent.slice(0,200),gpu:s?String(Ne.renderer.getContext().getParameter(s.UNMASKED_RENDERER_WEBGL)).slice(0,120):""};if(zc(Math.round(r)+" frames a second",`The target is 30. In the slowest moments it dropped to about ${Math.round(n)}.`,"Nothing is saved or sent."),!!0)try{if(!Nl)throw 0;await Nl.doc("runs/"+Date.now()).set(o),re("rs").textContent="The result is saved with this page, with your browser, screen size and graphics chip."}catch{re("rs").textContent="The result couldn't be saved. Please send the number in the chat.",re("words").textContent=`Speed test: ${o.fps} average, ${o.low} at its slowest.`}}function zc(e,t,i){re("rh").textContent=e,re("rt").textContent=t,re("rs").textContent=i,re("note").textContent="",re("result").showModal()}Pr("test",th);re("again").onclick=()=>{re("result").close(),th()};re("rclose").onclick=()=>re("result").close();re("result").onclose=()=>{kt=3};var ih=e=>window.claude?.use?window.claude.use(e).catch(()=>null):Promise.resolve(null);ih("db").then(e=>{Nl=e});ih("room").then(async e=>{let t=await e?.canSendToClaudeSession?.().catch(()=>"off");re("send").hidden=t!=="available";let i="userActivation"in MessageEvent.prototype?"send":"stage";re("send").onclick=()=>{re("note").textContent="",e.sendToClaudeSession({choice:re("words").textContent},{deliver:i}).then(()=>{re("note").textContent="Check the channel."}).catch(()=>{re("note").textContent="This may not have reached Claude."})}});re("test").hidden=!/[?&]test\b/.test(location.search),re("send").hidden=re("wordsp").hidden=!0,re("share").hidden=!1,Pr("share",async()=>{let e=Vc(ht);try{navigator.share?await navigator.share({title:document.title,url:e}):(await navigator.clipboard.writeText(e),kc("Link copied"))}catch(t){t?.name!=="AbortError"&&kc(e)}});function kc(e){re("status").textContent=e,setTimeout(()=>{re("status").textContent===e&&(re("status").textContent="")},4e3)}var ah=()=>{re("madeon").textContent=new Date(on).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};ah();try{Ne=Ic({canvas:Sa,Astronomy:window.Astronomy,date:new Date,onChange:()=>{kt=3}});for(let e of ta){let t=Xc[e.id]=Qt("button",{textContent:e.short||e.name,hidden:!0,tabIndex:-1});t.onclick=()=>Ai(e.id),re("labels").append(t)}for(let e=0;e<4;e++){let t=Qt("button",{className:"x",hidden:!0,tabIndex:-1});t.onclick=()=>t.x&&Qc(t.x),xr.push(t),re("labels").append(t)}ht=Wc(),An(),Er(),Ne.go(ht,{jump:!0}),requestAnimationFrame(eh),re("status").textContent="",document.fonts?.ready.then(()=>Er()),fetch(wr+"data/sats.json").then(e=>e.ok?e.json():null).then(e=>{Pc(e)&&(ah(),kt=3)}).catch(()=>{}),Ne.ready().then(()=>{(!Ne.belt||!Ne.starry)&&(re("status").textContent="The belts or stars didn't load. Reload the page to try again.")}),Sa.addEventListener("webglcontextlost",e=>{e.preventDefault(),re("status").textContent="The 3D view stopped. Reload the page, or open All photos."})}catch(e){console.error(e),Ne=null,re("status").textContent="",re("move").hidden=re("start").hidden=re("menub").hidden=!0,Dl("The 3D map can't run in this browser, so here is every photo instead.")}
