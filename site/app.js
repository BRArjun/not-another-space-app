var vh=0,Yl=1,_h=2,is=1,Sh=2,jr=3,Ca=0,ii=1,ei=2,gr=0,Yr=1,di=2,Kl=3,$l=4,Ah=5,dr=100,yh=101,Mh=102,xh=103,Th=104,Eh=200,bh=201,wh=202,Ph=203,a1=204,r1=205,Ch=206,Ih=207,Rh=208,Nh=209,Lh=210,Dh=211,Uh=212,Oh=213,Fh=214,mo=0,go=1,vo=2,Kr=3,_o=4,So=5,Ao=6,yo=7,n1=0,Bh=1,zh=2,Zi=0,s1=1,o1=2,l1=3,c1=4,h1=5,d1=6,u1=7,p1=300,_r=301,$r=302,Os=303,Fs=304,Sr=1e3,$i=1001,Mo=1002,Kt=1003,kh=1004,bn=1005,ti=1006,Bs=1007,pa=1008,gi=1009,f1=1010,m1=1011,Zr=1012,rl=1013,Fi=1014,Di=1015,Bi=1016,nl=1017,sl=1018,Ar=1020,g1=35902,v1=35899,_1=1021,S1=1022,Ui=1023,ma=1026,fa=1027,A1=1028,ol=1029,Ia=1030,ll=1031,cl=1033,as=33776,rs=33777,ns=33778,ss=33779,xo=35840,To=35841,Eo=35842,bo=35843,wo=36196,Po=37492,Co=37496,Io=37488,Ro=37489,ds=37490,No=37491,Lo=37808,Do=37809,Uo=37810,Oo=37811,Fo=37812,Bo=37813,zo=37814,ko=37815,Go=37816,Ho=37817,Vo=37818,Wo=37819,Xo=37820,Jo=37821,jo=36492,qo=36494,Yo=36495,Ko=36283,$o=36284,us=36285,Zo=36286,ps=2300,Qo=2301,zs=2302,Zl=2303,Ql=2400,e0=2401,t0=2402,Gh=3200,i0=0,Hh=1,ua="",Qt="srgb",fs="srgb-linear",ms="linear",Et="srgb",ks=7680,Vh=519,Wh=512,Xh=513,Jh=514,y1=515,jh=516,qh=517,M1=518,x1=519,T1=35044,ys=35048,a0="300 es",Pi=2e3,gs=2001;function Yh(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Kh(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function $h(){let e=Qr("canvas");return e.style.display="block",e}var r0={},yr=null;function vs(...e){let t="THREE."+e.shift();yr?yr("log",t,...e):console.log(t,...e)}function E1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=E1(e);let t="THREE."+e.shift();if(yr)yr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Qe(...e){e=E1(e);let t="THREE."+e.shift();if(yr)yr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function os(...e){let t=e.join(" ");t in r0||(r0[t]=!0,$e(...e))}function Zh(e,t,i){return new Promise(function(a,r){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:a()}}setTimeout(n,i)})}var Qh={[mo]:mo,[vo]:Ao,[_o]:_o,[Kr]:So,[go]:go,[Ao]:vo,[yo]:yo,[So]:Kr},Ra=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let a=i[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,n=a.length;r<n;r++)a[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gs=Math.PI/180,el=180/Math.PI;function Na(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return($t[e&255]+$t[e>>8&255]+$t[e>>16&255]+$t[e>>24&255]+"-"+$t[t&255]+$t[t>>8&255]+"-"+$t[t>>16&15|64]+$t[t>>24&255]+"-"+$t[i&63|128]+$t[i>>8&255]+"-"+$t[i>>16&255]+$t[i>>24&255]+$t[a&255]+$t[a>>8&255]+$t[a>>16&255]+$t[a>>24&255]).toLowerCase()}function vt(e,t,i){return Math.max(t,Math.min(i,e))}function ed(e,t){return(e%t+t)%t}function Hs(e,t,i){return(1-i)*e+i*t}function td(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ms(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function b1(e,t){if(t.constructor===Float32Array)return e;let i=Ms(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function w1(e,t){if(t.constructor===Float32Array)return e;let i=Ms(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var mt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,n=this.y-e.y;return this.x=r*i-n*a+e.x,this.y=r*a+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,n,s){let o=i[a+0],c=i[a+1],h=i[a+2],u=i[a+3],p=r[n+0],d=r[n+1],m=r[n+2],_=r[n+3];if(u!==_||o!==p||c!==d||h!==m){let S=o*p+c*d+h*m+u*_;S<0&&(p=-p,d=-d,m=-m,_=-_,S=-S);let v=1-s;if(S<.9995){let f=Math.acos(S),x=Math.sin(f);v=Math.sin(v*f)/x,s=Math.sin(s*f)/x,o=o*v+p*s,c=c*v+d*s,h=h*v+m*s,u=u*v+_*s}else{o=o*v+p*s,c=c*v+d*s,h=h*v+m*s,u=u*v+_*s;let f=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=f,c*=f,h*=f,u*=f}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,a,r,n){let s=i[a],o=i[a+1],c=i[a+2],h=i[a+3],u=r[n],p=r[n+1],d=r[n+2],m=r[n+3];return e[t]=s*m+h*u+o*d-c*p,e[t+1]=o*m+h*p+c*u-s*d,e[t+2]=c*m+h*d+s*p-o*u,e[t+3]=h*m-s*u-o*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,n=e._order,s=Math.cos,o=Math.sin,c=s(i/2),h=s(a/2),u=s(r/2),p=o(i/2),d=o(a/2),m=o(r/2);switch(n){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],n=t[1],s=t[5],o=t[9],c=t[2],h=t[6],u=t[10],p=i+s+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(n-a)*d}else if(i>s&&i>u){let d=2*Math.sqrt(1+i-s-u);this._w=(h-o)/d,this._x=.25*d,this._y=(a+n)/d,this._z=(r+c)/d}else if(s>u){let d=2*Math.sqrt(1+s-i-u);this._w=(r-c)/d,this._x=(a+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+u-i-s);this._w=(n-a)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,s=t._x,o=t._y,c=t._z,h=t._w;return this._x=i*h+n*s+a*c-r*o,this._y=a*h+n*o+r*s-i*c,this._z=r*h+n*c+i*o-a*s,this._w=n*h-i*s-a*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,a=e._y,r=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,a=-a,r=-r,n=-n,s=-s);let o=1-t;if(s<.9995){let c=Math.acos(s),h=Math.sin(c);o=Math.sin(o*c)/h,t=Math.sin(t*c)/h,this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+a*t,this._z=this._z*o+r*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(n0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(n0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,n=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*n,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*n,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,n=e.y,s=e.z,o=e.w,c=2*(n*a-s*i),h=2*(s*t-r*a),u=2*(r*i-n*t);return this.x=t+o*c+n*u-s*h,this.y=i+o*h+s*c-r*u,this.z=a+o*u+r*h-n*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,n=t.x,s=t.y,o=t.z;return this.x=a*o-r*s,this.y=r*n-i*o,this.z=i*s-a*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vs=new J,n0=new Ci,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,a,r,n,s,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,n,s,o,c)}set(e,t,i,a,r,n,s,o,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=t,h[4]=r,h[5]=o,h[6]=i,h[7]=n,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,n=i[0],s=i[3],o=i[6],c=i[1],h=i[4],u=i[7],p=i[2],d=i[5],m=i[8],_=a[0],S=a[3],v=a[6],f=a[1],x=a[4],b=a[7],y=a[2],w=a[5],E=a[8];return r[0]=n*_+s*f+o*y,r[3]=n*S+s*x+o*w,r[6]=n*v+s*b+o*E,r[1]=c*_+h*f+u*y,r[4]=c*S+h*x+u*w,r[7]=c*v+h*b+u*E,r[2]=p*_+d*f+m*y,r[5]=p*S+d*x+m*w,r[8]=p*v+d*b+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],s=e[5],o=e[6],c=e[7],h=e[8];return t*n*h-t*s*c-i*r*h+i*s*o+a*r*c-a*n*o}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],n=e[4],s=e[5],o=e[6],c=e[7],h=e[8],u=h*n-s*c,p=s*o-h*r,d=c*r-n*o,m=t*u+i*p+a*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(a*c-h*i)*_,e[2]=(s*i-a*n)*_,e[3]=p*_,e[4]=(h*t-a*o)*_,e[5]=(a*r-s*t)*_,e[6]=d*_,e[7]=(i*o-c*t)*_,e[8]=(n*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,n,s){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*n+c*s)+n+e,-a*c,a*o,-a*(-c*n+o*s)+s+t,0,0,1),this}scale(e,t){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ws=new rt,s0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let e={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(r,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Et&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Et&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ua?ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[fs]:{primaries:t,whitePoint:a,transfer:ms,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:t,whitePoint:a,transfer:Et,toXYZ:s0,fromXYZ:o0,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),e}var gt=id();function Qi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function vr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ja,ad=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ja===void 0&&(ja=Qr("canvas")),ja.width=e.width,ja.height=e.height;let a=ja.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ja}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let n=0;n<r.length;n++)r[n]=Qi(r[n]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rd=0,hl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let n=0,s=a.length;n<s;n++)a[n].isDataTexture?r.push(Xs(a[n].image)):r.push(Xs(a[n]))}else r=Xs(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ad.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var nd=0,Js=new J,li=class ls extends Ra{constructor(t=ls.DEFAULT_IMAGE,i=ls.DEFAULT_MAPPING,a=$i,r=$i,n=ti,s=pa,o=Ui,c=gi,h=ls.DEFAULT_ANISOTROPY,u=ua){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Na(),this.name="",this.source=new hl(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Js).x}get height(){return this.source.getSize(Js).y}get depth(){return this.source.getSize(Js).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let a=t[i];if(a===void 0){$e(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let r=this[i];if(r===void 0){$e(`Texture.setValues(): property '${i}' does not exist.`);continue}r&&a&&r.isVector2&&a.isVector2||r&&a&&r.isVector3&&a.isVector3||r&&a&&r.isMatrix3&&a.isMatrix3?r.copy(a):this[i]=a}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),i||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=p1;li.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,a=1){this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*a+n[12]*r,this.y=n[1]*t+n[5]*i+n[9]*a+n[13]*r,this.z=n[2]*t+n[6]*i+n[10]*a+n[14]*r,this.w=n[3]*t+n[7]*i+n[11]*a+n[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,n=e.elements,s=n[0],o=n[4],c=n[8],h=n[1],u=n[5],p=n[9],d=n[2],m=n[6],_=n[10];if(Math.abs(o-h)<.01&&Math.abs(c-d)<.01&&Math.abs(p-m)<.01){if(Math.abs(o+h)<.1&&Math.abs(c+d)<.1&&Math.abs(p+m)<.1&&Math.abs(s+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(s+1)/2,f=(u+1)/2,x=(_+1)/2,b=(o+h)/4,y=(c+d)/4,w=(p+m)/4;return v>f&&v>x?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=b/i,r=y/i):f>x?f<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(f),i=b/a,r=w/a):x<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(x),i=y/r,a=w/r),this.set(i,a,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(c-d)*(c-d)+(h-o)*(h-o));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(c-d)/S,this.z=(h-o)/S,this.w=Math.acos((s+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sd=class extends Ra{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let a=i.count;for(let r=0;r<a;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends sd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},P1=class extends li{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},od=class extends li{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xt=class C1{static{this.prototype.isMatrix4=!0}constructor(t,i,a,r,n,s,o,c,h,u,p,d,m,_,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,a,r,n,s,o,c,h,u,p,d,m,_,S,v)}set(t,i,a,r,n,s,o,c,h,u,p,d,m,_,S,v){let f=this.elements;return f[0]=t,f[4]=i,f[8]=a,f[12]=r,f[1]=n,f[5]=s,f[9]=o,f[13]=c,f[2]=h,f[6]=u,f[10]=p,f[14]=d,f[3]=m,f[7]=_,f[11]=S,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new C1().fromArray(this.elements)}copy(t){let i=this.elements,a=t.elements;return i[0]=a[0],i[1]=a[1],i[2]=a[2],i[3]=a[3],i[4]=a[4],i[5]=a[5],i[6]=a[6],i[7]=a[7],i[8]=a[8],i[9]=a[9],i[10]=a[10],i[11]=a[11],i[12]=a[12],i[13]=a[13],i[14]=a[14],i[15]=a[15],this}copyPosition(t){let i=this.elements,a=t.elements;return i[12]=a[12],i[13]=a[13],i[14]=a[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,a){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,i,a){return this.set(t.x,i.x,a.x,0,t.y,i.y,a.y,0,t.z,i.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,a=t.elements,r=1/qa.setFromMatrixColumn(t,0).length(),n=1/qa.setFromMatrixColumn(t,1).length(),s=1/qa.setFromMatrixColumn(t,2).length();return i[0]=a[0]*r,i[1]=a[1]*r,i[2]=a[2]*r,i[3]=0,i[4]=a[4]*n,i[5]=a[5]*n,i[6]=a[6]*n,i[7]=0,i[8]=a[8]*s,i[9]=a[9]*s,i[10]=a[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,a=t.x,r=t.y,n=t.z,s=Math.cos(a),o=Math.sin(a),c=Math.cos(r),h=Math.sin(r),u=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let d=s*u,m=s*p,_=o*u,S=o*p;i[0]=c*u,i[4]=-c*p,i[8]=h,i[1]=m+_*h,i[5]=d-S*h,i[9]=-o*c,i[2]=S-d*h,i[6]=_+m*h,i[10]=s*c}else if(t.order==="YXZ"){let d=c*u,m=c*p,_=h*u,S=h*p;i[0]=d+S*o,i[4]=_*o-m,i[8]=s*h,i[1]=s*p,i[5]=s*u,i[9]=-o,i[2]=m*o-_,i[6]=S+d*o,i[10]=s*c}else if(t.order==="ZXY"){let d=c*u,m=c*p,_=h*u,S=h*p;i[0]=d-S*o,i[4]=-s*p,i[8]=_+m*o,i[1]=m+_*o,i[5]=s*u,i[9]=S-d*o,i[2]=-s*h,i[6]=o,i[10]=s*c}else if(t.order==="ZYX"){let d=s*u,m=s*p,_=o*u,S=o*p;i[0]=c*u,i[4]=_*h-m,i[8]=d*h+S,i[1]=c*p,i[5]=S*h+d,i[9]=m*h-_,i[2]=-h,i[6]=o*c,i[10]=s*c}else if(t.order==="YZX"){let d=s*c,m=s*h,_=o*c,S=o*h;i[0]=c*u,i[4]=S-d*p,i[8]=_*p+m,i[1]=p,i[5]=s*u,i[9]=-o*u,i[2]=-h*u,i[6]=m*p+_,i[10]=d-S*p}else if(t.order==="XZY"){let d=s*c,m=s*h,_=o*c,S=o*h;i[0]=c*u,i[4]=-p,i[8]=h*u,i[1]=d*p+S,i[5]=s*u,i[9]=m*p-_,i[2]=_*p-m,i[6]=o*u,i[10]=S*p+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,cd)}lookAt(t,i,a){let r=this.elements;return ci.subVectors(t,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),sa.crossVectors(a,ci),sa.lengthSq()===0&&(Math.abs(a.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),sa.crossVectors(a,ci)),sa.normalize(),wn.crossVectors(ci,sa),r[0]=sa.x,r[4]=wn.x,r[8]=ci.x,r[1]=sa.y,r[5]=wn.y,r[9]=ci.y,r[2]=sa.z,r[6]=wn.z,r[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let a=t.elements,r=i.elements,n=this.elements,s=a[0],o=a[4],c=a[8],h=a[12],u=a[1],p=a[5],d=a[9],m=a[13],_=a[2],S=a[6],v=a[10],f=a[14],x=a[3],b=a[7],y=a[11],w=a[15],E=r[0],g=r[4],T=r[8],C=r[12],G=r[1],N=r[5],B=r[9],$=r[13],R=r[2],k=r[6],W=r[10],z=r[14],ue=r[3],Y=r[7],K=r[11],oe=r[15];return n[0]=s*E+o*G+c*R+h*ue,n[4]=s*g+o*N+c*k+h*Y,n[8]=s*T+o*B+c*W+h*K,n[12]=s*C+o*$+c*z+h*oe,n[1]=u*E+p*G+d*R+m*ue,n[5]=u*g+p*N+d*k+m*Y,n[9]=u*T+p*B+d*W+m*K,n[13]=u*C+p*$+d*z+m*oe,n[2]=_*E+S*G+v*R+f*ue,n[6]=_*g+S*N+v*k+f*Y,n[10]=_*T+S*B+v*W+f*K,n[14]=_*C+S*$+v*z+f*oe,n[3]=x*E+b*G+y*R+w*ue,n[7]=x*g+b*N+y*k+w*Y,n[11]=x*T+b*B+y*W+w*K,n[15]=x*C+b*$+y*z+w*oe,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[12],s=t[1],o=t[5],c=t[9],h=t[13],u=t[2],p=t[6],d=t[10],m=t[14],_=t[3],S=t[7],v=t[11],f=t[15],x=c*m-h*d,b=o*m-h*p,y=o*d-c*p,w=s*m-h*u,E=s*d-c*u,g=s*p-o*u;return i*(S*x-v*b+f*y)-a*(_*x-v*w+f*E)+r*(_*b-S*w+f*g)-n*(_*y-S*E+v*g)}determinantAffine(){let t=this.elements,i=t[0],a=t[4],r=t[8],n=t[1],s=t[5],o=t[9],c=t[2],h=t[6],u=t[10];return i*(s*u-o*h)-a*(n*u-o*c)+r*(n*h-s*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,a){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=i,r[14]=a),this}invert(){let t=this.elements,i=t[0],a=t[1],r=t[2],n=t[3],s=t[4],o=t[5],c=t[6],h=t[7],u=t[8],p=t[9],d=t[10],m=t[11],_=t[12],S=t[13],v=t[14],f=t[15],x=i*o-a*s,b=i*c-r*s,y=i*h-n*s,w=a*c-r*o,E=a*h-n*o,g=r*h-n*c,T=u*S-p*_,C=u*v-d*_,G=u*f-m*_,N=p*v-d*S,B=p*f-m*S,$=d*f-m*v,R=x*$-b*B+y*N+w*G-E*C+g*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return t[0]=(o*$-c*B+h*N)*k,t[1]=(r*B-a*$-n*N)*k,t[2]=(S*g-v*E+f*w)*k,t[3]=(d*E-p*g-m*w)*k,t[4]=(c*G-s*$-h*C)*k,t[5]=(i*$-r*G+n*C)*k,t[6]=(v*y-_*g-f*b)*k,t[7]=(u*g-d*y+m*b)*k,t[8]=(s*B-o*G+h*T)*k,t[9]=(a*G-i*B-n*T)*k,t[10]=(_*E-S*y+f*x)*k,t[11]=(p*y-u*E-m*x)*k,t[12]=(o*C-s*N-c*T)*k,t[13]=(i*N-a*C+r*T)*k,t[14]=(S*b-_*w-v*x)*k,t[15]=(u*w-p*b+d*x)*k,this}scale(t){let i=this.elements,a=t.x,r=t.y,n=t.z;return i[0]*=a,i[4]*=r,i[8]*=n,i[1]*=a,i[5]*=r,i[9]*=n,i[2]*=a,i[6]*=r,i[10]*=n,i[3]*=a,i[7]*=r,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,a,r))}makeTranslation(t,i,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,a,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),a=Math.sin(t);return this.set(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let a=Math.cos(i),r=Math.sin(i),n=1-a,s=t.x,o=t.y,c=t.z,h=n*s,u=n*o;return this.set(h*s+a,h*o-r*c,h*c+r*o,0,h*o+r*c,u*o+a,u*c-r*s,0,h*c-r*o,u*c+r*s,n*c*c+a,0,0,0,0,1),this}makeScale(t,i,a){return this.set(t,0,0,0,0,i,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,i,a,r,n,s){return this.set(1,a,n,0,t,1,s,0,i,r,1,0,0,0,0,1),this}compose(t,i,a){let r=this.elements,n=i._x,s=i._y,o=i._z,c=i._w,h=n+n,u=s+s,p=o+o,d=n*h,m=n*u,_=n*p,S=s*u,v=s*p,f=o*p,x=c*h,b=c*u,y=c*p,w=a.x,E=a.y,g=a.z;return r[0]=(1-(S+f))*w,r[1]=(m+y)*w,r[2]=(_-b)*w,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(d+f))*E,r[6]=(v+x)*E,r[7]=0,r[8]=(_+b)*g,r[9]=(v-x)*g,r[10]=(1-(d+S))*g,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,i,a){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let n=this.determinantAffine();if(n===0)return a.set(1,1,1),i.identity(),this;let s=qa.set(r[0],r[1],r[2]).length(),o=qa.set(r[4],r[5],r[6]).length(),c=qa.set(r[8],r[9],r[10]).length();n<0&&(s=-s),Ei.copy(this);let h=1/s,u=1/o,p=1/c;return Ei.elements[0]*=h,Ei.elements[1]*=h,Ei.elements[2]*=h,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=p,Ei.elements[9]*=p,Ei.elements[10]*=p,i.setFromRotationMatrix(Ei),a.x=s,a.y=o,a.z=c,this}makePerspective(t,i,a,r,n,s,o=Pi,c=!1){let h=this.elements,u=2*n/(i-t),p=2*n/(a-r),d=(i+t)/(i-t),m=(a+r)/(a-r),_,S;if(c)_=n/(s-n),S=s*n/(s-n);else if(o===Pi)_=-(s+n)/(s-n),S=-2*s*n/(s-n);else if(o===gs)_=-s/(s-n),S=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,a,r,n,s,o=Pi,c=!1){let h=this.elements,u=2/(i-t),p=2/(a-r),d=-(i+t)/(i-t),m=-(a+r)/(a-r),_,S;if(c)_=1/(s-n),S=s/(s-n);else if(o===Pi)_=-2/(s-n),S=-(s+n)/(s-n);else if(o===gs)_=-1/(s-n),S=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=_,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,a=t.elements;for(let r=0;r<16;r++)if(i[r]!==a[r])return!1;return!0}fromArray(t,i=0){for(let a=0;a<16;a++)this.elements[a]=t[a+i];return this}toArray(t=[],i=0){let a=this.elements;return t[i]=a[0],t[i+1]=a[1],t[i+2]=a[2],t[i+3]=a[3],t[i+4]=a[4],t[i+5]=a[5],t[i+6]=a[6],t[i+7]=a[7],t[i+8]=a[8],t[i+9]=a[9],t[i+10]=a[10],t[i+11]=a[11],t[i+12]=a[12],t[i+13]=a[13],t[i+14]=a[14],t[i+15]=a[15],t}},qa=new J,Ei=new xt,ld=new J(0,0,0),cd=new J(1,1,1),sa=new J,wn=new J,ci=new J,l0=new xt,c0=new Ci,en=class I1{constructor(t=0,i=0,a=0,r=I1.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=a,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,a,r=this._order){return this._x=t,this._y=i,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,a=!0){let r=t.elements,n=r[0],s=r[4],o=r[8],c=r[1],h=r[5],u=r[9],p=r[2],d=r[6],m=r[10];switch(i){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,a){return l0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(l0,i,a)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return c0.setFromEuler(this),this.setFromQuaternion(c0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};en.DEFAULT_ORDER="XYZ";var R1=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hd=0,h0=new J,Ya=new Ci,Ji=new xt,Pn=new J,Br=new J,dd=new J,ud=new Ci,d0=new J(1,0,0),u0=new J(0,1,0),p0=new J(0,0,1),f0={type:"added"},pd={type:"removed"},Ka={type:"childadded",child:null},js={type:"childremoved",child:null},vi=class cs extends Ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cs.DEFAULT_UP.clone();let t=new J,i=new en,a=new Ci,r=new J(1,1,1);function n(){a.setFromEuler(i,!1)}function s(){i.setFromQuaternion(a,void 0,!1)}i._onChange(n),a._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new rt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=cs.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ya.setFromAxisAngle(t,i),this.quaternion.multiply(Ya),this}rotateOnWorldAxis(t,i){return Ya.setFromAxisAngle(t,i),this.quaternion.premultiply(Ya),this}rotateX(t){return this.rotateOnAxis(d0,t)}rotateY(t){return this.rotateOnAxis(u0,t)}rotateZ(t){return this.rotateOnAxis(p0,t)}translateOnAxis(t,i){return h0.copy(t).applyQuaternion(this.quaternion),this.position.add(h0.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(d0,t)}translateY(t){return this.translateOnAxis(u0,t)}translateZ(t){return this.translateOnAxis(p0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,i,a){t.isVector3?Pn.copy(t):Pn.set(t,i,a);let r=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Br,Pn,this.up):Ji.lookAt(Pn,Br,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ya.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ya.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Qe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(f0),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(pd),js.child=t,this.dispatchEvent(js),js.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(f0),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let a=0,r=this.children.length;a<r;a++){let n=this.children[a].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,a=[]){this[t]===i&&a.push(this);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].getObjectsByProperty(t,i,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,a=t.y,r=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*a-n[8]*r,n[13]+=a-n[1]*i-n[5]*a-n[9]*r,n[14]+=r-n[2]*i-n[6]*a-n[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateMatrixWorld(t)}updateWorldMatrix(t,i,a=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,a)}}toJSON(t){let i=t===void 0||typeof t=="string",a={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let p=c[h];n(t.shapes,p)}else n(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(n(t.materials,this.material[c]));r.material=o}else r.material=n(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(n(t.animations,c))}}if(i){let o=s(t.geometries),c=s(t.materials),h=s(t.textures),u=s(t.images),p=s(t.shapes),d=s(t.skeletons),m=s(t.animations),_=s(t.nodes);o.length>0&&(a.geometries=o),c.length>0&&(a.materials=c),h.length>0&&(a.textures=h),u.length>0&&(a.images=u),p.length>0&&(a.shapes=p),d.length>0&&(a.skeletons=d),m.length>0&&(a.animations=m),_.length>0&&(a.nodes=_)}return a.object=r,a;function s(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let a=0;a<t.children.length;a++){let r=t.children[a];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.DEFAULT_UP=new J(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mr=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},fd={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,n=null,s=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){n=!0;for(let _ of e.hand.values()){let S=t.getJointPose(_,i),v=this._getHandJoint(c,_);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return s!==null&&(s.visible=a!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},N1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oa={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function Ys(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=gt.workingColorSpace){if(e=ed(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,n=2*i-r;this.r=Ys(n,r,e+1/3),this.g=Ys(n,r,e),this.b=Ys(n,r,e-1/3)}return gt.colorSpaceToWorking(this,a),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,n=a[1],s=a[2];switch(n){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],n=r.length;if(n===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=N1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return gt.workingToColorSpace(Zt.copy(this),e),Math.round(vt(Zt.r*255,0,255))*65536+Math.round(vt(Zt.g*255,0,255))*256+Math.round(vt(Zt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,a=Zt.g,r=Zt.b,n=Math.max(i,a,r),s=Math.min(i,a,r),o,c,h=(s+n)/2;if(s===n)o=0,c=0;else{let u=n-s;switch(c=h<=.5?u/(n+s):u/(2-n-s),n){case i:o=(a-r)/u+(a<r?6:0);break;case a:o=(r-i)/u+2;break;case r:o=(i-a)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Qt){gt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,a=Zt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(oa),this.setHSL(oa.h+e,oa.s+t,oa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oa),e.getHSL(Cn);let i=Hs(oa.h,Cn.h,t),a=Hs(oa.s,Cn.s,t),r=Hs(oa.l,Cn.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ut;ut.NAMES=N1;var L1=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new J,ji=new J,Ks=new J,qi=new J,$a=new J,Za=new J,m0=new J,$s=new J,Zs=new J,Qs=new J,eo=new Ht,to=new Ht,io=new Ht,ur=class pr{constructor(t=new J,i=new J,a=new J){this.a=t,this.b=i,this.c=a}static getNormal(t,i,a,r){r.subVectors(a,i),bi.subVectors(t,i),r.cross(bi);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(t,i,a,r,n){bi.subVectors(r,i),ji.subVectors(a,i),Ks.subVectors(t,i);let s=bi.dot(bi),o=bi.dot(ji),c=bi.dot(Ks),h=ji.dot(ji),u=ji.dot(Ks),p=s*h-o*o;if(p===0)return n.set(0,0,0),null;let d=1/p,m=(h*c-o*u)*d,_=(s*u-o*c)*d;return n.set(1-m-_,_,m)}static containsPoint(t,i,a,r){return this.getBarycoord(t,i,a,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,i,a,r,n,s,o,c){return this.getBarycoord(t,i,a,r,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,qi.x),c.addScaledVector(s,qi.y),c.addScaledVector(o,qi.z),c)}static getInterpolatedAttribute(t,i,a,r,n,s){return eo.setScalar(0),to.setScalar(0),io.setScalar(0),eo.fromBufferAttribute(t,i),to.fromBufferAttribute(t,a),io.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(eo,n.x),s.addScaledVector(to,n.y),s.addScaledVector(io,n.z),s}static isFrontFacing(t,i,a,r){return bi.subVectors(a,i),ji.subVectors(t,i),bi.cross(ji).dot(r)<0}set(t,i,a){return this.a.copy(t),this.b.copy(i),this.c.copy(a),this}setFromPointsAndIndices(t,i,a,r){return this.a.copy(t[i]),this.b.copy(t[a]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,i,a,r){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),bi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return pr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,a,r,n){return pr.getInterpolation(t,this.a,this.b,this.c,i,a,r,n)}containsPoint(t){return pr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let a=this.a,r=this.b,n=this.c,s,o;$a.subVectors(r,a),Za.subVectors(n,a),$s.subVectors(t,a);let c=$a.dot($s),h=Za.dot($s);if(c<=0&&h<=0)return i.copy(a);Zs.subVectors(t,r);let u=$a.dot(Zs),p=Za.dot(Zs);if(u>=0&&p<=u)return i.copy(r);let d=c*p-u*h;if(d<=0&&c>=0&&u<=0&&c-u>0)return s=c/(c-u),i.copy(a).addScaledVector($a,s);Qs.subVectors(t,n);let m=$a.dot(Qs),_=Za.dot(Qs);if(_>=0&&m<=_)return i.copy(n);let S=m*h-c*_;if(S<=0&&h>=0&&_<=0)return o=h/(h-_),i.copy(a).addScaledVector(Za,o);let v=u*_-m*p;if(v<=0&&p-u>=0&&m-_>=0)return m0.subVectors(n,r),o=(p-u)/(p-u+(m-_)),i.copy(r).addScaledVector(m0,o);let f=1/(v+S+d);return s=S*f,o=d*f,i.copy(a).addScaledVector($a,s).addScaledVector(Za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=r.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,wi):wi.fromBufferAttribute(r,n),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),In.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),In.copy(i.boundingBox)),In.applyMatrix4(e.matrixWorld),this.union(In)}let a=e.children;for(let r=0,n=a.length;r<n;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Rn.subVectors(this.max,zr),Qa.subVectors(e.a,zr),er.subVectors(e.b,zr),tr.subVectors(e.c,zr),la.subVectors(er,Qa),ca.subVectors(tr,er),Ea.subVectors(Qa,tr);let t=[0,-la.z,la.y,0,-ca.z,ca.y,0,-Ea.z,Ea.y,la.z,0,-la.x,ca.z,0,-ca.x,Ea.z,0,-Ea.x,-la.y,la.x,0,-ca.y,ca.x,0,-Ea.y,Ea.x,0];return!ao(t,Qa,er,tr,Rn)||(t=[1,0,0,0,1,0,0,0,1],!ao(t,Qa,er,tr,Rn))?!1:(Nn.crossVectors(la,ca),t=[Nn.x,Nn.y,Nn.z],ao(t,Qa,er,tr,Rn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new J,new J,new J,new J,new J,new J,new J,new J],wi=new J,In=new tn,Qa=new J,er=new J,tr=new J,la=new J,ca=new J,Ea=new J,zr=new J,Rn=new J,Nn=new J,ba=new J;function ao(e,t,i,a,r){for(let n=0,s=e.length-3;n<=s;n+=3){ba.fromArray(e,n);let o=r.x*Math.abs(ba.x)+r.y*Math.abs(ba.y)+r.z*Math.abs(ba.z),c=t.dot(ba),h=i.dot(ba),u=a.dot(ba);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Gt=new J,Ln=new mt,md=0,Lt=class extends Ra{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=T1,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?Ms(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXY(t,Ln.x,Ln.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):b1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):w1(e,this.array)}},D1=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},U1=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},ai=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gd=new tn,kr=new J,ro=new J,an=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gd.setFromPoints(e).getCenter(i);let a=0;for(let r=0,n=e.length;r<n;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(kr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(ro)),this.expandByPoint(kr.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vd=0,fi=new xt,no=new vi,ir=new J,hi=new tn,Gr=new tn,jt=new J,Ut=class O1 extends Ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?U1:D1)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,a=0){this.groups.push({start:t,count:i,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let n=new rt().getNormalMatrix(t);a.applyNormalMatrix(n),a.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,i,a){return fi.makeTranslation(t,i,a),this.applyMatrix4(fi),this}scale(t,i,a){return fi.makeScale(t,i,a),this.applyMatrix4(fi),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let a=[];for(let r=0,n=t.length;r<n;r++){let s=t[r];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ai(a,3))}else{let a=Math.min(t.length,i.count);for(let r=0;r<a;r++){let n=t[r];i.setXYZ(r,n.x,n.y,n.z||0)}t.length>i.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let a=0,r=i.length;a<r;a++){let n=i[a];hi.setFromBufferAttribute(n),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let a=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(hi.min,Gr.min),hi.expandByPoint(jt),jt.addVectors(hi.max,Gr.max),hi.expandByPoint(jt)):(hi.expandByPoint(Gr.min),hi.expandByPoint(Gr.max))}hi.getCenter(a);let r=0;for(let n=0,s=t.count;n<s;n++)jt.fromBufferAttribute(t,n),r=Math.max(r,a.distanceToSquared(jt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)jt.fromBufferAttribute(o,h),c&&(ir.fromBufferAttribute(t,h),jt.add(ir)),r=Math.max(r,a.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=i.position,r=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new Lt(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let o=[],c=[],h=new Uint8Array(a.count);for(let C=0;C<a.count;C++)o[C]=new J,c[C]=new J;let u=new J,p=new J,d=new J,m=new mt,_=new mt,S=new mt,v=new J,f=new J;function x(C,G,N){h[C]=h[G]=h[N]=1,u.fromBufferAttribute(a,C),p.fromBufferAttribute(a,G),d.fromBufferAttribute(a,N),m.fromBufferAttribute(n,C),_.fromBufferAttribute(n,G),S.fromBufferAttribute(n,N),p.sub(u),d.sub(u),_.sub(m),S.sub(m);let B=1/(_.x*S.y-S.x*_.y);isFinite(B)&&(v.copy(p).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(B),f.copy(d).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(B),o[C].add(v),o[G].add(v),o[N].add(v),c[C].add(f),c[G].add(f),c[N].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,G=b.length;C<G;++C){let N=b[C],B=N.start,$=N.count;for(let R=B,k=B+$;R<k;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new J,w=new J,E=new J,g=new J;function T(C){E.fromBufferAttribute(r,C),g.copy(E);let G=o[C];y.copy(G),y.sub(E.multiplyScalar(E.dot(G))).normalize(),w.crossVectors(g,G);let N=w.dot(c[C])<0?-1:1;s.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,G=a.count;C<G;++C)h[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==i.count)a=new Lt(new Float32Array(i.count*3),3),this.setAttribute("normal",a);else for(let d=0,m=a.count;d<m;d++)a.setXYZ(d,0,0,0);let r=new J,n=new J,s=new J,o=new J,c=new J,h=new J,u=new J,p=new J;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),S=t.getX(d+1),v=t.getX(d+2);r.fromBufferAttribute(i,_),n.fromBufferAttribute(i,S),s.fromBufferAttribute(i,v),u.subVectors(s,n),p.subVectors(r,n),u.cross(p),o.fromBufferAttribute(a,_),c.fromBufferAttribute(a,S),h.fromBufferAttribute(a,v),o.add(u),c.add(u),h.add(u),a.setXYZ(_,o.x,o.y,o.z),a.setXYZ(S,c.x,c.y,c.z),a.setXYZ(v,h.x,h.y,h.z)}else for(let d=0,m=i.count;d<m;d+=3)r.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),u.subVectors(s,n),p.subVectors(r,n),u.cross(p),a.setXYZ(d+0,u.x,u.y,u.z),a.setXYZ(d+1,u.x,u.y,u.z),a.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,a=t.count;i<a;i++)jt.fromBufferAttribute(t,i),jt.normalize(),t.setXYZ(i,jt.x,jt.y,jt.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,p=o.normalized,d=new h.constructor(c.length*u),m=0,_=0;for(let S=0,v=c.length;S<v;S++){o.isInterleavedBufferAttribute?m=c[S]*o.data.stride+o.offset:m=c[S]*u;for(let f=0;f<u;f++)d[_++]=h[m++]}return new Lt(d,u,p)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new O1,a=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=t(c,a);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let c=[],h=n[o];for(let u=0,p=h.length;u<p;u++){let d=h[u],m=t(d,a);c.push(m)}i.morphAttributes[o]=c}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let a=this.attributes;for(let c in a){let h=a[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},n=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let p=0,d=h.length;p<d;p++){let m=h[p];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,n=!0)}n&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let r=t.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(i))}let n=t.morphAttributes;for(let h in n){let u=[],p=n[h];for(let d=0,m=p.length;d<m;d++)u.push(p[d].clone(i));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,u=s.length;h<u;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=T1,this.updateRanges=[],this.version=0,this.uuid=Na()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=g0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(i,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=g0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function g0(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Na()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var si=new J,v0=class F1{constructor(t,i,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=a,this.normalized=r,this._normalizationScale=t!==void 0?Ms(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,a=this.data.count;i<a;i++)si.fromBufferAttribute(this,i),si.applyMatrix4(t),this.setXYZ(i,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let i=0,a=this.count;i<a;i++)si.fromBufferAttribute(this,i),si.applyNormalMatrix(t),this.setXYZ(i,si.x,si.y,si.z);return this}transformDirection(t){for(let i=0,a=this.count;i<a;i++)si.fromBufferAttribute(this,i),si.transformDirection(t),this.setXYZ(i,si.x,si.y,si.z);return this}getComponent(t,i){let a=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,i,a){return this.normalized&&(a=this._normalize(a)),this.data.array[t*this.data.stride+this.offset+i]=a,this}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=this._denormalize(i)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=this._denormalize(i)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=this._denormalize(i)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=this._denormalize(i)),i}setXY(t,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a)),this.data.array[t+0]=i,this.data.array[t+1]=a,this}setXYZ(t,i,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a),r=this._normalize(r)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=r,this}setXYZW(t,i,a,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=this._normalize(i),a=this._normalize(a),r=this._normalize(r),n=this._normalize(n)),this.data.array[t+0]=i,this.data.array[t+1]=a,this.data.array[t+2]=r,this.data.array[t+3]=n,this}clone(t){if(t===void 0){vs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let r=a*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[r+n])}return new Lt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new F1(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let a=0;a<this.count;a++){let r=a*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):b1(t,this.data.array)}_normalize(t){let i=this._normalizationScale;return i!==void 0?Math.round(t*i):w1(t,this.data.array)}},so=new J,Sd=new J,Ad=new rt,da=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=so.subVectors(i,t).cross(Sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let a=e.delta(so),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(a,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ad.getNormalMatrix(e),a=this.coplanarPoint(so).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yd=0,La=class extends Ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Yr,this.side=Ca,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=a1,this.blendDst=r1,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let n=[];for(let s in r){let o=r[s];delete o.metadata,n.push(o)}return n}if(t){let r=a(e.textures),n=a(e.images);r.length>0&&(i.textures=r),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new da().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rn=class extends La{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ar,Hr=new J,rr=new J,nr=new J,sr=new mt,Vr=new mt,B1=new xt,Dn=new J,Wr=new J,Un=new J,_0=new mt,oo=new mt,S0=new mt,xs=class extends vi{constructor(e=new rn){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _d(t,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new v0(i,3,0,!1)),ar.setAttribute("uv",new v0(i,2,3,!1))}this.geometry=ar,this.material=e,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),B1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-nr.z);let i=this.material.rotation,a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));let n=this.center;On(Dn.set(-.5,-.5,0),nr,n,rr,a,r),On(Wr.set(.5,-.5,0),nr,n,rr,a,r),On(Un.set(.5,.5,0),nr,n,rr,a,r),_0.set(0,0),oo.set(1,0),S0.set(1,1);let s=e.ray.intersectTriangle(Dn,Wr,Un,!1,Hr);if(s===null&&(On(Wr.set(-.5,.5,0),nr,n,rr,a,r),oo.set(0,1),s=e.ray.intersectTriangle(Dn,Un,Wr,!1,Hr),s===null))return;let o=e.ray.origin.distanceTo(Hr);o<e.near||o>e.far||t.push({distance:o,point:Hr.clone(),uv:ur.getInterpolation(Hr,Dn,Wr,Un,_0,oo,S0,new mt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function On(e,t,i,a,r,n){sr.subVectors(e,i).addScalar(.5).multiply(a),r!==void 0?(Vr.x=n*sr.x-r*sr.y,Vr.y=r*sr.x+n*sr.y):Vr.copy(sr),e.copy(t),e.x+=Vr.x,e.y+=Vr.y,e.applyMatrix4(B1)}var Ki=new J,lo=new J,Fn=new J,Bn=new J,dl=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){lo.copy(e).add(t).multiplyScalar(.5),Fn.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(lo);let r=e.distanceTo(t)*.5,n=-this.direction.dot(Fn),s=Bn.dot(this.direction),o=-Bn.dot(Fn),c=Bn.lengthSq(),h=Math.abs(1-n*n),u,p,d,m;if(h>0)if(u=n*o-s,p=n*s-o,m=r*h,u>=0)if(p>=-m)if(p<=m){let _=1/h;u*=_,p*=_,d=u*(u+n*p+2*s)+p*(n*u+p+2*o)+c}else p=r,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+c;else p=-r,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+c;else p<=-m?(u=Math.max(0,-(-n*r+s)),p=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+p*(p+2*o)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-o),r),d=p*(p+2*o)+c):(u=Math.max(0,-(n*r+s)),p=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+p*(p+2*o)+c);else p=n>0?-r:r,u=Math.max(0,-(n*p+s)),d=-u*u+p*(p+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(lo).addScaledVector(Fn,p),d}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let i=Ki.dot(this.direction),a=Ki.dot(Ki)-i*i,r=e.radius*e.radius;if(a>r)return null;let n=Math.sqrt(r-a),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,n,s,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,a=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,a=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,n=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,n=(e.min.y-p.y)*h),i>n||r>a||((r>i||isNaN(i))&&(i=r),(n<a||isNaN(a))&&(a=n),u>=0?(s=(e.min.z-p.z)*u,o=(e.max.z-p.z)*u):(s=(e.max.z-p.z)*u,o=(e.min.z-p.z)*u),i>o||s>a)||((s>i||i!==i)&&(i=s),(o<a||a!==a)&&(a=o),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,a,r){let n=this.origin,s=this.direction,o=s.x,c=s.y,h=s.z,u=e.x-n.x,p=e.y-n.y,d=e.z-n.z,m=t.x-n.x,_=t.y-n.y,S=t.z-n.z,v=i.x-n.x,f=i.y-n.y,x=i.z-n.z,b=Math.abs(o),y=Math.abs(c),w=Math.abs(h),E,g,T,C,G,N,B,$,R,k,W,z;if(b>=y&&b>=w?(T=o,N=u,R=m,z=v,o>=0?(E=c,g=h,C=p,G=d,B=_,$=S,k=f,W=x):(E=h,g=c,C=d,G=p,B=S,$=_,k=x,W=f)):y>=w?(T=c,N=p,R=_,z=f,c>=0?(E=h,g=o,C=d,G=u,B=S,$=m,k=x,W=v):(E=o,g=h,C=u,G=d,B=m,$=S,k=v,W=x)):(T=h,N=d,R=S,z=x,h>=0?(E=o,g=c,C=u,G=p,B=m,$=_,k=v,W=f):(E=c,g=o,C=p,G=u,B=_,$=m,k=f,W=v)),T===0)return null;let ue=E/T,Y=g/T,K=1/T,oe=C-ue*N,fe=G-Y*N,Z=B-ue*R,ae=$-Y*R,le=k-ue*z,ve=W-Y*z,Ce=le*ae-ve*Z,me=oe*ve-fe*le,He=Z*fe-ae*oe;if(a){if(Ce<0||me<0||He<0)return null}else if((Ce<0||me<0||He<0)&&(Ce>0||me>0||He>0))return null;let Be=Ce+me+He;if(Be===0)return null;let ne=K*(Ce*N+me*R+He*z);return(Be>0?ne<0:ne>0)?null:this.at(ne/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ul=class extends La{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=n1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},A0=new xt,wa=new dl,zn=new an,y0=new J,kn=new J,Gn=new J,Hn=new J,co=new J,Vn=new J,M0=new J,Wn=new J,ri=class extends vi{constructor(e=new Ut,t=new ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(r&&s){Vn.set(0,0,0);for(let o=0,c=r.length;o<c;o++){let h=s[o],u=r[o];h!==0&&(co.fromBufferAttribute(u,e),n?Vn.addScaledVector(co,h):Vn.addScaledVector(co.sub(t),h))}t.add(Vn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zn.copy(i.boundingSphere),zn.applyMatrix4(r),wa.copy(e.ray).recast(e.near),!(zn.containsPoint(wa.origin)===!1&&(wa.intersectSphere(zn,y0)===null||wa.origin.distanceToSquared(y0)>(e.far-e.near)**2))&&(A0.copy(r).invert(),wa.copy(e.ray).applyMatrix4(A0),!(i.boundingBox!==null&&wa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,wa)))}_computeIntersections(e,t,i){let a,r=this.geometry,n=this.material,s=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,_=p.length;m<_;m++){let S=p[m],v=n[S.materialIndex],f=Math.max(S.start,d.start),x=Math.min(s.count,Math.min(S.start+S.count,d.start+d.count));for(let b=f,y=x;b<y;b+=3){let w=s.getX(b),E=s.getX(b+1),g=s.getX(b+2);a=Xn(this,v,e,i,c,h,u,w,E,g),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),_=Math.min(s.count,d.start+d.count);for(let S=m,v=_;S<v;S+=3){let f=s.getX(S),x=s.getX(S+1),b=s.getX(S+2);a=Xn(this,n,e,i,c,h,u,f,x,b),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,_=p.length;m<_;m++){let S=p[m],v=n[S.materialIndex],f=Math.max(S.start,d.start),x=Math.min(o.count,Math.min(S.start+S.count,d.start+d.count));for(let b=f,y=x;b<y;b+=3){let w=b,E=b+1,g=b+2;a=Xn(this,v,e,i,c,h,u,w,E,g),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{let m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let S=m,v=_;S<v;S+=3){let f=S,x=S+1,b=S+2;a=Xn(this,n,e,i,c,h,u,f,x,b),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}};function Md(e,t,i,a,r,n,s,o){let c;if(t.side===ii?c=a.intersectTriangle(s,n,r,!0,o):c=a.intersectTriangle(r,n,s,t.side===Ca,o),c===null)return null;Wn.copy(o),Wn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Wn);return h<i.near||h>i.far?null:{distance:h,point:Wn.clone(),object:e}}function Xn(e,t,i,a,r,n,s,o,c,h){e.getVertexPosition(o,kn),e.getVertexPosition(c,Gn),e.getVertexPosition(h,Hn);let u=Md(e,t,i,a,kn,Gn,Hn,M0);if(u){let p=new J;ur.getBarycoord(M0,kn,Gn,Hn,p),r&&(u.uv=ur.getInterpolatedAttribute(r,o,c,h,p,new mt)),n&&(u.uv1=ur.getInterpolatedAttribute(n,o,c,h,p,new mt)),s&&(u.normal=ur.getInterpolatedAttribute(s,o,c,h,p,new J),u.normal.dot(a.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new J,materialIndex:0};ur.getNormal(kn,Gn,Hn,d.normal),u.face=d,u.barycoord=p}return u}var xd=class extends li{constructor(e=null,t=1,i=1,a,r,n,s,o,c=Kt,h=Kt,u,p){super(null,n,s,o,c,h,a,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pa=new an,Td=new mt(.5,.5),Jn=new J,_s=class{constructor(e=new da,t=new da,i=new da,a=new da,r=new da,n=new da){this.planes=[e,t,i,a,r,n]}set(e,t,i,a,r,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(r),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let a=this.planes,r=e.elements,n=r[0],s=r[1],o=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],m=r[8],_=r[9],S=r[10],v=r[11],f=r[12],x=r[13],b=r[14],y=r[15];if(a[0].setComponents(c-n,d-h,v-m,y-f).normalize(),a[1].setComponents(c+n,d+h,v+m,y+f).normalize(),a[2].setComponents(c+s,d+u,v+_,y+x).normalize(),a[3].setComponents(c-s,d-u,v-_,y-x).normalize(),i)a[4].setComponents(o,p,S,b).normalize(),a[5].setComponents(c-o,d-p,v-S,y-b).normalize();else if(a[4].setComponents(c-o,d-p,v-S,y-b).normalize(),t===Pi)a[5].setComponents(c+o,d+p,v+S,y+b).normalize();else if(t===gs)a[5].setComponents(o,p,S,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pa)}intersectsSprite(e){Pa.center.set(0,0,0);let t=Td.distanceTo(e.center);return Pa.radius=.7071067811865476+t,Pa.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pa)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Jn.x=a.normal.x>0?e.max.x:e.min.x,Jn.y=a.normal.y>0?e.max.y:e.min.y,Jn.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Jn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},x0=new xt,Ed=class z1{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,a=this._frustums;for(let r=0;r<i.length;r++){let n=i[r];x0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),a[r]===void 0&&(a[r]=new _s),a[r].setFromProjectionMatrix(x0,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let a=0;a<this._count;a++)if(i[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,a=t._frustums;for(let r=0;r<t._count;r++)i[r]===void 0&&(i[r]=new _s),i[r].copy(a[r]);return this._count=t._count,this}clone(){return new z1().copy(this)}},pl=class extends La{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ss=new J,As=new J,T0=new xt,Xr=new dl,jn=new an,ho=new J,E0=new J,Ts=class extends vi{constructor(e=new Ut,t=new pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let a=1,r=t.count;a<r;a++)Ss.fromBufferAttribute(t,a-1),As.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ss.distanceTo(As);e.setAttribute("lineDistance",new ai(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jn.copy(i.boundingSphere),jn.applyMatrix4(a),jn.radius+=r,e.ray.intersectsSphere(jn)===!1)return;T0.copy(a).invert(),Xr.copy(e.ray).applyMatrix4(T0);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let m=p,_=d-1;m<_;m+=c){let S=h.getX(m),v=h.getX(m+1),f=qn(this,e,Xr,o,S,v,m);f&&t.push(f)}if(this.isLineLoop){let m=h.getX(d-1),_=h.getX(p),S=qn(this,e,Xr,o,m,_,d-1);S&&t.push(S)}}else{let p=Math.max(0,n.start),d=Math.min(u.count,n.start+n.count);for(let m=p,_=d-1;m<_;m+=c){let S=qn(this,e,Xr,o,m,m+1,m);S&&t.push(S)}if(this.isLineLoop){let m=qn(this,e,Xr,o,d-1,p,d-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}};function qn(e,t,i,a,r,n,s){let o=e.geometry.attributes.position;if(Ss.fromBufferAttribute(o,r),As.fromBufferAttribute(o,n),i.distanceSqToSegment(Ss,As,ho,E0)>a)return;ho.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ho);if(!(c<t.near||c>t.far))return{distance:c,point:E0.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var bd=class extends La{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},b0=new xt,tl=new dl,Yn=new an,Kn=new J,Da=class extends vi{constructor(e=new Ut,t=new bd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,a=this.matrixWorld,r=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(a),Yn.radius+=r,e.ray.intersectsSphere(Yn)===!1)return;b0.copy(a).invert(),tl.copy(e.ray).applyMatrix4(b0);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,n.start),p=Math.min(c.count,n.start+n.count);for(let d=u,m=p;d<m;d++){let _=c.getX(d);Kn.fromBufferAttribute(h,_),w0(Kn,_,o,a,e,t,this)}}else{let u=Math.max(0,n.start),p=Math.min(h.count,n.start+n.count);for(let d=u,m=p;d<m;d++)Kn.fromBufferAttribute(h,d),w0(Kn,d,o,a,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){let n=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=a}}}}};function w0(e,t,i,a,r,n,s){let o=tl.distanceSqToPoint(e);if(o<i){let c=new J;tl.closestPointToPoint(e,c),c.applyMatrix4(a);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var k1=class extends li{constructor(e=[],t=_r,i,a,r,n,s,o,c,h){super(e,t,i,a,r,n,s,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends li{constructor(e,t,i,a,r,n,s,o,c){super(e,t,i,a,r,n,s,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mr=class extends li{constructor(e,t,i=Fi,a,r,n,s=Kt,o=Kt,c,h=ma,u=1){if(h!==ma&&h!==fa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,a,r,n,s,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},G1=class extends Mr{constructor(e,t=Fi,i=_r,a,r,n=Kt,s=Kt,o,c=ma){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,a,r,n,s,o,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},H1=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fl=class V1 extends Ut{constructor(t=1,i=1,a=1,r=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:a,widthSegments:r,heightSegments:n,depthSegments:s};let o=this;r=Math.floor(r),n=Math.floor(n),s=Math.floor(s);let c=[],h=[],u=[],p=[],d=0,m=0;_("z","y","x",-1,-1,a,i,t,s,n,0),_("z","y","x",1,-1,a,i,-t,s,n,1),_("x","z","y",1,1,t,a,i,r,s,2),_("x","z","y",1,-1,t,a,-i,r,s,3),_("x","y","z",1,-1,t,i,a,r,n,4),_("x","y","z",-1,-1,t,i,-a,r,n,5),this.setIndex(c),this.setAttribute("position",new ai(h,3)),this.setAttribute("normal",new ai(u,3)),this.setAttribute("uv",new ai(p,2));function _(S,v,f,x,b,y,w,E,g,T,C){let G=y/g,N=w/T,B=y/2,$=w/2,R=E/2,k=g+1,W=T+1,z=0,ue=0,Y=new J;for(let K=0;K<W;K++){let oe=K*N-$;for(let fe=0;fe<k;fe++){let Z=fe*G-B;Y[S]=Z*x,Y[v]=oe*b,Y[f]=R,h.push(Y.x,Y.y,Y.z),Y[S]=0,Y[v]=0,Y[f]=E>0?1:-1,u.push(Y.x,Y.y,Y.z),p.push(fe/g),p.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let oe=0;oe<g;oe++){let fe=d+oe+k*K,Z=d+oe+k*(K+1),ae=d+(oe+1)+k*(K+1),le=d+(oe+1)+k*K;c.push(fe,Z,le),c.push(Z,ae,le),ue+=6}o.addGroup(m,ue,C),m+=ue,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new V1(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},W1=class X1 extends Ut{constructor(t=1,i=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:a,heightSegments:r};let n=t/2,s=i/2,o=Math.floor(a),c=Math.floor(r),h=o+1,u=c+1,p=t/o,d=i/c,m=[],_=[],S=[],v=[];for(let f=0;f<u;f++){let x=f*d-s;for(let b=0;b<h;b++){let y=b*p-n;_.push(y,-x,0),S.push(0,0,1),v.push(b/o),v.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<o;x++){let b=x+h*f,y=x+h*(f+1),w=x+1+h*(f+1),E=x+1+h*f;m.push(b,y,E),m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new ai(_,3)),this.setAttribute("normal",new ai(S,3)),this.setAttribute("uv",new ai(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new X1(t.width,t.height,t.widthSegments,t.heightSegments)}},J1=class j1 extends Ut{constructor(t=.5,i=1,a=32,r=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:a,phiSegments:r,thetaStart:n,thetaLength:s},a=Math.max(3,a),r=Math.max(1,r);let o=[],c=[],h=[],u=[],p=t,d=(i-t)/r,m=new J,_=new mt;for(let S=0;S<=r;S++){for(let v=0;v<=a;v++){let f=n+v/a*s;m.x=p*Math.cos(f),m.y=p*Math.sin(f),c.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/i+1)/2,_.y=(m.y/i+1)/2,u.push(_.x,_.y)}p+=d}for(let S=0;S<r;S++){let v=S*(a+1);for(let f=0;f<a;f++){let x=f+v,b=x,y=x+a+1,w=x+a+2,E=x+1;o.push(b,y,E),o.push(y,w,E)}}this.setIndex(o),this.setAttribute("position",new ai(c,3)),this.setAttribute("normal",new ai(h,3)),this.setAttribute("uv",new ai(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new j1(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},nn=class q1 extends Ut{constructor(t=1,i=32,a=16,r=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:a,phiStart:r,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),a=Math.max(2,Math.floor(a));let c=Math.min(s+o,Math.PI),h=0,u=[],p=new J,d=new J,m=[],_=[],S=[],v=[];for(let f=0;f<=a;f++){let x=[],b=f/a,y=s+b*o,w=t*Math.cos(y),E=Math.sqrt(t*t-w*w),g=0;f===0&&s===0?g=.5/i:f===a&&c===Math.PI&&(g=-.5/i);for(let T=0;T<=i;T++){let C=T/i,G=r+C*n;p.x=-E*Math.cos(G),p.y=w,p.z=E*Math.sin(G),_.push(p.x,p.y,p.z),d.copy(p).normalize(),S.push(d.x,d.y,d.z),v.push(C+g,1-b),x.push(h++)}u.push(x)}for(let f=0;f<a;f++)for(let x=0;x<i;x++){let b=u[f][x+1],y=u[f][x],w=u[f+1][x],E=u[f+1][x+1];(f!==0||s>0)&&m.push(b,y,E),(f!==a-1||c<Math.PI)&&m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new ai(_,3)),this.setAttribute("normal",new ai(S,3)),this.setAttribute("uv",new ai(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new q1(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function xr(e){let t={};for(let i in e){t[i]={};for(let a in e[i]){let r=e[i][a];if(P0(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][a]=null):t[i][a]=r.clone();else if(Array.isArray(r))if(P0(r[0])){let n=[];for(let s=0,o=r.length;s<o;s++)n[s]=r[s].clone();t[i][a]=n}else t[i][a]=r.slice();else t[i][a]=r}}return t}function oi(e){let t={};for(let i=0;i<e.length;i++){let a=xr(e[i]);for(let r in a)t[r]=a[r]}return t}function P0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wd(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Y1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}var Pd={clone:xr,merge:oi},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends La{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=t[a.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(a.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(a.value);break;case"v3":this.uniforms[i].value=new J().fromArray(a.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(a.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rd=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nd=class extends La{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ld=class extends La{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function $n(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sn=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];i:{e:{let n;t:{a:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<r)break a;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=a,a=t[++i],e<a)break e}n=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(a=r,r=t[--i-1],e>=r)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let n=0;n!==a;++n)t[n]=i[r+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dd=class extends sn{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,n=e+1,s=a[r],o=a[n];if(s===void 0)switch(this.getSettings_().endingStart){case e0:r=e,s=2*t-i;break;case t0:r=a.length-2,s=t+a[r]-a[r+1];break;default:r=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case e0:n=e,o=2*i-t;break;case t0:n=1,o=i+a[1]-a[0];break;default:n=e-1,o=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=n*h}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(i-t)/(a-t),_=m*m,S=_*m,v=-p*S+2*p*_-p*m,f=(1+p)*S+(-1.5-2*p)*_+(-.5+p)*m+1,x=(-1-d)*S+(1.5+d)*_+.5*m,b=d*S-d*_;for(let y=0;y!==s;++y)r[y]=v*n[h+y]+f*n[c+y]+x*n[o+y]+b*n[u+y];return r}},Ud=class extends sn{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=(i-t)/(a-t),u=1-h;for(let p=0;p!==s;++p)r[p]=n[c+p]*u+n[o+p]*h;return r}},Od=class extends sn{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Fd=class extends sn{interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,c=o-s,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(a-t),_=1-m;for(let S=0;S!==s;++S)r[S]=n[c+S]*_+n[o+S]*m;return r}let p=s*2,d=e-1;for(let m=0;m!==s;++m){let _=n[c+m],S=n[o+m],v=d*p+m*2,f=u[v],x=u[v+1],b=e*p+m*2,y=h[b],w=h[b+1],E=zd(i,t,f,y,a);r[m]=K1(E,_,x,w,S)}return r}};function K1(e,t,i,a,r){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*a+e*e*e*r}function Bd(e,t,i,a,r){let n=1-e;return 3*n*n*(i-t)+6*n*e*(a-i)+3*e*e*(r-a)}function zd(e,t,i,a,r){let n=(e-t)/(r-t);for(let s=0;s<8;s++){let o=K1(n,t,i,a,r)-e;if(Math.abs(o)<1e-10)break;let c=Bd(n,t,i,a,r);if(Math.abs(c)<1e-10)break;n=Math.max(0,Math.min(1,n-o/c))}return n}var zi=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a),$n(e.settings)&&(i.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth;break;case Zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return zs;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e;$n(this.settings)&&(C0(this.settings.inTangents,e),C0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e;$n(this.settings)&&(I0(this.settings.inTangents,e),I0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,a=i.length,r=0,n=a-1;for(;r!==a&&i[r]<e;)++r;for(;n!==-1&&i[n]>t;)--n;if(++n,r!==0||n!==a){r>=n&&(n=Math.max(n,1),r=n-1);let s=this.getValueSize();this.times=i.slice(r,n),this.values=this.values.slice(r*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==r;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Qe("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Qe("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(a!==void 0&&Kh(a))for(let s=0,o=a.length;s!==o;++s){let c=a[s];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===zs,r=e.length-1,n=1;for(let s=1;s<r;++s){let o=!1,c=e[s],h=e[s+1];if(c!==h&&(s!==1||c!==e[0]))if(a)o=!0;else{let u=s*i,p=u-i,d=u+i;for(let m=0;m!==i;++m){let _=t[u+m];if(_!==t[p+m]||_!==t[d+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let u=s*i,p=n*i;for(let d=0;d!==i;++d)t[p+d]=t[u+d]}++n}}if(r>0){e[n]=e[r];for(let s=r*i,o=n*i,c=0;c!==i;++c)t[o+c]=t[s+c];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,$n(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function C0(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]+=t}function I0(e,t){for(let i=0,a=e.length;i!==a;i+=2)e[i]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Qo;var on=class extends zi{constructor(e,t,i){super(e,t,i)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=ps;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var kd=class extends zi{constructor(e,t,i,a){super(e,t,i,a)}};kd.prototype.ValueTypeName="color";var Gd=class extends zi{constructor(e,t,i,a){super(e,t,i,a)}};Gd.prototype.ValueTypeName="number";var Hd=class extends sn{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(a-t),c=e*s;for(let h=c+s;c!==h;c+=4)Ci.slerpFlat(r,0,n,c-s,n,c,o);return r}},$1=class extends zi{constructor(e,t,i,a){super(e,t,i,a)}InterpolantFactoryMethodLinear(e){return new Hd(this.times,this.values,this.getValueSize(),e)}};$1.prototype.ValueTypeName="quaternion";$1.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends zi{constructor(e,t,i){super(e,t,i)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=ps;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Vd=class extends zi{constructor(e,t,i,a){super(e,t,i,a)}};Vd.prototype.ValueTypeName="vector";var uo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(R0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!R0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function R0(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wd=class{constructor(e,t,i){let a=this,r=!1,n=0,s=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,r===!1&&a.onStart!==void 0&&a.onStart(h,n,s),r=!0},this.itemEnd=function(h){n++,a.onProgress!==void 0&&a.onProgress(h,n,s),n===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(h){a.onError!==void 0&&a.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new Wd,ml=class{constructor(e){this.manager=e!==void 0?e:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=new WeakMap,Jd=class extends ml{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,n=uo.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(n),r.manager.itemEnd(e)},0);else{let u=lr.get(n);u===void 0&&(u=[],lr.set(n,u)),u.push({onLoad:t,onError:a})}return n}let s=Qr("img");function o(){h(),t&&t(this);let u=lr.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function c(u){h(),a&&a(u),uo.remove(`image:${e}`);let p=lr.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onError&&m.onError(u)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",c,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),uo.add(`image:${e}`,s),r.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},Z1=class extends ml{constructor(e){super(e)}load(e,t,i,a){let r=new li,n=new Jd(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){r.image=s,r.needsUpdate=!0,t!==void 0&&t(r)},i,a),r}},Zn=new J,Qn=new Ci,Ri=new J,Q1=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zn,Qn,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zn,Qn,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zn,Qn,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ha=new J,N0=new mt,L0=new mt,mi=class extends Q1{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=el*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return el*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ha.x,ha.y).multiplyScalar(-e/ha.z),ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ha.x,ha.y).multiplyScalar(-e/ha.z)}getViewSize(e,t){return this.getViewBounds(e,N0,L0),t.subVectors(L0,N0)}setViewOffset(e,t,i,a,r,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,c=n.fullHeight;r+=n.offsetX*a/o,t-=n.offsetY*i/c,a*=n.width/o,i*=n.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jd=class extends Q1{constructor(e=-1,t=1,i=1,a=-1,r=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,n=i+e,s=a+t,o=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,n=r+c*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(r,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cr=-90,hr=1,il=class extends vi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new mi(cr,hr,e,t);a.layers=this.layers,this.add(a);let r=new mi(cr,hr,e,t);r.layers=this.layers,this.add(r);let n=new mi(cr,hr,e,t);n.layers=this.layers,this.add(n);let s=new mi(cr,hr,e,t);s.layers=this.layers,this.add(s);let o=new mi(cr,hr,e,t);o.layers=this.layers,this.add(o);let c=new mi(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,n,s,o]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,n,s,o,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,a),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},qd=class extends mi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gl="\\[\\]\\.:\\/",Yd=new RegExp("["+gl+"]","g"),vl="[^"+gl+"]",Kd="[^"+gl.replace("\\.","")+"]",$d=/((?:WC+[\/:])*)/.source.replace("WC",vl),Zd=/(WCOD+)?/.source.replace("WCOD",Kd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),eu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),tu=new RegExp("^"+$d+Zd+Qd+eu+"$"),iu=["material","materials","bones","map"],au=class{constructor(e,t,i){let a=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class fr{constructor(t,i,a){this.path=i,this.parsedPath=a||fr.parseTrackName(i),this.node=fr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,a){return t&&t.isAnimationObjectGroup?new fr.Composite(t,i,a):new fr(t,i,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let i=tu.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},r=a.nodeName&&a.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=a.nodeName.substring(r+1);iu.indexOf(n)!==-1&&(a.nodeName=a.nodeName.substring(0,r),a.objectName=n)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(i);if(a!==void 0)return a}if(t.children){let a=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let c=a(o.children);if(c)return c}return null},r=a(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)t[i++]=a[r]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let a=this.resolvedProperty;for(let r=0,n=a.length;r!==n;++r)a[r]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,a=i.objectName,r=i.propertyName,n=i.propertyIndex;if(t||(t=fr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let h=i.objectIndex;switch(a){case"materials":if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(h!==void 0){if(t[h]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[r];if(s===void 0){let h=i.nodeName;Qe("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=au;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O5=new Float32Array(1),F5=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=a,this}};function D0(e,t,i,a){let r=ru(a);switch(i){case _1:return e*t;case A1:return e*t/r.components*r.byteLength;case ol:return e*t/r.components*r.byteLength;case Ia:return e*t*2/r.components*r.byteLength;case ll:return e*t*2/r.components*r.byteLength;case S1:return e*t*3/r.components*r.byteLength;case Ui:return e*t*4/r.components*r.byteLength;case cl:return e*t*4/r.components*r.byteLength;case as:case rs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ns:case ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case To:case bo:return Math.max(e,16)*Math.max(t,8)/4;case xo:case Eo:return Math.max(e,8)*Math.max(t,8)/2;case wo:case Po:case Io:case Ro:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Co:case ds:case No:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ko:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case jo:case qo:case Yo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ko:case $o:return Math.ceil(e/4)*Math.ceil(t/4)*8;case us:case Zo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ru(e){switch(e){case gi:case f1:return{byteLength:1,components:1};case Zr:case m1:case Bi:return{byteLength:2,components:1};case nl:case sl:return{byteLength:2,components:4};case Fi:case rl:case Di:return{byteLength:4,components:1};case g1:case v1:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ec(){let e=null,t=!1,i=null,a=null;function r(n,s){a=e.requestAnimationFrame(r),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(a=e.requestAnimationFrame(r),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function nu(e){let t=new WeakMap;function i(o,c){let h=o.array,u=o.usage,p=h.byteLength,d=e.createBuffer();e.bindBuffer(c,d),e.bufferData(c,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function a(o,c,h){let u=c.array,p=c.updateRanges;if(e.bindBuffer(h,o),p.length===0)e.bufferSubData(h,0,u);else{p.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<p.length;m++){let _=p[d],S=p[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,p[d]=S)}p.length=d+1;for(let m=0,_=p.length;m<_;m++){let S=p[m];e.bufferSubData(h,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(h.buffer,o,c),h.version=o.version}}return{get:r,remove:n,update:s}}var su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ou=`#ifdef USE_ALPHAHASH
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
#endif`,lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uu=`#ifdef USE_AOMAP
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
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,mu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Su=`#ifdef USE_IRIDESCENCE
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
#endif`,Au=`#ifdef USE_BUMPMAP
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
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ju=`#ifdef USE_GRADIENTMAP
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
}`,ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ku=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$u=`#ifdef USE_ENVMAP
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i2=`PhysicalMaterial material;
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
#endif`,a2=`uniform sampler2D dfgLUT;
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
}`,r2=`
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
#endif`,n2=`#if defined( RE_IndirectDiffuse )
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m2=`#if defined( USE_POINTS_UV )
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
#endif`,g2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S2=`#if defined( USE_MORPHCOLORS )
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
#endif`,A2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`#ifdef USE_MORPHTARGETS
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
#endif`,M2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P2=`#ifdef USE_NORMALMAP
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
#endif`,C2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W2=`float getShadowMask() {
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
}`,X2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J2=`#ifdef USE_SKINNING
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
#endif`,j2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q2=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform float backgroundBlurriness;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,fp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Np=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:su,alphahash_pars_fragment:ou,alphamap_fragment:lu,alphamap_pars_fragment:cu,alphatest_fragment:hu,alphatest_pars_fragment:du,aomap_fragment:uu,aomap_pars_fragment:pu,batching_pars_vertex:fu,batching_vertex:mu,begin_vertex:gu,beginnormal_vertex:vu,bsdfs:_u,iridescence_fragment:Su,bumpmap_pars_fragment:Au,clipping_planes_fragment:yu,clipping_planes_pars_fragment:Mu,clipping_planes_pars_vertex:xu,clipping_planes_vertex:Tu,color_fragment:Eu,color_pars_fragment:bu,color_pars_vertex:wu,color_vertex:Pu,common:Cu,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Ru,displacementmap_vertex:Nu,emissivemap_fragment:Lu,emissivemap_pars_fragment:Du,colorspace_fragment:Uu,colorspace_pars_fragment:Ou,envmap_fragment:Fu,envmap_common_pars_fragment:Bu,envmap_pars_fragment:zu,envmap_pars_vertex:ku,envmap_physical_pars_fragment:$u,envmap_vertex:Gu,fog_vertex:Hu,fog_pars_vertex:Vu,fog_fragment:Wu,fog_pars_fragment:Xu,gradientmap_pars_fragment:Ju,lightmap_pars_fragment:ju,lights_lambert_fragment:qu,lights_lambert_pars_fragment:Yu,lights_pars_begin:Ku,lights_toon_fragment:Zu,lights_toon_pars_fragment:Qu,lights_phong_fragment:e2,lights_phong_pars_fragment:t2,lights_physical_fragment:i2,lights_physical_pars_fragment:a2,lights_fragment_begin:r2,lights_fragment_maps:n2,lights_fragment_end:s2,lightprobes_pars_fragment:o2,logdepthbuf_fragment:l2,logdepthbuf_pars_fragment:c2,logdepthbuf_pars_vertex:h2,logdepthbuf_vertex:d2,map_fragment:u2,map_pars_fragment:p2,map_particle_fragment:f2,map_particle_pars_fragment:m2,metalnessmap_fragment:g2,metalnessmap_pars_fragment:v2,morphinstance_vertex:_2,morphcolor_vertex:S2,morphnormal_vertex:A2,morphtarget_pars_vertex:y2,morphtarget_vertex:M2,normal_fragment_begin:x2,normal_fragment_maps:T2,normal_pars_fragment:E2,normal_pars_vertex:b2,normal_vertex:w2,normalmap_pars_fragment:P2,clearcoat_normal_fragment_begin:C2,clearcoat_normal_fragment_maps:I2,clearcoat_pars_fragment:R2,iridescence_pars_fragment:N2,opaque_fragment:L2,packing:D2,premultiplied_alpha_fragment:U2,project_vertex:O2,dithering_fragment:F2,dithering_pars_fragment:B2,roughnessmap_fragment:z2,roughnessmap_pars_fragment:k2,shadowmap_pars_fragment:G2,shadowmap_pars_vertex:H2,shadowmap_vertex:V2,shadowmask_pars_fragment:W2,skinbase_vertex:X2,skinning_pars_vertex:J2,skinning_vertex:j2,skinnormal_vertex:q2,specularmap_fragment:Y2,specularmap_pars_fragment:K2,tonemapping_fragment:$2,tonemapping_pars_fragment:Z2,transmission_fragment:Q2,transmission_pars_fragment:ep,uv_pars_fragment:tp,uv_pars_vertex:ip,uv_vertex:ap,worldpos_vertex:rp,background_vert:np,background_frag:sp,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:dp,depth_frag:up,distance_vert:pp,distance_frag:fp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:vp,linedashed_frag:_p,meshbasic_vert:Sp,meshbasic_frag:Ap,meshlambert_vert:yp,meshlambert_frag:Mp,meshmatcap_vert:xp,meshmatcap_frag:Tp,meshnormal_vert:Ep,meshnormal_frag:bp,meshphong_vert:wp,meshphong_frag:Pp,meshphysical_vert:Cp,meshphysical_frag:Ip,meshtoon_vert:Rp,meshtoon_frag:Np,points_vert:Lp,points_frag:Dp,shadow_vert:Up,shadow_frag:Op,sprite_vert:Fp,sprite_frag:Bp},Re={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Li={basic:{uniforms:oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:oi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:oi([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:oi([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ut(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:oi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:oi([Re.points,Re.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:oi([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:oi([Re.common,Re.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:oi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:oi([Re.sprite,Re.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:oi([Re.common,Re.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:oi([Re.lights,Re.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Li.physical={uniforms:oi([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var es={r:0,b:0,g:0},zp=new xt,tc=new rt;tc.set(-1,0,0,0,1,0,0,0,1);function kp(e,t,i,a,r,n){let s=new ut(0),o=r===!0?0:1,c,h,u=null,p=0,d=null;function m(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let y=x.backgroundBlurriness>0;b=t.get(b,y)}return b}function _(x){let b=!1,y=m(x);y===null?v(s,o):y&&y.isColor&&(v(y,1),b=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(x,b){let y=m(b);y&&y.isCubeTexture?(h===void 0&&(h=new ri(new fl(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:xr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(tc),h.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,(u!==y||p!==y.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=y,p=y.version,d=e.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ri(new W1(2,2),new Dt({name:"BackgroundMaterial",uniforms:xr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ca,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=gt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,d=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function v(x,b){x.getRGB(es,Y1(e)),i.buffers.color.setClear(es.r,es.g,es.b,b,n)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,b=1){s.set(x),o=b,v(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,v(s,o)},render:_,addToRenderList:S,dispose:f}}function Gp(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},r=d(null),n=r,s=!1;function o(N,B,$,R,k){let W=!1,z=p(N,R,$,B);n!==z&&(n=z,h(n.object)),W=m(N,R,$,k),W&&_(N,R,$,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,y(N,B,$,R),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return e.createVertexArray()}function h(N){return e.bindVertexArray(N)}function u(N){return e.deleteVertexArray(N)}function p(N,B,$,R){let k=R.wireframe===!0,W=a[B.id];W===void 0&&(W={},a[B.id]=W);let z=N.isInstancedMesh===!0?N.id:0,ue=W[z];ue===void 0&&(ue={},W[z]=ue);let Y=ue[$.id];Y===void 0&&(Y={},ue[$.id]=Y);let K=Y[k];return K===void 0&&(K=d(c()),Y[k]=K),K}function d(N){let B=[],$=[],R=[];for(let k=0;k<i;k++)B[k]=0,$[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:R,object:N,attributes:{},index:null}}function m(N,B,$,R){let k=n.attributes,W=B.attributes,z=0,ue=$.getAttributes();for(let Y in ue)if(ue[Y].location>=0){let K=k[Y],oe=W[Y];if(oe===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;z++}return n.attributesNum!==z||n.index!==R}function _(N,B,$,R){let k={},W=B.attributes,z=0,ue=$.getAttributes();for(let Y in ue)if(ue[Y].location>=0){let K=W[Y];K===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(K=N.instanceColor));let oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),k[Y]=oe,z++}n.attributes=k,n.attributesNum=z,n.index=R}function S(){let N=n.newAttributes;for(let B=0,$=N.length;B<$;B++)N[B]=0}function v(N){f(N,0)}function f(N,B){let $=n.newAttributes,R=n.enabledAttributes,k=n.attributeDivisors;$[N]=1,R[N]===0&&(e.enableVertexAttribArray(N),R[N]=1),k[N]!==B&&(e.vertexAttribDivisor(N,B),k[N]=B)}function x(){let N=n.newAttributes,B=n.enabledAttributes;for(let $=0,R=B.length;$<R;$++)B[$]!==N[$]&&(e.disableVertexAttribArray($),B[$]=0)}function b(N,B,$,R,k,W,z){z===!0?e.vertexAttribIPointer(N,B,$,k,W):e.vertexAttribPointer(N,B,$,R,k,W)}function y(N,B,$,R){S();let k=R.attributes,W=$.getAttributes(),z=B.defaultAttributeValues;for(let ue in W){let Y=W[ue];if(Y.location>=0){let K=k[ue];if(K===void 0&&(ue==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),ue==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let oe=K.normalized,fe=K.itemSize,Z=t.get(K);if(Z===void 0)continue;let ae=Z.buffer,le=Z.type,ve=Z.bytesPerElement,Ce=le===e.INT||le===e.UNSIGNED_INT||K.gpuType===rl;if(K.isInterleavedBufferAttribute){let me=K.data,He=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Be=K.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)f(Y.location+ne,me.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ne=0;ne<Y.locationSize;ne++)v(Y.location+ne);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let ne=0;ne<Y.locationSize;ne++)b(Y.location+ne,fe/Y.locationSize,le,oe,He*ve,(Be+fe/Y.locationSize*ne)*ve,Ce)}else{if(K.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)f(Y.location+me,K.meshPerAttribute);N.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<Y.locationSize;me++)v(Y.location+me);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let me=0;me<Y.locationSize;me++)b(Y.location+me,fe/Y.locationSize,le,oe,fe*ve,fe/Y.locationSize*me*ve,Ce)}}else if(z!==void 0){let oe=z[ue];if(oe!==void 0)switch(oe.length){case 2:e.vertexAttrib2fv(Y.location,oe);break;case 3:e.vertexAttrib3fv(Y.location,oe);break;case 4:e.vertexAttrib4fv(Y.location,oe);break;default:e.vertexAttrib1fv(Y.location,oe)}}}}x()}function w(){C();for(let N in a){let B=a[N];for(let $ in B){let R=B[$];for(let k in R){let W=R[k];for(let z in W)u(W[z].object),delete W[z];delete R[k]}}delete a[N]}}function E(N){if(a[N.id]===void 0)return;let B=a[N.id];for(let $ in B){let R=B[$];for(let k in R){let W=R[k];for(let z in W)u(W[z].object),delete W[z];delete R[k]}}delete a[N.id]}function g(N){for(let B in a){let $=a[B];for(let R in $){let k=$[R];if(k[N.id]===void 0)continue;let W=k[N.id];for(let z in W)u(W[z].object),delete W[z];delete k[N.id]}}}function T(N){for(let B in a){let $=a[B],R=N.isInstancedMesh===!0?N.id:0,k=$[R];if(k!==void 0){for(let W in k){let z=k[W];for(let ue in z)u(z[ue].object),delete z[ue];delete k[W]}delete $[R],Object.keys($).length===0&&delete a[B]}}}function C(){G(),s=!0,n!==r&&(n=r,h(n.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:G,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:v,disableUnusedAttributes:x}}function Hp(e,t,i){let a;function r(c){a=c}function n(c,h){e.drawArrays(a,c,h),i.update(h,a,1)}function s(c,h,u){u!==0&&(e.drawArraysInstanced(a,c,h,u),i.update(h,a,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,c,0,h,0,u);let p=0;for(let d=0;d<u;d++)p+=h[d];i.update(p,a,1)}this.setMode=r,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Vp(e,t,i,a){let r;function n(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(g){return!(g!==Ui&&a.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let T=g===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==gi&&g!==Di&&!T&&a.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",u=c(h);u!==h&&($e("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.logarithmicDepthBuffer===!0&&p===!1;i.reversedDepthBuffer===!0&&p===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&p===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),x=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:E}}function Wp(e){let t=this,i=null,a=0,r=!1,n=!1,s=new da,o=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||a!==0||r;return r=d,a=p.length,m},this.beginShadows=function(){n=!0,u(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,d){i=u(p,d,0)},this.setState=function(p,d,m){let _=p.clippingPlanes,S=p.clipIntersection,v=p.clipShadows,f=e.get(p);if(!r||_===null||_.length===0||n&&!v)n?u(null):h();else{let x=n?0:a,b=x*4,y=f.clippingState||null;c.value=y,y=u(_,d,b,m);for(let w=0;w!==b;++w)y[w]=i[w];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==i&&(c.value=i,c.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function u(p,d,m,_){let S=p!==null?p.length:0,v=null;if(S!==0){if(v=c.value,_!==!0||v===null){let f=m+S*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<f)&&(v=new Float32Array(f));for(let b=0,y=m;b!==S;++b,y+=4)s.copy(p[b]).applyMatrix4(x,o),s.normal.toArray(v,y),v[y+3]=s.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}var _l=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new k1(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fl(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:gr});r.uniforms.tEquirect.value=t;let n=new ri(a,r),s=t.minFilter;return t.minFilter===pa&&(t.minFilter=ti),new il(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){let r=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,a);e.setRenderTarget(r)}},U0=256,Xp=3,Jp=20,ic=256,ac=16,jp=3,qp=new J,Yp=new ut,O0=class rc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new il(1,10,null),this._boxMesh=new ri(new fl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,a=.1,r=100,n={}){let{size:s=256,position:o=qp}=n,c=this._renderer;this._setSize(s);let h=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(Yp));let v=new il(a,r,u);return v.position.copy(o),v.update(c,t),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=_,t.background=S,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(U0,td(t))}_fromTexture(t,i){t.mapping===_r||t.mapping===$r?this._setSize(t.image.length===0?U0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,i=F0(t,!1,!1),a=Math.log2(t)-Xp;for(let r=0;r<=a;r++)i.texture.mipmaps.push({width:t>>r,height:t>>r});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==i||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=F0(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,a){let r=this._boxMesh,n=this._cubeCamera;r.material=a,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===_r||t.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=z0()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=B0()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kp(),this._integrationMaterial=$p());let i=this._cubeSize,a=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/ac);for(let s=0;s<=a;s++){let o=rc.lodToRoughness(s,a);if(s>a-jp)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let c=o>0?Math.log2(i)+.5*Math.log2(6/(ic*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Zp());let a=this._blurMaterial,r=a.uniforms,n=this._sourceTarget;r.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,r.envMap.value=n.texture,this._renderCube(t,0,a),r.envMap.value=t.texture,this._renderCube(n,0,a)}};function F0(e,t,i){return new _l(e,{minFilter:pa,generateMipmaps:t,type:Bi,colorSpace:fs,depthBuffer:i})}function cn(e,t,i){return new Dt({name:e,uniforms:t,vertexShader:ht.cube_vert,fragmentShader:i,side:ii,blending:gr,depthTest:!1,depthWrite:!1})}function Kp(){return cn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ic}u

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
	`)}function $p(){return cn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ac}},`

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
	`)}function Zp(){return cn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jp}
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
	`)}function B0(){return cn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function z0(){return cn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qp(e){let t=new WeakMap,i=new WeakMap,a=null;function r(d,m=!1){return d==null?null:m?s(d):n(d)}function n(d){if(d&&d.isTexture){let m=d.mapping;if(m===Os||m===Fs)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new _l(_.height);return S.fromEquirectangularTexture(e,d),t.set(d,S),d.addEventListener("dispose",h),o(S.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===Os||m===Fs,S=m===_r||m===$r;if(_||S){let v=i.get(d),f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return a===null&&(a=new O0(e)),v=_?a.fromEquirectangular(d,v):a.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,i.set(d,v),v.texture;if(v!==void 0)return v.texture;{let x=d.image;return _&&x&&x.height>0||S&&x&&c(x)?(a===null&&(a=new O0(e)),v=_?a.fromEquirectangular(d):a.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,i.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function o(d,m){return m===Os?d.mapping=_r:m===Fs&&(d.mapping=$r),d}function c(d){let m=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&m++;return m===_}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let _=i.get(m);_!==void 0&&(i.delete(m),_.dispose())}function p(){t=new WeakMap,i=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:p}}function e3(e){let t={};function i(a){if(t[a]!==void 0)return t[a];let r=e.getExtension(a);return t[a]=r,r}return{has:function(a){return i(a)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(a){let r=i(a);return r===null&&os("WebGLRenderer: "+a+" extension not supported."),r}}}function t3(e,t,i,a){let r={},n=new WeakMap,s=new FinalizationRegistry(_=>delete r[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let v in _.attributes)t.remove(_.attributes[v]);_.removeEventListener("dispose",o),delete r[_.id],s.unregister(_);let S=n.get(_);S&&(t.remove(S),n.delete(_)),a.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function h(_,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),s.register(S,S.id,S),i.memory.geometries++),S}function u(_){let S=_.attributes;for(let v in S)t.update(S[v],e.ARRAY_BUFFER)}function p(_){let S=_.index,v=_.attributes.position,f=0;if(v===void 0)return;let x=S!==null?S.array.length:v.array.length/3-1,b=v.count>=65535?U1:D1,y=new b(Math.ceil(x/3)*6,1),w=y.array;if(S!==null){let g=S.array;f=S.version;for(let T=0,C=0;T<x;T+=3){let G=g[T+0],N=g[T+1],B=g[T+2];w[C++]=G,w[C++]=N,w[C++]=N,w[C++]=B,w[C++]=B,w[C++]=G}}else{f=v.version;for(let g=0,T=0;g<x;g+=3){let C=g+0,G=g+1,N=g+2;w[T++]=C,w[T++]=G,w[T++]=G,w[T++]=N,w[T++]=N,w[T++]=C}}y.version=f;let E=n.get(_);E&&t.remove(E),n.set(_,y)}function d(_){let S=n.get(_);if(S){let v=_.index;v!==null&&S.version<v.version&&p(_)}else p(_);return n.get(_)}function m(){for(let _ in r){let S=r[_].deref();S!==void 0&&c(S)}}return{get:h,update:u,getWireframeAttribute:d,dispose:m}}function i3(e,t,i){let a;function r(p){a=p}let n,s;function o(p){n=p.type,s=p.bytesPerElement}function c(p,d){e.drawElements(a,d,n,p*s),i.update(d,a,1)}function h(p,d,m){m!==0&&(e.drawElementsInstanced(a,d,n,p*s,m),i.update(d,a,m))}function u(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,d,0,n,p,0,m);let _=0;for(let S=0;S<m;S++)_+=d[S];i.update(_,a,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function a3(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function a(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Qe("WebGLInfo: Unknown draw mode:",s);break}}function r(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:r,update:a}}function r3(e,t,i){let a=new WeakMap,r=new Ht;function n(s,o,c){let h=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=a.get(o);if(d===void 0||d.count!==p){let m=function(){T.dispose(),a.delete(o),o.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let _=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;_===!0&&(y=1),S===!0&&(y=2),v===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let g=new Float32Array(w*E*4*p),T=new P1(g,w,E,p);T.type=Di,T.needsUpdate=!0;let C=y*4;for(let G=0;G<p;G++){let N=f[G],B=x[G],$=b[G],R=w*E*4*G;for(let k=0;k<N.count;k++){let W=k*C;_===!0&&(r.fromBufferAttribute(N,k),g[R+W+0]=r.x,g[R+W+1]=r.y,g[R+W+2]=r.z,g[R+W+3]=0),S===!0&&(r.fromBufferAttribute(B,k),g[R+W+4]=r.x,g[R+W+5]=r.y,g[R+W+6]=r.z,g[R+W+7]=0),v===!0&&(r.fromBufferAttribute($,k),g[R+W+8]=r.x,g[R+W+9]=r.y,g[R+W+10]=r.z,g[R+W+11]=$.itemSize===4?r.w:1)}}d={count:p,texture:T,size:new mt(w,E)},a.set(o,d),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let S=0;S<h.length;S++)m+=h[S];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",_),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),c.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function n3(e,t,i,a,r){let n=new WeakMap;function s(h){let u=r.render.frame,p=h.geometry,d=t.get(h,p);if(n.get(d)!==u&&(t.update(d),n.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),n.get(h)!==u&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,u))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==u&&(m.update(),n.set(m,u))}return d}function o(){n=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),a.releaseStatesOfObject(u),i.remove(u.instanceMatrix),u.instanceColor!==null&&i.remove(u.instanceColor)}return{update:s,dispose:o}}var s3={[s1]:"LINEAR_TONE_MAPPING",[o1]:"REINHARD_TONE_MAPPING",[l1]:"CINEON_TONE_MAPPING",[c1]:"ACES_FILMIC_TONE_MAPPING",[d1]:"AGX_TONE_MAPPING",[u1]:"NEUTRAL_TONE_MAPPING",[h1]:"CUSTOM_TONE_MAPPING"};function o3(e,t,i,a,r,n){let s=new Oi(t,i,{type:e,depthBuffer:r,stencilBuffer:n,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,u=new Ut;u.setAttribute("position",new ai([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ai([0,2,0,0,2,0],2));let p=new Rd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ri(u,p),m=new jd(-1,1,1,-1,0,1),_=null,S=null,v=!1,f,x=null,b=[],y=!1;this.setSize=function(w,E){s.setSize(w,E),o!==null&&o.setSize(w,E),c!==null&&c.setSize(w,E);for(let g=0;g<b.length;g++){let T=b[g];T.setSize&&T.setSize(w,E)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let E=s.width,g=s.height;b.length>0&&o===null&&(o=new Oi(E,g,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),c=new Oi(E,g,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&b.some(C=>C.needsDepthTexture===!0);T!==(s.depthTexture!==null)&&(T===!0&&h===null&&(h=new Mr(E,g),n===!0&&(h.format=fa,h.type=Ar)),s.dispose(),s.depthTexture=T?h:null,s.resolveDepthBuffer=T,s.storeMultisampledDepthBuffer=T);for(let C=0;C<b.length;C++){let G=b[C];G.setSize&&G.setSize(E,g),T&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(w,E){if(v||w.toneMapping===Zi&&b.length===0)return!1;if(x=E,E!==null){let g=E.width,T=E.height;(s.width!==g||s.height!==T)&&this.setSize(g,T)}return y===!1&&w.setRenderTarget(s),f=w.toneMapping,w.toneMapping=Zi,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=f,v=!0;let g=s,T=o;for(let C=0;C<b.length;C++){let G=b[C];G.enabled!==!1&&(G.render(w,T,g,E),G.needsSwap!==!1&&(g=T,T=T===o?c:o))}if(_!==w.outputColorSpace||S!==w.toneMapping){_=w.outputColorSpace,S=w.toneMapping,p.defines={},gt.getTransfer(_)===Et&&(p.defines.SRGB_TRANSFER="");let C=s3[S];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(x),w.render(d,m),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var nc=new li,sc=new Mr(1,1),oc=new G1(1),lc=new P1,cc=new od,hc=new k1,k0=[],G0=[],H0=new Float32Array(16),V0=new Float32Array(9),W0=new Float32Array(4);function Tr(e,t,i){let a=e[0];if(a<=0||a>0)return e;let r=t*i,n=k0[r];if(n===void 0&&(n=new Float32Array(r),k0[r]=n),t!==0){a.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Vt(e,t){if(e.length!==t.length)return!1;for(let i=0,a=e.length;i<a;i++)if(e[i]!==t[i])return!1;return!0}function Wt(e,t){for(let i=0,a=t.length;i<a;i++)e[i]=t[i]}function bs(e,t){let i=G0[t];i===void 0&&(i=new Int32Array(t),G0[t]=i);for(let a=0;a!==t;++a)i[a]=e.allocateTextureUnit();return i}function l3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function c3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2fv(this.addr,t),Wt(i,t)}}function h3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Vt(i,t))return;e.uniform3fv(this.addr,t),Wt(i,t)}}function d3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4fv(this.addr,t),Wt(i,t)}}function u3(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Vt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,a))return;W0.set(a),e.uniformMatrix2fv(this.addr,!1,W0),Wt(i,a)}}function p3(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Vt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,a))return;V0.set(a),e.uniformMatrix3fv(this.addr,!1,V0),Wt(i,a)}}function f3(e,t){let i=this.cache,a=t.elements;if(a===void 0){if(Vt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(i,t)}else{if(Vt(i,a))return;H0.set(a),e.uniformMatrix4fv(this.addr,!1,H0),Wt(i,a)}}function m3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function g3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2iv(this.addr,t),Wt(i,t)}}function v3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Vt(i,t))return;e.uniform3iv(this.addr,t),Wt(i,t)}}function _3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4iv(this.addr,t),Wt(i,t)}}function S3(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function A3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Vt(i,t))return;e.uniform2uiv(this.addr,t),Wt(i,t)}}function y3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Vt(i,t))return;e.uniform3uiv(this.addr,t),Wt(i,t)}}function M3(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Vt(i,t))return;e.uniform4uiv(this.addr,t),Wt(i,t)}}function ws(e){return e.version===0&&(e.compareFunction=x1,e.needsUpdate=!0),e}function x3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let n;this.type===e.SAMPLER_2D_SHADOW?n=ws(sc):n=nc,i.setTexture2D(t||n,r)}function T3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),i.setTexture3D(t||cc,r)}function E3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=ws(oc):n=hc,i.setTextureCube(t||n,r)}function b3(e,t,i){let a=this.cache,r=i.allocateTextureUnit();a[0]!==r&&(e.uniform1i(this.addr,r),a[0]=r),i.setTexture2DArray(t||lc,r)}function w3(e){switch(e){case 5126:return l3;case 35664:return c3;case 35665:return h3;case 35666:return d3;case 35674:return u3;case 35675:return p3;case 35676:return f3;case 5124:case 35670:return m3;case 35667:case 35671:return g3;case 35668:case 35672:return v3;case 35669:case 35673:return _3;case 5125:return S3;case 36294:return A3;case 36295:return y3;case 36296:return M3;case 35678:case 36198:case 36298:case 36306:case 35682:return x3;case 35679:case 36299:case 36307:return T3;case 35680:case 36300:case 36308:case 36293:return E3;case 36289:case 36303:case 36311:case 36292:return b3}}function P3(e,t){e.uniform1fv(this.addr,t)}function C3(e,t){let i=Tr(t,this.size,2);e.uniform2fv(this.addr,i)}function I3(e,t){let i=Tr(t,this.size,3);e.uniform3fv(this.addr,i)}function R3(e,t){let i=Tr(t,this.size,4);e.uniform4fv(this.addr,i)}function N3(e,t){let i=Tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function L3(e,t){let i=Tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function D3(e,t){let i=Tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function U3(e,t){e.uniform1iv(this.addr,t)}function O3(e,t){e.uniform2iv(this.addr,t)}function F3(e,t){e.uniform3iv(this.addr,t)}function B3(e,t){e.uniform4iv(this.addr,t)}function z3(e,t){e.uniform1uiv(this.addr,t)}function k3(e,t){e.uniform2uiv(this.addr,t)}function G3(e,t){e.uniform3uiv(this.addr,t)}function H3(e,t){e.uniform4uiv(this.addr,t)}function V3(e,t,i){let a=this.cache,r=t.length,n=bs(i,r);Vt(a,n)||(e.uniform1iv(this.addr,n),Wt(a,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=ws(sc):s=nc;for(let o=0;o!==r;++o)i.setTexture2D(t[o]||s,n[o])}function W3(e,t,i){let a=this.cache,r=t.length,n=bs(i,r);Vt(a,n)||(e.uniform1iv(this.addr,n),Wt(a,n));for(let s=0;s!==r;++s)i.setTexture3D(t[s]||cc,n[s])}function X3(e,t,i){let a=this.cache,r=t.length,n=bs(i,r);Vt(a,n)||(e.uniform1iv(this.addr,n),Wt(a,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=ws(oc):s=hc;for(let o=0;o!==r;++o)i.setTextureCube(t[o]||s,n[o])}function J3(e,t,i){let a=this.cache,r=t.length,n=bs(i,r);Vt(a,n)||(e.uniform1iv(this.addr,n),Wt(a,n));for(let s=0;s!==r;++s)i.setTexture2DArray(t[s]||lc,n[s])}function j3(e){switch(e){case 5126:return P3;case 35664:return C3;case 35665:return I3;case 35666:return R3;case 35674:return N3;case 35675:return L3;case 35676:return D3;case 5124:case 35670:return U3;case 35667:case 35671:return O3;case 35668:case 35672:return F3;case 35669:case 35673:return B3;case 5125:return z3;case 36294:return k3;case 36295:return G3;case 36296:return H3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return W3;case 35680:case 36300:case 36308:case 36293:return X3;case 36289:case 36303:case 36311:case 36292:return J3}}var q3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w3(t.type)}},Y3=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j3(t.type)}},K3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,n=a.length;r!==n;++r){let s=a[r];s.setValue(e,t[s.id],i)}}},po=/(\w+)(\])?(\[|\.)?/g;function X0(e,t){e.seq.push(t),e.map[t.id]=t}function $3(e,t,i){let a=e.name,r=a.length;for(po.lastIndex=0;;){let n=po.exec(a),s=po.lastIndex,o=n[1],c=n[2]==="]",h=n[3];if(c&&(o=o|0),h===void 0||h==="["&&s+2===r){X0(i,h===void 0?new q3(o,e,t):new Y3(o,e,t));break}else{let u=i.map[o];u===void 0&&(u=new K3(o),X0(i,u)),i=u}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);$3(s,o,this)}let a=[],r=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(n):r.push(n);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,n=t.length;r!==n;++r){let s=t[r],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let n=e[a];n.id in t&&i.push(n)}return i}};function J0(e,t,i){let a=e.createShader(t);return e.shaderSource(a,i),e.compileShader(a),a}var Z3=37297,Q3=0;function ef(e,t){let i=e.split(`
`),a=[],r=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=r;s<n;s++){let o=s+1;a.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return a.join(`
`)}var j0=new rt;function tf(e){gt._getMatrix(j0,gt.workingColorSpace,e);let t=`mat3( ${j0.elements.map(i=>i.toFixed(4))} )`;switch(gt.getTransfer(e)){case ms:return[t,"LinearTransferOETF"];case Et:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function q0(e,t,i){let a=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(a&&r==="")return"";let n=/ERROR: 0:(\d+)/.exec(r);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+r+`

`+ef(e.getShaderSource(t),s)}else return r}function af(e,t){let i=tf(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rf={[s1]:"Linear",[o1]:"Reinhard",[l1]:"Cineon",[c1]:"ACESFilmic",[d1]:"AgX",[u1]:"Neutral",[h1]:"Custom"};function nf(e,t){let i=rf[t];return i===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ts=new J;function sf(){gt.getLuminanceCoefficients(ts);let e=ts.x.toFixed(4),t=ts.y.toFixed(4),i=ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function of(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function lf(e){let t=[];for(let i in e){let a=e[i];a!==!1&&t.push("#define "+i+" "+a)}return t.join(`
`)}function cf(e,t){let i={},a=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){let n=e.getActiveAttrib(t,r),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function qr(e){return e!==""}function Y0(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function K0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hf=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(e){return e.replace(hf,df)}function df(e,t){let i=ht[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return al(i)}var uf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(e){return e.replace(uf,pf)}function pf(e,t,i,a){let r="";for(let n=parseInt(t);n<parseInt(i);n++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Z0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ff={[is]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function mf(e){return ff[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gf={[$r]:"ENVMAP_MODE_REFRACTION"};function vf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":gf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _f={[n1]:"ENVMAP_BLENDING_MULTIPLY",[Bh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function Sf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":_f[e.combine]||"ENVMAP_BLENDING_NONE"}function Af(e,t,i,a){let r=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,c=mf(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vf(i),p=Sf(i),d=of(i),m=lf(n),_=r.createProgram(),S,v,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(qr).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(qr).join(`
`),v.length>0&&(v+=`
`)):(S=[Z0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),v=[Z0(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+c:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zi?"#define TONE_MAPPING":"",i.toneMapping!==Zi?ht.tonemapping_pars_fragment:"",i.toneMapping!==Zi?nf("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,af("linearToOutputTexel",i.outputColorSpace),sf(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(qr).join(`
`)),s=al(s),s=Y0(s,i),s=K0(s,i),o=al(o),o=Y0(o,i),o=K0(o,i),s=$0(s),o=$0(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",i.glslVersion===a0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===a0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=f+S+s,b=f+v+o,y=J0(r,r.VERTEX_SHADER,x),w=J0(r,r.FRAGMENT_SHADER,b);r.attachShader(_,y),r.attachShader(_,w),i.index0AttributeName!==void 0?r.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function E(G){if(e.debug.checkShaderErrors){let N=r.getProgramInfoLog(_)||"",B=r.getShaderInfoLog(y)||"",$=r.getShaderInfoLog(w)||"",R=N.trim(),k=B.trim(),W=$.trim(),z=!0,ue=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,_,y,w);else{let Y=q0(r,y,"vertex"),K=q0(r,w,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+R+`
`+Y+`
`+K)}else R!==""?$e("WebGLProgram: Program Info Log:",R):(k===""||W==="")&&(ue=!1);ue&&(G.diagnostics={runnable:z,programLog:R,vertexShader:{log:k,prefix:S},fragmentShader:{log:W,prefix:v}})}r.deleteShader(y),r.deleteShader(w),g=new hs(r,_),T=cf(r,_)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,Z3)),C},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Q3++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=w,this}var yf=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xf(e),t.set(e,i)),i}},xf=class{constructor(e){this.id=yf++,this.code=e,this.usedTimes=0}};function Tf(e){return e===Ia||e===ds||e===us}function Ef(e,t,i,a,r,n){let s=new R1,o=new Mf,c=new Set,h=[],u=new Map,p=a.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,T,C,G,N,B){let $=G.fog,R=N.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?G.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=t.get(g.envMap||k,W),ue=d[g.type],Y=a.precision;g.precision!==null&&(Y=a.getMaxPrecision(g.precision),Y!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,oe=K!==void 0?K.length:0,fe=0;R.morphAttributes.position!==void 0&&(fe=1),R.morphAttributes.normal!==void 0&&(fe=2),R.morphAttributes.color!==void 0&&(fe=3);let Z,ae,le,ve;if(ue){let H=Li[ue];Z=H.vertexShader,ae=H.fragmentShader}else{Z=g.vertexShader,ae=g.fragmentShader;let H=o.getVertexShaderStage(g),re=o.getFragmentShaderStage(g);o.update(g,H,re),le=H.id,ve=re.id}let Ce=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,Be=N.isBatchedMesh===!0,ne=!!g.map,et=!!g.matcap,Ye=!!z,ke=Ye&&z.isPMREMTexture===!0,we=!!g.aoMap,Fe=!!g.lightMap,Ke=!!g.bumpMap&&g.wireframe===!1,Oe=!!g.normalMap,qe=!!g.displacementMap,Xe=!!g.emissiveMap,Je=!!g.metalnessMap,dt=!!g.roughnessMap,D=g.anisotropy>0,tt=g.clearcoat>0,Ve=g.diffuseRoughness>0,nt=g.dispersion>0,Se=g.retroreflectivity>0,Ze=g.iridescence>0,Ne=g.sheen>0,ze=g.transmission>0,_t=D&&!!g.anisotropyMap,P=tt&&!!g.clearcoatMap,l=tt&&!!g.clearcoatNormalMap,V=tt&&!!g.clearcoatRoughnessMap,de=Ve&&!!g.diffuseRoughnessMap,ie=Ze&&!!g.iridescenceMap,Ae=Ze&&!!g.iridescenceThicknessMap,ye=Ne&&!!g.sheenColorMap,U=Ne&&!!g.sheenRoughnessMap,ce=!!g.specularMap,xe=!!g.specularColorMap,I=!!g.specularIntensityMap,q=ze&&!!g.transmissionMap,he=ze&&!!g.thicknessMap,ge=!!g.gradientMap,Ee=!!g.alphaMap,Me=g.alphaTest>0,Le=!!g.alphaHash,M=!!g.extensions,O=Zi;g.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(O=e.toneMapping);let L=ke?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,te={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:ae,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:ve,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:Be,batchingColor:Be&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,outputColorSpace:Ce===null?e.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ne,matcap:et,envMap:Ye,envMapMode:Ye&&z.mapping,envMapPMREM:ke,envMapMaxLod:ke?L.length-1:null,envMapSize:ke?L[0].width:null,aoMap:we,lightMap:Fe,bumpMap:Ke,normalMap:Oe,displacementMap:qe,emissiveMap:Xe,normalMapObjectSpace:Oe&&g.normalMapType===Hh,normalMapTangentSpace:Oe&&g.normalMapType===i0,packedNormalMap:Oe&&g.normalMapType===i0&&Tf(g.normalMap.format),metalnessMap:Je,roughnessMap:dt,anisotropy:D,anisotropyMap:_t,clearcoat:tt,clearcoatMap:P,clearcoatNormalMap:l,clearcoatRoughnessMap:V,diffuseRoughness:Ve,diffuseRoughnessMap:de,dispersion:nt,retroreflection:Se,iridescence:Ze,iridescenceMap:ie,iridescenceThicknessMap:Ae,sheen:Ne,sheenColorMap:ye,sheenRoughnessMap:U,specularMap:ce,specularColorMap:xe,specularIntensityMap:I,transmission:ze,transmissionMap:q,thicknessMap:he,gradientMap:ge,opaque:g.transparent===!1&&g.blending===Yr&&g.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Me,alphaHash:Le,combine:g.combine,mapUv:ne&&m(g.map.channel),aoMapUv:we&&m(g.aoMap.channel),lightMapUv:Fe&&m(g.lightMap.channel),bumpMapUv:Ke&&m(g.bumpMap.channel),normalMapUv:Oe&&m(g.normalMap.channel),displacementMapUv:qe&&m(g.displacementMap.channel),emissiveMapUv:Xe&&m(g.emissiveMap.channel),metalnessMapUv:Je&&m(g.metalnessMap.channel),roughnessMapUv:dt&&m(g.roughnessMap.channel),anisotropyMapUv:_t&&m(g.anisotropyMap.channel),clearcoatMapUv:P&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:l&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(g.sheenRoughnessMap.channel),specularMapUv:ce&&m(g.specularMap.channel),specularColorMapUv:xe&&m(g.specularColorMap.channel),specularIntensityMapUv:I&&m(g.specularIntensityMap.channel),transmissionMapUv:q&&m(g.transmissionMap.channel),thicknessMapUv:he&&m(g.thicknessMap.channel),alphaMapUv:Ee&&m(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Oe||D),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(ne||Ee),fog:!!$,useFog:g.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&Oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:B.filter(H=>H.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:O,decodeVideoTexture:ne&&g.map.isVideoTexture===!0&&gt.getTransfer(g.map.colorSpace)===Et,decodeVideoTextureEmissive:Xe&&g.emissiveMap.isVideoTexture===!0&&gt.getTransfer(g.emissiveMap.colorSpace)===Et,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ei,flipSided:g.side===ii,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:M&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(M&&g.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function S(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)T.push(C),T.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(v(T,g),f(T,g),T.push(e.outputColorSpace)),T.push(g.customProgramCacheKey),T.join()}function v(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbes),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function f(g,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function x(g){let T=d[g.type],C;if(T){let G=Li[T];C=Pd.clone(G.uniforms)}else C=g.uniforms;return C}function b(g,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new Af(e,T,g,r),h.push(C),u.set(T,C)),C}function y(g){if(--g.usedTimes===0){let T=h.indexOf(g);h[T]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:h,dispose:E}}function bf(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function a(s){e.delete(s)}function r(s,o,c){e.get(s)[o]=c}function n(){e=new WeakMap}return{has:t,get:i,remove:a,update:r,dispose:n}}function wf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Q0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function e1(){let e=[],t=0,i=[],a=[],r=[];function n(){t=0,i.length=0,a.length=0,r.length=0}function s(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,S,v,f){let x=e[t];return x===void 0?(x={id:d.id,object:d,geometry:m,material:_,materialVariant:s(d),groupOrder:S,renderOrder:d.renderOrder,z:v,group:f},e[t]=x):(x.id=d.id,x.object=d,x.geometry=m,x.material=_,x.materialVariant=s(d),x.groupOrder=S,x.renderOrder=d.renderOrder,x.z=v,x.group=f),t++,x}function c(d,m,_,S,v,f,x){x.reversedDepth===!0&&(v=-v);let b=o(d,m,_,S,v,f);_.transmission>0?a.push(b):_.transparent===!0?r.push(b):i.push(b)}function h(d,m,_,S,v,f){let x=o(d,m,_,S,v,f);_.transmission>0?a.unshift(x):_.transparent===!0?r.unshift(x):i.unshift(x)}function u(d,m){i.length>1&&i.sort(d||wf),a.length>1&&a.sort(m||Q0),r.length>1&&r.sort(m||Q0)}function p(){for(let d=t,m=e.length;d<m;d++){let _=e[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:a,transparent:r,init:n,push:c,unshift:h,finish:p,sort:u}}function Pf(){let e=new WeakMap;function t(a,r){let n=e.get(a),s;return n===void 0?(s=new e1,e.set(a,[s])):r>=n.length?(s=new e1,n.push(s)):s=n[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Cf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new J,color:new ut};break;case"SpotLight":i={position:new J,direction:new J,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new J,color:new ut,distance:0,decay:0};break;case"HemisphereLight":i={direction:new J,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":i={color:new ut,position:new J,halfWidth:new J,halfHeight:new J};break}return e[t.id]=i,i}}}function If(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Rf=0;function Nf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Lf(e){let t=new Cf,i=If(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)a.probe.push(new J);let r=new J,n=new xt,s=new xt;function o(h){let u=0,p=0,d=0;for(let B=0;B<9;B++)a.probe[B].set(0,0,0);let m=0,_=0,S=0,v=0,f=0,x=0,b=0,y=0,w=0,E=0,g=0,T=0,C=0,G=0;h.sort(Nf);for(let B=0,$=h.length;B<$;B++){let R=h[B],k=R.color,W=R.intensity,z=R.distance,ue=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ia?ue=R.shadow.map.texture:ue=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=k.r*W,p+=k.g*W,d+=k.b*W;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)a.probe[Y].addScaledVector(R.sh.coefficients[Y],W);G++}else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,oe=i.get(R);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),a.sunShadow[_]=oe,a.sunShadowMap[_]=ue;let fe=K.getViewportCount();for(let Z=0;Z<fe;Z++)a.sunShadowMatrix[S+Z]=K.getMatrix(Z),a.sunShadowCascade[S+Z]=K._cascadeData[Z];S+=fe,_++}a.sun[m]=Y,m++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,oe=i.get(R);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,a.directionalShadow[v]=oe,a.directionalShadowMap[v]=ue,a.directionalShadowMatrix[v]=R.shadow.matrix,w++}a.directional[v]=Y,v++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(k).multiplyScalar(W),Y.distance=z,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,a.spot[x]=Y;let K=R.shadow;if(R.map&&(a.spotLightMap[T]=R.map,T++,K.updateMatrices(R),R.castShadow&&C++),a.spotLightMatrix[x]=K.matrix,R.castShadow){let oe=i.get(R);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,a.spotShadow[x]=oe,a.spotShadowMap[x]=ue,g++}x++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(k).multiplyScalar(W),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),a.rectArea[b]=Y,b++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let K=R.shadow,oe=i.get(R);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,a.pointShadow[f]=oe,a.pointShadowMap[f]=ue,a.pointShadowMatrix[f]=R.shadow.matrix,E++}a.point[f]=Y,f++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(W),Y.groundColor.copy(R.groundColor).multiplyScalar(W),a.hemi[y]=Y,y++}}b>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Re.LTC_FLOAT_1,a.rectAreaLTC2=Re.LTC_FLOAT_2):(a.rectAreaLTC1=Re.LTC_HALF_1,a.rectAreaLTC2=Re.LTC_HALF_2)),a.ambient[0]=u,a.ambient[1]=p,a.ambient[2]=d;let N=a.hash;(N.sunLength!==m||N.directionalLength!==v||N.pointLength!==f||N.spotLength!==x||N.rectAreaLength!==b||N.hemiLength!==y||N.numSunShadows!==_||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==g||N.numSpotMaps!==T||N.numLightProbes!==G)&&(a.sun.length=m,a.directional.length=v,a.spot.length=x,a.rectArea.length=b,a.point.length=f,a.hemi.length=y,a.sunShadow.length=_,a.sunShadowMap.length=_,a.sunShadowMatrix.length=S,a.sunShadowCascade.length=S,a.directionalShadow.length=w,a.directionalShadowMap.length=w,a.directionalShadowMatrix.length=w,a.pointShadow.length=E,a.pointShadowMap.length=E,a.pointShadowMatrix.length=E,a.spotShadow.length=g,a.spotShadowMap.length=g,a.spotLightMatrix.length=g+T-C,a.spotLightMap.length=T,a.numSpotLightShadowsWithMaps=C,a.numLightProbes=G,N.sunLength=m,N.directionalLength=v,N.pointLength=f,N.spotLength=x,N.rectAreaLength=b,N.hemiLength=y,N.numSunShadows=_,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=g,N.numSpotMaps=T,N.numLightProbes=G,a.version=Rf++)}function c(h,u){let p=0,d=0,m=0,_=0,S=0,v=0,f=u.matrixWorldInverse;for(let x=0,b=h.length;x<b;x++){let y=h[x];if(y.isSunLight){let w=a.sun[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),p++}else if(y.isDirectionalLight){let w=a.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(y.isSpotLight){let w=a.spot[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),_++}else if(y.isRectAreaLight){let w=a.rectArea[S];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),s.identity(),n.copy(y.matrixWorld),n.premultiply(f),s.extractRotation(n),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),S++}else if(y.isPointLight){let w=a.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let w=a.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(f),v++}}}return{setup:o,setupView:c,state:a}}function t1(e){let t=new Lf(e),i=[],a=[],r=[];function n(p){u.camera=p,i.length=0,a.length=0,r.length=0}function s(p){p.isLightProbeGrid?r.push(p):i.push(p)}function o(p){a.push(p)}function c(){t.setup(i),r.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(i,p)}let u={lightsArray:i,shadowsArray:a,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:u,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o}}function Df(e){let t=new WeakMap;function i(r,n=0){let s=t.get(r),o;return s===void 0?(o=new t1(e),t.set(r,[o])):n>=s.length?(o=new t1(e),s.push(o)):o=s[n],o}function a(){t=new WeakMap}return{get:i,dispose:a}}var Uf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Of=`uniform sampler2D shadow_pass;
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
}`,Ff=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Bf=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],i1=new xt,Jr=new J,fo=new J;function zf(e,t,i){let a=new _s,r=new mt,n=new mt,s=new Ht,o=new Nd,c=new Ld,h={},u=i.maxTextureSize,p={[Ca]:ii,[ii]:Ca,[ei]:ei},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Uf,fragmentShader:Of}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ut;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ri(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let f=this.type;this.render=function(E,g,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Sh&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let C=e.getRenderTarget(),G=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),B=e.state;B.setBlending(gr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let $=f!==this.type;$&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=E.length;R<k;R++){let W=E[R],z=W.shadow;if(z===void 0){$e("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ue=z.getFrameExtents();r.multiply(ue),n.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(n.x=Math.floor(u/ue.x),r.x=n.x*ue.x,z.mapSize.x=n.x),r.y>u&&(n.y=Math.floor(u/ue.y),r.y=n.y*ue.y,z.mapSize.y=n.y));let Y=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||$===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===jr){if(W.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Oi(r.x,r.y,{format:Ia,type:Bi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Mr(r.x,r.y,Di),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ma,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt}else W.isPointLight?(z.map=new _l(r.x),z.map.depthTexture=new G1(r.x,Fi)):(z.map=new Oi(r.x,r.y),z.map.depthTexture=new Mr(r.x,r.y,Fi)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ma,this.type===is?(z.map.depthTexture.compareFunction=Y?M1:y1,z.map.depthTexture.minFilter=ti,z.map.depthTexture.magFilter=ti):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,T);let oe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let fe=0;fe<K;fe++){let Z=z.getCamera(fe);if(W.isPointLight){let ae=z.camera,le=z.matrix,ve=W.distance||ae.far;ve!==ae.far&&(ae.far=ve,ae.updateProjectionMatrix()),Jr.setFromMatrixPosition(W.matrixWorld),ae.position.copy(Jr),fo.copy(ae.position),fo.add(Ff[fe]),ae.up.copy(Bf[fe]),ae.lookAt(fo),ae.updateMatrixWorld(),le.makeTranslation(-Jr.x,-Jr.y,-Jr.z),i1.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(i1,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,fe),e.clear();else{fe===0&&(e.setRenderTarget(z.map),e.clear());let ae=z.getViewport(fe);s.set(n.x*ae.x,n.y*ae.y,n.x*ae.z,n.y*ae.w),B.viewport(s)}a=z.getFrustum(fe),y(g,T,Z,W,oe,this.type)}z.isPointLightShadow!==!0&&this.type===jr&&x(z,T),z.needsUpdate=!1}f=this.type,v.needsUpdate=!1,e.setRenderTarget(C,G,N)};function x(E,g){let T=t.update(S);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Oi(r.x,r.y,{format:Ia,type:Bi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(g,null,T,d,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(g,null,T,m,S,null)}function b(E,g,T,C){let G=null,N=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)G=N;else if(G=T.isPointLight===!0?c:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=G.uuid,$=g.uuid,R=h[B];R===void 0&&(R={},h[B]=R);let k=R[$];k===void 0&&(k=G.clone(),R[$]=k,g.addEventListener("dispose",w)),G=k}if(G.visible=g.visible,G.wireframe=g.wireframe,C===jr?G.side=g.shadowSide!==null?g.shadowSide:g.side:G.side=g.shadowSide!==null?g.shadowSide:p[g.side],G.alphaMap=g.alphaMap,G.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,G.map=g.map,G.clipShadows=g.clipShadows,G.clippingPlanes=g.clippingPlanes,G.clipIntersection=g.clipIntersection,G.displacementMap=g.displacementMap,G.displacementScale=g.displacementScale,G.displacementBias=g.displacementBias,G.wireframeLinewidth=g.wireframeLinewidth,G.linewidth=g.linewidth,T.isPointLight===!0&&G.isMeshDistanceMaterial===!0){let B=e.properties.get(G);B.light=T}return G}function y(E,g,T,C,G,N){if(E.visible===!1)return;if(E.layers.test(G)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===jr)&&(!E.frustumCulled||E.intersectsFrustum(a))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let $=t.update(E),R=E.material;if(Array.isArray(R)){let k=$.groups;for(let W=0,z=k.length;W<z;W++){let ue=k[W],Y=R[ue.materialIndex];if(Y&&Y.visible){let K=b(E,Y,C,N);E.onBeforeShadow(e,E,g,T,$,K,ue),e.renderBufferDirect(T,null,$,K,E,ue),E.onAfterShadow(e,E,g,T,$,K,ue)}}}else if(R.visible){let k=b(E,R,C,N);E.onBeforeShadow(e,E,g,T,$,k,null),e.renderBufferDirect(T,null,$,k,E,null),E.onAfterShadow(e,E,g,T,$,k,null)}}let B=E.children;for(let $=0,R=B.length;$<R;$++)y(B[$],g,T,C,G,N)}function w(E){E.target.removeEventListener("dispose",w);for(let g in h){let T=h[g],C=E.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function kf(e,t){function i(){let I=!1,q=new Ht,he=null,ge=new Ht(0,0,0,0);return{setMask:function(Ee){he!==Ee&&!I&&(e.colorMask(Ee,Ee,Ee,Ee),he=Ee)},setLocked:function(Ee){I=Ee},setClear:function(Ee,Me,Le,M,O){O===!0&&(Ee*=M,Me*=M,Le*=M),q.set(Ee,Me,Le,M),ge.equals(q)===!1&&(e.clearColor(Ee,Me,Le,M),ge.copy(q))},reset:function(){I=!1,he=null,ge.set(-1,0,0,0)}}}function a(){let I=!1,q=!1,he=null,ge=null,Ee=null;return{setReversed:function(Me){if(q!==Me){let Le=t.get("EXT_clip_control");Me?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),q=Me;let M=Ee;Ee=null,this.setClear(M)}},getReversed:function(){return q},setTest:function(Me){Me?me(e.DEPTH_TEST):He(e.DEPTH_TEST)},setMask:function(Me){he!==Me&&!I&&(e.depthMask(Me),he=Me)},setFunc:function(Me){if(q&&(Me=Qh[Me]),ge!==Me){switch(Me){case mo:e.depthFunc(e.NEVER);break;case go:e.depthFunc(e.ALWAYS);break;case vo:e.depthFunc(e.LESS);break;case Kr:e.depthFunc(e.LEQUAL);break;case _o:e.depthFunc(e.EQUAL);break;case So:e.depthFunc(e.GEQUAL);break;case Ao:e.depthFunc(e.GREATER);break;case yo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ge=Me}},setLocked:function(Me){I=Me},setClear:function(Me){Ee!==Me&&(Ee=Me,q&&(Me=1-Me),e.clearDepth(Me))},reset:function(){I=!1,he=null,ge=null,Ee=null,q=!1}}}function r(){let I=!1,q=null,he=null,ge=null,Ee=null,Me=null,Le=null,M=null,O=null;return{setTest:function(L){I||(L?me(e.STENCIL_TEST):He(e.STENCIL_TEST))},setMask:function(L){q!==L&&!I&&(e.stencilMask(L),q=L)},setFunc:function(L,te,H){(he!==L||ge!==te||Ee!==H)&&(e.stencilFunc(L,te,H),he=L,ge=te,Ee=H)},setOp:function(L,te,H){(Me!==L||Le!==te||M!==H)&&(e.stencilOp(L,te,H),Me=L,Le=te,M=H)},setLocked:function(L){I=L},setClear:function(L){O!==L&&(e.clearStencil(L),O=L)},reset:function(){I=!1,q=null,he=null,ge=null,Ee=null,Me=null,Le=null,M=null,O=null}}}let n=new i,s=new a,o=new r,c={},h=new WeakMap,u={},p={},d={},m=new WeakMap,_=[],S=null,v=!1,f=null,x=null,b=null,y=null,w=null,E=null,g=null,T=new ut(0,0,0),C=0,G=!1,N=null,B=null,$=null,R=null,k=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ue=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=ue>=1):Y.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=ue>=2);let K=null,oe={},fe=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ae=new Ht().fromArray(fe),le=new Ht().fromArray(Z);function ve(I,q,he,ge){let Ee=new Uint8Array(4),Me=e.createTexture();e.bindTexture(I,Me),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<he;Le++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(q,0,e.RGBA,1,1,ge,0,e.RGBA,e.UNSIGNED_BYTE,Ee):e.texImage2D(q+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Me}let Ce={};Ce[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),Ce[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ce[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),me(e.DEPTH_TEST),s.setFunc(Kr),Ke(!1),Oe(Yl),me(e.CULL_FACE),we(gr);function me(I){u[I]!==!0&&(e.enable(I),u[I]=!0)}function He(I){u[I]!==!1&&(e.disable(I),u[I]=!1)}function Be(I,q){return d[I]!==q?(e.bindFramebuffer(I,q),d[I]=q,I===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=q),I===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=q),!0):!1}function ne(I,q){let he=_,ge=!1;if(I){he=m.get(q),he===void 0&&(he=[],m.set(q,he));let Ee=I.textures;if(he.length!==Ee.length||he[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,Le=Ee.length;Me<Le;Me++)he[Me]=e.COLOR_ATTACHMENT0+Me;he.length=Ee.length,ge=!0}}else he[0]!==e.BACK&&(he[0]=e.BACK,ge=!0);ge&&e.drawBuffers(he)}function et(I){return S!==I?(e.useProgram(I),S=I,!0):!1}let Ye={[dr]:e.FUNC_ADD,[yh]:e.FUNC_SUBTRACT,[Mh]:e.FUNC_REVERSE_SUBTRACT};Ye[xh]=e.MIN,Ye[Th]=e.MAX;let ke={[Eh]:e.ZERO,[bh]:e.ONE,[wh]:e.SRC_COLOR,[a1]:e.SRC_ALPHA,[Lh]:e.SRC_ALPHA_SATURATE,[Rh]:e.DST_COLOR,[Ch]:e.DST_ALPHA,[Ph]:e.ONE_MINUS_SRC_COLOR,[r1]:e.ONE_MINUS_SRC_ALPHA,[Nh]:e.ONE_MINUS_DST_COLOR,[Ih]:e.ONE_MINUS_DST_ALPHA,[Dh]:e.CONSTANT_COLOR,[Uh]:e.ONE_MINUS_CONSTANT_COLOR,[Oh]:e.CONSTANT_ALPHA,[Fh]:e.ONE_MINUS_CONSTANT_ALPHA};function we(I,q,he,ge,Ee,Me,Le,M,O,L){if(I===gr){v===!0&&(He(e.BLEND),v=!1);return}if(v===!1&&(me(e.BLEND),v=!0),I!==Ah){if(I!==f||L!==G){if((x!==dr||w!==dr)&&(e.blendEquation(e.FUNC_ADD),x=dr,w=dr),L)switch(I){case Yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFunc(e.ONE,e.ONE);break;case Kl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case $l:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Qe("WebGLState: Invalid blending: ",I);break}else switch(I){case Yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Kl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",I);break}b=null,y=null,E=null,g=null,T.set(0,0,0),C=0,f=I,G=L}return}Ee=Ee||q,Me=Me||he,Le=Le||ge,(q!==x||Ee!==w)&&(e.blendEquationSeparate(Ye[q],Ye[Ee]),x=q,w=Ee),(he!==b||ge!==y||Me!==E||Le!==g)&&(e.blendFuncSeparate(ke[he],ke[ge],ke[Me],ke[Le]),b=he,y=ge,E=Me,g=Le),(M.equals(T)===!1||O!==C)&&(e.blendColor(M.r,M.g,M.b,O),T.copy(M),C=O),f=I,G=!1}function Fe(I,q){I.side===ei?He(e.CULL_FACE):me(e.CULL_FACE);let he=I.side===ii;q&&(he=!he),Ke(he),I.blending===Yr&&I.transparent===!1?we(gr):we(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),n.setMask(I.colorWrite);let ge=I.stencilWrite;o.setTest(ge),ge&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):He(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(I){N!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),N=I)}function Oe(I){I!==vh?(me(e.CULL_FACE),I!==B&&(I===Yl?e.cullFace(e.BACK):I===_h?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):He(e.CULL_FACE),B=I}function qe(I){I!==$&&(z&&e.lineWidth(I),$=I)}function Xe(I,q,he){I?(me(e.POLYGON_OFFSET_FILL),(R!==q||k!==he)&&(R=q,k=he,s.getReversed()&&(q=-q,he=-he),e.polygonOffset(q,he))):He(e.POLYGON_OFFSET_FILL)}function Je(I){I?me(e.SCISSOR_TEST):He(e.SCISSOR_TEST)}function dt(I){I===void 0&&(I=e.TEXTURE0+W-1),K!==I&&(e.activeTexture(I),K=I)}function D(I,q,he){he===void 0&&(K===null?he=e.TEXTURE0+W-1:he=K);let ge=oe[he];ge===void 0&&(ge={type:void 0,texture:void 0},oe[he]=ge),(ge.type!==I||ge.texture!==q)&&(K!==he&&(e.activeTexture(he),K=he),e.bindTexture(I,q||Ce[I]),ge.type=I,ge.texture=q)}function tt(){let I=oe[K];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ve(){try{e.compressedTexImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function nt(){try{e.compressedTexImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Se(){try{e.texSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Ze(){try{e.texSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function Ne(){try{e.compressedTexSubImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function ze(){try{e.compressedTexSubImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function _t(){try{e.texStorage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function P(){try{e.texStorage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function l(){try{e.texImage2D(...arguments)}catch(I){Qe("WebGLState:",I)}}function V(){try{e.texImage3D(...arguments)}catch(I){Qe("WebGLState:",I)}}function de(I){return p[I]!==void 0?p[I]:e.getParameter(I)}function ie(I,q){p[I]!==q&&(e.pixelStorei(I,q),p[I]=q)}function Ae(I){ae.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),ae.copy(I))}function ye(I){le.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),le.copy(I))}function U(I,q){let he=h.get(q);he===void 0&&(he=new WeakMap,h.set(q,he));let ge=he.get(I);ge===void 0&&(ge=e.getUniformBlockIndex(q,I.name),e.uniformBlockBinding(q,ge,ge),he.set(I,ge))}function ce(I,q,he){let ge=h.get(q).get(I);c[ge]!==he&&(e.bindBufferBase(e.UNIFORM_BUFFER,ge,he),c[ge]=he)}function xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},p={},K=null,oe={},d={},c={},m=new WeakMap,_=[],S=null,v=!1,f=null,x=null,b=null,y=null,w=null,E=null,g=null,T=new ut(0,0,0),C=0,G=!1,N=null,B=null,$=null,R=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:me,disable:He,bindFramebuffer:Be,drawBuffers:ne,useProgram:et,setBlending:we,setMaterial:Fe,setFlipSided:Ke,setCullFace:Oe,setLineWidth:qe,setPolygonOffset:Xe,setScissorTest:Je,activeTexture:dt,bindTexture:D,unbindTexture:tt,compressedTexImage2D:Ve,compressedTexImage3D:nt,texImage2D:l,texImage3D:V,pixelStorei:ie,getParameter:de,updateUBOMapping:U,uniformBlockBinding:ce,texStorage2D:_t,texStorage3D:P,texSubImage2D:Se,texSubImage3D:Ze,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ze,scissor:Ae,viewport:ye,reset:xe}}function Gf(e,t,i,a,r,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,u=new WeakMap,p=new Set,d,m=new WeakMap,_=new Set,S=new FinalizationRegistry(P=>_.delete(P)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,l){return v?new OffscreenCanvas(P,l):Qr("canvas")}function x(P,l,V){let de=1,ie=_t(P);if((ie.width>V||ie.height>V)&&(de=V/Math.max(ie.width,ie.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ae=Math.floor(de*ie.width),ye=Math.floor(de*ie.height);d===void 0&&(d=f(Ae,ye));let U=l?f(Ae,ye):d;return U.width=Ae,U.height=ye,U.getContext("2d").drawImage(P,0,0,Ae,ye),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Ae+"x"+ye+")."),U}else return"data"in P&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function b(P){return P.generateMipmaps}function y(P){e.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(P,l,V,de,ie,Ae=!1){if(P!==null){if(e[P]!==void 0)return e[P];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ye;de&&(ye=t.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=l;if(l===e.RED&&(V===e.FLOAT&&(U=e.R32F),V===e.HALF_FLOAT&&(U=e.R16F),V===e.UNSIGNED_BYTE&&(U=e.R8),V===e.UNSIGNED_SHORT&&ye&&(U=ye.R16_EXT),V===e.SHORT&&ye&&(U=ye.R16_SNORM_EXT)),l===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(U=e.R8UI),V===e.UNSIGNED_SHORT&&(U=e.R16UI),V===e.UNSIGNED_INT&&(U=e.R32UI),V===e.BYTE&&(U=e.R8I),V===e.SHORT&&(U=e.R16I),V===e.INT&&(U=e.R32I)),l===e.RG&&(V===e.FLOAT&&(U=e.RG32F),V===e.HALF_FLOAT&&(U=e.RG16F),V===e.UNSIGNED_BYTE&&(U=e.RG8),V===e.UNSIGNED_SHORT&&ye&&(U=ye.RG16_EXT),V===e.SHORT&&ye&&(U=ye.RG16_SNORM_EXT)),l===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(U=e.RG8UI),V===e.UNSIGNED_SHORT&&(U=e.RG16UI),V===e.UNSIGNED_INT&&(U=e.RG32UI),V===e.BYTE&&(U=e.RG8I),V===e.SHORT&&(U=e.RG16I),V===e.INT&&(U=e.RG32I)),l===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(U=e.RGB8UI),V===e.UNSIGNED_SHORT&&(U=e.RGB16UI),V===e.UNSIGNED_INT&&(U=e.RGB32UI),V===e.BYTE&&(U=e.RGB8I),V===e.SHORT&&(U=e.RGB16I),V===e.INT&&(U=e.RGB32I)),l===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(U=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(U=e.RGBA16UI),V===e.UNSIGNED_INT&&(U=e.RGBA32UI),V===e.BYTE&&(U=e.RGBA8I),V===e.SHORT&&(U=e.RGBA16I),V===e.INT&&(U=e.RGBA32I)),l===e.RGB&&(V===e.UNSIGNED_SHORT&&ye&&(U=ye.RGB16_EXT),V===e.SHORT&&ye&&(U=ye.RGB16_SNORM_EXT),V===e.UNSIGNED_INT_5_9_9_9_REV&&(U=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(U=e.R11F_G11F_B10F)),l===e.RGBA){let ce=Ae?ms:gt.getTransfer(ie);V===e.FLOAT&&(U=e.RGBA32F),V===e.HALF_FLOAT&&(U=e.RGBA16F),V===e.UNSIGNED_BYTE&&(U=ce===Et?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT&&ye&&(U=ye.RGBA16_EXT),V===e.SHORT&&ye&&(U=ye.RGBA16_SNORM_EXT),V===e.UNSIGNED_SHORT_4_4_4_4&&(U=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(U=e.RGB5_A1)}return(U===e.R16F||U===e.R32F||U===e.RG16F||U===e.RG32F||U===e.RGBA16F||U===e.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function g(P,l){let V;return P?l===null||l===Fi||l===Ar?V=e.DEPTH24_STENCIL8:l===Di?V=e.DEPTH32F_STENCIL8:l===Zr&&(V=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):l===null||l===Fi||l===Ar?V=e.DEPTH_COMPONENT24:l===Di?V=e.DEPTH_COMPONENT32F:l===Zr&&(V=e.DEPTH_COMPONENT16),V}function T(P,l){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kt&&P.minFilter!==ti?Math.log2(Math.max(l.width,l.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?l.mipmaps.length:1}function C(P){let l=new WeakRef(P);a.get(P).__ref=l,_.add(l),S.register(P,l,l)}function G(P){let l=a.get(P).__ref;l!==void 0&&(_.delete(l),S.unregister(l))}function N(P){$(P.target)}function B(P){R(P.target)}function $(P){P.removeEventListener("dispose",N),G(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&p.delete(P)}function R(P){P.removeEventListener("dispose",B),G(P),ue(P)}function k(){for(let P of _){let l=P.deref();l!==void 0&&(l.isRenderTarget===!0?R(l):$(l))}_.clear(),p.clear()}function W(P){let l=a.get(P);if(l.__webglInit===void 0)return;let V=P.source,de=m.get(V);if(de){let ie=de[l.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(P),Object.keys(de).length===0&&m.delete(V)}a.remove(P)}function z(P){let l=a.get(P);e.deleteTexture(l.__webglTexture);let V=P.source,de=m.get(V);delete de[l.__cacheKey],s.memory.textures--}function ue(P){let l=a.get(P);l.__depthDisposeCallback&&l.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&$(V),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(l.__webglFramebuffer[ie]))for(let Ae=0;Ae<l.__webglFramebuffer[ie].length;Ae++)e.deleteFramebuffer(l.__webglFramebuffer[ie][Ae]);else e.deleteFramebuffer(l.__webglFramebuffer[ie]);l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer[ie])}else{if(Array.isArray(l.__webglFramebuffer))for(let ie=0;ie<l.__webglFramebuffer.length;ie++)e.deleteFramebuffer(l.__webglFramebuffer[ie]);else e.deleteFramebuffer(l.__webglFramebuffer);if(l.__webglDepthbuffer&&e.deleteRenderbuffer(l.__webglDepthbuffer),l.__webglMultisampledFramebuffer&&e.deleteFramebuffer(l.__webglMultisampledFramebuffer),l.__webglColorRenderbuffer)for(let ie=0;ie<l.__webglColorRenderbuffer.length;ie++)l.__webglColorRenderbuffer[ie]&&e.deleteRenderbuffer(l.__webglColorRenderbuffer[ie]);l.__webglDepthRenderbuffer&&e.deleteRenderbuffer(l.__webglDepthRenderbuffer)}let de=P.textures;for(let ie=0,Ae=de.length;ie<Ae;ie++){let ye=a.get(de[ie]);ye.__webglTexture&&(e.deleteTexture(ye.__webglTexture),s.memory.textures--),a.remove(de[ie])}a.remove(P)}let Y=0;function K(){Y=0}function oe(){return Y}function fe(P){Y=P}function Z(){let P=Y;return P>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,P}function ae(P){let l=[];return l.push(P.wrapS),l.push(P.wrapT),l.push(P.wrapR||0),l.push(P.magFilter),l.push(P.minFilter),l.push(P.anisotropy),l.push(P.internalFormat),l.push(P.format),l.push(P.type),l.push(P.generateMipmaps),l.push(P.mipmapsAutoUpdate),l.push(P.premultiplyAlpha),l.push(P.flipY),l.push(P.unpackAlignment),l.push(P.colorSpace),l.join()}function le(P,l){let V=a.get(P);if(P.isVideoTexture&&Ne(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let de=P.image;if(de===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(V,P,l);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+l)}function ve(P,l){let V=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Fe(V,P,l);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+l)}function Ce(P,l){let V=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Fe(V,P,l);return}i.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+l)}function me(P,l){let V=a.get(P);if(P.version>0&&V.__version!==P.version){Ke(V,P,l);return}i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+l)}let He={[Sr]:e.REPEAT,[$i]:e.CLAMP_TO_EDGE,[Mo]:e.MIRRORED_REPEAT},Be={[Kt]:e.NEAREST,[kh]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[ti]:e.LINEAR,[Bs]:e.LINEAR_MIPMAP_NEAREST,[pa]:e.LINEAR_MIPMAP_LINEAR},ne={[Wh]:e.NEVER,[x1]:e.ALWAYS,[Xh]:e.LESS,[y1]:e.LEQUAL,[Jh]:e.EQUAL,[M1]:e.GEQUAL,[jh]:e.GREATER,[qh]:e.NOTEQUAL};function et(P,l){if(l.type===Di&&t.has("OES_texture_float_linear")===!1&&(l.magFilter===ti||l.magFilter===Bs||l.magFilter===bn||l.magFilter===pa||l.minFilter===ti||l.minFilter===Bs||l.minFilter===bn||l.minFilter===pa)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,He[l.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,He[l.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,He[l.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,Be[l.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,Be[l.minFilter]),l.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,ne[l.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(l.magFilter===Kt||l.minFilter!==bn&&l.minFilter!==pa||l.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(l.anisotropy>1||a.get(l).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(l.anisotropy,r.getMaxAnisotropy())),a.get(l).__currentAnisotropy=l.anisotropy}}}function Ye(P,l){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,l.addEventListener("dispose",N),C(l));let de=l.source,ie=m.get(de);ie===void 0&&(ie={},m.set(de,ie));let Ae=ae(l);if(Ae!==P.__cacheKey){ie[Ae]===void 0&&(ie[Ae]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,V=!0),ie[Ae].usedTimes++;let ye=ie[P.__cacheKey];ye!==void 0&&(ie[P.__cacheKey].usedTimes--,ye.usedTimes===0&&z(l)),P.__cacheKey=Ae,P.__webglTexture=ie[Ae].texture}return V}function ke(P,l,V){return Math.floor(Math.floor(P/V)/l)}function we(P,l,V,de){let ie=P.updateRanges;if(ie.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,l.width,l.height,V,de,l.data);else{ie.sort((xe,I)=>xe.start-I.start);let Ae=0;for(let xe=1;xe<ie.length;xe++){let I=ie[Ae],q=ie[xe],he=I.start+I.count,ge=ke(q.start,l.width,4),Ee=ke(I.start,l.width,4);q.start<=he+1&&ge===Ee&&ke(q.start+q.count-1,l.width,4)===ge?I.count=Math.max(I.count,q.start+q.count-I.start):(++Ae,ie[Ae]=q)}ie.length=Ae+1;let ye=i.getParameter(e.UNPACK_ROW_LENGTH),U=i.getParameter(e.UNPACK_SKIP_PIXELS),ce=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,l.width);for(let xe=0,I=ie.length;xe<I;xe++){let q=ie[xe],he=Math.floor(q.start/4),ge=Math.ceil(q.count/4),Ee=he%l.width,Me=Math.floor(he/l.width),Le=ge;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(e.UNPACK_SKIP_ROWS,Me),i.texSubImage2D(e.TEXTURE_2D,0,Ee,Me,Le,1,V,de,l.data)}P.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ye),i.pixelStorei(e.UNPACK_SKIP_PIXELS,U),i.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function Fe(P,l,V){let de=e.TEXTURE_2D;(l.isDataArrayTexture||l.isCompressedArrayTexture)&&(de=e.TEXTURE_2D_ARRAY),l.isData3DTexture&&(de=e.TEXTURE_3D);let ie=Ye(P,l),Ae=l.source;i.bindTexture(de,P.__webglTexture,e.TEXTURE0+V);let ye=a.get(Ae);if(Ae.version!==ye.__version||ie===!0){if(i.activeTexture(e.TEXTURE0+V),!(typeof ImageBitmap<"u"&&l.image instanceof ImageBitmap)){let M=gt.getPrimaries(gt.workingColorSpace),O=l.colorSpace===ua?null:gt.getPrimaries(l.colorSpace),L=l.colorSpace===ua||M===O?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,L)}i.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment);let U=x(l.image,!1,r.maxTextureSize);U=ze(l,U);let ce=n.convert(l.format,l.colorSpace),xe=n.convert(l.type),I=E(l.internalFormat,ce,xe,l.normalized,l.colorSpace,l.isVideoTexture);et(de,l);let q,he=l.mipmaps,ge=l.isVideoTexture!==!0,Ee=ye.__version===void 0||ie===!0,Me=Ae.dataReady,Le=T(l,U);if(l.isDepthTexture)I=g(l.format===fa,l.type),Ee&&(ge?i.texStorage2D(e.TEXTURE_2D,1,I,U.width,U.height):i.texImage2D(e.TEXTURE_2D,0,I,U.width,U.height,0,ce,xe,null));else if(l.isDataTexture)if(he.length>0){ge&&Ee&&i.texStorage2D(e.TEXTURE_2D,Le,I,he[0].width,he[0].height);for(let M=0,O=he.length;M<O;M++)q=he[M],ge?Me&&i.texSubImage2D(e.TEXTURE_2D,M,0,0,q.width,q.height,ce,xe,q.data):i.texImage2D(e.TEXTURE_2D,M,I,q.width,q.height,0,ce,xe,q.data);l.generateMipmaps=!1}else ge?(Ee&&i.texStorage2D(e.TEXTURE_2D,Le,I,U.width,U.height),Me&&we(l,U,ce,xe)):i.texImage2D(e.TEXTURE_2D,0,I,U.width,U.height,0,ce,xe,U.data);else if(l.isCompressedTexture)if(l.isCompressedArrayTexture){ge&&Ee&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,I,he[0].width,he[0].height,U.depth);for(let M=0,O=he.length;M<O;M++)if(q=he[M],l.format!==Ui)if(ce!==null)if(ge){if(Me)if(l.layerUpdates.size>0){let L=D0(q.width,q.height,l.format,l.type);for(let te of l.layerUpdates){let H=q.data.subarray(te*L/q.data.BYTES_PER_ELEMENT,(te+1)*L/q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,M,0,0,te,q.width,q.height,1,ce,H)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,M,0,0,0,q.width,q.height,U.depth,ce,q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,M,I,q.width,q.height,U.depth,0,q.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Me&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,M,0,0,0,q.width,q.height,U.depth,ce,xe,q.data):i.texImage3D(e.TEXTURE_2D_ARRAY,M,I,q.width,q.height,U.depth,0,ce,xe,q.data);l.layerUpdates.size>0&&l.clearLayerUpdates()}else{ge&&Ee&&i.texStorage2D(e.TEXTURE_2D,Le,I,he[0].width,he[0].height);for(let M=0,O=he.length;M<O;M++)q=he[M],l.format!==Ui?ce!==null?ge?Me&&i.compressedTexSubImage2D(e.TEXTURE_2D,M,0,0,q.width,q.height,ce,q.data):i.compressedTexImage2D(e.TEXTURE_2D,M,I,q.width,q.height,0,q.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Me&&i.texSubImage2D(e.TEXTURE_2D,M,0,0,q.width,q.height,ce,xe,q.data):i.texImage2D(e.TEXTURE_2D,M,I,q.width,q.height,0,ce,xe,q.data)}else if(l.isDataArrayTexture)if(ge){if(Ee&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Le,I,U.width,U.height,U.depth),Me)if(l.layerUpdates.size>0){let M=D0(U.width,U.height,l.format,l.type);for(let O of l.layerUpdates){let L=U.data.subarray(O*M/U.data.BYTES_PER_ELEMENT,(O+1)*M/U.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,O,U.width,U.height,1,ce,xe,L)}l.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,ce,xe,U.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,I,U.width,U.height,U.depth,0,ce,xe,U.data);else if(l.isData3DTexture)ge?(Ee&&i.texStorage3D(e.TEXTURE_3D,Le,I,U.width,U.height,U.depth),Me&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,ce,xe,U.data)):i.texImage3D(e.TEXTURE_3D,0,I,U.width,U.height,U.depth,0,ce,xe,U.data);else if(l.isFramebufferTexture){if(Ee)if(ge)i.texStorage2D(e.TEXTURE_2D,Le,I,U.width,U.height);else{let M=U.width,O=U.height;for(let L=0;L<Le;L++)i.texImage2D(e.TEXTURE_2D,L,I,M,O,0,ce,xe,null),M>>=1,O>>=1}}else if(l.isHTMLTexture){if("texElementImage2D"in e){let M=e.canvas;if(M.hasAttribute("layoutsubtree")||M.setAttribute("layoutsubtree","true"),U.parentNode!==M){M.appendChild(U),p.add(l),M.onpaint=O=>{let L=O.changedElements;for(let te of p)L.includes(te.image)&&(te.needsUpdate=!0)},M.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,U);else{let O=e.RGBA,L=e.RGBA,te=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,O,L,te,U)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(he.length>0){if(ge&&Ee){let M=_t(he[0]);i.texStorage2D(e.TEXTURE_2D,Le,I,M.width,M.height)}for(let M=0,O=he.length;M<O;M++)q=he[M],ge?Me&&i.texSubImage2D(e.TEXTURE_2D,M,0,0,ce,xe,q):i.texImage2D(e.TEXTURE_2D,M,I,ce,xe,q);l.generateMipmaps=!1}else if(ge){if(Ee){let M=_t(U);i.texStorage2D(e.TEXTURE_2D,Le,I,M.width,M.height)}Me&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,xe,U)}else i.texImage2D(e.TEXTURE_2D,0,I,ce,xe,U);b(l)&&l.mipmapsAutoUpdate===!0&&y(de),ye.__version=Ae.version,l.onUpdate&&l.onUpdate(l)}P.__version=l.version}function Ke(P,l,V){if(l.image.length!==6)return;let de=Ye(P,l),ie=l.source;i.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+V);let Ae=a.get(ie);if(ie.version!==Ae.__version||de===!0){i.activeTexture(e.TEXTURE0+V);let ye=gt.getPrimaries(gt.workingColorSpace),U=l.colorSpace===ua?null:gt.getPrimaries(l.colorSpace),ce=l.colorSpace===ua||ye===U?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,l.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,l.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,l.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let xe=l.isCompressedTexture||l.image[0].isCompressedTexture,I=l.image[0]&&l.image[0].isDataTexture,q=[];for(let H=0;H<6;H++)!xe&&!I?q[H]=x(l.image[H],!0,r.maxCubemapSize):q[H]=I?l.image[H].image:l.image[H],q[H]=ze(l,q[H]);let he=q[0],ge=n.convert(l.format,l.colorSpace),Ee=n.convert(l.type),Me=E(l.internalFormat,ge,Ee,l.normalized,l.colorSpace),Le=l.isVideoTexture!==!0,M=Ae.__version===void 0||de===!0,O=ie.dataReady,L=T(l,he);et(e.TEXTURE_CUBE_MAP,l);let te;if(l.isDepthTexture){if(Me=g(l.format===fa,l.type),M)if(Le)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Me,he.width,he.height);else for(let H=0;H<6;H++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Me,he.width,he.height,0,ge,Ee,null)}else if(xe){Le&&M&&i.texStorage2D(e.TEXTURE_CUBE_MAP,L,Me,he.width,he.height);for(let H=0;H<6;H++){te=q[H].mipmaps;for(let re=0;re<te.length;re++){let _e=te[re];l.format!==Ui?ge!==null?Le?O&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re,0,0,_e.width,_e.height,ge,_e.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re,Me,_e.width,_e.height,0,_e.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?O&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re,0,0,_e.width,_e.height,ge,Ee,_e.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re,Me,_e.width,_e.height,0,ge,Ee,_e.data)}}}else{if(te=l.mipmaps,Le&&M){te.length>0&&L++;let H=_t(q[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,L,Me,H.width,H.height)}for(let H=0;H<6;H++)if(I){Le?O&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,q[H].width,q[H].height,ge,Ee,q[H].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Me,q[H].width,q[H].height,0,ge,Ee,q[H].data);for(let re=0;re<te.length;re++){let _e=te[re].image[H].image;Le?O&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re+1,0,0,_e.width,_e.height,ge,Ee,_e.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re+1,Me,_e.width,_e.height,0,ge,Ee,_e.data)}}else{Le?O&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,ge,Ee,q[H]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,Me,ge,Ee,q[H]);for(let re=0;re<te.length;re++){let _e=te[re];Le?O&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re+1,0,0,ge,Ee,_e.image[H]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+H,re+1,Me,ge,Ee,_e.image[H])}}}b(l)&&l.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),Ae.__version=ie.version,l.onUpdate&&l.onUpdate(l)}P.__version=l.version}function Oe(P,l,V,de,ie,Ae){let ye=n.convert(V.format,V.colorSpace),U=n.convert(V.type),ce=E(V.internalFormat,ye,U,V.normalized,V.colorSpace),xe=a.get(l),I=a.get(V);if(I.__renderTarget=l,!xe.__hasExternalTextures){let q=Math.max(1,l.width>>Ae),he=Math.max(1,l.height>>Ae);ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY?i.texImage3D(ie,Ae,ce,q,he,l.depth,0,ye,U,null):i.texImage2D(ie,Ae,ce,q,he,0,ye,U,null)}i.bindFramebuffer(e.FRAMEBUFFER,P),Ze(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,de,ie,I.__webglTexture,0,Se(l)):(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,de,ie,I.__webglTexture,Ae),i.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(P,l,V){if(e.bindRenderbuffer(e.RENDERBUFFER,P),l.depthBuffer){let de=l.depthTexture,ie=de&&de.isDepthTexture?de.type:null,Ae=g(l.stencilBuffer,ie),ye=l.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ze(l)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(l),Ae,l.width,l.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(l),Ae,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,Ae,l.width,l.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,P)}else{let de=l.textures;for(let ie=0;ie<de.length;ie++){let Ae=de[ie],ye=n.convert(Ae.format,Ae.colorSpace),U=n.convert(Ae.type),ce=E(Ae.internalFormat,ye,U,Ae.normalized,Ae.colorSpace);Ze(l)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(l),ce,l.width,l.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(l),ce,l.width,l.height):e.renderbufferStorage(e.RENDERBUFFER,ce,l.width,l.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(P,l,V){let de=l.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,P),!(l.depthTexture&&l.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=a.get(l.depthTexture);ie.__renderTarget=l;let Ae=de?l.depthTexture.image[0]:l.depthTexture.image;(!ie.__webglTexture||Ae.width!==l.width||Ae.height!==l.height)&&(Ae.width=l.width,Ae.height=l.height,l.depthTexture.needsUpdate=!0),de?me(l.depthTexture,0):le(l.depthTexture,0);let ye=ie.__webglTexture,U=Se(l),ce=de?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,xe=l.depthTexture.format===fa?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(l.depthTexture.format===ma)Ze(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ce,ye,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ce,ye,0);else if(l.depthTexture.format===fa)Ze(l)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ce,ye,0,U):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ce,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(P){let l=a.get(P),V=P.isWebGLCubeRenderTarget===!0;if(l.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(l.__depthDisposeCallback&&l.__depthDisposeCallback(),de){let ie=()=>{delete l.__boundDepthTexture,delete l.__depthDisposeCallback,de.removeEventListener("dispose",ie)};de.addEventListener("dispose",ie),l.__depthDisposeCallback=ie}l.__boundDepthTexture=de}if(P.depthTexture&&!l.__autoAllocateDepthBuffer)if(V)for(let de=0;de<6;de++)Xe(l.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?Xe(l.__webglFramebuffer[0],P,0):Xe(l.__webglFramebuffer,P,0);else if(V){l.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[de]),l.__webglDepthbuffer[de]===void 0)l.__webglDepthbuffer[de]=e.createRenderbuffer(),qe(l.__webglDepthbuffer[de],P,!1);else{let ie=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ae=l.__webglDepthbuffer[de];e.bindRenderbuffer(e.RENDERBUFFER,Ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Ae)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),l.__webglDepthbuffer===void 0)l.__webglDepthbuffer=e.createRenderbuffer(),qe(l.__webglDepthbuffer,P,!1);else{let de=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=l.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,ie)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function dt(P,l,V){let de=a.get(P);l!==void 0&&Oe(de.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Je(P)}function D(P){let l=P.texture,V=a.get(P),de=a.get(l);P.addEventListener("dispose",B),C(P);let ie=P.textures,Ae=P.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(de.__webglTexture===void 0&&(de.__webglTexture=e.createTexture()),de.__version=l.version,s.memory.textures++),Ae){V.__webglFramebuffer=[];for(let U=0;U<6;U++)if(l.mipmaps.length>0){V.__webglFramebuffer[U]=[];for(let ce=0;ce<l.mipmaps.length;ce++)V.__webglFramebuffer[U][ce]=e.createFramebuffer()}else V.__webglFramebuffer[U]=e.createFramebuffer()}else{if(l.mipmaps.length>0){V.__webglFramebuffer=[];for(let U=0;U<l.mipmaps.length;U++)V.__webglFramebuffer[U]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ye)for(let U=0,ce=ie.length;U<ce;U++){let xe=a.get(ie[U]);xe.__webglTexture===void 0&&(xe.__webglTexture=e.createTexture(),s.memory.textures++)}if(P.samples>0&&Ze(P)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let U=0;U<ie.length;U++){let ce=ie[U];V.__webglColorRenderbuffer[U]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[U]);let xe=n.convert(ce.format,ce.colorSpace),I=n.convert(ce.type),q=E(ce.internalFormat,xe,I,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),he=Se(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,he,q,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+U,e.RENDERBUFFER,V.__webglColorRenderbuffer[U])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),qe(V.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ae){i.bindTexture(e.TEXTURE_CUBE_MAP,de.__webglTexture),et(e.TEXTURE_CUBE_MAP,l);for(let U=0;U<6;U++)if(l.mipmaps.length>0)for(let ce=0;ce<l.mipmaps.length;ce++)Oe(V.__webglFramebuffer[U][ce],P,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,ce);else Oe(V.__webglFramebuffer[U],P,l,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);b(l)?y(e.TEXTURE_CUBE_MAP):l.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),i.unbindTexture()}else if(ye){for(let U=0,ce=ie.length;U<ce;U++){let xe=ie[U],I=a.get(xe),q=e.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(q=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(q,I.__webglTexture),et(q,xe),Oe(V.__webglFramebuffer,P,xe,e.COLOR_ATTACHMENT0+U,q,0),b(xe)&&y(q)}i.unbindTexture()}else{let U=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,de.__webglTexture),et(U,l),l.mipmaps.length>0)for(let ce=0;ce<l.mipmaps.length;ce++)Oe(V.__webglFramebuffer[ce],P,l,e.COLOR_ATTACHMENT0,U,ce);else Oe(V.__webglFramebuffer,P,l,e.COLOR_ATTACHMENT0,U,0);b(l)?y(U):l.mipmaps.length>0&&e.texParameteri(U,e.TEXTURE_MAX_LEVEL,l.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&Je(P)}function tt(P){let l=P.textures;for(let V=0,de=l.length;V<de;V++){let ie=l[V];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let Ae=w(P),ye=a.get(ie).__webglTexture;i.bindTexture(Ae,ye),y(Ae),i.unbindTexture()}}}let Ve=[];function nt(P){if(P.samples>0){if(Ze(P)===!1){let l=P.textures,V=P.width,de=P.height,ie=e.COLOR_BUFFER_BIT,Ae=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=a.get(P),U=l.length>1;if(U)for(let ce=0;ce<l.length;ce++)i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ce=0;ce<l.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=e.STENCIL_BUFFER_BIT)),U){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);let xe=a.get(l[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,V,de,0,0,V,de,ie,e.NEAREST),c===!0&&(Ve.length=0,Ve.push(e.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ve.push(Ae),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),U)for(let ce=0;ce<l.length;ce++){i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,ye.__webglColorRenderbuffer[ce]);let xe=a.get(l[ce]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,xe,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let l=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[l])}}}function Se(P){return Math.min(r.maxSamples,P.samples)}function Ze(P){let l=a.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&l.__useRenderToTexture!==!1}function Ne(P){let l=s.render.frame;u.get(P)!==l&&(u.set(P,l),P.update())}function ze(P,l){let V=P.colorSpace,de=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==fs&&V!==ua&&(gt.getTransfer(V)===Et?(de!==Ui||ie!==gi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),l}function _t(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=le,this.setTexture2DArray=ve,this.setTexture3D=Ce,this.setTextureCube=me,this.rebindTextures=dt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ze,this.dispose=k}function Hf(e,t){function i(a,r=ua){let n,s=gt.getTransfer(r);if(a===gi)return e.UNSIGNED_BYTE;if(a===nl)return e.UNSIGNED_SHORT_4_4_4_4;if(a===sl)return e.UNSIGNED_SHORT_5_5_5_1;if(a===g1)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===v1)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===f1)return e.BYTE;if(a===m1)return e.SHORT;if(a===Zr)return e.UNSIGNED_SHORT;if(a===rl)return e.INT;if(a===Fi)return e.UNSIGNED_INT;if(a===Di)return e.FLOAT;if(a===Bi)return e.HALF_FLOAT;if(a===_1)return e.ALPHA;if(a===S1)return e.RGB;if(a===Ui)return e.RGBA;if(a===ma)return e.DEPTH_COMPONENT;if(a===fa)return e.DEPTH_STENCIL;if(a===A1)return e.RED;if(a===ol)return e.RED_INTEGER;if(a===Ia)return e.RG;if(a===ll)return e.RG_INTEGER;if(a===cl)return e.RGBA_INTEGER;if(a===as||a===rs||a===ns||a===ss)if(s===Et)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(a===as)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===rs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===ns)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===ss)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(a===as)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===rs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===ns)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===ss)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===xo||a===To||a===Eo||a===bo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(a===xo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===To)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Eo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===bo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===wo||a===Po||a===Co||a===Io||a===Ro||a===ds||a===No)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(a===wo||a===Po)return s===Et?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(a===Co)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(a===Io)return n.COMPRESSED_R11_EAC;if(a===Ro)return n.COMPRESSED_SIGNED_R11_EAC;if(a===ds)return n.COMPRESSED_RG11_EAC;if(a===No)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===Lo||a===Do||a===Uo||a===Oo||a===Fo||a===Bo||a===zo||a===ko||a===Go||a===Ho||a===Vo||a===Wo||a===Xo||a===Jo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(a===Lo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Do)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Uo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Oo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===Fo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===Bo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===zo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===ko)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===Go)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===Ho)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===Vo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===Wo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===Xo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===Jo)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===jo||a===qo||a===Yo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(a===jo)return s===Et?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===qo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Yo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Ko||a===$o||a===us||a===Zo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(a===Ko)return n.COMPRESSED_RED_RGTC1_EXT;if(a===$o)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===us)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Zo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Ar?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:i}}var Vf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wf=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new H1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dt({vertexShader:Vf,fragmentShader:Wf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ri(new W1(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jf=class extends Ra{constructor(e,t){super();let i=this,a=null,r=1,n=null,s="local-floor",o=1,c=null,h=null,u=null,p=null,d=null,m=null,_=typeof XRWebGLBinding<"u",S=new Xf,v={},f=t.getContextAttributes(),x=null,b=null,y=[],w=[],E=new mt,g=null,T=null,C=new mi;C.viewport=new Ht;let G=new mi;G.viewport=new Ht;let N=[C,G],B=new qd,$=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ae=y[Z];return ae===void 0&&(ae=new qs,y[Z]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Z){let ae=y[Z];return ae===void 0&&(ae=new qs,y[Z]=ae),ae.getGripSpace()},this.getHand=function(Z){let ae=y[Z];return ae===void 0&&(ae=new qs,y[Z]=ae),ae.getHandSpace()};function k(Z){let ae=w.indexOf(Z.inputSource);if(ae===-1)return;let le=y[ae];le!==void 0&&(le.update(Z.inputSource,Z.frame,c||n),le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){a.removeEventListener("select",k),a.removeEventListener("selectstart",k),a.removeEventListener("selectend",k),a.removeEventListener("squeeze",k),a.removeEventListener("squeezestart",k),a.removeEventListener("squeezeend",k),a.removeEventListener("end",W),a.removeEventListener("inputsourceschange",z);for(let Z=0;Z<y.length;Z++){let ae=w[Z];ae!==null&&(w[Z]=null,y[Z].disconnect(ae))}$=null,R=null,S.reset();for(let Z in v)delete v[Z];if(e.setRenderTarget(x),d=null,p=null,u=null,a=null,b=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(E.width,E.height,!1),T!==null){let Z=T.camera;Z.fov=T.fov,Z.zoom=T.zoom,Z.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||n},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(a,t)),u},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(x=e.getRenderTarget(),a.addEventListener("select",k),a.addEventListener("selectstart",k),a.addEventListener("selectend",k),a.addEventListener("squeeze",k),a.addEventListener("squeezestart",k),a.addEventListener("squeezeend",k),a.addEventListener("end",W),a.addEventListener("inputsourceschange",z),f.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,le=null,ve=null;f.depth&&(ve=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=f.stencil?fa:ma,le=f.stencil?Ar:Fi);let Ce={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ce),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Oi(p.textureWidth,p.textureHeight,{format:Ui,type:gi,depthTexture:new Mr(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,ae),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Oi(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),c=null,n=await a.requestReferenceSpace(s),fe.setContext(a),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function z(Z){for(let ae=0;ae<Z.removed.length;ae++){let le=Z.removed[ae],ve=w.indexOf(le);ve>=0&&(w[ve]=null,y[ve].disconnect(le))}for(let ae=0;ae<Z.added.length;ae++){let le=Z.added[ae],ve=w.indexOf(le);if(ve===-1){for(let me=0;me<y.length;me++)if(me>=w.length){w.push(le),ve=me;break}else if(w[me]===null){w[me]=le,ve=me;break}if(ve===-1)break}let Ce=y[ve];Ce&&Ce.connect(le)}}function ue(Z,ae){ae===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ae.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let ae=Z.near,le=Z.far;S.texture!==null&&(S.depthNear>0&&(ae=S.depthNear),S.depthFar>0&&(le=S.depthFar)),B.near=G.near=C.near=ae,B.far=G.far=C.far=le,($!==B.near||R!==B.far)&&(a.updateRenderState({depthNear:B.near,depthFar:B.far}),$=B.near,R=B.far),B.layers.mask=Z.layers.mask|6,C.layers.mask=B.layers.mask&-5,G.layers.mask=B.layers.mask&-3;let ve=Z.parent,Ce=B.cameras;ue(B,ve);for(let me=0;me<Ce.length;me++)ue(Ce[me],ve);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&Z.isPerspectiveCamera&&(T={camera:Z,fov:Z.fov,zoom:Z.zoom}),Y(Z,B,ve)};function Y(Z,ae,le){le===null?Z.matrix.copy(ae.matrixWorld):(Z.matrix.copy(le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ae.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ae.projectionMatrix),Z.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=el*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&d===null))return o},this.setFoveation=function(Z){o=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(B)},this.getCameraTexture=function(Z){return v[Z]};let K=null;function oe(Z,ae){if(h=ae.getViewerPose(c||n),m=ae,h!==null){let le=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ve=!1;le.length!==B.cameras.length&&(B.cameras.length=0,ve=!0);for(let me=0;me<le.length;me++){let He=le[me],Be=null;if(d!==null)Be=d.getViewport(He);else{let et=u.getViewSubImage(p,He);Be=et.viewport,me===0&&(e.setRenderTargetTextures(b,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(b))}let ne=N[me];ne===void 0&&(ne=new mi,ne.layers.enable(me),ne.viewport=new Ht,N[me]=ne),ne.matrix.fromArray(He.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(He.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Be.x,Be.y,Be.width,Be.height),me===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ve===!0&&B.cameras.push(ne)}let Ce=a.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let me=u.getDepthInformation(le[0]);me&&me.isValid&&me.texture&&S.init(me,a.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let me=0;me<le.length;me++){let He=le[me].camera;if(He){let Be=v[He];Be||(Be=new H1,v[He]=Be);let ne=u.getCameraImage(He);Be.sourceTexture=ne}}}}for(let le=0;le<y.length;le++){let ve=w[le],Ce=y[le];ve!==null&&Ce!==void 0&&Ce.update(ve,ae,c||n)}K&&K(Z,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),m=null}let fe=new ec;fe.setAnimationLoop(oe),this.setAnimationLoop=function(Z){K=Z},this.dispose=function(){}}},jf=new xt,dc=new rt;dc.set(-1,0,0,0,1,0,0,0,1);function qf(e,t){function i(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function a(v,f){f.color.getRGB(v.fogColor.value,Y1(e)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,x,b,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(v,f):f.isMeshLambertMaterial?(n(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(v,f),p(v,f)):f.isMeshPhongMaterial?(n(v,f),u(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(v,f),d(v,f),f.isMeshPhysicalMaterial&&m(v,f,y)):f.isMeshMatcapMaterial?(n(v,f),_(v,f)):f.isMeshDepthMaterial?n(v,f):f.isMeshDistanceMaterial?(n(v,f),S(v,f)):f.isMeshNormalMaterial?n(v,f):f.isLineBasicMaterial?(s(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?c(v,f,x,b):f.isSpriteMaterial?h(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,i(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,i(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,i(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===ii&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,i(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===ii&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,i(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,i(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);let x=t.get(f),b=x.envMap,y=x.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(jf.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(dc),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,v.aoMapTransform))}function s(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,i(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function c(v,f,x,b){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*x,v.scale.value=b*.5,f.map&&(v.map.value=f.map,i(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,i(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,i(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,i(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function p(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,x){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function S(v,f){let x=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function Yf(e,t,i,a){let r={},n={};function s(x,b){let y=b.program;a.uniformBlockBinding(x,y,r[x.id])}function o(x,b){let y=r[x.id];y===void 0&&(_(x),y=c(x),r[x.id]=y,x.addEventListener("dispose",v));let w=b.program;a.updateUBOMapping(x,w);let E=t.render.frame;n[x.id]!==E&&(h(x),n[x.id]=E)}function c(x){let b=e.createBuffer(),y=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,y,w),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(x){let b=r[x.id],y=x.uniforms,w=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let E=0,g=y.length;E<g;E++){let T=y[E];if(Array.isArray(T))for(let C=0,G=T.length;C<G;C++)u(T[C],E,C,w);else u(T,E,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(x,b,y,w){if(d(x,b,y,w)===!0){let E=x.__offset,g=x.value;if(Array.isArray(g)){let T=0;for(let C=0;C<g.length;C++){let G=g[C],N=S(G,!0);p(G,x.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,x.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,x.__data)}}function p(x,b,y){typeof x=="number"||typeof x=="boolean"?b[y]=x:x.isMatrix3?(b[y]=x.elements[0],b[y+1]=x.elements[1],b[y+2]=x.elements[2],b[y+3]=0,b[y+4]=x.elements[3],b[y+5]=x.elements[4],b[y+6]=x.elements[5],b[y+7]=0,b[y+8]=x.elements[6],b[y+9]=x.elements[7],b[y+10]=x.elements[8],b[y+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-y),y):x.toArray(b,y)}function d(x,b,y,w){let E=x.value,g=b+"_"+y;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);let T=w[g],C=!1;for(let G=0;G<E.length;G++)m(E[G],T,G)===!0&&(C=!0);return C}return m(E,w,g)}function m(x,b,y){if(b[y]===void 0)return typeof x=="number"||typeof x=="boolean"?b[y]=x:ArrayBuffer.isView(x)?b[y]=x.slice():b[y]=x.clone(),!0;{let w=b[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return b[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){let b=x.uniforms,y=0,w=16;for(let g=0,T=b.length;g<T;g++){let C=Array.isArray(b[g])?b[g]:[b[g]];for(let G=0,N=C.length;G<N;G++){let B=C[G],$=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(b[g])||Array.isArray(B.value),k=y;for(let z=0,ue=$.length;z<ue;z++){let Y=$[z],K=S(Y,R),oe=y%w,fe=oe%K.boundary,Z=oe+fe;y+=fe,Z!==0&&w-Z<K.storage&&(y+=w-Z),z===0&&(k=y),y+=K.storage}let W=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),B.__offset=k}}let E=y%w;return E>0&&(y+=w-E),x.__size=y,x.__cache={},this}function S(x,b){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(x){let b=x.target;b.removeEventListener("dispose",v),e.deleteBuffer(r[b.id]),delete r[b.id],delete n[b.id]}function f(){for(let x in r)e.deleteBuffer(r[x]);r={},n={}}return{bind:s,update:o,dispose:f}}var Kf=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function $f(){return Ni===null&&(Ni=new xd(Kf,16,16,Ia,Bi),Ni.name="DFG_LUT",Ni.minFilter=ti,Ni.magFilter=ti,Ni.wrapS=$i,Ni.wrapT=$i,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var uc=class{constructor(e={}){let{canvas:t=$h(),context:i=null,depth:a=!0,stencil:r=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=gi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let _=d,S=new Set([cl,ll,ol]),v=new Set([gi,Fi,Zr,Ar,nl,sl]),f=new Uint32Array(4),x=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},y=null,w=null,E=[],g=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,N=null,B=null,$=null,R=null;this._outputColorSpace=Qt;let k=0,W=0,z=null,ue=-1,Y=null,K=new Ht,oe=new Ht,fe=null,Z=new ut(0),ae=0,le=t.width,ve=t.height,Ce=1,me=null,He=null,Be=new Ht(0,0,le,ve),ne=new Ht(0,0,le,ve),et=!1,Ye=new _s,ke=new Ed,we=!1,Fe=!1,Ke=new xt,Oe=new J,qe=new Ht,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function dt(){return z===null?Ce:1}let D=i;function tt(A,F){return t.getContext(A,F)}let Ve,nt,Se,Ze,Ne,ze,_t,P,l,V,de,ie,Ae,ye,U,ce,xe,I,q,he,ge,Ee,Me;try{let A={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",O,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",te,!1),D===null){let F="webgl2";if(D=tt(F,A),D===null)throw tt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(A){throw t.removeEventListener("webglcontextlost",O,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",te,!1),Qe("WebGLRenderer: "+A.message),A}function Le(){Ve=new e3(D),Ve.init(),ge=new Hf(D,Ve),nt=new Vp(D,Ve,e,ge),Se=new kf(D,Ve),nt.reversedDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),B=D.createFramebuffer(),$=D.createFramebuffer(),R=D.createFramebuffer(),Ze=new a3(D),Ne=new bf,ze=new Gf(D,Ve,Se,Ne,nt,ge,Ze),_t=new Qp(C),P=new nu(D),Ee=new Gp(D,P),l=new t3(D,P,Ze,Ee),V=new n3(D,l,P,Ee,Ze),I=new r3(D,nt,ze),U=new Wp(Ne),de=new Ef(C,_t,Ve,nt,Ee,U),ie=new qf(C,Ne),Ae=new Pf,ye=new Df(Ve),xe=new kp(C,_t,Se,V,m,o),ce=new zf(C,V,nt),Me=new Yf(D,Ze,nt,Se),q=new Hp(D,Ve,Ze),he=new i3(D,Ve,Ze),Ze.programs=de.programs,C.capabilities=nt,C.extensions=Ve,C.properties=Ne,C.renderLists=Ae,C.shadowMap=ce,C.state=Se,C.info=Ze}_!==gi&&(T=new o3(_,t.width,t.height,s,a,r));let M=new Jf(C,D);this.xr=M,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(A){A!==void 0&&(Ce=A,this.setSize(le,ve,!1))},this.getSize=function(A){return A.set(le,ve)},this.setSize=function(A,F,Q=!0){if(M.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,ve=F,t.width=Math.floor(A*Ce),t.height=Math.floor(F*Ce),Q===!0&&(t.style.width=A+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(le*Ce,ve*Ce).floor()},this.setDrawingBufferSize=function(A,F,Q){le=A,ve=F,Ce=Q,t.width=Math.floor(A*Q),t.height=Math.floor(F*Q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===gi){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(K)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,F,Q,j){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,F,Q,j),Se.viewport(K.copy(Be).multiplyScalar(dt()).round())},this.getScissor=function(A){return A.copy(ne)},this.setScissor=function(A,F,Q,j){A.isVector4?ne.set(A.x,A.y,A.z,A.w):ne.set(A,F,Q,j),Se.scissor(oe.copy(ne).multiplyScalar(dt()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(A){Se.setScissorTest(et=A)},this.setOpaqueSort=function(A){me=A},this.setTransparentSort=function(A){He=A},this.getClearColor=function(A){return A.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,Q=!0){let j=0;if(A){let X=!1;if(z!==null){let Te=z.texture.format;X=S.has(Te)}if(X){let Te=z.texture.type,Pe=v.has(Te),be=xe.getClearColor(),De=xe.getClearAlpha(),je=be.r,at=be.g,pt=be.b;Pe?(f[0]=je,f[1]=at,f[2]=pt,f[3]=De,D.clearBufferuiv(D.COLOR,0,f)):(x[0]=je,x[1]=at,x[2]=pt,x[3]=De,D.clearBufferiv(D.COLOR,0,x))}else j|=D.COLOR_BUFFER_BIT}F&&(j|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",O,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",te,!1),xe.dispose(),Ae.dispose(),ye.dispose(),ze.dispose(),Ne.dispose(),_t.dispose(),V.dispose(),l.dispose(),Ee.dispose(),Me.dispose(),de.dispose(),M.dispose(),M.removeEventListener("sessionstart",ot),M.removeEventListener("sessionend",it),Ge.stop()};function O(A){A.preventDefault(),vs("WebGLRenderer: Context Lost."),G=!0}function L(){vs("WebGLRenderer: Context Restored."),G=!1;let A=Ze.autoReset,F=ce.enabled,Q=ce.autoUpdate,j=ce.needsUpdate,X=ce.type;Le(),Ze.autoReset=A,ce.enabled=F,ce.autoUpdate=Q,ce.needsUpdate=j,ce.type=X}function te(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function H(A){let F=A.target;F.removeEventListener("dispose",H),re(F)}function re(A){_e(A),Ne.remove(A)}function _e(A){let F=Ne.get(A).programs;F!==void 0&&(F.forEach(function(Q){de.releaseProgram(Q)}),A.isShaderMaterial&&de.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Q,j,X,Te){F===null&&(F=Xe);let Pe=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=Fr(A,F,Q,j,X);Se.setMaterial(j,Pe);let De=Q.index,je=1;if(j.wireframe===!0){if(De=l.getWireframeAttribute(Q),De===void 0)return;je=2}let at=Q.drawRange,pt=Q.attributes.position,Ue=at.start*je,St=(at.start+at.count)*je;Te!==null&&(Ue=Math.max(Ue,Te.start*je),St=Math.min(St,(Te.start+Te.count)*je)),De!==null?(Ue=Math.max(Ue,0),St=Math.min(St,De.count)):pt!=null&&(Ue=Math.max(Ue,0),St=Math.min(St,pt.count));let It=St-Ue;if(It<0||It===1/0)return;Ee.setup(X,j,be,Q,De);let Tt,bt=q;if(De!==null&&(Tt=P.get(De),bt=he,bt.setIndex(Tt)),X.isMesh)j.wireframe===!0?(Se.setLineWidth(j.wireframeLinewidth*dt()),bt.setMode(D.LINES)):bt.setMode(D.TRIANGLES);else if(X.isLine){let Rt=j.linewidth;Rt===void 0&&(Rt=1),Se.setLineWidth(Rt*dt()),X.isLineSegments?bt.setMode(D.LINES):X.isLineLoop?bt.setMode(D.LINE_LOOP):bt.setMode(D.LINE_STRIP)}else X.isPoints?bt.setMode(D.POINTS):X.isSprite&&bt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Rt=X._multiDrawStarts,We=X._multiDrawCounts,qt=X._multiDrawCount,Vi=De?P.get(De).bytesPerElement:1,Wi=Ne.get(j).currentProgram.getUniforms();for(let Jt=0;Jt<qt;Jt++)Wi.setValue(D,"_gl_DrawID",Jt),bt.render(Rt[Jt]/Vi,We[Jt])}else if(X.isInstancedMesh)bt.renderInstances(Ue,It,X.count);else if(Q.isInstancedBufferGeometry){let Rt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,Rt);bt.renderInstances(Ue,It,We)}else bt.render(Ue,It)};function pe(A,F,Q,j){N!==null&&A.isNodeMaterial&&N.setObject(j,A),we===!0&&U.setState(A,Q,!1),A.transparent===!0&&A.side===ei&&A.forceSinglePass===!1?(A.side=ii,A.needsUpdate=!0,Nt(A,F,j),A.side=Ca,A.needsUpdate=!0,Nt(A,F,j),A.side=ei):Nt(A,F,j)}this.compile=function(A,F,Q=null){Q===null&&(Q=A),N!==null&&N.renderStart(A,F,Q),w=ye.get(Q),w.init(F),g.push(w),Q.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),A!==Q&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,we=U.init(this.clippingPlanes,Fe),we===!0&&U.setGlobalState(this.clippingPlanes,F),N!==null&&ce.render(w.state.shadowsArray,Q,F);let j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Te=X.material;if(Te)if(Array.isArray(Te))for(let Pe=0;Pe<Te.length;Pe++){let be=Te[Pe];pe(be,Q,F,X),j.add(be)}else pe(Te,Q,F,X),j.add(Te)}),w=g.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(A,F,Q=null){let j=this.compile(A,F,Q);return new Promise(X=>{function Te(){if(j.forEach(function(Pe){let be=Ne.get(Pe).currentProgram;(be===void 0||be.isReady())&&j.delete(Pe)}),j.size===0){X(A);return}setTimeout(Te,10)}Ve.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let se=null;function st(A){se&&se(A)}function ot(){Ge.stop()}function it(){Ge.start()}let Ge=new ec;Ge.setAnimationLoop(st),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(A){se=A,M.setAnimationLoop(A),A===null?Ge.stop():Ge.start()},M.addEventListener("sessionstart",ot),M.addEventListener("sessionend",it),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;N!==null&&N.renderStart(A,F);let Q=M.enabled===!0&&M.isPresenting===!0,j=T!==null&&(z===null||Q)&&T.begin(C,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),M.enabled===!0&&M.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(M.cameraAutoUpdate===!0&&M.updateCamera(F),F=M.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,z),w=ye.get(A,g.length),w.init(F),w.state.textureUnits=ze.getTextureUnits(),g.push(w),Ke.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ke.setFromArrayCamera(F):Ye.setFromProjectionMatrix(Ke,Pi,F.reversedDepth),Fe=this.localClippingEnabled,we=U.init(this.clippingPlanes,Fe),y=Ae.get(A,E.length),y.init(),E.push(y),this.info.render.frame++,M.enabled===!0&&M.isPresenting===!0){let Te=C.xr.getDepthSensingMesh();Te!==null&&ct(Te,F,-1/0,C.sortObjects)}ct(A,F,0,C.sortObjects),y.finish(),N!==null&&N.updateLights(w.state.lightsArray),C.sortObjects===!0&&y.sort(me,He),Je=M.enabled===!1||M.isPresenting===!1||M.hasDepthSensing()===!1,Je&&xe.addToRenderList(y,A),this.info.autoReset===!0&&this.info.reset(),we===!0&&U.beginShadows();let X=w.state.shadowsArray;if(ce.render(X,A,F),we===!0&&U.endShadows(),(j&&T.hasRenderPass())===!1){let Te=y.opaque,Pe=y.transmissive;if(w.setupLights(),F.isArrayCamera){let be=F.cameras;if(Pe.length>0)for(let De=0,je=be.length;De<je;De++){let at=be[De];zt(Te,Pe,A,at)}Je&&xe.render(A);for(let De=0,je=be.length;De<je;De++){let at=be[De];lt(y,A,at,at.viewport)}}else Pe.length>0&&zt(Te,Pe,A,F),Je&&xe.render(A),lt(y,A,F)}z!==null&&W===0&&(ze.updateMultisampleRenderTarget(z),ze.updateRenderTargetMipmap(z)),j&&T.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),Ee.resetDefaultState(),ue=-1,Y=null,g.pop(),g.length>0?(w=g[g.length-1],ze.setTextureUnits(w.state.textureUnits),we===!0&&U.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?y=E[E.length-1]:y=null,N!==null&&N.renderEnd()};function ct(A,F,Q,j){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Te=F.isArrayCamera?ke:Ye;if(!A.frustumCulled||A.intersectsFrustum(Te)){j&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ke);let Pe=V.update(A),be=A.material;be.visible&&y.push(A,Pe,be,Q,qe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Te=F.isArrayCamera?ke:Ye;if(!A.frustumCulled||A.intersectsFrustum(Te)){let Pe=V.update(A),be=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),qe.copy(Pe.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(Ke)),Array.isArray(be)){let De=Pe.groups;for(let je=0,at=De.length;je<at;je++){let pt=De[je],Ue=be[pt.materialIndex];Ue&&Ue.visible&&y.push(A,Pe,Ue,Q,qe.z,pt,F)}}else be.visible&&y.push(A,Pe,be,Q,qe.z,null,F)}}}let X=A.children;for(let Te=0,Pe=X.length;Te<Pe;Te++)ct(X[Te],F,Q,j)}function lt(A,F,Q,j){let{opaque:X,transmissive:Te,transparent:Pe}=A;w.setupLightsView(Q),we===!0&&U.setGlobalState(C.clippingPlanes,Q),j&&Se.viewport(K.copy(j)),X.length>0&&Pt(X,F,Q),Te.length>0&&Pt(Te,F,Q),Pe.length>0&&Pt(Pe,F,Q),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function zt(A,F,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let pt=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Oi(1,1,{generateMipmaps:!0,type:pt?Bi:gi,minFilter:pa,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let X=w.state.transmissionRenderTarget[j.id],Te=j.viewport||K;X.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),be=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(X),C.getClearColor(Z),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),Je&&xe.render(Q);let je=C.toneMapping;C.toneMapping=Zi;let at=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),we===!0&&U.setGlobalState(C.clippingPlanes,j),Pt(A,Q,j),ze.updateMultisampleRenderTarget(X),ze.updateRenderTargetMipmap(X),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Ue=0,St=F.length;Ue<St;Ue++){let It=F[Ue],{object:Tt,geometry:bt,material:Rt,group:We}=It;if(Rt.side===ei&&Tt.layers.test(j.layers)){let qt=Rt.side;Rt.side=ii,Rt.needsUpdate=!0,Mt(Tt,Q,j,bt,Rt,We),Rt.side=qt,Rt.needsUpdate=!0,pt=!0}}pt===!0&&(ze.updateMultisampleRenderTarget(X),ze.updateRenderTargetMipmap(X))}C.setRenderTarget(Pe,be,De),C.setClearColor(Z,ae),at!==void 0&&(j.viewport=at),C.toneMapping=je}function Pt(A,F,Q){let j=F.isScene===!0?F.overrideMaterial:null;for(let X=0,Te=A.length;X<Te;X++){let Pe=A[X],{object:be,geometry:De,group:je}=Pe,at=Pe.material;at.allowOverride===!0&&j!==null&&(at=j),be.layers.test(Q.layers)&&Mt(be,F,Q,De,at,je)}}function Mt(A,F,Q,j,X,Te){N!==null&&X.isNodeMaterial&&N.setObject(A,X),A.onBeforeRender(C,F,Q,j,X,Te),A.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(C,F,Q,j,A,Te),X.transparent===!0&&X.side===ei&&X.forceSinglePass===!1?(X.side=ii,X.needsUpdate=!0,C.renderBufferDirect(Q,F,j,X,A,Te),X.side=Ca,X.needsUpdate=!0,C.renderBufferDirect(Q,F,j,X,A,Te),X.side=ei):C.renderBufferDirect(Q,F,j,X,A,Te),A.onAfterRender(C,F,Q,j,X,Te)}function yt(A){let F=0;for(let Q of A)Q.texture!==null&&F++;return F}function Nt(A,F,Q){F.isScene!==!0&&(F=Xe);let j=Ne.get(A),X=w.state.lights,Te=w.state.shadowsArray,Pe=X.state.version,be=de.getParameters(A,X.state,Te,F,Q,w.state.lightProbeGridArray),De=de.getProgramCacheKey(be),je=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,j.fog=F.fog;let at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=_t.get(A.envMap||j.environment,at),j.envMapRotation=j.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",H),je=new Map,j.programs=je,j.programVariants=new Map);let pt=je.get(De);if(pt!==void 0){if(j.currentProgram===pt&&j.lightsStateVersion===Pe)return Wa(A,be),pt}else be.uniforms=de.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Q,be),A.onBeforeCompile(be,C),pt=de.acquireProgram(be,De),je.set(De,pt),j.uniforms=be.uniforms;let Ue=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=U.uniform),Wa(A,be),j.needsLights=xa(A),j.lightsStateVersion=Pe,j.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.sunLights.value=X.state.sun,Ue.sunLightShadows.value=X.state.sunShadow,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.sunShadowMatrix.value=X.state.sunShadowMatrix,Ue.sunShadowCascade.value=X.state.sunShadowCascade,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=yt(w.state.lightProbeGridArray),j.currentProgram=pt,j.uniformsList=null,pt}function xi(A,F,Q,j,X){let Te=Ne.get(A),Pe=Te.currentProgram.id+","+j+","+X,be=Te.programVariants.get(Pe);return be===void 0?(be=Nt(A,F,Q),Te.programVariants.set(Pe,be)):(Te.currentProgram=be,Te.uniformsList=null,Te.outputColorSpace=j,Te.toneMapping=X),be}function Va(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=hs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Wa(A,F){let Q=Ne.get(A);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Fr(A,F,Q,j,X){F.isScene!==!0&&(F=Xe),ze.resetTextureUnits();let Te=F.fog,Pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?F.environment:null,be=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:gt.workingColorSpace,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,je=_t.get(j.envMap||Pe,De),at=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pt=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!Q.morphAttributes.position,St=!!Q.morphAttributes.normal,It=!!Q.morphAttributes.color,Tt=Zi;j.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Tt=C.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Rt=bt!==void 0?bt.length:0,We=Ne.get(j),qt=w.state.lights;if(we===!0&&(Fe===!0||A!==Y)){let Ct=A===Y&&j.id===ue;U.setState(j,A,Ct)}let Vi=!1,Wi=!1;j.version===We.__version?We.needsLights&&We.lightsStateVersion!==qt.state.version||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==je||j.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==U.numPlanes||We.numIntersection!==U.numIntersection)||We.vertexAlphas!==at||We.vertexTangents!==pt||We.morphTargets!==Ue||We.morphNormals!==St||We.morphColors!==It||We.morphTargetsCount!==Rt||We.numLightProbeGrids!==yt(w.state.lightProbeGridArray)?Vi=!0:(We.outputColorSpace!==be||We.toneMapping!==Tt)&&(Wi=!0):(Vi=!0,We.__version=j.version);let Jt=We.currentProgram;(Vi===!0||Wi===!0)&&(Jt=Wi===!0?xi(j,F,X,be,Tt):Nt(j,F,X),N&&j.isNodeMaterial&&N.onUpdateProgram(j,Jt,We));let Ja=!1,na=!1,Ta=!1,At=Jt.getUniforms(),Yt=We.uniforms;if(Se.useProgram(Jt.program)&&(Ja=!0,na=!0,Ta=!0),j.id!==ue&&(ue=j.id,na=!0),Ja||Y!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(D,"projectionMatrix",A.projectionMatrix),At.setValue(D,"viewMatrix",A.matrixWorldInverse);let Ct=At.map.cameraPosition;Ct!==void 0&&Ct.setValue(D,Oe.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&At.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&At.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,na=!0,Ta=!0)}if(We.needsLights&&(qt.state.sunShadowMap.length>0&&At.setValue(D,"sunShadowMap",qt.state.sunShadowMap,ze),qt.state.directionalShadowMap.length>0&&At.setValue(D,"directionalShadowMap",qt.state.directionalShadowMap,ze),qt.state.spotShadowMap.length>0&&At.setValue(D,"spotShadowMap",qt.state.spotShadowMap,ze),qt.state.pointShadowMap.length>0&&At.setValue(D,"pointShadowMap",qt.state.pointShadowMap,ze)),X.isSkinnedMesh){At.setOptional(D,X,"bindMatrix"),At.setOptional(D,X,"bindMatrixInverse");let Ct=X.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),At.setValue(D,"boneTexture",Ct.boneTexture,ze))}X.isBatchedMesh&&(At.setOptional(D,X,"batchingTexture"),At.setValue(D,"batchingTexture",X._matricesTexture,ze),At.setOptional(D,X,"batchingIdTexture"),At.setValue(D,"batchingIdTexture",X._indirectTexture,ze),At.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&At.setValue(D,"batchingColorTexture",X._colorsTexture,ze));let Ti=Q.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&I.update(X,Q,Jt),(na||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,At.setValue(D,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&F.environment!==null&&(Yt.envMapIntensity.value=F.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=$f()),na){if(At.setValue(D,"toneMappingExposure",C.toneMappingExposure),We.needsLights&&Ma(Yt,Ta),Te&&j.fog===!0&&ie.refreshFogUniforms(Yt,Te),ie.refreshMaterialUniforms(Yt,j,Ce,ve,w.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){let Ct=b,ni=0;for(let Xi of w.state.lightProbeGridArray)Xi.texture!==null&&(Ct.textures[ni]=Xi.texture,Ct.min[ni]=Xi.boundingBox.min,Ct.max[ni]=Xi.boundingBox.max,Ct.resolution[ni]=Xi.resolution,ni++);for(let Xi in Ct)Ct[Xi].length=ni;Yt.probesSH.value=Ct.textures,Yt.probesMin.value=Ct.min,Yt.probesMax.value=Ct.max,Yt.probesResolution.value=Ct.resolution}hs.upload(D,Va(We),Yt,ze)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(hs.upload(D,Va(We),Yt,ze),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&At.setValue(D,"center",X.center),At.setValue(D,"modelViewMatrix",X.modelViewMatrix),At.setValue(D,"normalMatrix",X.normalMatrix),At.setValue(D,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){let Ct=j.uniformsGroups;for(let ni=0,Xi=Ct.length;ni<Xi;ni++){let ql=Ct[ni];Me.update(ql,Jt),Me.bind(ql,Jt)}}return Jt}function Ma(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function xa(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,F,Q){let j=Ne.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ne.get(A.texture).__webglTexture=F,Ne.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let Q=Ne.get(A);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Q=0){z=A,k=F,W=Q;let j=null,X=!1,Te=!1;if(A){let Pe=Ne.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(D.FRAMEBUFFER,Pe.__webglFramebuffer),K.copy(A.viewport),oe.copy(A.scissor),fe=A.scissorTest,Se.viewport(K),Se.scissor(oe),Se.setScissorTest(fe),ue=-1;return}else if(Pe.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(Pe.__hasExternalTextures)ze.rebindTextures(A,Ne.get(A.texture).__webglTexture,Ne.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(Pe.__boundDepthTexture!==je){if(je!==null&&Ne.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}let be=A.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Te=!0);let De=Ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[F])?j=De[F][Q]:j=De[F],X=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?j=Ne.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?j=De[Q]:j=De,K.copy(A.viewport),oe.copy(A.scissor),fe=A.scissorTest}else K.copy(Be).multiplyScalar(Ce).floor(),oe.copy(ne).multiplyScalar(Ce).floor(),fe=et;if(Q!==0&&(j=B),Se.bindFramebuffer(D.FRAMEBUFFER,j)&&Se.drawBuffers(A,j),Se.viewport(K),Se.scissor(oe),Se.setScissorTest(fe),X){let Pe=Ne.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,Q)}else if(Te){let Pe=F;for(let be=0;be<A.textures.length;be++){let De=Ne.get(A.textures[be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+be,De.__webglTexture,Q,Pe)}}else if(A!==null&&Q!==0){let Pe=Ne.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pe.__webglTexture,Q)}ue=-1};function Xa(A){let F=Ne.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=nt.textureFormatReadable(A.format),F.__typeReadable=nt.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,Q,j,X,Te,Pe,be=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe],Array.isArray(De)&&(De=De[0])),De){Se.bindFramebuffer(D.FRAMEBUFFER,De);try{let je=A.textures[be],at=je.format,pt=je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be);let Ue=Xa(je);if(Ue.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-j&&Q>=0&&Q<=A.height-X&&D.readPixels(F,Q,j,X,ge.convert(at),ge.convert(pt),Te)}finally{let je=z!==null?Ne.get(z).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,F,Q,j,X,Te,Pe,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pe!==void 0&&(De=De[Pe],Array.isArray(De)&&(De=De[0])),De)if(F>=0&&F<=A.width-j&&Q>=0&&Q<=A.height-X){Se.bindFramebuffer(D.FRAMEBUFFER,De);let je=A.textures[be],at=je.format,pt=je.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+be);let Ue=Xa(je);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.bufferData(D.PIXEL_PACK_BUFFER,Te.byteLength,D.STREAM_READ),D.readPixels(F,Q,j,X,ge.convert(at),ge.convert(pt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let It=z!==null?Ne.get(z).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,It);let Tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zh(D,Tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,St),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Te),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(St),D.deleteSync(Tt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,Q=0){let j=Math.pow(2,-Q),X=Math.floor(A.image.width*j),Te=Math.floor(A.image.height*j),Pe=F!==null?F.x:0,be=F!==null?F.y:0;ze.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,Q,0,0,Pe,be,X,Te),Se.unbindTexture()},this.copyTextureToTexture=function(A,F,Q=null,j=null,X=0,Te=0){let Pe,be,De,je,at,pt,Ue,St,It,Tt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(Q!==null)Pe=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,De=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,at=Q.min.y,pt=Q.isBox3?Q.min.z:0;else{let At=Math.pow(2,-X);Pe=Math.floor(Tt.width*At),be=Math.floor(Tt.height*At),A.isDataArrayTexture?De=Tt.depth:A.isData3DTexture?De=Math.floor(Tt.depth*At):De=1,je=0,at=0,pt=0}j!==null?(Ue=j.x,St=j.y,It=j.z):(Ue=0,St=0,It=0);let bt=ge.convert(F.format),Rt=ge.convert(F.type),We;F.isData3DTexture?(ze.setTexture3D(F,0),We=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ze.setTexture2DArray(F,0),We=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(F,0),We=D.TEXTURE_2D),Se.activeTexture(D.TEXTURE0),Se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),Se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Se.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let qt=Se.getParameter(D.UNPACK_ROW_LENGTH),Vi=Se.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=Se.getParameter(D.UNPACK_SKIP_PIXELS),Jt=Se.getParameter(D.UNPACK_SKIP_ROWS),Ja=Se.getParameter(D.UNPACK_SKIP_IMAGES);Se.pixelStorei(D.UNPACK_ROW_LENGTH,Tt.width),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tt.height),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,je),Se.pixelStorei(D.UNPACK_SKIP_ROWS,at),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,pt);let na=A.isDataArrayTexture||A.isData3DTexture,Ta=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let At=Ne.get(A),Yt=Ne.get(F),Ti=Ne.get(At.__renderTarget),Ct=Ne.get(Yt.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Ti.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ni=0;ni<De;ni++)na&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.get(A).__webglTexture,X,pt+ni),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,Te,It+ni)),D.blitFramebuffer(je,at,je+Pe,at+be,Ue,St,Ue+Pe,St+be,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ne.has(A)){let At=Ne.get(A),Yt=Ne.get(F);Se.bindFramebuffer(D.READ_FRAMEBUFFER,$),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,R);for(let Ti=0;Ti<De;Ti++)na?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,X,pt+Ti):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,X),Ta?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Yt.__webglTexture,Te,It+Ti):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Yt.__webglTexture,Te),X!==0?D.blitFramebuffer(je,at,je+Pe,at+be,Ue,St,Ue+Pe,St+be,D.COLOR_BUFFER_BIT,D.NEAREST):Ta?D.copyTexSubImage3D(We,Te,Ue,St,It+Ti,je,at,Pe,be):D.copyTexSubImage2D(We,Te,Ue,St,je,at,Pe,be);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ta?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(We,Te,Ue,St,It,Pe,be,De,bt,Rt,Tt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(We,Te,Ue,St,It,Pe,be,De,bt,Tt.data):D.texSubImage3D(We,Te,Ue,St,It,Pe,be,De,bt,Rt,Tt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Te,Ue,St,Pe,be,bt,Rt,Tt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Te,Ue,St,Tt.width,Tt.height,bt,Tt.data):D.texSubImage2D(D.TEXTURE_2D,Te,Ue,St,Pe,be,bt,Rt,Tt);Se.pixelStorei(D.UNPACK_ROW_LENGTH,qt),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Vi),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),Se.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,Ja),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(We),Se.unbindTexture()},this.initRenderTarget=function(A){Ne.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){k=0,W=0,z=null,Se.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var pc=[{id:"inner",name:"Inner solar system",au:1.72,tint:"#f4c98f",line:"The Sun, four rocky planets and the asteroids that wander between them."},{id:"belt",name:"Asteroid belt",au:3.5,tint:"#d9c9b4",line:"The faint dots are real asteroids, drawn far larger than they are. The belt is almost empty."},{id:"outer",name:"Outer solar system",au:31,tint:"#e9d8c4",line:"Four giant planets with their rings and moons."},{id:"kuiper",name:"Kuiper Belt and comets",au:56,tint:"#bcd3ee",line:"Icy worlds past Neptune."}],Zf={spin:.05},ea=[{zone:"inner",id:"sun",name:"Sun",r:695700,axis:"Sun",tint:"#ffd37a",line:"It holds almost all the mass in the solar system."},{zone:"inner",id:"mercury",name:"Mercury",r:2439.7,map:"mercury",axis:"Mercury",haze:"#b9b2aa",hazy:.05,tint:"#cfc6bb",line:"The smallest planet, and the fastest round the Sun."},{zone:"inner",id:"venus",name:"Venus",r:6051.8,map:"venus",axis:"Venus",haze:"#fff0c8",hazy:.6,spin:.02,tint:"#f3dca2",line:"Its thick clouds make it the hottest planet.",under:{map:"venus-radar",ask:"See the ground under the clouds",back:"Back to the clouds",line:"NASA's Magellan spacecraft mapped this ground by radar. Bright means rough, and the colour is added."}},{zone:"inner",id:"earth",name:"Earth",r:6378.1,flat:.0034,map:"earth",axis:"Earth",haze:"#7fb8ff",hazy:.75,tint:"#a9cff5",line:"The only place where we know that life exists."},{zone:"inner",id:"moon",name:"Moon",of:"earth",r:1737.4,map:"moon",axis:"Moon",haze:"#d8d8d8",hazy:.02,tint:"#d9d6cf",line:"The same side of it always faces Earth."},{zone:"inner",id:"mars",name:"Mars",r:3396.2,flat:.0059,map:"mars",axis:"Mars",haze:"#ffc9a0",hazy:.35,tint:"#f2ac86",line:"Rivers ran here billions of years ago."},{zone:"inner",id:"phobos",name:"Phobos and Deimos",short:"Phobos",of:"mars",r:11.08,shape:[13,9.1,11.4],map:"phobos",tint:"#cbbfb4",line:"Two small, dark moons. This one, Phobos, is slowly falling towards Mars."},{zone:"inner",id:"bennu",name:"Bennu",r:.245,mesh:"bennu",tint:"#bfc3c6",line:"A pile of rubble about 500 metres wide. A piece of it is now on Earth."},{zone:"belt",id:"vesta",name:"Vesta",r:262,mesh:"vesta",span:290,tint:"#d6d0c6",line:"The brightest asteroid seen from Earth."},{zone:"belt",id:"ceres",name:"Ceres",r:469.7,map:"ceres",tint:"#c9c6c2",line:"The largest thing in the belt, with bright patches of salt."},{zone:"belt",id:"psyche",name:"Psyche",r:111,shape:[139,85.5,116],bands:[[0,"#8d8379"],[.5,"#a0958a"],[1,"#857b71"]],tint:"#cdb9a4",line:"It may be rich in metal. A NASA spacecraft should reach it in 2029, so there are no close photos yet. The shape and colour here are a guess."},{zone:"outer",id:"jupiter",name:"Jupiter",r:71492,flat:.0649,map:"jupiter",axis:"Jupiter",haze:"#e9c9a0",...Zf,tint:"#f0c9a0",line:"The largest planet, wrapped in bands of cloud."},{zone:"outer",id:"io",name:"Io",of:"jupiter",r:1821.6,map:"io",haze:"#fff3b0",tint:"#f3e07a",line:"The most volcanic world we know."},{zone:"outer",id:"europa",name:"Europa",of:"jupiter",r:1560.8,map:"europa",haze:"#dfe9f5",tint:"#e6ddd0",line:"A shell of ice that probably hides an ocean."},{zone:"outer",id:"ganymede",name:"Ganymede",of:"jupiter",r:2631.2,map:"ganymede",haze:"#d8d2c8",tint:"#cdbfae",line:"The largest moon in the solar system."},{zone:"outer",id:"saturn",name:"Saturn",r:60268,map:"saturn",flat:.098,axis:"Saturn",haze:"#f0dcae",spin:.045,rings:[73850,137430],tint:"#f2d798",line:"Its main rings are almost all ice.",bands:[[.0208,"#9e9993"],[.0625,"#a29d97"],[.104,"#a7a29c"],[.146,"#bfb1a1"],[.188,"#cebca2"],[.229,"#d8c1a0"],[.271,"#dfc39b"],[.312,"#ddc093"],[.354,"#dfc18b"],[.396,"#e8c68d"],[.438,"#f8d094"],[.479,"#fdd597"],[.521,"#fdd18f"],[.562,"#ffd894"],[.604,"#edbe8a"],[.646,"#e2b68a"],[.688,"#dbb68e"],[.729,"#daba95"],[.771,"#d5ba99"],[.812,"#ccb79c"],[.854,"#bdab92"],[.896,"#afa083"],[.938,"#aa9c80"],[.979,"#a5977c"]]},{zone:"outer",id:"titan",name:"Titan",of:"saturn",r:2574.7,haze:"#ffb35c",hazy:.85,tint:"#ffbd66",line:"The only moon with a thick atmosphere.",under:{map:"titan-ground",ask:"See the ground under the haze",back:"Back to the haze",line:"NASA's Cassini spacecraft saw this ground in infrared light. The dark areas near the middle are seas of sand, and the colour is added."},bands:[[0,"#b97a2e"],[.25,"#d6933a"],[.5,"#e2a24a"],[.75,"#d08c36"],[1,"#a96d2a"]]},{zone:"outer",id:"enceladus",name:"Enceladus",of:"saturn",r:252.1,map:"enceladus",haze:"#e4f6ff",tint:"#dcebf2",line:"It sprays ice into space from cracks in the south."},{zone:"outer",id:"uranus",name:"Uranus",r:25559,flat:.0229,axis:"Uranus",haze:"#d9fbff",hazy:.25,spin:.03,thin:[[51149,300,"#9aa7ad",.55]],tint:"#a9e4e6",line:"A planet that lies on its side.",bands:[[0,"#d3f1f0"],[.2,"#bfe6e8"],[.5,"#a5d8de"],[.8,"#93cbd4"],[1,"#86c0cb"]]},{zone:"outer",id:"neptune",name:"Neptune",r:24764,flat:.0171,axis:"Neptune",haze:"#a9ceff",spin:.035,thin:[[62932,260,"#8fa3c9",.28],[53200,200,"#8fa3c9",.16]],tint:"#a3c1ff",line:"The farthest planet from the Sun.",bands:[[0,"#4c78cf"],[.18,"#5d8ee0"],[.34,"#4b7ad6"],[.5,"#6699ea"],[.62,"#4a78d2"],[.72,"#3f6cc6"],[.85,"#5887dc"],[1,"#456fc4"]]},{zone:"kuiper",id:"pluto",name:"Pluto",r:1188.3,map:"pluto",axis:"Pluto",haze:"#a9c8ff",hazy:.3,tint:"#e7cdb4",line:"A dwarf planet with a heart-shaped plain of nitrogen ice."},{zone:"kuiper",id:"charon",name:"Charon",of:"pluto",r:606,map:"charon",haze:"#cfc6c0",tint:"#d4c8c0",line:"Half as wide as Pluto. The two circle each other."},{zone:"kuiper",id:"arrokoth",name:"Arrokoth",r:9,mesh:"arrokoth",span:19.5,warm:"#ffb795",face:1,tint:"#e2a488",line:"Two icy lumps that touched gently and stuck. The most distant world ever visited."},{zone:"kuiper",id:"eris",name:"Eris",r:1163,bands:[[0,"#d9d9da"],[.5,"#e8e6e2"],[1,"#d4d4d6"]],hazy:.05,haze:"#ffffff",tint:"#dfe3e8",line:"A dwarf planet almost as wide as Pluto. No spacecraft has been there, so its surface here is plain."},{zone:"kuiper",id:"halley",name:"Halley",comet:1,visit:"1986-02-09",r:5.5,shape:[7.6,4,4.1],bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.55,tint:"#c4e2dc",line:"It comes back about every 76 years. The next visit is in 2061."},{zone:"kuiper",id:"halebopp",name:"Hale-Bopp",comet:1,visit:"1997-04-01",r:30,bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.95,tint:"#bcd8f2",line:"People could see it without a telescope for about 18 months."},{zone:"kuiper",id:"neowise",name:"Comet NEOWISE",comet:1,visit:"2020-07-12",r:2.5,bands:[[0,"#4b443e"],[.5,"#5d544c"],[1,"#463f3a"]],tail:.3,tint:"#f1d2a8",line:"The bright comet of July 2020."}];var Al=[{id:"galaxy",deep:1,name:"Milky Way",tint:"#d5c6ef",line:"Distances are now in light-years. One is about 63,000 times as far as the Sun is from Earth. The glow marks our galaxy."},{id:"deep",deep:1,name:"Deep universe",tint:"#c3d0f4",line:"Our whole galaxy is now one small glow. These are other galaxies, millions of light-years away and more."}],Er=[{zone:"galaxy",id:"orion",name:"Orion Nebula",short:"Orion",ra:[5,35,9.73],dec:[-5,24,50.32],ly:1400,wide:12,ratio:1,tint:"#f3bfa0",line:"The nearest large place where new stars are forming."},{zone:"galaxy",id:"carina",name:"Carina Nebula",short:"Carina",ra:[10,44,5.06],dec:[-59,29,42.82],ly:7500,wide:10.5,ratio:1,tint:"#b9d2d6",line:"Young, hot stars are carving this cloud into peaks."},{zone:"galaxy",id:"eagle",name:"Eagle Nebula",short:"Eagle",ra:[18,18,55.18],dec:[-13,51,6.26],ly:6500,wide:8,ratio:.58,tint:"#e9b98f",line:"Home of the Pillars of Creation, where stars are still being born."},{zone:"galaxy",id:"crab",name:"Crab Nebula",short:"Crab",ra:[5,34,32.56],dec:[22,0,58.8],ly:6500,wide:11,ratio:1,tint:"#bfd9c6",line:"What is left of a star that people saw explode in 1054."},{zone:"galaxy",id:"centre",name:"Milky Way centre",short:"Centre",ra:[17,45,40],dec:[-29,0,28],ly:26e3,wide:890,ratio:1.39,tint:"#f7b27e",line:"A black hole about four million times as heavy as the Sun sits here, behind thick dust."},{zone:"deep",id:"andromeda",name:"Andromeda Galaxy",short:"Andromeda",ra:[0,42,44.3],dec:[41,16,9],ly:25e5,wide:13e4,ratio:1,tint:"#b4cdf5",line:"The nearest large galaxy to ours. The light in these photos left it 2.5 million years ago."},{zone:"deep",id:"m83",name:"M83",ra:[13,37,.37],dec:[-29,51,47.48],ly:15e6,wide:5e4,ratio:1,tint:"#e6c3d2",line:"A spiral galaxy that we see almost face on."},{zone:"deep",id:"field",name:"Webb's First Deep Field",short:"Deep field",ra:[7,23,19.5],dec:[-73,27,15.6],ly:424e7,wide:3e6,ratio:.98,tint:"#dccfae",line:"Thousands of galaxies in a patch of sky that a grain of sand would cover at arm's length."}],ki=Math.PI/180,fc=e=>(e[0]<0?-1:1)*(Math.abs(e[0])+e[1]/60+e[2]/3600),Qf=94607304725808e-1,_i=(e,t,i)=>{let a=Math.min(1,Math.max(0,(i-e)/(t-e)));return a*a*(3-2*a)};function mc(e,t,i,a){let r=Qf*a,n=()=>new J,s=x=>{let b=fc(x.ra)*15*ki,y=fc(x.dec)*ki;return i(Math.cos(y)*Math.cos(b),Math.cos(y)*Math.sin(b),Math.sin(y)).normalize()},o={},c=new Ut().setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));c.setIndex(new Lt(new Uint16Array([0,1,2,0,2,3]),1));for(let x of Er){let b=s(x),y=o[x.id]={...x,dir:b,pos:b.clone().multiplyScalar(x.ly*r),half:[x.wide*r/2,x.wide*r/2/x.ratio],px:1,shown:0};y.R=Math.max(...y.half);let w=y.u={map:{value:null},fade:{value:0}},E=y.mesh=new ri(c,new Dt({uniforms:w,transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 q; uniform sampler2D map; uniform float fade; void main(){ vec2 a=abs(q); float d=pow(pow(a.x,2.6)+pow(a.y,2.6),1./2.6); float k=1.-smoothstep(.5,1.,d); if(k<=0.) discard; gl_FragColor=vec4(texture2D(map,q*.5+.5).rgb,k*fade);
 #include <colorspace_fragment>
}`}));E.frustumCulled=!1,E.visible=!1,E.renderOrder=2,e.add(E)}let h=!1,u=()=>{if(!h){h=!0;for(let x of Er)o[x.id].u.map.value=t("deep/"+x.id)}},p=i(Math.cos(27.12825*ki)*Math.cos(192.85948*ki),Math.cos(27.12825*ki)*Math.sin(192.85948*ki),Math.sin(27.12825*ki)).normalize(),d=o.centre.dir.clone().addScaledVector(p,-o.centre.dir.dot(p)).normalize(),m=n().crossVectors(d,p).normalize(),_=new ri(c,new Dt({transparent:!0,depthTest:!1,depthWrite:!1,side:ei,blending:di,uniforms:{fade:{value:0}},vertexShader:"varying vec2 q; void main(){ q=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 q; uniform float fade; void main(){ float r=length(q); if(r>1.) discard; float k=(.34*exp(-r*2.6)+.5*exp(-r*r*46.))*smoothstep(1.,.55,r); vec3 c=mix(vec3(.62,.68,1.),vec3(1.,.8,.58),exp(-r*4.)); gl_FragColor=vec4(c*k*fade,1.); }"}));_.quaternion.setFromRotationMatrix(new xt().makeBasis(m,d,p)),_.frustumCulled=!1,_.renderOrder=-4,e.add(_);let S=Object.fromEntries(Al.map(x=>{let b=Er.filter(E=>E.zone===x.id),y=new Float32Array(b.length*6);b.forEach((E,g)=>o[E.id].pos.toArray(y,g*6+3));let w=new Ts(new Ut().setAttribute("position",new Lt(y,3)),new pl({color:"#b9b0e0",transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,blending:di}));return w.frustumCulled=!1,w.renderOrder=-1,e.add(w),[x.id,w]})),v=[{key:"g1",name:"You are here",tag:1,go:"map",on:"galaxy",pos:n()},{key:"g2",name:"Milky Way",tag:1,go:"galaxy",on:"deep",pos:o.centre.pos.clone()}],f=n();return{items:o,LY:r,north:p,centre:d,right:m,marks:v,wake:u,draw(x,b,y,w,E,g,T){let C=y/r,G=_i(2500,9e3,C)*(1-_i(15e4,9e5,C)),N=_i(6e5,4e6,C);for(let k of Er){let W=o[k.id],z=W.mesh;f.copy(W.pos).sub(b);let ue=x.position.distanceTo(f),Y=ue*T*2/g,K=k.zone==="deep"?27:19,oe=W.half[1]/Y,fe=W.half[0]/Y,Z=Math.max(oe,fe),ae=Math.max(k.zone==="galaxy"?G:N,_i(K*.5,K*1.5,Z)*_i(1,6,C));if(k.zone==="deep"&&C<1e5&&(ae=0),w===k.id&&(ae=Math.max(ae,k.zone==="deep"?_i(1e4,1e5,C):1-_i(15e4,9e5,C),E?0:1)),W.u.map.value||(ae=0),W.shown=E?W.shown+(ae-W.shown)*.14:ae,z.visible=W.shown>.01,W.px=Math.max(K,Z),!z.visible)continue;let le=Math.max(1,K/Z);z.position.copy(f),z.quaternion.copy(x.quaternion),z.scale.set(W.half[0]*le,W.half[1]*le,1),W.u.fade.value=W.shown}f.copy(o.centre.pos).sub(b);let B=52e3*r,$=B/x.position.distanceTo(f)/T*g/2,R=Math.max(1,34/$);_.position.copy(f),_.scale.set(B*R,B*R,1),_.material.uniforms.fade.value=_i(1500,15e3,C)*(1+1.3*_i(15e4,2e6,C)),_.visible=_.material.uniforms.fade.value>.01;for(let[k,W]of Object.entries(S))W.material.opacity=(k==="galaxy"?G:N)*.16,W.visible=W.material.opacity>.01,W.position.copy(b).negate();for(let k of v)k.show=!E&&w===k.on;return{sun:1-_i(6e4,4e5,C),sky:1-_i(.1,.6,C/(b.length()/r+3)),belt:1-_i(300,3e3,C*63241)}},goal(x,b,y,w,E){let g=b-w.left,T=y-w.bottom-56,C=(B,$)=>B*y/2/E/$;if(x==="galaxy"){let B=48*ki;return{up:p.clone(),focus:d.clone().multiplyScalar(7400*r).addScaledVector(m,1500*r),dir:d.clone().multiplyScalar(-Math.cos(B)).addScaledVector(p,Math.sin(B)).normalize(),dist:Math.max(C(17500*Math.sin(B)*r,T*.35),C(9e3*r,g*.4))}}if(x==="deep"){let B=o.field.dir,$=o.m83.pos,R=$.clone().addScaledVector(B,-$.dot(B)).normalize(),k=n().crossVectors(B,R).normalize(),W=B.clone().addScaledVector(k,-Math.tan(Math.min(5,4.2*g/390)*ki)).addScaledVector(R,-Math.tan(1.5*ki)).normalize();return{up:R,focus:$.clone().multiplyScalar(.36),dir:W.negate(),dist:C($.length()*.56,T*.36)}}let G=o[x];return{up:i(0,0,1),focus:G.pos.clone(),dir:G.dir.clone().negate(),dist:Math.max(C(G.half[0],g*.56),C(G.half[1],T*.54))}}}}var Ua={ceres:[[-18476.5,.0795512,2.5463113,10.5949,81.3848,69.8769,-18542.904],[-17776.5,.0787071,2.549067,10.5926,81.3678,69.893,-18543.448],[-17076.5,.0758787,2.5577065,10.6078,81.1964,70.975,-16856.27],[-16376.5,.075848,2.5579634,10.6076,81.1983,71.4631,-16854.277],[-15676.5,.0759103,2.5576708,10.6066,81.1807,71.8035,-15170.57],[-14976.5,.0762415,2.5571425,10.6082,81.1697,72.2004,-15169.016],[-14276.5,.0780999,2.5500513,10.6123,81.1535,71.7985,-13489.262],[-13576.5,.0783698,2.5504339,10.6103,81.1515,71.3862,-13491.096],[-12876.5,.0786599,2.548933,10.6121,81.1383,71.0288,-13492.441],[-12176.5,.0790889,2.5476515,10.6117,81.1383,70.7002,-11813.58],[-11476.5,.0785861,2.5488335,10.6047,81.0839,69.7814,-11817.455],[-10776.5,.0780641,2.5513425,10.6035,81.073,69.8814,-10136.037],[-10076.5,.0775218,2.5521548,10.6045,81.0691,69.9372,-10135.656],[-9376.5,.0765366,2.5580205,10.5941,81.0309,70.861,-10132.65],[-8676.5,.0763724,2.5551463,10.5995,80.7871,73.1753,-8439.022],[-7976.5,.0767759,2.5551816,10.5992,80.7844,73.4457,-8437.919],[-7276.5,.0771316,2.5535176,10.5984,80.769,73.7543,-6754.851],[-6576.5,.0779421,2.5525484,10.5994,80.7378,73.939,-6754.275],[-5876.5,.0785749,2.5484534,10.607,80.7165,73.0798,-5077.51],[-5176.5,.078394,2.5503803,10.6053,80.716,72.6652,-5079.032],[-4476.5,.0783834,2.5490849,10.6071,80.7033,72.2438,-5080.697],[-3776.5,.078036,2.5521478,10.6075,80.7018,71.3803,-3404.159],[-3076.5,.0767079,2.554432,10.6015,80.6788,70.9191,-3405.951],[-2376.5,.0763426,2.5566771,10.5992,80.6636,71.2602,-1722.732],[-1676.5,.0759902,2.5566083,10.6008,80.659,71.4865,-1721.756],[-976.5,.0763939,2.5587774,10.5856,80.6125,72.9545,-1715.478],[-276.5,.0781027,2.5497048,10.5839,80.4983,73.9441,-28.723],[423.5,.0787268,2.5493692,10.5839,80.4898,73.9708,-28.59],[1123.5,.0793402,2.5463145,10.5837,80.4814,74.0852,1652.715],[1823.5,.0800967,2.5458054,10.5822,80.4288,73.7802,1651.24],[2523.5,.0798509,2.5448547,10.5867,80.4082,73.1829,3328.577],[3223.5,.0794832,2.5468837,10.5858,80.4053,72.9085,3327.718],[3923.5,.0791035,2.5465383,10.5869,80.3934,72.5539,3326.178],[4623.5,.0770393,2.5567698,10.5925,80.3315,71.8752,5004.35],[5323.5,.0758088,2.5573742,10.5938,80.3286,72.4273,5006.74],[6023.5,.0757084,2.5585883,10.5916,80.3154,72.7986,6690.484],[6723.5,.075539,2.5580379,10.5935,80.3101,73.1452,6691.904],[7423.5,.0774325,2.5536421,10.589,80.2903,73.7416,6695.418],[8123.5,.0785331,2.5489318,10.5875,80.2685,73.6134,8375.705],[8823.5,.0790091,2.5485106,10.5875,80.2535,73.3755,8374.753],[9523.5,.0796168,2.5453569,10.588,80.2489,73.3069,10054.941],[10223.5,.0799515,2.5456401,10.5826,80.1881,72.5428,10051.59],[10923.5,.0794292,2.546571,10.5839,80.1746,72.296,11730.738],[11623.5,.0788927,2.548587,10.584,80.1685,72.1793,11730.591],[12323.5,.078294,2.5497027,10.5831,80.1627,72.2137,11730.523],[13023.5,.0757086,2.5595347,10.5923,79.9448,73.5974,13419.057],[13723.5,.0754876,2.5585826,10.5953,79.9433,74.3624,13422.15],[14423.5,.0756243,2.558684,10.5933,79.9297,74.7407,15106.053],[15123.5,.075796,2.557445,10.595,79.9215,75.1203,15107.487],[15823.5,.0775288,2.5520609,10.6012,79.8954,74.6771,15106.333],[16523.5,.0777463,2.5518932,10.6,79.8966,74.2427,16784.91],[17223.5,.0779403,2.5513388,10.6003,79.8797,73.8812,16783.453],[17923.5,.0783884,2.5490759,10.6011,79.8831,73.5067,18462.108],[18623.5,.0777638,2.551642,10.5924,79.8379,72.4203,18457.682],[19323.5,.0772351,2.5536315,10.5911,79.8274,72.5617,20139.424],[20023.5,.0768084,2.5546692,10.5922,79.8171,72.6802,20140.158],[20723.5,.0762842,2.5573559,10.5882,79.8131,73.2591,20142.26],[21423.5,.0764111,2.555442,10.5817,79.5472,75.8122,21836.488],[22123.5,.0768783,2.5545291,10.583,79.5437,76.1991,21837.977],[22823.5,.077342,2.5529875,10.5819,79.5338,76.4105,23520.492],[23523.5,.0778526,2.5516336,10.5819,79.5195,76.5767,23520.942],[24223.5,.0786335,2.5481979,10.5896,79.4732,75.7894,23517.842],[24923.5,.0783802,2.5500968,10.5887,79.4744,75.4352,25196.488],[25623.5,.0782386,2.5496507,10.5892,79.4571,75.0223,25194.799],[26323.5,.0778583,2.5514598,10.5904,79.452,74.4433,26872.317],[27023.5,.0761301,2.5560856,10.5861,79.4324,73.7213,26869.815],[27723.5,.0758794,2.5578797,10.5839,79.4256,74.0534,28552.97],[28423.5,.0755572,2.55812,10.5855,79.4147,74.3098,28554.175],[29123.5,.0758056,2.5602625,10.5798,79.4123,75.3724,28558.547],[29823.5,.0780438,2.5497617,10.5696,79.2894,76.328,30245.133],[30523.5,.0786488,2.5494612,10.5691,79.2796,76.2664,30244.811],[31223.5,.0791991,2.5469816,10.5691,79.2723,76.2801,31925.736],[31923.5,.0799465,2.5460234,10.5668,79.248,76.1632,31924.983],[32623.5,.0798407,2.5446161,10.5715,79.1949,75.4441,31921.864],[33323.5,.0793304,2.5473502,10.5712,79.1928,75.193,33600.942],[34023.5,.0788706,2.5473344,10.5713,79.1821,74.9491,33599.923],[34723.5,.0771075,2.5560821,10.5727,79.1167,74.6444,35279.638],[35423.5,.0752953,2.5585486,10.5812,79.0874,75.2113,35282.463],[36123.5,.0752703,2.5598718,10.5788,79.0815,75.6318,35284.131],[36823.5,.0751699,2.5591185,10.5807,79.0681,76.0348,36968.117]],vesta:[[-18476.5,.0897951,2.1493424,7.1351,104.3899,149.5907,-18487.183],[-17776.5,.0904233,2.147148,7.1332,104.3711,149.0497,-17164.092],[-17076.5,.0901334,2.1484237,7.1327,104.3593,148.7595,-17164.917],[-16376.5,.0892785,2.1513047,7.1326,104.3604,148.6906,-15839.626],[-15676.5,.0888272,2.1517095,7.1301,104.3441,149.1462,-15837.976],[-14976.5,.0891863,2.1506374,7.1306,104.3323,149.2989,-14511.92],[-14276.5,.0894999,2.1499659,7.132,104.3258,148.8943,-14513.245],[-13576.5,.0889858,2.1516,7.1311,104.3263,148.7469,-13188.397],[-12876.5,.088549,2.1521309,7.1313,104.3151,148.7584,-13188.379],[-12176.5,.0881964,2.1532955,7.1356,104.282,149.8937,-11858.167],[-11476.5,.0885411,2.1527786,7.135,104.2777,149.9754,-11857.915],[-10776.5,.0889463,2.1516298,7.1354,104.2662,149.8051,-10532.989],[-10076.5,.0885158,2.1524486,7.1374,104.2433,149.5379,-10533.922],[-9376.5,.0881211,2.1536265,7.137,104.2391,149.7616,-9207.304],[-8676.5,.0884258,2.1541031,7.1368,104.1666,150.5193,-9204.932],[-7976.5,.0895371,2.1499212,7.1416,104.1375,150.709,-7878.227],[-7276.5,.0898389,2.148934,7.1415,104.1325,150.4944,-7878.823],[-6576.5,.0892973,2.1505513,7.1405,104.0928,150.144,-6554.858],[-5876.5,.0890965,2.1514361,7.1409,104.0847,150.3867,-5228.342],[-5176.5,.0891805,2.1507327,7.1411,104.0835,150.6581,-5227.497],[-4476.5,.0905558,2.1468233,7.139,104.0214,150.4736,-3903.003],[-3776.5,.0906286,2.1473575,7.1389,104.0144,150.188,-3903.92],[-3076.5,.0902072,2.1484389,7.1382,104.0159,149.8902,-2579.828],[-2376.5,.0894843,2.1500313,7.1352,103.9823,150.0767,-2579.075],[-1676.5,.0897153,2.1493539,7.1359,103.9719,150.2926,-1252.838],[-976.5,.0903145,2.1481718,7.1351,103.9677,150.063,-1253.546],[-276.5,.0901147,2.1485838,7.134,103.9595,149.6717,70.13],[423.5,.0897646,2.1488502,7.1346,103.9513,149.4563,69.449],[1123.5,.0886163,2.1524565,7.1334,103.9398,150.064,1397.435],[1823.5,.0888374,2.1519718,7.1327,103.9321,150.2713,1398.082],[2523.5,.0892144,2.1507018,7.1335,103.9241,150.2966,2723.677],[3223.5,.0890845,2.1508598,7.1352,103.9146,149.8504,2722.203],[3923.5,.0885531,2.1525943,7.1341,103.9074,149.8582,4047.808],[4623.5,.087985,2.1552357,7.1356,103.8683,150.481,4049.495],[5323.5,.0886456,2.1522074,7.1405,103.8512,151.2103,5378.701],[6023.5,.0890395,2.1511489,7.1403,103.8428,151.1145,5378.529],[6723.5,.0889643,2.1517253,7.1413,103.8121,150.7346,6702.608],[7423.5,.0885246,2.1529137,7.1419,103.8091,150.8635,8028.812],[8123.5,.0882752,2.152951,7.1416,103.804,151.1216,8029.71],[8823.5,.0898586,2.1488776,7.1438,103.7048,151.6868,9357.349],[9523.5,.0901803,2.1485684,7.144,103.7022,151.522,9356.741],[10223.5,.0902216,2.1481948,7.1435,103.6969,151.2336,10680.883],[10923.5,.0895106,2.1498836,7.1423,103.6568,151.1396,10680.623],[11623.5,.0895487,2.1499528,7.1429,103.6482,151.4588,12007.364],[12323.5,.0903225,2.1487417,7.14,103.631,151.5683,12007.728],[13023.5,.0907026,2.1468852,7.1397,103.6027,151.0779,13331.064],[13723.5,.0906264,2.1468016,7.1402,103.5966,150.7849,13330.162],[14423.5,.0895371,2.1503042,7.1363,103.5775,150.7618,14655.459],[15123.5,.0895174,2.1502519,7.1359,103.5621,151.065,14656.396],[15823.5,.0898682,2.148894,7.137,103.5582,151.2223,15982.395],[16523.5,.090162,2.147911,7.1369,103.5519,150.6669,15980.651],[17223.5,.0897183,2.149706,7.1358,103.5434,150.5045,17305.241],[17923.5,.0889585,2.1520418,7.1369,103.5347,150.6373,17305.299],[18623.5,.0885229,2.1523767,7.137,103.527,151.3961,18634.358],[19323.5,.0889616,2.1514363,7.1367,103.5164,151.4218,19960.105],[20023.5,.0892228,2.1511962,7.1385,103.4991,151.101,19958.938],[20723.5,.0887099,2.1523275,7.1388,103.4992,151.0462,21284.36],[21423.5,.088248,2.1529452,7.1385,103.4895,151.1336,21284.722],[22123.5,.0888489,2.1519306,7.1447,103.4147,152.3122,22615.114],[22823.5,.0893422,2.1508539,7.1447,103.4154,152.3715,22615.181],[23523.5,.0895736,2.1498142,7.1448,103.408,152.1723,23939.887],[24223.5,.0890664,2.1510231,7.1455,103.3727,151.8981,23938.985],[24923.5,.0888565,2.152013,7.1455,103.3678,152.1429,25265.645],[25623.5,.0893063,2.1517949,7.1426,103.3331,152.663,25267.25],[26323.5,.0905491,2.1472157,7.1456,103.2724,152.4943,26592.167],[27023.5,.0906794,2.1468607,7.1458,103.268,152.2137,26591.315],[27723.5,.0900628,2.1490943,7.1428,103.2392,151.9165,27915.47],[28423.5,.0898,2.1495963,7.1432,103.2218,152.1846,27916.251],[29123.5,.0899321,2.1485757,7.144,103.2197,152.4568,29242.745],[29823.5,.0908931,2.1460116,7.1415,103.1923,151.9872,29241.409],[30523.5,.0907169,2.1472033,7.1408,103.183,151.688,30565.19],[31223.5,.090296,2.1479951,7.1413,103.1821,151.5232,30564.45],[31923.5,.0893107,2.150359,7.1378,103.1612,151.8731,31891.353],[32623.5,.0896486,2.149711,7.138,103.1485,152.0566,33217.548],[33323.5,.0902072,2.1489131,7.1392,103.1443,151.8917,33216.927],[34023.5,.0897034,2.1496437,7.1386,103.1455,151.5517,34541.036],[34723.5,.0892322,2.1503943,7.1386,103.134,151.4668,34540.843],[35423.5,.0885048,2.1533376,7.1413,103.1118,152.3162,35870.121],[36123.5,.0888334,2.1520936,7.1407,103.109,152.6452,35871.074],[36823.5,.0892601,2.1505105,7.1413,103.0987,152.5955,37196.425]],psyche:[[-18476.5,.1365662,2.5256856,3.0782,151.0927,224.9817,-18147.123],[-17776.5,.1353444,2.5264435,3.0809,151.0822,225.2612,-18145.983],[-17076.5,.1348886,2.5296318,3.0803,151.0737,225.5584,-16318.76],[-16376.5,.1344305,2.5300355,3.0809,151.0587,225.689,-16318.104],[-15676.5,.1339878,2.5336568,3.0814,151.0555,226.1781,-16316.441],[-14976.5,.1346523,2.5296733,3.0788,150.955,227.6551,-14480.703],[-14276.5,.1351103,2.5284295,3.0789,150.941,227.8683,-14480.013],[-13576.5,.1356662,2.5266127,3.0797,150.9364,227.9383,-14479.249],[-12876.5,.1360303,2.5238158,3.0799,150.931,228.2117,-12652.951],[-12176.5,.1378211,2.5206624,3.0831,150.8239,228.2196,-12652.92],[-11476.5,.1390464,2.5136532,3.086,150.8258,227.7735,-10831.697],[-10776.5,.1392765,2.5141962,3.0857,150.8243,227.5809,-10832.478],[-10076.5,.1394823,2.5122999,3.0864,150.8157,227.3467,-10833.269],[-9376.5,.1397715,2.5122074,3.0867,150.8126,227.0668,-9012.763],[-8676.5,.1390553,2.5136841,3.087,150.7961,226.3026,-9015.735],[-7976.5,.1384647,2.516458,3.0865,150.7887,226.338,-7192.862],[-7276.5,.1380173,2.5186356,3.0869,150.7756,226.199,-7193.155],[-6576.5,.1375164,2.5192719,3.0869,150.7763,226.131,-7193.558],[-5876.5,.1346839,2.5324185,3.085,150.6003,226.4163,-5366.472],[-5176.5,.1337592,2.5317741,3.0886,150.5336,227.0513,-5364.01],[-4476.5,.1338245,2.5330978,3.0885,150.5288,227.3302,-5362.881],[-3776.5,.1335285,2.533159,3.0888,150.5078,227.5687,-3534.998],[-3076.5,.1335949,2.5345146,3.0899,150.4918,228.0419,-3533.214],[-2376.5,.1361675,2.5245832,3.0926,150.4816,228.9144,-1701.018],[-1676.5,.1367948,2.5225443,3.0925,150.4721,229.0062,-1700.991],[-976.5,.1372707,2.5211217,3.0932,150.4614,228.9643,-1700.949],[-276.5,.1379848,2.5171312,3.0935,150.4661,229.1173,123.648],[423.5,.1393998,2.5153228,3.0931,150.3813,228.8376,122.3],[1123.5,.1396397,2.5115244,3.0954,150.3556,228.2616,1941.726],[1823.5,.1395245,2.5131813,3.0954,150.3522,228.0301,1940.894],[2523.5,.1395036,2.5123029,3.0957,150.3441,227.8426,1940.19],[3223.5,.13929,2.5138739,3.0959,150.3284,227.5293,3760.685],[3923.5,.1376354,2.518603,3.0994,150.298,226.8894,3758.481],[4623.5,.1370531,2.5215442,3.0988,150.2971,227.0908,3758.887],[5323.5,.13644,2.5242022,3.0988,150.2747,227.1202,5583.97],[6023.5,.1359637,2.5246329,3.0991,150.2761,227.1298,5583.974],[6723.5,.1337252,2.5361649,3.0946,150.1521,228.0587,7416.247],[7423.5,.1335033,2.5324927,3.0966,150.0411,229.0238,7419.755],[8123.5,.1339514,2.5327509,3.0969,150.0323,229.2304,7420.649],[8823.5,.1341881,2.5309098,3.0969,150.0215,229.4927,9248.446],[9523.5,.1345222,2.5307478,3.0975,150.0005,229.8365,9249.715],[10223.5,.1374518,2.5199311,3.1045,149.9686,229.9397,11076.312],[10923.5,.138117,2.5176981,3.1044,149.9686,229.9025,11075.648],[11623.5,.1385005,2.5166312,3.1047,149.9546,229.7489,11075.113],[12323.5,.1391785,2.5130592,3.1053,149.9623,229.6738,12897.461],[13023.5,.1400772,2.5131504,3.1039,149.9301,229.1715,12895.32],[13723.5,.1395556,2.5118852,3.1047,149.8959,228.7297,12893.316],[14423.5,.1391629,2.5145568,3.1047,149.8852,228.5299,14714.648],[15123.5,.1389033,2.5143645,3.1048,149.8827,228.3467,14713.942],[15823.5,.1379872,2.5186982,3.1041,149.8581,228.1993,16536.147],[16523.5,.1354454,2.5260746,3.1096,149.7385,228.0673,16536.305],[17223.5,.135222,2.5277928,3.1094,149.7391,228.3351,16537.241],[17923.5,.1346973,2.5301142,3.1091,149.7168,228.4881,18363.99],[18623.5,.1341995,2.5304163,3.1097,149.715,228.5947,18364.436],[19323.5,.1337057,2.5363063,3.1078,149.6779,229.7978,20199.514],[20023.5,.1348253,2.528333,3.1074,149.5918,230.7212,20202.327],[20723.5,.1353244,2.5280644,3.1076,149.5802,230.7768,20202.573],[21423.5,.1358884,2.5252347,3.1079,149.5804,230.9385,22029.035],[22123.5,.1364491,2.5237416,3.1078,149.5655,231.2007,22029.899],[22823.5,.1387229,2.5151876,3.1141,149.4727,230.7502,22028.888],[23523.5,.1390892,2.5140934,3.1142,149.4753,230.5484,23850.295],[24223.5,.139238,2.5139967,3.1141,149.4667,230.3826,23849.648],[24923.5,.1397139,2.5111781,3.115,149.4696,230.1934,25670.817],[25623.5,.1400143,2.5137462,3.1154,149.4624,229.4759,25667.971],[26323.5,.138879,2.514329,3.115,149.4463,229.1984,25666.639],[27023.5,.1381188,2.5182565,3.1146,149.4277,229.1721,27489.674],[27723.5,.1377462,2.5187416,3.1149,149.4254,229.0646,27489.308],[28423.5,.1366953,2.5234481,3.1137,149.4098,229.1287,29313.872],[29123.5,.133793,2.532082,3.1169,149.1802,229.7827,29317.875],[29823.5,.1337902,2.5326105,3.1173,149.1778,230.0828,29319.043],[30523.5,.1336824,2.5334749,3.117,149.1669,230.3389,31147.052],[31223.5,.1333108,2.5330525,3.1177,149.1588,230.5355,31147.845],[31923.5,.1343544,2.5337981,3.1206,149.144,231.4657,31152.369],[32623.5,.1364339,2.5228649,3.1204,149.1208,231.9411,32981.755],[33323.5,.1369613,2.5225035,3.1203,149.1097,231.9066,32981.582],[34023.5,.1376407,2.5191392,3.1211,149.1107,231.8542,34805.772],[34723.5,.1382819,2.5170369,3.121,149.1087,231.9622,34805.886],[35423.5,.1395207,2.5123981,3.1232,149.0016,231.3165,34803.313],[36123.5,.1395671,2.5122078,3.1236,149.0017,231.0912,36624.09],[36823.5,.1395597,2.5129722,3.1235,148.998,230.8758,36623.292]],bennu:[[-18476.5,.2061234,.8990813,5.9896,2.7843,64.7618,-18553.215],[-18126.5,.2060226,.899164,5.9898,2.7799,64.7557,-18113.019],[-17776.5,.2060829,.8991184,5.9898,2.7791,64.74,-17672.833],[-17426.5,.2061026,.8991262,5.9895,2.7781,64.7462,-17232.585],[-17076.5,.2060881,.8990873,5.9894,2.7747,64.7578,-17232.59],[-16726.5,.2061409,.8990313,5.9891,2.7646,64.7637,-16792.413],[-16376.5,.2060724,.8990897,5.989,2.7608,64.7856,-16352.19],[-16026.5,.2060726,.8991021,5.9892,2.7576,64.7727,-15912.021],[-15676.5,.2061119,.899048,5.9892,2.7564,64.7736,-15471.832],[-15326.5,.2060994,.8991206,5.9889,2.7559,64.7796,-15471.826],[-14976.5,.2060877,.8989265,5.9892,2.7484,64.8078,-15031.601],[-14626.5,.2060968,.8989005,5.9885,2.7381,64.8285,-14591.522],[-14276.5,.2060165,.8990197,5.9884,2.7295,64.8449,-14151.433],[-13926.5,.2060288,.8989399,5.9884,2.7248,64.85,-13711.399],[-13576.5,.205978,.8989974,5.9887,2.7159,64.8624,-13711.381],[-13226.5,.2059611,.8990252,5.9886,2.7155,64.8427,-13271.37],[-12876.5,.2059822,.8985895,5.9918,2.6996,64.9845,-12831.225],[-12526.5,.2057141,.8986061,5.9906,2.6847,64.9989,-12391.702],[-12176.5,.205727,.8985844,5.9906,2.6811,64.9989,-12391.713],[-11826.5,.2057483,.8985483,5.9908,2.6774,65.0009,-11952.181],[-11476.5,.2057494,.8986019,5.9906,2.6753,64.9992,-11512.671],[-11126.5,.2058102,.898556,5.9905,2.6749,64.9855,-11073.127],[-10776.5,.2059312,.8984362,5.9897,2.6668,65.0238,-10633.498],[-10426.5,.206717,.899838,5.9821,2.5559,64.3946,-10634.114],[-10076.5,.2066952,.8997793,5.982,2.5449,64.4242,-10192.832],[-9726.5,.2066174,.8998581,5.982,2.5359,64.4553,-9751.588],[-9376.5,.2065253,.8999481,5.9822,2.5317,64.4358,-9310.438],[-9026.5,.2065535,.899876,5.9822,2.5294,64.4423,-8869.268],[-8676.5,.2065054,.8999765,5.9819,2.5288,64.4349,-8869.271],[-8326.5,.2065283,.8999235,5.9885,2.3878,64.4566,-8428.203],[-7976.5,.2064729,.9000164,5.9881,2.3824,64.4838,-7986.994],[-7626.5,.20642,.9000339,5.9881,2.3767,64.4843,-7545.823],[-7276.5,.206449,.8999871,5.9883,2.3752,64.473,-7104.682],[-6926.5,.2064649,.9000136,5.9882,2.3744,64.4739,-7104.671],[-6576.5,.2064777,.900004,5.9881,2.374,64.4676,-6663.502],[-6226.5,.2066049,.8999124,5.9875,2.3632,64.4628,-6222.332],[-5876.5,.2066392,.9000242,5.9875,2.3454,64.5476,-5780.908],[-5526.5,.2065933,.9001002,5.9874,2.3415,64.5422,-5339.572],[-5176.5,.2065974,.9000598,5.9877,2.3357,64.5589,-5339.554],[-4826.5,.2065398,.9001607,5.9877,2.3335,64.5515,-4898.228],[-4476.5,.2065903,.9000883,5.9876,2.3322,64.549,-4456.874],[-4126.5,.2066,.9000521,5.9872,2.3241,64.562,-4015.54],[-3776.5,.2065774,.9001634,5.9868,2.3194,64.5734,-3574.154],[-3426.5,.2065948,.9000691,5.9871,2.3145,64.5805,-3574.153],[-3076.5,.2065374,.9001492,5.9871,2.3108,64.5914,-3132.797],[-2726.5,.2065104,.9002065,5.9872,2.3084,64.5737,-2691.467],[-2376.5,.206582,.9001301,5.987,2.307,64.5752,-2250.097],[-2026.5,.2065075,.9000637,5.9867,2.2988,64.6034,-1808.823],[-1676.5,.2065407,.9000098,5.9866,2.295,64.6015,-1808.84],[-1326.5,.2065409,.8999949,5.9864,2.285,64.6387,-1367.548],[-976.5,.2064488,.9000976,5.9866,2.2783,64.6412,-926.317],[-626.5,.2064712,.9000858,5.9866,2.277,64.6264,-485.099],[-276.5,.2064916,.9000874,5.9865,2.276,64.6268,-485.089],[73.5,.2046238,.8978704,6.0258,2.1771,65.6626,-43.114],[423.5,.2046984,.8978174,6.0249,2.1687,65.6729,394.962],[773.5,.2046446,.8978464,6.0249,2.1639,65.6939,833.082],[1123.5,.2046581,.8978615,6.0245,2.1545,65.7096,1271.188],[1473.5,.20465,.8978185,6.0245,2.1473,65.7296,1271.205],[1823.5,.2045681,.8979442,6.0244,2.1453,65.7357,1709.285],[2173.5,.203876,.8968201,6.0356,2.0918,66.1969,2147.666],[2523.5,.2038419,.8967534,6.0351,2.0815,66.1944,2584.284],[2873.5,.2037902,.8968144,6.0348,2.0738,66.2141,3020.932],[3223.5,.2038008,.8967629,6.0349,2.0701,66.2124,3020.924],[3573.5,.2037624,.8968288,6.035,2.0613,66.2347,3457.551],[3923.5,.2037246,.8968742,6.035,2.0606,66.2125,3894.133],[4273.5,.2038359,.8966623,6.0356,2.0551,66.2512,4330.782],[4623.5,.2037055,.8966353,6.035,2.0451,66.2681,4767.216],[4973.5,.2036941,.8966769,6.0348,2.0414,66.2766,4767.21],[5323.5,.2037081,.8966035,6.035,2.0364,66.2862,5203.665],[5673.5,.2036458,.8966764,6.035,2.0336,66.291,5640.079],[6023.5,.2036678,.8966805,6.035,2.0325,66.275,6076.477],[6373.5,.2037287,.8966099,6.0348,2.0306,66.2838,6512.916],[6723.5,.2036741,.8965806,6.0344,2.0238,66.3045,6512.924],[7073.5,.2037159,.896538,6.0343,2.0168,66.3043,6949.268],[7423.5,.2036941,.8965788,6.0341,2.0077,66.3409,7385.683],[7773.5,.2036124,.8966625,6.0343,2.0022,66.3366,7822.04],[8123.5,.203667,.8966066,6.0343,1.9994,66.3263,8258.397],[8473.5,.2037261,.8965967,6.0339,1.997,66.3373,8258.415],[8823.5,.2037293,.8965761,6.0333,1.9881,66.3695,8694.84],[9173.5,.203766,.8965351,6.0329,1.9734,66.3835,9131.234],[9523.5,.2036948,.896627,6.0329,1.9687,66.4123,9567.678],[9873.5,.2036498,.8966383,6.033,1.9649,66.403,10004.045],[10223.5,.2036751,.8965741,6.0331,1.964,66.3952,10440.403],[10573.5,.2036536,.8966699,6.0329,1.9635,66.3946,10440.407],[10923.5,.2037097,.8965712,6.0327,1.9613,66.3885,10876.793],[11273.5,.203775,.8965256,6.0321,1.9491,66.4022,11313.18],[11623.5,.2037686,.8967196,6.032,1.933,66.4629,11749.761],[11973.5,.2037669,.8966956,6.0322,1.9304,66.459,12186.268],[12323.5,.2037283,.8967378,6.0324,1.9254,66.4729,12186.291],[12673.5,.203697,.8967724,6.0324,1.9243,66.4554,12622.786],[13023.5,.2037838,.8966938,6.0321,1.9218,66.4649,13059.329],[13373.5,.2037802,.8967034,6.0319,1.9101,66.4779,13495.859],[13723.5,.203896,.8971011,6.0361,1.8423,66.623,13932.819],[14073.5,.2039095,.8970224,6.0364,1.8384,66.6254,13932.82],[14423.5,.2038527,.8970917,6.0365,1.8364,66.6278,14369.704],[14773.5,.2038907,.8970657,6.0365,1.8358,66.6056,14806.558],[15123.5,.2039522,.8969951,6.0362,1.8338,66.6151,15243.463],[15473.5,.2039611,.897024,6.0356,1.8295,66.6285,15680.396],[15823.5,.203949,.8970122,6.0426,1.6947,66.6405,15680.261],[16173.5,.2039562,.8970672,6.042,1.6816,66.693,16117.222],[16523.5,.2038541,.8971519,6.0422,1.6767,66.6914,16554.155],[16873.5,.2038738,.897108,6.0421,1.6684,66.7051,16991.063],[17223.5,.2038342,.8971308,6.0418,1.665,66.7169,17427.977],[17573.5,.2038074,.8971744,6.0415,1.6627,66.7155,17427.967],[17923.5,.2039877,.8971722,6.0397,1.5838,66.6636,17864.755],[18273.5,.2037986,.8972469,6.0403,1.5739,66.6441,18301.678],[18623.5,.2037938,.8972474,6.0405,1.5713,66.6312,18738.608],[18973.5,.2038428,.8971604,6.0405,1.5707,66.6246,19175.534],[19323.5,.2038341,.8972375,6.0403,1.57,66.6297,19175.542],[19673.5,.2038909,.8971546,6.0401,1.5674,66.6225,19612.491],[20023.5,.2045916,.8977557,6.0337,1.4985,66.3197,20049.161],[20373.5,.2042862,.8978497,6.0321,1.4632,66.3182,20486.919],[20723.5,.2042927,.8978193,6.0323,1.4612,66.3159,20924.682],[21073.5,.2042498,.8978511,6.0325,1.4575,66.3252,20924.7],[21423.5,.2042219,.8978772,6.0324,1.4561,66.3066,21362.439],[21773.5,.2043024,.8978255,6.0321,1.4537,66.3156,21800.224],[22123.5,.204301,.8978109,6.032,1.4444,66.3426,22238.028],[22473.5,.198738,.8927065,6.2039,1.2733,69.0972,22669.606],[22823.5,.198768,.8926474,6.2041,1.2697,69.0964,22669.604],[23173.5,.1987522,.892707,6.2041,1.2679,69.1026,23099.133],[23523.5,.1987923,.8926342,6.2036,1.2637,69.0991,23528.653],[23873.5,.1988767,.8925754,6.2033,1.2584,69.1175,23958.219],[24223.5,.1988306,.8926105,6.2028,1.2503,69.1495,24387.793],[24573.5,.1987992,.8926343,6.2027,1.2475,69.1485,24387.779],[24923.5,.1988246,.8929066,6.2163,1.0916,69.312,24817.304],[25273.5,.1986934,.8930736,6.2162,1.0871,69.317,25247.06],[25623.5,.1987291,.8930249,6.2162,1.0868,69.2966,25676.796],[25973.5,.1987899,.8929181,6.216,1.0839,69.3127,26106.559],[26323.5,.1987621,.8930012,6.2155,1.0806,69.3203,26536.329],[26673.5,.1987865,.892955,6.2155,1.0758,69.3262,26536.325],[27023.5,.1987344,.8929644,6.2157,1.0698,69.3574,26966.115],[27373.5,.1986947,.8930155,6.2156,1.0624,69.3291,27395.773],[27723.5,.1987524,.8930132,6.2156,1.0602,69.3314,27825.53],[28073.5,.1988165,.8929103,6.2153,1.058,69.3397,28255.298],[28423.5,.1988565,.89293,6.2147,1.0539,69.3519,28255.302],[28773.5,.1988513,.8928846,6.2144,1.0416,69.3873,28685.116],[29123.5,.1988064,.8929687,6.2143,1.0332,69.4211,29114.919],[29473.5,.1989295,.8927189,6.2218,.9979,69.4916,29544.68],[29823.5,.1971723,.8906663,6.2416,.9368,70.4615,29972.188],[30173.5,.1971606,.8907237,6.2414,.9362,70.4615,29972.195],[30523.5,.1971859,.8906751,6.2411,.9339,70.4623,30399.027],[30873.5,.1972236,.8906008,6.241,.9279,70.4748,30825.864],[31223.5,.1971677,.8906689,6.241,.9239,70.4943,31252.7],[31573.5,.1971398,.8907579,6.241,.9206,70.4819,31679.517],[31923.5,.1971668,.8906972,6.2411,.9196,70.4799,32106.344],[32273.5,.1974586,.8911177,6.2356,.8391,70.2044,32106.046],[32623.5,.1975053,.8911075,6.2351,.8354,70.1991,32533.393],[32973.5,.1975615,.8910017,6.2343,.8235,70.2449,32960.825],[33323.5,.1975087,.8910464,6.2343,.8122,70.289,33388.233],[33673.5,.197423,.8911466,6.2343,.8067,70.2819,33815.565],[34023.5,.1974361,.8911173,6.2345,.8048,70.2811,33815.569],[34373.5,.1973971,.8912149,6.2344,.8043,70.2797,34242.919],[34723.5,.197555,.8911886,6.2333,.735,70.2072,34670.158],[35073.5,.1974551,.8911699,6.2337,.7227,70.1905,35097.531],[35423.5,.1974147,.8912172,6.2336,.7174,70.2024,35524.946],[35773.5,.1973934,.8912176,6.2337,.7145,70.1988,35952.319],[36123.5,.1974153,.8911638,6.2339,.7124,70.1973,35952.325],[36473.5,.1973879,.891246,6.2338,.712,70.1902,36379.687],[36823.5,.1974709,.8911728,6.2335,.7104,70.1831,36807.075]],eris:[[-18476.5,.4362692,38.3223284,44.0393,35.9252,151.6249,-109734.141],[-17776.5,.4337829,38.5412486,43.8854,36.0907,151.316,-110206.56],[-17076.5,.4364734,38.2619295,43.869,36.1084,150.8921,-110336.286],[-16376.5,.4411351,37.8185311,44.0116,35.9613,150.868,-109958.72],[-15676.5,.4429766,37.6599838,44.1571,35.8146,151.2115,-109495.209],[-14976.5,.4407573,37.8870253,44.1851,35.7869,151.6116,-109320.764],[-14276.5,.4358437,38.3600938,44.0622,35.9053,151.765,-109601.39],[-13576.5,.4320047,38.7156565,43.8666,36.0915,151.4705,-110209.581],[-12876.5,.4334179,38.5646945,43.7902,36.1635,150.9697,-110569.126],[-12176.5,.4382878,38.0975232,43.9057,36.0576,150.8099,-110312.475],[-11476.5,.4414367,37.8049738,44.0691,35.9114,151.0527,-109803.345],[-10776.5,.4407664,37.8748357,44.1389,35.8504,151.4077,-109496.484],[-10076.5,.4370293,38.231215,44.0614,35.9164,151.5799,-109633.028],[-9376.5,.4333489,38.5781065,43.8885,36.0615,151.3592,-110178.248],[-8676.5,.4341825,38.4956994,43.8029,36.1325,150.9033,-110601.242],[-7976.5,.4391442,38.0263192,43.9208,36.0375,150.7448,93548.268],[-7276.5,.4430279,37.6605096,44.1151,35.885,151.0159,93342.472],[-6576.5,.4429583,37.6644096,44.2207,35.8043,151.4351,93812.822],[-5876.5,.4391984,38.0150573,44.1637,35.8465,151.6986,94589.239],[-5176.5,.4343685,38.4718746,43.9748,35.9845,151.5764,95083.442],[-4476.5,.4331065,38.5986077,43.8258,36.0919,151.1362,94777.558],[-3776.5,.4367388,38.262272,43.8796,36.0543,150.8845,94044.69],[-3076.5,.4406334,37.8928299,44.0486,35.9388,151.0573,93722.503],[-2376.5,.4412043,37.8284366,44.1566,35.8669,151.4095,94010.16],[-1676.5,.4381494,38.1055675,44.1133,35.8946,151.6368,94631.252],[-976.5,.4335037,38.5454831,43.9299,36.0107,151.5051,95091.127],[-276.5,.4316651,38.7388291,43.7573,36.1182,151.0281,94853.594],[423.5,.4352088,38.4247495,43.7898,36.0988,150.6887,94075.147],[1123.5,.4402334,37.9515171,43.9836,35.9849,150.8172,93564.326],[1823.5,.4424069,37.7281116,44.1506,35.8898,151.2031,93656.265],[2523.5,.4406863,37.8661911,44.1728,35.8773,151.5266,94173.909],[3223.5,.4364265,38.2585266,44.0325,35.9524,151.5331,94709.756],[3923.5,.4335356,38.5517771,43.8509,36.0477,151.1638,94731.62],[4623.5,.4356056,38.3868896,43.8398,36.0536,150.8272,94174.998],[5323.5,.4400466,37.9722007,44.0079,35.9708,150.9243,93715.646],[6023.5,.4422847,37.7359169,44.1711,35.8931,151.3007,93770.507],[6723.5,.4407503,37.8455933,44.1959,35.8815,151.6312,94241.731],[7423.5,.436313,38.247124,44.0494,35.9464,151.6512,94795.005],[8123.5,.4323469,38.6472856,43.8287,36.0418,151.2552,94941.194],[8823.5,.4330889,38.6282041,43.7526,36.074,150.7919,94472.922],[9523.5,.4373859,38.2445103,43.8869,36.02,150.7495,93927.541],[10223.5,.4405735,37.9226439,44.0643,35.9515,151.06,93796.536],[10923.5,.4404309,37.8955746,44.1339,35.9256,151.3949,94074.541],[11623.5,.4372629,38.1682406,44.0427,35.9577,151.4777,94507.293],[12323.5,.4336991,38.5261833,43.8557,36.0214,151.166,94684.314],[13023.5,.4340027,38.5576822,43.7765,36.0476,150.7277,94325.182],[13723.5,.4383014,38.1826447,43.9159,36.0043,150.689,93806.57],[14423.5,.4420967,37.7959649,44.1248,35.9427,151.0596,93641.748],[15123.5,.4425693,37.6906306,44.2301,35.9132,151.4945,93895.374],[15823.5,.439572,37.9231777,44.1593,35.9317,151.6859,94362.44],[16523.5,.4351811,38.3433222,43.9539,35.9828,151.4446,94683.371],[17223.5,.4336384,38.5577461,43.8044,36.0183,150.9448,94519.206],[17923.5,.436565,38.3367493,43.872,36.0036,150.7496,94073.425],[18623.5,.4401523,37.9836323,44.0506,35.967,151.0102,93853.301],[19323.5,.441093,37.8342419,44.1586,35.9465,151.4044,94000.981],[20023.5,.4387664,37.9972838,44.1078,35.9551,151.6021,94369.895],[20723.5,.4346633,38.3870274,43.9166,35.9853,151.3801,94665.727],[21423.5,.4326349,38.6627448,43.749,36.0096,150.8303,94551.046],[22123.5,.4352983,38.4976033,43.7967,36.0038,150.5239,94100.272],[22823.5,.4396379,38.0890461,43.9986,35.981,150.7502,93786.301],[23523.5,.4418987,37.8060599,44.1642,35.9649,151.2175,93817.737],[24223.5,.4408804,37.8191568,44.1806,35.9633,151.5625,94107.311],[24923.5,.4374099,38.1154283,44.0361,35.9726,151.5151,94423.881],[25623.5,.4347021,38.4358125,43.8595,35.9816,151.0596,94449.815],[26323.5,.4360607,38.4027941,43.8581,35.982,150.7049,94138.951],[27023.5,.43965,38.0751515,44.0236,35.9791,150.8657,93877.519],[27723.5,.4417122,37.8049674,44.174,35.9787,151.3201,93904.689],[28423.5,.4407401,37.7980442,44.1869,35.9786,151.6877,94170.576],[29123.5,.4371951,38.0859949,44.0377,35.9738,151.6691,94487.158],[29823.5,.4337535,38.4794652,43.829,35.9639,151.1694,94570.753],[30523.5,.4340781,38.5845333,43.771,35.9605,150.6343,94304.848],[31223.5,.4374695,38.3219314,43.9087,35.9719,150.6183,93999.672],[31923.5,.4402101,38.0082434,44.0763,35.9882,151.0117,93926.971],[32623.5,.4403626,37.8915145,44.1362,35.995,151.4208,94082.176],[33323.5,.4379516,38.0535015,44.0444,35.9827,151.514,94323.152],[34023.5,.4349738,38.3850929,43.8692,35.9563,151.1221,94416.745],[34723.5,.4349525,38.531616,43.8034,35.9455,150.5815,94212.757],[35423.5,.4381684,38.3035122,43.935,35.9703,150.5266,93934.478],[36123.5,.4411788,37.9541694,44.1197,36.0079,150.9728,93857.115],[36823.5,.4417295,37.7624454,44.2063,36.0268,151.5141,94004.995]],arrokoth:[[-18476.5,.0377192,42.6377886,2.4508,159.076,179.8383,21680.342],[-17776.5,.0402903,42.3339885,2.4537,159.1397,185.5784,23181.243],[-17076.5,.0383382,42.4309826,2.4522,159.1033,188.2024,24057.755],[-16376.5,.0341205,42.8169616,2.4482,158.9991,184.264,23169.877],[-15676.5,.032484,43.0755685,2.4458,158.9313,176.9411,21147.388],[-14976.5,.0344258,43.0220686,2.4465,158.9523,173.5412,20075.6],[-14276.5,.0381584,42.7001231,2.4496,159.0551,177.0059,20881.497],[-13576.5,.0412222,42.3112894,2.4526,159.1646,184.4629,22829.358],[-12876.5,.040715,42.214727,2.4526,159.1636,189.7914,24347.88],[-12176.5,.0370695,42.4962003,2.4502,159.0574,188.3393,24123.156],[-11476.5,.0345861,42.8142265,2.4483,158.9673,181.5599,22329.957],[-10776.5,.0352834,42.906879,2.4482,158.9673,176.123,20774.421],[-10076.5,.0378452,42.7423495,2.4498,159.0592,176.9558,20917.345],[-9376.5,.0400892,42.4351374,2.4515,159.1743,183.4448,22637.407],[-8676.5,.0397613,42.2780542,2.4517,159.183,189.8397,24412.074],[-7976.5,.0365829,42.4801729,2.4503,159.0597,189.3565,24399.625],[-7276.5,.0342332,42.8092924,2.4491,158.9339,181.5482,22308.93],[-6576.5,.0352059,42.9704203,2.4488,158.9036,173.5889,20057.988],[-5876.5,.0380226,42.8940039,2.4493,158.9831,172.011,19553.475],[-5176.5,.0401521,42.6416334,2.4498,159.1144,177.5075,21029.159],[-4476.5,.040043,42.4051889,2.45,159.1669,185.5547,23236.665],[-3776.5,.0377447,42.4336315,2.4499,159.0773,188.3857,24065.718],[-3076.5,.035881,42.6562372,2.4501,158.96,183.3842,22732.2],[-2376.5,.0367885,42.8138565,2.4501,158.9272,176.2955,20752.957],[-1676.5,.0394473,42.7956608,2.4498,159.0027,173.7308,20005.537],[-976.5,.0412821,42.6141669,2.4489,159.1393,177.8371,21120.009],[-276.5,.0406347,42.3795157,2.4483,159.2159,186.3629,23464.763],[423.5,.0378652,42.3208564,2.449,159.143,192.0829,25067.205],[1123.5,.0352733,42.4958577,2.4506,159.0101,189.293,24347.355],[1823.5,.0355347,42.694045,2.4516,158.9407,181.2537,22127.779],[2523.5,.038462,42.7624327,2.4511,158.9735,175.5775,20527.506],[3223.5,.0411438,42.685211,2.4491,159.079,176.1829,20679.467],[3923.5,.0408237,42.5246454,2.4475,159.1586,182.3355,22380.627],[4623.5,.0378638,42.43908,2.4486,159.1134,188.3693,24057.657],[5323.5,.0353745,42.5286575,2.4514,158.9988,187.3855,23804.245],[6023.5,.0360534,42.669855,2.4533,158.9312,180.6706,21938.962],[6723.5,.039693,42.7314844,2.4525,158.9544,175.219,20405.995],[7423.5,.0433292,42.6877107,2.4494,159.0497,174.9846,20332.572],[8123.5,.0435159,42.5658507,2.4461,159.1413,180.0439,21738.059],[8823.5,.0398577,42.4580436,2.4464,159.1357,186.9414,23653.246],[9523.5,.0360163,42.4699936,2.4499,159.0539,189.2686,24309.583],[10223.5,.0352322,42.5620343,2.4527,158.9925,185.2408,23199.244],[10923.5,.037924,42.6271707,2.4525,158.9961,180.0337,21747.707],[11623.5,.0417573,42.6235768,2.4492,159.055,178.4395,21300.694],[12323.5,.0429247,42.5595308,2.4453,159.1193,181.5554,22165.986],[13023.5,.0394552,42.4864433,2.4454,159.1188,187.1937,23731.56],[13723.5,.034657,42.4859605,2.4501,159.055,189.7732,24454.227],[14423.5,.0330534,42.5524784,2.4547,158.9988,185.9815,23405.665],[15123.5,.0359241,42.6063223,2.4556,158.9887,180.258,21809.688],[15823.5,.04116,42.615442,2.4523,159.0204,177.929,21158.3],[16523.5,.0446325,42.5875919,2.4472,159.0641,179.9476,21717.16],[17223.5,.042822,42.5445237,2.4454,159.0778,184.396,22949.837],[17923.5,.0377092,42.5290125,2.4492,159.0543,187.1821,23725.946],[18623.5,.0347789,42.5510661,2.4539,159.0298,185.2951,23206.353],[19323.5,.0363703,42.5726157,2.4551,159.0247,181.3731,22117.304],[20023.5,.0410873,42.5770769,2.4517,159.0345,179.8304,21688.425],[20723.5,.0452986,42.5702814,2.446,159.046,181.8489,22245.199],[21423.5,.0446331,42.55613,2.4431,159.0494,185.922,23368.851],[22123.5,.0389627,42.5473359,2.4464,159.05,188.6431,24124.928],[22823.5,.0338394,42.5517918,2.452,159.056,186.9302,23656.465],[23523.5,.033213,42.550877,2.4549,159.0616,182.4526,22417.755],[24223.5,.0368447,42.5437066,2.4534,159.0563,180.1432,21780.447],[24923.5,.0418115,42.5490638,2.4487,159.0364,181.8253,22245.485],[25623.5,.0435454,42.5664495,2.4454,159.0194,185.6031,23284.35],[26323.5,.0398032,42.5775096,2.4477,159.035,187.7486,23876.336],[27023.5,.0349641,42.5692058,2.4529,159.074,185.4866,23254.226],[27723.5,.0338628,42.5381613,2.4557,159.098,180.9449,22002.399],[28423.5,.0370288,42.5110777,2.4542,159.0827,179.1938,21526.206],[29123.5,.0422667,42.5237426,2.4494,159.0288,181.8839,22270.863],[29823.5,.0456121,42.5742753,2.4451,158.9753,186.8101,23620.959],[30523.5,.0434536,42.6191698,2.4457,158.9846,190.0429,24505.85],[31223.5,.0381766,42.6197593,2.45,159.0495,188.572,24099.2],[31923.5,.0351192,42.5725668,2.4531,159.1008,183.6797,22749.424],[32623.5,.0361028,42.5171445,2.4527,159.0948,180.5003,21879.607],[33323.5,.0397901,42.5139946,2.4495,159.0296,182.2732,22373.743],[34023.5,.0431198,42.5803347,2.446,158.9547,187.4633,23796.809],[34723.5,.0422013,42.657871,2.4463,158.9607,191.3498,24859.197],[35423.5,.0374412,42.6674317,2.4499,159.0562,189.5807,24366.681],[36123.5,.0339739,42.5847343,2.4531,159.1459,182.7347,22478.106],[36823.5,.034451,42.4671011,2.4536,159.1597,177.1755,20965.705]],halley:[[-18476.5,.9666394,.5980271,162.2699,58.4971,111.6024,-5065.823],[-17776.5,.9668612,.5939081,162.1806,59.1987,112.2959,-5044.752],[-17076.5,.96771,.5784428,162.1279,59.5914,112.6886,-5051.06],[-16376.5,.9681632,.5704052,162.1802,59.2164,112.3229,-5073.778],[-15676.5,.9678316,.576732,162.2749,58.5349,111.6376,-5087.844],[-14976.5,.9670541,.5909882,162.3303,58.136,111.2128,-5084.863],[-14276.5,.9664108,.6023774,162.3023,58.3299,111.3768,-5069.713],[-13576.5,.966508,.5999458,162.1974,59.0257,112.0771,-5055.951],[-12876.5,.9673119,.5850361,162.1094,59.5752,112.6778,-5057.132],[-12176.5,.9679178,.5745586,162.1299,59.4543,112.5998,-5068.442],[-11476.5,.9678536,.5765825,162.2146,58.9585,112.0911,-5076.36],[-10776.5,.9673614,.5859962,162.2787,58.588,111.6633,-5076.448],[-10076.5,.9668901,.5941466,162.2736,58.6155,111.6369,-5071.464],[-9376.5,.966886,.5930427,162.1969,59.0191,112.054,-5067.219],[-8676.5,.9674005,.5831801,162.1214,59.3914,112.5143,-5068.429],[-7976.5,.9678522,.5763782,162.1314,59.3477,112.5283,-5072.625],[-7276.5,.9678952,.5780289,162.1967,59.0687,112.2091,-5075.006],[-6576.5,.9676778,.5835186,162.2504,58.8575,111.9048,-5074.939],[-5876.5,.9674275,.5871963,162.2601,58.8221,111.8058,-5074.216],[-5176.5,.9672617,.5871111,162.2422,58.8591,111.8651,-5074.04],[-4476.5,.9674204,.5866216,162.248,58.9182,111.9171,-5073.936],[-3776.5,.9675709,.5829188,162.2492,58.9402,111.8487,-5073.668],[-3076.5,.9675367,.5807026,162.2522,58.7493,111.5999,-5074.667],[-2376.5,.9672695,.5838305,162.2605,58.4782,111.3633,-5076.906],[-1676.5,.9668539,.5914681,162.2633,58.4048,111.3843,-5078.51],[-976.5,.9666255,.5969719,162.245,58.7479,111.7897,-5076.652],[-276.5,.9669854,.5916464,162.2076,59.3426,112.3318,-5070.874],[423.5,.9677127,.5782078,162.1923,59.5602,112.428,-5067.754],[1123.5,.9680607,.5707999,162.2245,59.1471,111.9559,-5072.795],[1823.5,.9677739,.5751537,162.2739,58.5263,111.3682,-5082.302],[2523.5,.9671045,.5871371,162.301,58.1932,111.1108,-5088.773],[3223.5,.9665749,.5972154,162.2793,58.4421,111.4119,-5085.27],[3923.5,.9667812,.5940257,162.2158,59.1224,112.0701,-5072.152],[4623.5,.9675811,.5795131,162.1803,59.4774,112.3588,-5065.196],[5323.5,.9680191,.5711868,162.2226,59.074,111.9281,-5076.112],[6023.5,.967694,.5767896,162.2961,58.3726,111.2511,-5095.104],[6723.5,.9669008,.5911377,162.3378,57.974,110.8918,-5106.008],[7423.5,.9662265,.6035119,162.3107,58.2229,111.1615,-5096.434],[8123.5,.9663507,.601375,162.2177,59.0285,111.9556,-5067.488],[8823.5,.9672697,.5846976,162.1412,59.6484,112.5521,22530.674],[9523.5,.9679744,.5719414,162.164,59.4732,112.3719,22504.572],[10223.5,.9678955,.5734896,162.2457,58.8452,111.7493,22482.468],[10923.5,.9672736,.5848613,162.3062,58.3788,111.2789,22479.501],[11623.5,.9666539,.5959952,162.2965,58.45,111.3356,22493.192],[12323.5,.9666731,.595302,162.2116,59.0593,111.941,22509.163],[13023.5,.9674562,.58092,162.1305,59.6101,112.5187,22508.637],[13723.5,.96813,.5691006,162.1547,59.4545,112.3952,22492.904],[14423.5,.9680584,.5710921,162.254,58.8162,111.751,22479.877],[15123.5,.9674306,.5829315,162.3369,58.2835,111.1694,22478.13],[15823.5,.9667437,.5951667,162.3466,58.2209,111.0481,22485.497],[16523.5,.9665489,.5977352,162.272,58.6671,111.4823,22494.335],[17223.5,.96705,.5878644,162.1771,59.2021,112.0815,22495.914],[17923.5,.967632,.5778337,162.1651,59.2676,112.2159,22490.549],[18623.5,.967717,.5776793,162.2293,58.9417,111.8817,22486.057],[19323.5,.9674029,.5843651,162.2922,58.6344,111.5016,22485.648],[20023.5,.9670197,.5909181,162.3041,58.5777,111.3723,22487.659],[20723.5,.9668659,.5917093,162.2568,58.7723,111.57,22489.318],[21423.5,.967036,.5870753,162.1968,58.989,111.8755,22489.183],[22123.5,.9674103,.5893943,162.1541,59.0862,111.8275,22488.738],[22823.5,.9664911,.5932972,161.9683,59.4275,112.1036,22489.175],[23523.5,.9658854,.595209,162.0019,60.0636,112.7093,22488.121],[24223.5,.9655231,.5997928,162.0014,60.0773,112.788,22486.797],[24923.5,.9652799,.6050493,161.9949,60.269,113.0584,22486.539],[25623.5,.9654332,.6038874,161.9752,60.6775,113.4553,22488.854],[26323.5,.9659398,.5948934,161.9625,60.893,113.5657,22491.078],[27023.5,.9662105,.5888279,161.9824,60.6108,113.2174,22488.702],[27723.5,.9659432,.5924959,162.0195,60.1144,112.7522,22482.707],[28423.5,.9653064,.603589,162.0415,59.8329,112.5585,22477.999],[29123.5,.9647483,.6141527,162.0213,60.0675,112.8652,22480.092],[29823.5,.964863,.6130232,161.9553,60.7756,113.5608,22490.703],[30523.5,.9656804,.5987389,161.8996,61.3238,114.0227,22499.613],[31223.5,.9663167,.5869947,161.9163,61.1715,113.8105,22494.9],[31923.5,.9662352,.5879587,161.9785,60.608,113.2538,22480.888],[32623.5,.9656238,.5986288,162.0253,60.1869,112.8733,22469.823],[33323.5,.9649993,.6098421,162.0139,60.2851,113.0025,22472.494],[34023.5,.9650294,.6095402,161.9363,60.9251,113.6346,22491.252],[34723.5,.9658703,.5946929,161.8621,61.4995,114.1734,22506.603],[35423.5,.9665994,.5817164,161.8856,61.3271,113.9832,22494.789],[36123.5,.966511,.5832823,161.9808,60.6265,113.29,49014.376],[36823.5,.9657724,.5964105,162.0618,60.0264,112.698,49008.132]],halebopp:[[-18476.5,.996559,.9127997,88.1806,283.0681,130.4577,-1002.722],[-17776.5,.9966859,.8953863,88.7794,282.6117,130.5706,-1023.07],[-17076.5,.9966376,.9021257,89.6849,281.9261,130.5393,-1015.904],[-16376.5,.9964745,.9233842,89.8147,281.8281,130.4136,-992.466],[-15676.5,.9963706,.9361697,89.1753,282.3044,130.334,-978.362],[-14976.5,.9964076,.9318691,88.365,282.9036,130.3469,-983.012],[-14276.5,.9965664,.9135206,87.9779,283.1878,130.4499,-1002.36],[-13576.5,.9967287,.8948946,88.4244,282.8642,130.5774,-1021.406],[-12876.5,.9967311,.8948583,89.3297,282.2142,130.5895,-1021.823],[-12176.5,.9965851,.9107438,89.7131,281.9416,130.4872,-1006.952],[-11476.5,.9964562,.923763,89.3845,282.1716,130.3997,-994.868],[-10776.5,.9964467,.9248435,88.7993,282.5763,130.3859,-993.981],[-10076.5,.9965599,.915027,88.4454,282.8179,130.4463,-1002.83],[-9376.5,.9967051,.9029254,88.6789,282.6619,130.5342,-1013.347],[-8676.5,.9967199,.9020503,89.3323,282.2319,130.5467,-1014.421],[-7976.5,.9965716,.9132816,89.6653,282.0167,130.4652,-1005.923],[-7276.5,.9964182,.9235707,89.4179,282.1717,130.3872,-998.267],[-6576.5,.9963885,.9255768,88.9184,282.4772,130.3672,-996.905],[-5876.5,.9965081,.9199041,88.5472,282.6974,130.405,-1001.01],[-5176.5,.9967047,.9117094,88.5712,282.6848,130.4685,-1006.633],[-4476.5,.9968018,.9086662,88.9437,282.4845,130.4948,-1008.844],[-3776.5,.9967005,.9124597,89.2151,282.3468,130.4608,-1007.1],[-3076.5,.9965475,.9167935,89.1599,282.3705,130.4181,-1005.23],[-2376.5,.9965282,.9180826,88.9624,282.4464,130.399,-1004.917],[-1676.5,.9968335,.9176526,88.8662,282.4748,130.3801,-1005.468],[-976.5,.995138,.9141695,89.4301,282.4706,130.5873,-1005.367],[-276.5,.9949633,.9135296,89.4236,282.4071,130.5567,-1005.408],[423.5,.994945,.9170266,89.4428,282.2438,130.6224,-1005.803],[1123.5,.994998,.9256175,89.4412,282.2441,130.7674,-1006.59],[1823.5,.9950185,.9314237,89.371,282.4879,130.8516,-1007.163],[2523.5,.9949959,.9284033,89.2643,282.8148,130.8054,-1007.104],[3223.5,.9949583,.916425,89.2193,282.9428,130.6498,-1006.496],[3923.5,.9949365,.9057752,89.34,282.6298,130.5237,-1006.072],[4623.5,.9949287,.9113234,89.5339,282.1484,130.5893,-1006.617],[5323.5,.9949194,.9283729,89.5556,282.0949,130.7726,-1007.62],[6023.5,.9949107,.9393345,89.367,282.5269,130.881,-1008.185],[6723.5,.9949139,.93441,89.1096,283.1004,130.8249,-1008.15],[7423.5,.9949406,.9141919,88.9863,283.3691,130.6268,-1007.846],[8123.5,.9949765,.8931603,89.1894,282.9391,130.4363,-1007.796],[8823.5,.9949678,.8947076,89.5974,282.0902,130.4576,-1008.183],[9523.5,.9949103,.9174284,89.769,281.7383,130.6582,-1008.464],[10223.5,.9948622,.9368327,89.5828,282.112,130.8206,-1008.414],[10923.5,.9948602,.9375736,89.2435,282.7845,130.8201,-1008.482],[11623.5,.9949114,.918554,89.0311,283.2004,130.6603,-1009.166],[12323.5,.9949808,.8946881,89.219,282.8385,130.4751,-1010.363],[13023.5,.994976,.8950687,89.7284,281.8663,130.4857,-1010.838],[13723.5,.9948787,.9244465,89.972,281.4056,130.7102,-1009.607],[14423.5,.9947882,.9528307,89.7025,281.9087,130.9188,-1007.821],[15123.5,.9947739,.957632,89.1762,282.8831,130.9444,-1007.337],[15823.5,.9948495,.9350661,88.761,283.6459,130.7706,-1009.157],[16523.5,.9949739,.8997011,88.8304,283.5203,130.5231,-1012.576],[17223.5,.9950229,.8859728,89.4312,282.435,130.4422,-1014.419],[17923.5,.9949303,.9100114,89.8899,281.6123,130.6121,-1012.257],[18623.5,.994813,.9414179,89.736,281.8858,130.822,-1008.608],[19323.5,.9947809,.9502439,89.2081,282.8193,130.8716,-1007.363],[20023.5,.9948612,.9290459,88.74,283.6426,130.7197,-1010.349],[20723.5,.9950122,.8904829,88.7824,283.5691,130.4715,-1016.447],[21423.5,.9950892,.8711238,89.509,282.3073,130.3643,-1020.315],[22123.5,.994976,.8978986,90.2111,281.0944,130.5366,-1016.779],[22823.5,.994795,.9423091,90.1684,281.1671,130.8115,-1009.223],[23523.5,.9947034,.9654964,89.5636,282.2003,130.9493,-1004.603],[24223.5,.9947521,.9535826,88.89,283.3462,130.8636,-1006.609],[24923.5,.9949122,.9148412,88.6672,283.7241,130.6259,-1014.534],[25623.5,.9950387,.8849501,89.2296,282.7765,130.465,-1021.383],[26323.5,.9949648,.9016543,89.9877,281.5047,130.5714,-1018.396],[27023.5,.994783,.9441587,90.0168,281.4556,130.8158,-1008.681],[27723.5,.9946842,.9678336,89.3777,282.5183,130.9436,-1002.545],[28423.5,.9947433,.9539977,88.6053,283.7987,130.8447,-1005.795],[29123.5,.9949403,.9084279,88.2789,284.3386,130.577,-1017.971],[29823.5,.9951316,.865415,88.8736,283.3602,130.3599,-1030.354],[30523.5,.9950996,.8720754,89.9397,281.6134,130.4144,-1029.575],[31223.5,.9948882,.9188242,90.3061,281.0148,130.6684,-1016.536],[31923.5,.9947267,.9554427,89.819,281.8068,130.8644,-1005.181],[32623.5,.9947286,.9551783,89.0386,283.0723,130.8508,-1004.857],[33323.5,.9948906,.9188824,88.5897,283.7986,130.6462,-1016.62],[34023.5,.9950844,.876337,89.0354,283.0805,130.4369,-1031.484],[34723.5,.9950686,.8793333,90.1165,281.344,130.4646,-1031.958],[35423.5,.9948312,.9306652,90.5577,280.6369,130.7242,-1014.87],[36123.5,.9946247,.9765647,89.9829,281.5545,130.9586,-997.699],[36823.5,.9946029,.9817121,88.9677,283.171,130.9697,-994.775]],neowise:[[-18476.5,.9989214,.3013009,128.0894,60.0865,36.6457,7468.295],[-17776.5,.998857,.3167124,129.5846,61.8897,37.6299,7486.622],[-17076.5,.9988639,.306801,130.41,62.9362,38.4166,7519.001],[-16376.5,.9989347,.2841314,129.6658,61.988,38.0464,7526.81],[-15676.5,.9989877,.2732129,128.1874,60.1865,37.0239,7506.765],[-14976.5,.9989852,.2810595,127.3016,59.1544,36.2925,7478.443],[-14276.5,.9989314,.3023321,127.7519,59.6765,36.3706,7463.007],[-13576.5,.9988591,.3213252,129.2365,61.4685,37.2892,7475.267],[-12876.5,.998837,.3179538,130.3811,62.9316,38.2784,7504.077],[-12176.5,.9988877,.2974792,130.1526,62.6322,38.3188,7517.874],[-11476.5,.9989459,.2830215,129.037,61.2104,37.5733,7508.741],[-10776.5,.9989642,.2842709,128.1396,60.1108,36.8612,7490.213],[-10076.5,.9989366,.2983521,128.2138,60.2008,36.742,7478.042],[-9376.5,.9988821,.3134375,129.2429,61.4786,37.3683,7483.992],[-8676.5,.9988548,.3118421,130.2173,62.7452,38.2118,7503.524],[-7976.5,.9988929,.2938145,130.0634,62.5402,38.3076,7514.191],[-7276.5,.9989511,.2792693,129.0016,61.1599,37.6081,7507.188],[-6576.5,.9989807,.2788511,128.0114,59.9224,36.8298,7491.82],[-5876.5,.9989698,.291066,127.8362,59.708,36.5247,7479.846],[-5176.5,.9989256,.306926,128.5913,60.6504,36.8978,7480.075],[-4476.5,.9988822,.3114364,129.5543,61.9023,37.6401,7491.636],[-3776.5,.9988869,.3004318,129.7279,62.1343,37.949,7500.326],[-3076.5,.9989261,.288813,129.1048,61.3015,37.5825,7498.081],[-2376.5,.9989578,.287206,128.4237,60.4109,37.0373,7490.12],[-1676.5,.9989625,.2955172,128.272,60.2151,36.7804,7483.816],[-976.5,.9989343,.307468,128.8025,60.9138,37.0335,7484.25],[-276.5,.998887,.3117735,129.5861,61.985,37.6574,7491.241],[423.5,.9988673,.3031463,129.8488,62.3558,38.0471,7497.041],[1123.5,.9988927,.2920527,129.4435,61.7765,37.8651,7496.498],[1823.5,.9989342,.2880115,128.8771,60.9754,37.42,7492.414],[2523.5,.9989674,.291772,128.5983,60.5831,37.0914,7488.84],[3223.5,.9989736,.299269,128.7637,60.8212,37.0889,7488.105],[3923.5,.9989406,.3033107,129.1697,61.4253,37.3945,7489.948],[4623.5,.998899,.299835,129.3569,61.7147,37.666,7491.399],[5323.5,.9989014,.2945046,129.2061,61.4689,37.6385,7490.949],[6023.5,.9989598,.2927879,129.0004,61.1188,37.4508,7489.909],[6723.5,.9990702,.293803,128.9317,60.9921,37.3185,7489.277],[7423.5,.9991758,.2946431,128.9376,61.0099,37.2795,7489.179],[8123.5,.9991335,.2951188,128.9956,61.0296,37.3057,7489.116],[8823.5,.9992114,.2956303,129.1718,61.1023,37.3839,7489.532],[9523.5,.9992788,.2931074,129.0805,61.0542,37.2984,7490.713],[10223.5,.9992789,.2896741,128.7238,60.8574,37.0895,7491.056],[10923.5,.9992312,.2888016,128.4098,60.6768,36.9441,7489.295],[11623.5,.9991736,.2922138,128.4679,60.7127,37.0226,7486.029],[12323.5,.9991528,.2980491,129.0187,61.0565,37.3484,7484.515],[13023.5,.9991976,.2991915,129.5619,61.409,37.6075,7488.543],[13723.5,.9992595,.2921711,129.3773,61.285,37.4205,7495],[14423.5,.9992774,.2839486,128.5722,60.7472,36.9415,7496.594],[15123.5,.9992457,.2815812,127.8153,60.2474,36.5796,7490.917],[15823.5,.9991862,.2872931,127.7184,60.1838,36.6155,7480.956],[16523.5,.9991392,.2980742,128.5011,60.7126,37.1,7474.512],[17223.5,.9991535,.3036777,129.5166,61.425,37.6419,7480.188],[17923.5,.9992124,.2968016,129.6488,61.5198,37.6199,7493.075],[18623.5,.9992474,.2860706,128.8243,60.9265,37.0953,7498.331],[19323.5,.9992332,.2821967,127.9019,60.277,36.6275,7490.777],[20023.5,.9991818,.2886207,127.7189,60.1498,36.6229,7475.603],[20723.5,.9991282,.3022267,128.6333,60.7991,37.1969,7465.106],[21423.5,.99913,.3108355,130.0059,61.8163,37.962,7473.884],[22123.5,.9991965,.302402,130.4131,62.1284,38.0774,7497.491],[22823.5,.9992563,.2856866,129.4402,61.3844,37.3973,7511.61],[23523.5,.9992652,.2760904,128.0207,60.3367,36.613,7504.907],[24223.5,.9992254,.2794981,127.2905,59.8139,36.3214,7483.388],[24923.5,.9991642,.2936427,127.9064,60.2565,36.7517,7463.44],[25623.5,.9991398,.3061886,129.3875,61.361,37.5928,7466.864],[26323.5,.9991875,.3010016,130.0779,61.8965,37.8921,7493.842],[27023.5,.9992472,.2841462,129.1721,61.1931,37.2573,7512.196],[27723.5,.99926,.2740654,127.617,60.0304,36.4108,7502.921],[28423.5,.9992187,.2787203,126.7805,59.4266,36.0842,7472.888],[29123.5,.9991454,.2964808,127.4929,59.942,36.5806,7442.951],[29823.5,.9990984,.3151842,129.3901,61.3768,37.675,7442.378],[30523.5,.9991361,.3143074,130.7066,62.4304,38.3619,7479.046],[31223.5,.9992134,.2947763,130.2002,62.0177,37.9028,7514.01],[31923.5,.9992528,.2785189,128.5892,60.7497,36.9223,7515.471],[32623.5,.9992338,.2776971,127.3741,59.835,36.3387,7487.217],[33323.5,.9991724,.2922801,127.6606,60.0482,36.6093,7452.559],[34023.5,.9991202,.3112776,129.3906,61.3809,37.6309,7446.705],[34723.5,.9991474,.3120993,130.8525,62.5722,38.4229,7487.322],[35423.5,.9992305,.290156,130.3456,62.1508,37.9451,7532.598],[36123.5,.9992819,.2695588,128.3051,60.5255,36.7035,7535.933],[36823.5,.9992678,.2666407,126.4898,59.1655,35.8341,7496.936]]},br={phobos:{of:"mars",p:[9379.17339265,.00369483951143,5.75895274748,.0156164769677,.0051294717062,3.00828652711,-.00743129432022,3.03742542256,19.7020576386,1.67996418876,.444852333459,-.0525099431312,1],r:11.08,name:"Phobos",P:.3187},deimos:{of:"mars",p:[23457.2395209,305594175423e-16,.133295840117,154667305981e-16,.031276149347,.227593647186,-.000315464522281,-2.4810229547,4.97701376641,.0150769650874,.432142837719,-.0547595269285,1],r:6.2,name:"Deimos",P:1.2625},enceladus:{of:"saturn",p:[237998.734684,.00460130573109,2.22534584976,.00590067563578,.00177409499749,-1.62247881208,804779670403e-18,2.47972751119,4.58553669436,0,.0838052920471,.462803311325,1,.00124669527308,.00402943472204,.00155890579736],r:252.1,name:"Enceladus",P:1.370218},titan:{of:"saturn",p:[122185980345e-5,.0287215317042,2.86542310194,246993309785e-16,.00588826845574,-.26927718187,-229538709825e-16,-.563678800494,.394042570995,0,.0846230057509,.45231303594,1],r:2574.76,name:"Titan",P:15.945448},charon:{of:"pluto",p:[19595.8014252,0,.0656091448032,-163115244374e-17,.0037115397312,-1.64791725184,-245376050652e-18,-.674691697889,.983711729692,0,-.68047205424,.620853468359,-1],r:606,name:"Charon",P:6.387222},rhea:{of:"saturn",p:[527068.30153,0,-.287652232844,.000502198852725,.00578360104992,-.851921848074,-.000480589955612,.213486314634,1.39085367991,0,.0856424029293,.461929864121,1],r:763.5,name:"Rhea",P:4.517503},iapetus:{of:"saturn",p:[35608790609e-4,.0283522598394,3.62921611177,475476255371e-17,.120812395041,-1.1424348767,-600550693252e-17,.991281417608,.0792020877321,0,.0733933661031,.216838564389,1],r:734.3,name:"Iapetus",P:79.331002},dione:{of:"saturn",p:[377386.355493,0,.438402503781,.00146592172547,.00256337616759,-2.15840792492,31242564726e-17,2.38645217937,2.295717619,0,.0837234177059,.463907064686,1],r:561.4,name:"Dione",P:2.736916},tethys:{of:"saturn",p:[294671.703625,0,-.234167473534,3.4404894962,.0190418288114,-2.44565783827,-.00345312283046,2.59054276228,3.32830641753,0,.0855071929198,.462408218362,1,.0281259034598,-.0231379983518,.000243543488675],r:531.1,name:"Tethys",P:1.887802},triton:{of:"neptune",p:[354751.612389,0,-.162337582002,257879751277e-16,.402646605454,-2.67506944503,-251375071015e-16,1.48736039686,1.06914089886,0,-.357019621332,.308031133297,-1],r:1352.6,name:"Triton",P:5.8792},titania:{of:"uranus",p:[436307.70068,0,-3.98296104611,-290194054567e-16,.00107774290342,-1.62981029376,-.000103814549966,-1.45690948097,.721718325189,0,.211434041913,.967871555754,-1],r:788.9,name:"Titania",P:8.705869},oberon:{of:"uranus",p:[583455.452599,0,.748036843213,.00011651045245,.0013838408823,1.15607892102,-784769195893e-16,-.217950638648,.466691999565,0,.211366252583,.967831022025,-1],r:761.4,name:"Oberon",P:13.463237},umbriel:{of:"uranus",p:[265981.77718,.00390172034051,-.319560417416,.000139956425283,.000267381546498,3.1202452833,.000264754540844,-1.98639447219,1.51614786386,0,.212053090152,.967939162593,-1],r:584.7,name:"Umbriel",P:4.144177},ariel:{of:"uranus",p:[190932.265199,.000281424237679,.101036829024,.000586175655688,.000358130797221,2.81995956388,-404060565849e-18,-2.82673236955,2.49295234137,0,.212140656897,.967895726679,-1],r:578.9,name:"Ariel",P:2.520379}};var Oa=1495978707e-1,Is=Math.PI/180,_c=.01720209895,Sc=23.4392911*Is,gc=Math.cos(Sc),vc=Math.sin(Sc),Ps={mercury:"Mercury",venus:"Venus",earth:"Earth",mars:"Mars",jupiter:"Jupiter",saturn:"Saturn",uranus:"Uranus",neptune:"Neptune",pluto:"Pluto"},e5=new Set(["io","europa","ganymede","callisto"]),yl=e=>[e.x*Oa,(gc*e.y+vc*e.z)*Oa,(gc*e.z-vc*e.y)*Oa];function t5(e,t){if(t>=1){let a=Math.asinh(e/t);for(let r=0;r<40;r++){let n=(t*Math.sinh(a)-a-e)/(t*Math.cosh(a)-1);if(a-=n,Math.abs(n)<1e-11)break}return a}e-=Math.round(e/(2*Math.PI))*2*Math.PI;let i=t<.8?e:Math.PI*Math.sign(e||1);for(let a=0;a<60;a++){let r=(i-t*Math.sin(i)-e)/(1-t*Math.cos(i));if(i-=r,Math.abs(r)<1e-11)break}return i}function Rs(e,t,i,a,r,n){let s=t5(n,t),o=t<1?e*(Math.cos(s)-t):e*(Math.cosh(s)-t),c=t<1?e*Math.sqrt(1-t*t)*Math.sin(s):-e*Math.sqrt(t*t-1)*Math.sinh(s),h=Math.cos(r),u=Math.sin(r),p=Math.cos(a),d=Math.sin(a),m=Math.cos(i),_=o*h-c*u,S=o*u+c*h;return[_*p-S*m*d,_*d+S*m*p,S*Math.sin(i)]}var Cs=(e,t,i=_c)=>{let a=e[2]/(1-e[1]);return Rs(a,e[1],e[3]*Is,e[4]*Is,e[5]*Is,i/Math.abs(a)**1.5*(t-e[6]))};function hn(e,t,i=_c){let a=0,r=e.length-1;if(t<=e[0][0])return Cs(e[0],t,i);if(t>=e[r][0])return Cs(e[r],t,i);for(;r-a>1;){let c=a+r>>1;e[c][0]>t?r=c:a=c}let n=(t-e[a][0])/(e[r][0]-e[a][0]),s=Cs(e[a],t,i),o=Cs(e[r],t,i);return s.map((c,h)=>c*(1-n)+o[h]*n)}function i5(e,t){let[i,a,r,n,s,o,c,h,u,p,d,m,_,S,v,f]=e,x=_*Math.sqrt(1-d*d-m*m),b=Math.hypot(d,m),y=[-m/b,d/b,0],w=[-x*y[1],x*y[0],d*y[1]-m*y[0]],E=r+n*t,g=o+c*t,T=h+u*t+p*1e-10*t*t+(f?S*Math.sin(f*t)+v*Math.cos(f*t):0),C=Rs(i,a,s,g,E-g,T-E);return[C[0]*y[0]+C[1]*w[0]+C[2]*d,C[0]*y[1]+C[1]*w[1]+C[2]*m,C[1]*w[2]+C[2]*x]}var Ac=br;function yc(e){return{at(t,i){return Ps[t]?yl(e.HelioVector(Ps[t],i)):t==="moon"?yl(e.GeoMoon(i)):e5.has(t)?yl(e.JupiterMoons(i)[t]):br[t]?i5(br[t].p,i.tt):Ua[t]?hn(Ua[t],i.tt).map(a=>a*Oa):[0,0,0]},period(t){return Ps[t]?e.PlanetOrbitalPeriod(Ps[t]):t==="moon"?27.32:br[t]?2*Math.PI/br[t].p[8]:{io:1.769,europa:3.551,ganymede:7.155,callisto:16.689}[t]}}}var Mc=e=>fetch(e).then(t=>{if(!t.ok)throw Error(e);return t.arrayBuffer()}),ta=(e,t,i,a)=>e.setAttribute(t,new Lt(i,a)),xc="vec4 sky(vec3 d){ vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*d,1.); return vec4(c.xy,c.w*.999999,c.w); }";async function Tc(e,t,i){let a=new xt().makeBasis(i(1,0,0),i(0,1,0),i(0,0,1)),r={milky:null,stars:null,px:{value:2},fade:{value:1}},n=new Float32Array(await Mc(t+"data/stars.bin")),s=n.length/5,o=new Float32Array(s*3),c=new Float32Array(s*4),h=new J,u=[[-.3,.62,.75,1],[0,.8,.88,1],[.4,1,.97,.92],[.8,1,.87,.68],[1.4,1,.72,.46],[2,1,.56,.34]];for(let d=0;d<s;d++){h.set(n[d*5],n[d*5+1],n[d*5+2]).applyMatrix4(a).toArray(o,d*3);let m=n[d*5+3],_=Math.min(1.99,Math.max(-.3,n[d*5+4])),S=1;for(;u[S][0]<_;)S++;let v=(_-u[S-1][0])/(u[S][0]-u[S-1][0]);for(let f=0;f<3;f++)c[d*4+f]=u[S-1][f+1]*(1-v)+u[S][f+1]*v;c[d*4+3]=m}let p=new Ut;return ta(p,"position",o,3),ta(p,"tint",c,4),r.stars=new Da(p,new Dt({depthWrite:!1,depthTest:!1,blending:di,uniforms:{px:r.px,fade:r.fade},vertexShader:`attribute vec4 tint; uniform float px; varying vec4 c; ${xc} void main(){ gl_Position=sky(position); float k=6.2-tint.w; gl_PointSize=px*(.9+.1*k+.022*k*k); c=vec4(tint.rgb,clamp(.12+.15*k,0.,.9)); }`,fragmentShader:"varying vec4 c; uniform float fade; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*fade*smoothstep(1.,.25,d)); }"})),r.stars.frustumCulled=!1,r.stars.renderOrder=-9,e.add(r.stars),r}function Ec(e,t,i){let a=new ri(new nn(1,48,32),new Dt({side:ii,depthWrite:!1,depthTest:!1,uniforms:{fade:{value:1},map:{value:t},x:{value:i(1,0,0)},y:{value:i(0,1,0)},z:{value:i(0,0,1)}},vertexShader:`varying vec3 d; ${xc} void main(){ d=position; gl_Position=sky(position); }`,fragmentShader:"varying vec3 d; uniform sampler2D map; uniform float fade; uniform vec3 x,y,z; void main(){ vec3 n=normalize(d); float a=atan(dot(n,y),dot(n,x))/6.2831853; vec2 uv=vec2(fract(.5-a),.5+asin(clamp(dot(n,z),-1.,1.))/3.14159265); vec3 c=textureLod(map,uv,0.).rgb; gl_FragColor=vec4(mix(vec3(dot(c,vec3(.33))),c,.6)*vec3(.17,.16,.19)*fade+vec3(.012,.008,.018),1.); }"}));return a.frustumCulled=!1,a.renderOrder=-10,e.add(a),a}async function bc(e,t,i){let a=new Float32Array(await Mc(t+"data/belt.bin")),r=a.length/8,n=new Float32Array(r*4),s=new Float32Array(r*3),o=new Float32Array(r*3),c=new Float32Array(r*2);for(let d=0;d<r;d++){let[m,_,S,v,f,x,b,y]=a.subarray(d*8,d*8+8),w=Math.cos(f),E=Math.sin(f),g=Math.cos(v),T=Math.sin(v),C=Math.cos(S),G=Math.sin(S),N=Math.sqrt(1-_*_);n.set([_,x,.01720209895/m**1.5,0],d*4),s.set([m*(w*g-E*C*T),m*E*G,-m*(w*T+E*C*g)],d*3),o.set([m*N*(-E*g-w*C*T),m*N*w*G,-m*N*(-E*T+w*C*g)],d*3),c.set([y,y===3?Math.max(0,7.6-b)/4:Math.max(0,(y===2?18:12.6)-b)/5],d*2)}let h=new Ut;ta(h,"position",s,3),ta(h,"q",o,3),ta(h,"el",n,4),ta(h,"kind",c,2);let u={days:{value:0},origin:{value:new J},px:{value:1},fade:{value:1},core:{value:1},scale:{value:i}},p=new Da(h,new Dt({transparent:!0,depthWrite:!1,blending:di,uniforms:u,vertexShader:`attribute vec3 q; attribute vec4 el; attribute vec2 kind; uniform float days,px,fade,scale,core; uniform vec3 origin; varying vec4 c;
void main(){ float M=mod(el.y+el.z*days+3.14159265,6.2831853)-3.14159265, e=el.x, E=M+e*sin(M)*(1.+e*cos(M)); if(e>.75) E=M>0.?max(E,.6):min(E,-.6);
 for(int i=0;i<6;i++) E-=(E-e*sin(E)-M)/(1.-e*cos(E));
 vec3 w=(position*(cos(E)-e)+q*sin(E))*scale-origin; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_PointSize=px;
 vec3 t=kind.x<.5?vec3(.86,.74,.62):kind.x<1.5?vec3(.62,.78,.7):kind.x<2.5?vec3(1.,.66,.45):vec3(.6,.76,1.); c=vec4(t,fade*(.7+.3*min(kind.y,1.))*(kind.x<2.5?core:1.)); }`,fragmentShader:"varying vec4 c; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(c.rgb,c.a*smoothstep(1.,.5,d)); }"}));return p.frustumCulled=!1,p.renderOrder=-3,e.add(p),{mesh:p,u,count:r}}function wc(e,t,i,a,r){let n={};for(let s of t){let o=[];for(let[_,S]of Object.entries(Ac))S.of===s&&!i.has(_)&&o.push({key:"m:"+_,name:S.name,r:S.r||5,days:S.P,at:v=>a.at(_,v)});if(s==="jupiter"&&o.push({key:"m:callisto",name:"Callisto",r:2410.3,days:16.689,at:_=>a.at("callisto",_)}),!o.length)continue;let c=o.length,h=new Float32Array(c*3),u=new Float32Array(o.map(_=>_.r*r)),p=new Ut;ta(p,"position",h,3),ta(p,"rad",u,1),p.attributes.position.setUsage(ys);let d={px:{value:2},h:{value:800},sun:{value:new J(1,0,0)},fade:{value:1}},m=new Da(p,new Dt({transparent:!0,uniforms:d,vertexShader:"attribute float rad; uniform float px,h; varying float s; varying float a; void main(){ vec4 v=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; float d=rad*2.*projectionMatrix[1][1]*h*.5/max(1e-6,gl_Position.w); s=max(px*(rad>.005?1.6:1.),d); a=rad>.005?1.:.8; gl_PointSize=s; }",fragmentShader:"uniform vec3 sun; uniform float px,fade; varying float s; varying float a; void main(){ vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.); float r=dot(q,q); if(r>1.) discard; vec3 n=vec3(q,sqrt(1.-r)); vec3 l=normalize(mat3(viewMatrix)*sun); float day=mix(1.,smoothstep(-.05,.8,dot(n,l)),smoothstep(px*2.,px*5.,s)); gl_FragColor=vec4(vec3(.93,.9,.84)*(.05+.95*day),a*fade*smoothstep(1.,.7,r)); }"}));m.frustumCulled=!1,e.add(m),n[s]={points:m,u:d,list:o,pos:h,made:null}}return n}function Pc(e){let i=new Float32Array(246),a=[];for(let h=0;h<=40;h++)i.set([h/40,-1,0,h/40,1,0],h*6),h<40&&a.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);let r=new Ut;ta(r,"position",i,3),r.setIndex(new Lt(new Uint16Array(a),1));let n="uniform vec3 head,away,back; uniform float len,wide,bend; varying vec2 q; void main(){ float s=position.x; vec3 p=head+away*len*s+back*len*bend*s*s, t=normalize(away+back*bend*2.*s), side=normalize(cross(t,cameraPosition-p)); p+=side*position.y*len*wide*(.035+.965*pow(s,.8)); q=vec2(s,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",s="uniform vec3 color; uniform float power; varying vec2 q; void main(){ float a=power*pow(1.-q.x,1.7)*exp(-q.y*q.y*4.5)*smoothstep(0.,.02,q.x)*(1.-smoothstep(.75,1.,abs(q.y))); gl_FragColor=vec4(color,a); }",o=(()=>{let h=document.createElement("canvas");h.width=h.height=64;let u=h.getContext("2d"),p=u.createRadialGradient(32,32,0,32,32,32);return p.addColorStop(0,"#fff"),p.addColorStop(.12,"rgba(225,255,240,.75)"),p.addColorStop(.4,"rgba(150,235,205,.18)"),p.addColorStop(1,"rgba(120,220,200,0)"),u.fillStyle=p,u.fillRect(0,0,64,64),new Es(h)})();return{make:()=>{let h=(_,S)=>{let v={head:{value:new J},away:{value:new J},back:{value:new J},len:{value:1},wide:{value:S},bend:{value:0},power:{value:1},color:{value:new ut(_).convertLinearToSRGB()}},f=new ri(r,new Dt({vertexShader:n,fragmentShader:s,uniforms:v,transparent:!0,depthWrite:!1,side:ei,blending:di}));return f.frustumCulled=!1,e.add(f),{m:f,u:v}},u=h("#7fb4ff",.05),p=h("#ffe9c4",.17),d=new xs(new rn({map:o,blending:di,transparent:!0,depthWrite:!1}));e.add(d);let m={pos:new J,away:new J,back:new J,len:0,power:0,coma:d,show(_,S,v){if(u.m.visible=p.m.visible=d.visible=_,!!_){for(let[f,x,b]of[[u,1,.02],[p,.8,.32]])f.u.head.value.copy(S),f.u.away.value.copy(m.away),f.u.back.value.copy(m.back),f.u.len.value=m.len*x,f.u.bend.value=b,f.u.power.value=m.power*(f===u?.7:.8);d.position.copy(S),d.scale.setScalar(Math.max(m.len*.1,v*9)),d.material.opacity=Math.min(1,m.power)}}};return m.show(!1),m}}}var Cc={voyager1:[[-8148.5,.7972663,1.0080746,1.0381,343.2082,359.1573,-8153.563],[-7828.5,.7981868,1.0074101,1.0378,343.0108,359.3529,-8153.368],[-7748.5,.7992276,1.0051303,1.0425,342.7457,359.6171,-8152.832],[-7668.5,.8031913,.9934515,1.0643,341.7674,.531,-8150.167],[-7648.5,.8065201,.9827367,1.0841,340.9904,1.2395,-8147.689],[-7628.5,.8153921,.9534569,1.14,339.0564,2.9875,-8140.742],[-7608.5,.9307977,.641429,2.0163,324.5898,17.5483,-8042.269],[-7588.5,2.3776004,5.1638579,2.5046,113.7411,358.3988,-7709.202],[-7568.5,2.3194717,5.1654653,2.4823,113.5735,358.5727,-7710.287],[-7528.5,2.2814664,5.1669408,2.4737,113.494,358.6499,-7711.249],[-7448.5,2.2625949,5.1681246,2.4693,113.438,358.7,-7711.948],[-7288.5,2.2539065,5.1695794,2.4674,113.3981,358.7409,-7712.445],[-7128.5,2.2525139,5.1705743,2.467,113.3846,358.7619,-7712.55],[-7048.5,2.2551566,5.1695371,2.467,113.3858,358.7635,-7712.167],[-7008.5,2.2661622,5.1634168,2.4677,113.4238,358.7248,-7710.403],[-6988.5,6.8125746,6.7931514,31.7997,178.4745,316.5874,-7377.208],[-6968.5,3.7753797,8.7774701,35.8103,178.9876,338.3197,-7315.627],[-6888.5,3.7431609,8.778292,35.7682,178.9761,338.3134,-7317.093],[-6568.5,3.7362627,8.7813754,35.7529,178.9687,338.3436,-7317.298],[-5928.5,3.7324414,8.7857176,35.7654,178.9881,338.3472,-7317.773],[-5288.5,3.7272971,8.7815972,35.789,179.0407,338.278,-7318.799],[-4648.5,3.7213442,8.7657529,35.8003,179.0728,338.1921,-7319.353],[-4008.5,3.7191439,8.751518,35.7855,179.0185,338.1977,-7318.454],[-3368.5,3.7237901,8.7572536,35.7587,178.9075,338.3127,-7316.904],[-2728.5,3.7321887,8.7809994,35.7447,178.8432,338.4304,-7316.336],[-2088.5,3.7386407,8.8061354,35.7541,178.8923,338.4477,-7317.516],[-1448.5,3.7377688,8.8128963,35.7843,179.0598,338.3174,-7320.116],[-808.5,3.7267471,8.7857885,35.8178,179.2558,338.0889,-7322.351],[-168.5,3.7110618,8.7343594,35.8231,179.2874,337.9532,-7321.436],[471.5,3.7050021,8.70462,35.7895,179.0675,338.0806,-7317.254],[1111.5,3.7145987,8.7254382,35.7487,178.7848,338.3641,-7313.493],[1751.5,3.7324254,8.7797209,35.7313,178.6578,338.5786,-7313.002],[2391.5,3.7472698,8.8320536,35.7449,178.7622,338.5896,-7315.997],[3031.5,3.7486853,8.8457491,35.7827,179.0554,338.367,-7320.806],[3671.5,3.7322824,8.7998815,35.8196,179.3442,338.0393,-7323.74],[4311.5,3.7109036,8.7286579,35.8175,179.3271,337.9247,-7321.091],[4951.5,3.707431,8.708036,35.7753,178.9765,338.1827,-7314.924],[5591.5,3.7253162,8.7584115,35.7367,178.641,338.5543,-7311.274],[6231.5,3.7502682,8.8390671,35.7322,178.6006,338.7288,-7313.127],[6871.5,3.7664496,8.8987453,35.7653,178.9037,338.5769,-7319.681],[7511.5,3.7605673,8.8902532,35.8216,179.411,338.1385,-7327.233],[8151.5,3.7299171,8.7970201,35.8634,179.7804,337.6737,-7329.639],[8791.5,3.6977323,8.6885096,35.8481,179.6432,337.6054,-7323.422],[9431.5,3.693921,8.6661763,35.7919,179.1212,338.003,-7314.266],[10071.5,3.717554,8.7356171,35.7488,178.6993,338.4709,-7309.875],[10711.5,3.7476764,8.8330614,35.7456,178.6672,338.658,-7312.514],[11351.5,3.7635271,8.8909277,35.7828,179.0445,338.4378,-7320.292],[11991.5,3.7506416,8.8578563,35.8402,179.6086,337.9166,-7327.853],[12631.5,3.7126337,8.7373488,35.8668,179.8626,337.5124,-7327.163],[13271.5,3.6841496,8.6377801,35.8233,179.4378,337.7031,-7316.467],[13911.5,3.6950591,8.6626551,35.7528,178.7053,338.3512,-7305.632],[14551.5,3.7357458,8.7889817,35.7155,178.2935,338.8951,-7303.437],[15191.5,3.7784899,8.9298025,35.7286,178.4423,338.9921,-7310.613],[15831.5,3.7966404,8.9974592,35.7861,179.0752,338.5719,-7323.103],[16471.5,3.7735763,8.9325908,35.8606,179.8486,337.8335,-7333.059],[17111.5,3.7228745,8.7707316,35.8893,180.135,337.3472,-7331.186],[17751.5,3.6928482,8.6662531,35.8377,179.6106,337.6165,-7318.429],[18391.5,3.7095662,8.7114298,35.7681,178.854,338.3128,-7307.779],[19031.5,3.7527942,8.8480793,35.7422,178.5566,338.7699,-7307.767],[19671.5,3.7906421,8.9748704,35.7726,178.9082,338.6713,-7317.837],[20311.5,3.7955459,9.0000315,35.8464,179.7206,338.0387,-7331.77],[20951.5,3.7526748,8.8688502,35.9211,180.4882,337.2104,-7338.822],[21591.5,3.688387,8.6591136,35.9203,180.4805,336.8965,-7329.776],[22231.5,3.6633295,8.5681565,35.8338,179.5737,337.5016,-7311.167],[22871.5,3.6967758,8.6667856,35.7494,178.6019,338.4562,-7299.068],[23511.5,3.7567488,8.8575508,35.7224,178.2679,339.0213,-7300.457],[24151.5,3.8040891,9.0152281,35.7581,178.7101,338.8898,-7313.244],[24791.5,3.8085615,9.0391788,35.8405,179.6652,338.1385,-7329.678],[25431.5,3.7605306,8.8904837,35.9131,180.4419,337.2828,-7336.276],[26071.5,3.7008994,8.694532,35.8932,180.2336,337.161,-7324.5],[26711.5,3.6927837,8.6590121,35.8025,179.2228,337.9382,-7306.37],[27351.5,3.74168,8.8104114,35.7393,178.4497,338.8021,-7299.349],[27991.5,3.8074695,9.0235283,35.742,178.4849,339.0845,-7307.61],[28631.5,3.8465505,9.1574383,35.8089,179.3058,338.5998,-7326.082],[29271.5,3.826793,9.1041395,35.9188,180.5272,337.5219,-7344.199],[29911.5,3.7502935,8.8620235,35.9958,181.3102,336.5324,-7346.757],[30551.5,3.6798337,8.6289719,35.9491,180.8394,336.572,-7328.551],[31191.5,3.6771941,8.6104291,35.8346,179.5896,337.5696,-7306.975],[31831.5,3.7314869,8.7794351,35.7651,178.745,338.5159,-7299.437],[32471.5,3.7965477,8.9904275,35.7721,178.8339,338.749,-7308.538],[33111.5,3.8287412,9.1015382,35.8452,179.7193,338.1794,-7327.191],[33751.5,3.7964712,9.0054979,35.9473,180.8407,337.1254,-7341.635],[34391.5,3.7141016,8.7406925,35.9838,181.2153,336.4364,-7336.07],[35031.5,3.6617205,8.5636797,35.8923,180.2463,336.966,-7312.137],[35671.5,3.6929925,8.6548284,35.7728,178.8213,338.2715,-7292.272],[36491.5,3.8012131,8.9998098,35.7242,178.171,339.3054,-7294.439]],voyager2:[[-8164.5,.7239629,1.0029581,4.8295,327.7921,11.668,-8159.762],[-7844.5,.7243521,1.0025069,4.8346,327.7498,11.7393,-8159.593],[-7684.5,.7261685,.9976634,4.8722,327.5379,11.929,-8158.528],[-7604.5,.7293833,.9870801,4.9436,327.269,12.1241,-8156.171],[-7564.5,.7334101,.9731576,5.0349,326.9986,12.3036,-8152.924],[-7524.5,.7441901,.9351731,5.2891,326.4048,12.6751,-8143.618],[-7504.5,.7606395,.8773931,5.7061,325.6478,13.1368,-8128.66],[-7484.5,.8555618,.5719756,9.1405,322.4377,15.6987,-8030.997],[-7464.5,1.4960244,4.9903532,2.6529,120.4135,349.9834,-7684.968],[-7444.5,1.3859186,5.0113746,2.6033,120.0127,350.6571,-7688.851],[-7404.5,1.3318039,5.0218056,2.5751,119.7378,350.9908,-7691.825],[-7324.5,1.3050847,5.028427,2.5601,119.5442,351.1928,-7693.936],[-7164.5,1.2928878,5.0342093,2.5528,119.4065,351.3466,-7695.332],[-6844.5,1.2904204,5.0387753,2.5506,119.3348,351.4623,-7695.595],[-6764.5,1.2944431,5.0347659,2.5507,119.3432,351.4701,-7694.079],[-6724.5,1.3077314,5.0176972,2.5513,119.3803,351.4571,-7688.676],[-6704.5,1.4729653,4.8615469,2.5502,119.3004,352.3105,-7624.569],[-6684.5,3.5308872,9.6000156,2.6726,77.1403,112.6945,-6729.573],[-6644.5,3.4774827,9.6002207,2.6658,77.4287,112.4197,-6729.724],[-6484.5,3.4567701,9.6007831,2.664,77.4913,112.3714,-6729.836],[-6164.5,3.4511285,9.6030715,2.6633,77.5064,112.3888,-6729.658],[-5524.5,3.4461677,9.6066961,2.6629,77.5109,112.4065,-6729.994],[-5204.5,3.443729,9.6053499,2.6632,77.5106,112.395,-6730.485],[-5124.5,3.4448623,9.6034114,2.6638,77.5106,112.3894,-6730.181],[-5104.5,3.4483083,9.6006608,2.6648,77.511,112.3863,-6729.283],[-5084.5,5.8338062,14.4075242,2.4972,260.462,313.8033,-6243.757],[-4924.5,5.8067719,14.4050229,2.493,260.4643,313.7728,-6246.674],[-4284.5,5.8034491,14.394117,2.4973,260.4802,313.7161,-6247.341],[-3964.5,5.8019705,14.3870729,2.4979,260.4833,313.6921,-6247.522],[-3804.5,5.8081201,14.3806161,2.4994,260.4967,313.6686,-6246.028],[-3784.5,5.8451487,14.3594833,2.5063,260.5562,313.5936,-6237.351],[-3764.5,6.2949214,21.2430557,78.8355,101.6326,130.0781,-6088.162],[-3444.5,6.2841512,21.2373423,78.8126,101.6327,130.0563,-6090.441],[-2804.5,6.2865837,21.2306031,78.7785,101.6282,130.043,-6089.989],[-2164.5,6.2884247,21.2348582,78.7231,101.6157,130.0546,-6089.538],[-1524.5,6.289178,21.2522216,78.6827,101.6034,130.0855,-6089.948],[-884.5,6.2884458,21.2742321,78.7014,101.6109,130.1146,-6091.531],[-244.5,6.2856943,21.2798745,78.7935,101.6516,130.1116,-6093.186],[395.5,6.2817027,21.2560511,78.8879,101.6976,130.072,-6092.865],[1035.5,6.2788959,21.2213153,78.8981,101.7028,130.0323,-6090.443],[1675.5,6.2790563,21.2022323,78.8241,101.6603,130.0224,-6087.831],[2315.5,6.2825363,21.2116435,78.7211,101.5977,130.0463,-6086.912],[2955.5,6.2882701,21.2477085,78.6573,101.5572,130.0899,-6088.721],[3595.5,6.2926725,21.2875315,78.6936,101.5816,130.1204,-6092.495],[4235.5,6.2906265,21.2900301,78.821,101.6695,130.1029,-6094.686],[4875.5,6.2827794,21.2463375,78.916,101.7368,130.0515,-6092.395],[5515.5,6.2764834,21.1997307,78.8858,101.7146,130.0187,-6087.723],[6155.5,6.2770989,21.1893091,78.7589,101.6193,130.0315,-6084.559],[6795.5,6.285089,21.224677,78.6211,101.5136,130.082,-6085.246],[7435.5,6.2970469,21.2919909,78.5715,101.4748,130.1409,-6090.331],[8075.5,6.3049481,21.3478771,78.6791,101.5609,130.1628,-6097.183],[8715.5,6.300324,21.3372276,78.8821,101.7256,130.1199,-6099.64],[9355.5,6.2864879,21.266778,78.9991,101.8218,130.0506,-6095.01],[9995.5,6.2756193,21.2020422,78.9518,101.7821,130.0147,-6087.988],[10635.5,6.2752871,21.1895843,78.804,101.657,130.0328,-6084.082],[11275.5,6.2857829,21.2366953,78.6629,101.5361,130.0897,-6085.923],[11915.5,6.300669,21.3147913,78.6441,101.5199,130.144,-6092.938],[12555.5,6.3068593,21.3573214,78.8101,101.6655,130.1405,-6099.92],[13195.5,6.2950505,21.3080001,79.0373,101.8661,130.068,-6099.066],[13835.5,6.2748441,21.2061493,79.1027,101.9242,129.9929,-6090.084],[14475.5,6.2629054,21.1368281,78.96,101.796,129.9765,-6080.491],[15115.5,6.267061,21.1452395,78.7237,101.5816,130.0263,-6076.77],[15755.5,6.2860277,21.2310252,78.5419,101.4152,130.1131,-6081.626],[16395.5,6.30929,21.3471777,78.5472,101.4202,130.181,-6093.025],[17035.5,6.3176257,21.3988311,78.7712,101.6283,130.1676,-6102.194],[17675.5,6.3020181,21.3323082,79.0209,101.861,130.0816,-6099.956],[18315.5,6.2792558,21.2216887,79.0635,101.9007,130.0102,-6089.345],[18955.5,6.2696346,21.1671234,78.8931,101.7401,130.0118,-6080.432],[19595.5,6.2794629,21.2044796,78.6541,101.5131,130.0799,-6079.494],[20235.5,6.3039732,21.3169619,78.5221,101.3869,130.1693,-6088.178],[20875.5,6.3277219,21.4355403,78.6391,101.4995,130.2113,-6102.338],[21515.5,6.3279475,21.4492665,78.9748,101.8231,130.1526,-6110.019],[22155.5,6.3001609,21.3260989,79.2446,102.0834,130.034,-6102.238],[22795.5,6.2687759,21.1761781,79.2299,102.069,129.9556,-6086.254],[23435.5,6.2565944,21.1099312,78.9864,101.832,129.967,-6074.583],[24075.5,6.2698188,21.1614524,78.6892,101.5407,130.0541,-6073.958],[24715.5,6.3003996,21.2988805,78.5341,101.3879,130.159,-6084.876],[25355.5,6.3259469,21.4225335,78.6747,101.5272,130.1952,-6100.179],[25995.5,6.3209147,21.4097508,79.0203,101.8695,130.1194,-6105.244],[26635.5,6.289739,21.2703517,79.2183,102.0658,130.0084,-6094.062],[27275.5,6.2631213,21.1428595,79.0928,101.9409,129.9669,-6077.929],[27915.5,6.2616116,21.1259107,78.7732,101.6214,130.0223,-6069.636],[28555.5,6.2879208,21.2374598,78.4784,101.3249,130.1409,-6075.167],[29195.5,6.3293893,21.4253097,78.4148,101.2608,130.2499,-6093.278],[29835.5,6.3557679,21.5541685,78.6959,101.5454,130.2558,-6112.228],[30475.5,6.3407484,21.4974144,79.1341,101.9885,130.1389,-6114.613],[31115.5,6.2998826,21.3160246,79.3428,102.1993,130.0076,-6099.064],[31755.5,6.2701044,21.1765513,79.2006,102.0552,129.9658,-6081.214],[32395.5,6.2697959,21.166367,78.8725,101.7213,130.0268,-6073.512],[33035.5,6.2976098,21.2848147,78.6051,101.4478,130.1412,-6080.532],[33675.5,6.3360332,21.458494,78.6241,101.4673,130.2226,-6099.089],[34315.5,6.3507821,21.5340171,78.9885,101.8417,130.1839,-6114.136],[34955.5,6.3204853,21.4068082,79.3933,102.2567,130.0417,-6108.043],[35595.5,6.2718836,21.1892341,79.4545,102.3193,129.9241,-6085.365],[36475.5,6.2465285,21.0643482,78.9875,101.8383,129.9564,-6062.282]],newhorizons:[[2215.5,1.0328802,.9840054,.859,119.7191,359.8828,2210.377],[2375.5,1.0320952,.9841347,.8705,119.9528,359.6909,2210.409],[2535.5,1.0333389,.9829311,.8698,120.0381,359.6244,2210.749],[2575.5,1.0351226,.9799454,.8677,120.2501,359.4193,2211.504],[2595.5,1.0387109,.9737425,.8614,120.8423,358.8476,2213.197],[2615.5,1.4171549,1.7514764,2.2758,229.0395,279.4456,2250.902],[2635.5,1.4158522,2.2505888,2.3698,229.7523,287.8028,2230.417],[2675.5,1.4067602,2.2629994,2.3489,229.5692,288.0405,2228.36],[2835.5,1.4030812,2.2679608,2.3458,229.5511,288.0655,2227.303],[3155.5,1.402136,2.2698879,2.3443,229.5283,288.0895,2226.786],[3795.5,1.4002324,2.265374,2.3485,229.6264,287.9063,2226.258],[4435.5,1.3979382,2.2531443,2.3534,229.7635,287.6284,2226.852],[5075.5,1.3973313,2.2462713,2.351,229.6877,287.6516,2228.391],[5715.5,1.3966326,2.2401619,2.4242,232.0403,285.255,2229.624],[5875.5,1.4170316,2.3469011,2.234,225.1855,293.1741,2225.86],[6515.5,1.421178,2.3697494,2.2275,224.8981,293.6737,2224.424],[7155.5,1.4242056,2.3881098,2.2342,225.2056,293.5215,2222.163],[7795.5,1.4228874,2.3859747,2.2431,225.627,293.0503,2218.427],[8435.5,1.4165549,2.3537556,2.2586,226.3484,292.0322,2218.004],[9075.5,1.4101845,2.3163815,2.2664,226.7114,291.3592,2222.43],[9715.5,1.4092951,2.3071539,2.2593,226.3765,291.6424,2227.845],[10355.5,1.413853,2.329566,2.2461,225.7238,292.5035,2229.939],[10995.5,1.4204568,2.3665022,2.2372,225.2687,293.2636,2227.131],[11635.5,1.4245782,2.3927054,2.2396,225.3974,293.3275,2220.639],[12275.5,1.4214199,2.3791057,2.2552,226.1993,292.3907,2215.305],[12915.5,1.4112884,2.3233392,2.2733,227.1034,291.0295,2217.709],[13555.5,1.4034653,2.276198,2.2744,227.1544,290.6147,2227.345],[14195.5,1.4053615,2.2824084,2.2557,226.2093,291.6399,2235.673],[14835.5,1.4152753,2.3354658,2.2327,224.9752,293.3177,2236.664],[15475.5,1.4269936,2.402008,2.22,224.2511,294.5584,2229.453],[16115.5,1.433029,2.4399426,2.2254,224.5635,294.5113,2217.305],[16755.5,1.4273087,2.4123864,2.2483,225.8429,292.9925,2208.689],[17395.5,1.4131998,2.333884,2.2707,227.0209,291.2006,2212.75],[18255.5,1.4039536,2.2773617,2.2628,226.6132,291.1913,2229.799]],juno:[[6030.5,.9815749,5044e-7,90.6155,269.2669,174.6981,6029.617],[6062.5,.981605,503e-6,90.5438,269.2553,174.6762,6083.039],[6078.5,.9816142,503e-6,90.7117,269.2538,174.6707,6083.036],[6094.5,.9815649,5029e-7,90.6678,269.2371,173.7893,6083.035],[6126.5,.9815728,5029e-7,90.7768,269.2258,173.7728,6136.258],[6142.5,.9815454,5017e-7,90.9091,269.1876,172.8591,6136.256],[6174.5,.9815272,5022e-7,91.0614,269.1912,172.8528,6189.214],[6182.5,.9815307,5022e-7,90.8891,269.1893,172.8512,6189.213],[6198.5,.981495,5023e-7,90.9726,269.2165,171.9512,6189.21],[6230.5,.9814708,5029e-7,91.3042,269.154,171.943,6242.043],[6246.5,.9814815,503e-6,91.2806,269.2192,171.0347,6242.04],[6278.5,.9816996,4967e-7,91.7524,269.1225,171.0048,6294.872],[6310.5,.9816965,4971e-7,91.9318,269.1358,170.0745,6294.868],[6342.5,.9816746,498e-6,92.4707,269.0667,170.0587,6347.751],[6358.5,.9816584,4978e-7,92.6241,269.0418,169.1469,6347.75],[6390.5,.9816836,4972e-7,93.0422,268.9884,169.1315,6400.58],[6406.5,.9816805,4971e-7,93.1186,269.0405,168.2083,6400.58],[6438.5,.9816668,4974e-7,93.6156,268.9371,168.2006,6453.414],[6446.5,.9816723,4975e-7,93.6379,268.9298,168.1957,6453.41],[6462.5,.9816679,4974e-7,93.7211,268.9998,167.2997,6453.408],[6494.5,.9815559,5005e-7,94.4823,268.8324,167.2877,6506.24],[6510.5,.9815792,5007e-7,94.4021,268.957,166.4025,6506.238],[6542.5,.981566,5014e-7,95.1263,268.7745,166.3758,6559.245],[6574.5,.9814459,5035e-7,95.432,268.8313,165.4986,6559.248],[6606.5,.9816948,4968e-7,96.0715,268.6955,165.4673,6612.078],[6622.5,.981653,4978e-7,96.2894,268.7832,164.6123,6612.078],[6654.5,.9817174,4959e-7,96.7854,268.6521,164.5878,6664.909],[6670.5,.9817071,4962e-7,96.9568,268.835,163.7089,6664.907],[6702.5,.9817435,4952e-7,97.5516,268.6336,163.6897,6717.739],[6710.5,.981709,4961e-7,97.8116,268.5861,163.6767,6717.737],[6726.5,.9817186,4968e-7,97.8553,268.7914,162.8329,6717.736],[6758.5,.9817647,4956e-7,98.6317,268.5592,162.7972,6770.721],[6774.5,.9817097,4963e-7,98.5625,268.8022,161.9418,6770.721],[6806.5,.9817897,494e-6,99.1136,268.6244,161.911,6823.547],[6838.5,.9816375,4982e-7,99.3633,268.8186,161.0714,6823.552],[6870.5,.9817383,4954e-7,99.7793,268.6828,161.0253,6876.38],[6886.5,.9817003,4962e-7,99.8625,268.9612,160.2236,6876.379],[6918.5,.9813814,5049e-7,100.2267,268.8012,160.2125,6929.21],[6934.5,.9814052,5055e-7,100.3965,269.0928,159.4519,6929.209],[6966.5,.9818476,4934e-7,100.8207,268.9037,159.4003,6982.232],[6974.5,.9817762,4951e-7,100.9711,268.8665,159.3854,6982.234],[6990.5,.9816817,4964e-7,101.019,269.1588,158.615,6982.233],[7022.5,.9813288,5061e-7,101.4358,268.9978,158.5981,7035.009],[7054.5,.9811356,5116e-7,101.4196,269.3103,157.9004,7035.014],[7086.5,.9808589,5197e-7,101.7052,269.1863,157.8644,7087.84],[7094.5,.9807942,5207e-7,101.8596,269.4268,157.1677,7087.84],[7126.5,.9806999,5233e-7,101.9543,269.4127,157.1751,7140.669],[7134.5,.9806843,5238e-7,101.7965,269.4544,157.1829,7140.67],[7150.5,.980674,5249e-7,101.9175,269.7617,156.513,7140.668],[7182.5,.9807351,5233e-7,101.9659,269.7293,156.5336,7193.654],[7198.5,.980692,5238e-7,101.9302,270.1098,155.8561,7193.654],[7230.5,.9818374,4923e-7,106.6031,267.6442,155.163,7246.426],[7238.5,.981778,4937e-7,106.5002,267.686,155.1704,7246.431],[7242.5,.9817967,4935e-7,106.4697,267.6943,155.1718,7246.43],[7258.5,.9817276,4952e-7,106.5853,268.1635,154.569,7246.429],[7290.5,.9813358,5059e-7,106.3935,268.2533,154.6156,7299.234],[7306.5,.9814464,504e-6,106.4565,268.7288,154.1129,7299.233],[7338.5,.9815902,5004e-7,106.4903,268.7151,154.1072,7352.241],[7346.5,.9815088,5022e-7,106.3676,268.762,154.1158,7352.246],[7362.5,.9814529,5031e-7,106.2341,269.3482,153.5738,7352.246],[7394.5,.9818355,4926e-7,106.1965,269.3489,153.5616,7405.074],[7410.5,.9817575,4948e-7,106.1603,269.8404,152.9804,7405.076],[7442.5,.9819083,4908e-7,105.8452,270.0179,153.0457,7457.926],[7450.5,.981816,4931e-7,105.7895,270.0366,153.045,7457.932],[7466.5,.9817528,4949e-7,105.7846,270.518,152.437,7457.931],[7498.5,.9818341,4925e-7,105.3049,270.7809,152.5057,7510.763],[7530.5,.9816728,4971e-7,105.2277,271.3234,151.9035,7510.764],[7562.5,.9818288,4927e-7,104.785,271.5394,151.9457,7563.592],[7570.5,.9818417,4934e-7,104.8338,272.0029,151.3079,7563.591],[7602.5,.9818914,492e-6,104.4397,272.2417,151.3742,7616.577],[7610.5,.9818815,4922e-7,104.25,272.3266,151.3931,7616.577],[7626.5,.9818178,4931e-7,104.1931,272.8122,150.7152,7616.577],[7658.5,.9819325,4902e-7,103.3032,273.3412,150.8442,7669.404],[7674.5,.9818483,4921e-7,103.2453,273.7523,150.1107,7669.407],[7706.5,.9816125,4988e-7,102.5203,274.2032,150.2406,7722.234],[7714.5,.9815491,5004e-7,102.3697,274.2644,150.2502,7722.238],[7730.5,.9815836,5022e-7,102.2744,274.6689,149.5337,7722.237],[7762.5,.9816017,5016e-7,101.2163,275.3144,149.6652,7775.484],[7770.5,.9815974,5017e-7,101.1152,275.3546,149.6696,7775.483],[7786.5,.9816121,5019e-7,101.0815,275.7314,148.9164,7775.481],[7818.5,.9813338,5095e-7,100.3919,276.1605,149.0013,7828.824],[7826.5,.981364,5088e-7,100.2502,276.2232,149.0122,7828.822],[7830.5,.9792259,4915e-7,103.6269,276.489,149.0961,7828.825],[7862.5,.9792905,4898e-7,102.8998,276.9763,149.2025,7871.847],[7878.5,.9793956,4918e-7,102.5013,277.4219,148.4009,7871.844],[7910.5,.9794331,4909e-7,101.9636,277.7838,148.4778,7915.448],[7926.5,.9794143,4928e-7,101.8007,278.2178,147.7294,7915.448],[7958.5,.9795143,4909e-7,101.1841,278.5902,147.7878,7959.219],[7966.5,.9795745,4896e-7,101.1459,278.9594,146.9979,7959.218],[7998.5,.9795557,4901e-7,100.5757,279.3373,147.0765,8003.094],[8014.5,.9795163,4909e-7,100.4931,279.7219,146.2809,8003.093],[8046.5,.9795785,4897e-7,99.9691,280.0819,146.3329,8046.941],[8054.5,.9795156,4895e-7,99.9156,280.4249,145.5026,8046.94],[8086.5,.9794725,4907e-7,99.388,280.7533,145.5538,8090.585],[8102.5,.9794956,4893e-7,99.4054,281.069,144.7283,8090.581],[8118.5,.9795263,4886e-7,99.0731,281.3105,144.7717,8134.162],[8126.5,.9794941,4894e-7,98.9992,281.3578,144.7729,8134.161],[8142.5,.9794411,4898e-7,98.9173,281.6769,143.9368,8134.16],[8174.5,.9795039,4884e-7,98.4968,281.9729,143.9643,8177.596],[8182.5,.979453,4884e-7,98.5641,282.1619,143.0781,8177.595],[8214.5,.9794316,4889e-7,98.1547,282.4885,143.1141,8220.889],[8230.5,.9793997,4891e-7,98.2093,282.6639,142.2416,8220.887],[8262.5,.9793715,4897e-7,97.8869,282.9411,142.268,8264.116],[8270.5,.9793365,4898e-7,97.8085,283.2257,141.3951,8264.116],[8302.5,.9794111,4882e-7,97.5375,283.4261,141.4076,8307.216],[8310.5,.977494,4921e-7,98.5266,283.5935,140.5838,8307.217],[8342.5,.9777222,487e-6,98.187,283.8714,140.6119,8345.403],[8350.5,.9777847,4861e-7,98.1873,284.1366,139.7246,8345.402],[8382.5,.977772,4868e-7,98.0929,284.231,139.7257,8383.642],[8390.5,.9777232,4863e-7,98.1135,284.4443,138.8552,8383.642],[8406.5,.9777264,4861e-7,97.9236,284.611,138.8714,8421.745],[8414.5,.9777178,4863e-7,98.0356,284.5195,138.852,8421.741],[8430.5,.9776442,4872e-7,98.0323,284.7366,137.9457,8421.739],[8446.5,.9776978,4859e-7,98.0561,284.7339,137.9348,8459.748],[8454.5,.9777162,4857e-7,97.9343,284.8339,137.9479,8459.747],[8470.5,.9777618,4854e-7,97.8044,285.1799,137.0912,8459.745],[8486.5,.9777923,4847e-7,97.7527,285.2118,137.0882,8497.846],[8502.5,.9778055,4832e-7,97.8458,285.3863,136.1473,8497.843],[8534.5,.9777189,4854e-7,97.8551,285.3764,136.1422,8535.808],[8542.5,.9777248,4853e-7,97.8394,285.6051,135.2929,8535.808],[8558.5,.9778215,483e-6,97.7399,285.6915,135.2947,8573.793],[8566.5,.977834,4829e-7,97.8623,285.5772,135.2764,8573.789],[8582.5,.9777908,4847e-7,97.8757,285.7327,134.3454,8573.788],[8598.5,.9777212,4861e-7,97.8909,285.7446,134.3365,8611.884],[8606.5,.9777686,4853e-7,97.7846,285.8392,134.3485,8611.881],[8622.5,.977886,4828e-7,97.7526,286.1542,133.5246,8611.878],[8638.5,.9779166,4822e-7,97.8422,286.0344,133.5081,8649.999],[8654.5,.9777966,4834e-7,97.9672,286.1409,132.5574,8649.999],[8718.5,.9775385,49e-5,98.0908,286.2272,131.7627,8726.013],[8734.5,.9774841,4907e-7,98.1189,286.4157,130.8755,8726.012],[8750.5,.9774178,4921e-7,98.1301,286.4141,130.8647,8764.031],[8758.5,.9774681,4912e-7,98.0893,286.4471,130.8689,8764.027],[8774.5,.9768258,4814e-7,98.5786,286.5959,130.5051,8764.024],[8790.5,.976765,4827e-7,98.665,286.4834,130.4909,8799.408],[8806.5,.9751091,4912e-7,99.0355,286.6557,129.3155,8799.408],[8822.5,.9756615,4801e-7,99.0227,286.6482,129.2989,8832.156],[8838.5,.9756551,48e-5,99.1309,286.8317,128.3723,8832.155],[8854.5,.9758114,4769e-7,99.2189,286.7057,128.3589,8864.867],[8870.5,.9756277,4813e-7,99.25,286.8974,127.3407,8864.867],[8886.5,.9756973,4798e-7,99.2659,286.8714,127.3282,8897.654],[8902.5,.9756714,4793e-7,99.3565,287.0819,126.403,8897.652],[8918.5,.9756133,4804e-7,99.463,286.9342,126.3805,8930.329],[8934.5,.9754718,4843e-7,99.4704,287.1584,125.4352,8930.33],[8950.5,.9753862,4859e-7,99.5162,287.1103,125.4139,8963.113],[8958.5,.9757041,4797e-7,99.4768,287.1546,125.4457,8963.108],[8974.5,.9757355,478e-6,99.5311,287.4293,124.5393,8963.106],[8990.5,.9757752,4774e-7,99.6562,287.2401,124.512,8995.79],[9006.5,.9757123,4798e-7,99.6065,287.5722,123.5909,8995.789],[9022.5,.9757788,4785e-7,99.6559,287.4807,123.5722,9028.605],[9038.5,.9757573,4773e-7,99.6897,287.7674,122.6566,9028.603],[9054.5,.97578,477e-6,99.8158,287.5654,122.6296,9061.258],[9070.5,.9757432,4789e-7,99.7825,287.8936,121.726,9061.257],[9086.5,.97578,4782e-7,99.8343,287.8151,121.7066,9094.047],[9102.5,.97574,4779e-7,99.8419,288.118,120.8125,9094.045],[9118.5,.9758034,4767e-7,99.9593,287.9281,120.7797,9126.725],[9134.5,.9757254,4788e-7,99.9377,288.2266,119.877,9126.724],[9150.5,.9757718,4778e-7,99.9919,288.1594,119.8521,9159.465],[9166.5,.9757193,4787e-7,99.949,288.5291,118.9824,9159.462],[9182.5,.9758424,4762e-7,100.0407,288.3711,118.9478,9192.171],[9198.5,.9757478,4783e-7,100.0243,288.6656,118.043,9192.17],[9214.5,.9757819,4775e-7,100.0696,288.6075,118.0162,9224.9],[9230.5,.9757696,478e-6,100.0077,289.0331,117.1625,9224.897],[9246.5,.9759296,4746e-7,100.0549,288.9285,117.1334,9257.627],[9262.5,.9758157,477e-6,100.0717,289.1721,116.207,9257.627],[9278.5,.9758639,4759e-7,100.0977,289.1262,116.1961,9290.358],[9294.5,.9758353,4765e-7,100.0743,289.5222,115.3257,9290.356],[9310.5,.975766,4777e-7,100.0755,289.4824,115.3184,9323.07],[9318.5,.9756557,48e-5,100.1358,289.3724,115.2872,9323.07],[9334.5,.9754951,4832e-7,100.1623,289.5373,114.3803,9323.068],[9350.5,.9753082,4869e-7,100.1572,289.5844,114.3642,9355.797],[9366.5,.9752808,4872e-7,100.1543,289.8992,113.5308,9355.795],[9382.5,.9751711,4894e-7,100.1737,289.8662,113.5074,9388.496],[9398.5,.975021,492e-6,100.2045,290.0362,112.6401,9388.494],[9414.5,.9748299,4958e-7,100.196,290.0884,112.6279,9421.172],[9430.5,.9748245,4961e-7,100.2057,290.3717,111.8157,9421.17],[9446.5,.9747374,4978e-7,100.1952,290.3819,111.8047,9453.861],[9462.5,.9746543,4994e-7,100.2263,290.5616,110.9696,9453.86],[9478.5,.9744583,5033e-7,100.2124,290.6052,110.9714,9486.553],[9494.5,.974419,5039e-7,100.2252,290.8727,110.163,9486.552],[9510.5,.9743388,5054e-7,100.1899,290.9253,110.1718,9519.221],[9526.5,.9743246,5057e-7,100.2469,291.086,109.3458,9519.221],[9542.5,.9741323,5096e-7,100.2339,291.1144,109.362,9551.899],[9558.5,.974041,5101e-7,100.2569,291.3505,108.5835,9551.898],[9574.5,.973956,5117e-7,100.2146,291.4352,108.6044,9584.451],[9590.5,.9739838,5125e-7,100.2877,291.5493,107.744,9584.45],[9606.5,.9738045,516e-6,100.2865,291.5544,107.7607,9617.128],[9670.5,.9734199,5231e-7,100.3183,292.015,106.2192,9682.419],[9798.5,.972878,5341e-7,100.286,293.2228,103.2961,9813.122],[10054.5,.9719461,5525e-7,100.1687,295.885,97.8619,10041.817],[10310.5,.9711646,568e-6,100.0887,298.1176,92.6289,10303.177],[10326.5,.9711554,5681e-7,100.0749,298.1566,92.6456,10335.847],[10390.5,.9710183,571e-6,100.0871,298.6675,91.3549,10401.184],[10470.5,.9709678,5717e-7,100.1116,299.3706,89.431,10466.521]],parker:[[6805.5,.6598131,.2077053,5.6218,139.3089,359.493,6884.04],[6837.5,.6600322,.207546,5.6225,139.3073,359.4938,6884.021],[6845.5,.6600517,.2075348,5.6227,139.3087,359.4927,6884.02],[6853.5,.699482,.1658871,3.3632,90.1465,56.7457,6883.644],[7109.5,.6994583,.1658988,3.3609,90.1224,56.7694,7183.244],[7237.5,.6994683,.1658927,3.3609,90.1224,56.7691,7183.245],[7269.5,.6994773,.1658869,3.3609,90.1224,56.7691,7333.041],[7285.5,.6994912,.1658788,3.3609,90.123,56.7685,7333.04],[7293.5,.6995084,.1658687,3.3609,90.1237,56.7681,7333.039],[7301.5,.7418715,.1295991,3.3952,76.6173,77.5091,7332.9],[7429.5,.7418261,.1296249,3.3948,76.6291,77.4943,7462.85],[7493.5,.7418607,.1296103,3.3948,76.6292,77.4933,7462.852],[7501.5,.7922646,.09466,3.3834,76.3434,70.7177,7462.538],[7629.5,.7922875,.0946472,3.3842,76.3639,70.6967,7574.888],[7693.5,.7922848,.094646,3.3842,76.3632,70.6972,7687.236],[7709.5,.7922932,.0946447,3.3842,76.3631,70.6977,7687.237],[7717.5,.7923082,.0946384,3.3842,76.3625,70.6981,7687.237],[7725.5,.8266306,.0742763,3.3969,76.6821,66.0247,7686.438],[7853.5,.8265975,.0742927,3.395,76.6551,66.0529,7891.3],[7917.5,.8265977,.0742921,3.395,76.6542,66.0541,7891.3],[7949.5,.8266087,.0742871,3.395,76.6527,66.0559,7993.731],[7957.5,.8267009,.074245,3.395,76.6524,66.0575,7993.727],[7965.5,.8498289,.0617446,3.3908,76.363,69.3007,7994.851],[8221.5,.8498092,.0617536,3.3908,76.3599,69.3055,8187.452],[8477.5,.8497745,.0617635,3.3907,76.3545,69.312,8476.355],[8605.5,.8497832,.0617648,3.3907,76.3553,69.3115,8572.658],[8621.5,.8497944,.0617599,3.3906,76.3531,69.3137,8668.959],[8629.5,.8498253,.0617462,3.3906,76.3511,69.3159,8668.958],[8637.5,.8667452,.0531699,3.3948,76.6438,71.3877,8670.478],[8893.5,.8667181,.0531802,3.3954,76.6548,71.3756,8854.599],[9021.5,.866715,.0531814,3.3953,76.6468,71.3839,9038.719],[9053.5,.8667152,.0531812,3.3953,76.6466,71.3836,9038.72],[9069.5,.8667288,.0531759,3.3953,76.6467,71.3832,9038.72],[9077.5,.882031,.0458279,3.3954,76.6496,68.4558,9035.546],[9333.5,.8819169,.0458758,3.3913,76.4904,68.6186,9300.896],[9461.5,.8819256,.0458718,3.3912,76.4855,68.6245,9477.794],[9973.5,.8820363,.0458204,3.3911,76.4799,68.6435,10008.381],[10485.5,.8820433,.0458122,3.3909,76.4738,68.6544,10450.454],[10997.5,.8820105,.0458209,3.3908,76.469,68.6606,10980.873],[11253.5,.8819797,.0458344,3.3907,76.4635,68.6675,11246.073],[11765.5,.8819403,.0458545,3.3904,76.4536,68.6849,11776.528],[11893.5,.8819481,.0458519,3.3904,76.4521,68.6866,11864.943],[11957.5,.8819507,.0458494,3.3903,76.4448,68.6941,11953.359],[11989.5,.8819647,.0458449,3.3902,76.4445,68.6944,11953.359],[12021.5,.8818783,.0458853,3.3908,76.4696,68.613,12041.684],[12045.5,.8818743,.0458857,3.3908,76.4695,68.6125,12041.684]],jwst:[[8030.5,21089,259020,-113575],[8038.5,-83545,786858,-325078],[8046.5,-179580,1059168,-406451],[8054.5,-279295,1219805,-425390],[8062.5,-375889,1307312,-400632],[8070.5,-481764,1351146,-340866],[8078.5,-614569,1339871,-253207],[8086.5,-757265,1257949,-146648],[8094.5,-893557,1116106,-29060],[8102.5,-1028602,912803,91862],[8110.5,-1140484,630164,204019],[8118.5,-1190222,284537,293982],[8126.5,-1169918,-85633,351024],[8134.5,-1082435,-462054,366247],[8142.5,-921019,-815050,336753],[8150.5,-706740,-1100105,269565],[8158.5,-486913,-1311090,176735],[8166.5,-276792,-1467329,68077],[8174.5,-78440,-1567960,-46742],[8182.5,83067,-1614285,-157598],[8190.5,199478,-1637465,-258420],[8198.5,290333,-1650004,-345169],[8206.5,358266,-1642280,-412349],[8214.5,394069,-1629865,-456127],[8222.5,420417,-1627994,-476082],[8230.5,457743,-1621203,-471187],[8238.5,496532,-1599504,-440010],[8246.5,544633,-1575053,-385041],[8254.5,623526,-1534155,-309596],[8262.5,725352,-1449485,-215636],[8270.5,832623,-1324526,-107824],[8278.5,952591,-1157434,6145],[8286.5,1076355,-923415,119317],[8294.5,1165235,-621099,223107],[8302.5,1203347,-276781,304470],[8310.5,1186165,97897,351464],[8318.5,1092388,483100,358016],[8326.5,923223,826349,322665],[8334.5,720307,1100116,250939],[8342.5,510306,1314258,154726],[8350.5,298196,1465668,45917],[8358.5,111125,1550038,-67296],[8366.5,-30207,1594403,-176465],[8374.5,-141060,1620693,-273103],[8382.5,-226313,1621986,-352818],[8390.5,-275409,1609656,-412243],[8398.5,-304419,1607174,-446746],[8406.5,-340539,1604061,-454434],[8414.5,-380291,1587901,-436402],[8422.5,-425541,1568624,-392880],[8430.5,-502343,1539726,-324731],[8438.5,-609074,1471064,-236867],[8446.5,-727019,1357960,-134307],[8454.5,-858825,1203841,-21483],[8462.5,-1001234,983427,93137],[8470.5,-1116377,688307,198314],[8478.5,-1178565,343655,283490],[8486.5,-1185149,-32542,337477],[8494.5,-1117555,-423437,350417],[8502.5,-971013,-780765,321488],[8510.5,-784011,-1068730,258762],[8518.5,-588786,-1296255,171161],[8526.5,-389843,-1466148,68195],[8534.5,-206877,-1569554,-39377],[8542.5,-66045,-1627996,-143761],[8550.5,43061,-1666505,-240332],[8558.5,131199,-1680947,-323250],[8566.5,185046,-1674957,-387086],[8574.5,213737,-1674017,-430270],[8582.5,244397,-1676087,-451194],[8590.5,278365,-1664714,-447231],[8598.5,311820,-1650977,-419035],[8606.5,369314,-1635839,-369112],[8614.5,460122,-1593192,-298536],[8622.5,565744,-1512988,-209744],[8630.5,689984,-1401799,-108768],[8638.5,838735,-1238474,-1066],[8646.5,984316,-1001776,107550],[8654.5,1098424,-707019,206533],[8662.5,1175166,-363233,283725],[8670.5,1191752,26033,329511],[8678.5,1119921,420074,336543],[8686.5,980940,767978,303077],[8694.5,808608,1058871,236534],[8702.5,613118,1291506,148307],[8710.5,415292,1449191,47010],[8718.5,249378,1544980,-58765],[8726.5,117644,1608161,-159775],[8734.5,7917,1639990,-250168],[8742.5,-66155,1641947,-326189],[8750.5,-104941,1640529,-382577],[8758.5,-137430,1644275,-415489],[8766.5,-171030,1636911,-424789],[8774.5,-201398,1625242,-409810],[8782.5,-250559,1618047,-369724],[8790.5,-336755,1590086,-307529],[8798.5,-445315,1525470,-227193],[8806.5,-573130,1429348,-131537],[8814.5,-731766,1285393,-25961],[8822.5,-897262,1066456,80599],[8830.5,-1036385,780209,179551],[8838.5,-1138179,442245,260809],[8846.5,-1183442,53779,311298],[8854.5,-1140811,-348972,322678],[8862.5,-1021825,-711339,296116],[8870.5,-866318,-1015474,237702],[8878.5,-686696,-1263796,155558],[8886.5,-498215,-1442002,60601],[8894.5,-334928,-1553753,-37902],[8902.5,-205722,-1630202,-134745],[8910.5,-97065,-1677198,-224056],[8918.5,-17819,-1690559,-299549],[8926.5,23757,-1693800,-358411],[8934.5,53270,-1701494,-398813],[8942.5,83721,-1699885,-417386],[8950.5,106770,-1690478,-412994],[8958.5,139662,-1688360,-387473],[8966.5,205399,-1676522,-341231],[8974.5,295606,-1634533,-275071],[8982.5,404288,-1569855,-193484],[8990.5,547774,-1472323,-100825],[8998.5,716228,-1312689,-703],[9006.5,877817,-1088049,99693],[9014.5,1024818,-808267,190150],[9022.5,1141933,-463473,261428],[9030.5,1187667,-66516,303754],[9038.5,1147159,328575,308541],[9046.5,1044920,688372,276145],[9054.5,895809,1002182,214690],[9062.5,711899,1247040,132732],[9070.5,533374,1414211,38575],[9078.5,382046,1529493,-58094],[9086.5,249801,1606632,-150118],[9094.5,144927,1639066,-233574],[9102.5,82258,1648438,-303047],[9110.5,43639,1657850,-353511],[9118.5,8997,1658821,-383596],[9126.5,-14316,1650042,-392121],[9134.5,-38699,1648959,-377025],[9142.5,-93592,1646954,-339370],[9150.5,-177500,1619328,-282452],[9158.5,-282393,1568860,-207951],[9166.5,-423713,1491777,-118995],[9174.5,-600012,1355960,-22463],[9182.5,-779408,1150898,75164],[9190.5,-946550,886255,166793],[9198.5,-1090989,554388,240936],[9206.5,-1169851,160747,285583],[9214.5,-1158621,-244076,294817],[9222.5,-1078514,-615545,268766],[9230.5,-949469,-943838,211907],[9238.5,-781684,-1208460,134362],[9246.5,-609111,-1395087,46523],[9254.5,-462197,-1525525,-45105],[9262.5,-333387,-1618321,-134739],[9270.5,-225971,-1667499,-215559],[9278.5,-158052,-1685678,-283587],[9286.5,-118284,-1701062,-336993],[9294.5,-84754,-1709068,-372022],[9302.5,-62054,-1703553,-386206],[9310.5,-47203,-1703240,-380484],[9318.5,-9997,-1707767,-355007],[9326.5,55103,-1694280,-309457],[9334.5,137612,-1662008,-246798],[9342.5,253037,-1615489,-171042],[9350.5,410038,-1527179,-84409],[9358.5,585093,-1378746,8487],[9366.5,763856,-1178418,99635],[9374.5,945306,-914382,181813],[9382.5,1094970,-572975,246609],[9390.5,1171200,-183467,282850],[9398.5,1173427,210846,283708],[9406.5,1108182,588887,251180],[9414.5,977690,921790,191546],[9422.5,813170,1176513,112298],[9430.5,654819,1362868,23657],[9438.5,507959,1500436,-65901],[9446.5,374076,1584323,-151711],[9454.5,277984,1622616,-228562],[9462.5,218158,1645419,-290702],[9470.5,172309,1659034,-335548],[9478.5,141978,1654594,-361823],[9486.5,127949,1651536,-366576],[9494.5,101873,1658465,-349267],[9502.5,47223,1654001,-312384],[9510.5,-25923,1632818,-257083],[9518.5,-130102,1601282,-185005],[9526.5,-281875,1536945,-101322],[9534.5,-462004,1413228,-11538],[9542.5,-651899,1234469,79796],[9550.5,-850212,993508,164336],[9558.5,-1028616,670026,230704],[9566.5,-1139027,285332,269904],[9574.5,-1170494,-113885,275890],[9582.5,-1132696,-501084,246740],[9590.5,-1026065,-850345,188912],[9598.5,-875897,-1126466,113239],[9606.5,-725259,-1329489,28052],[9614.5,-585379,-1483682,-60377],[9622.5,-454525,-1586507,-144472],[9630.5,-353688,-1639460,-219128],[9638.5,-291363,-1671361,-282134],[9646.5,-244534,-1693780,-329790],[9654.5,-211108,-1697326,-358613],[9662.5,-198077,-1694918,-368492],[9670.5,-181886,-1704013,-359632],[9678.5,-142216,-1707048,-330793],[9686.5,-86380,-1694855,-283687],[9694.5,-8593,-1678784,-222065],[9702.5,114571,-1644128,-147648],[9710.5,273401,-1563699,-63437],[9718.5,449701,-1437299,24241],[9726.5,648939,-1262919,109357],[9734.5,856803,-1013001,186026],[9742.5,1029740,-686693,244293],[9750.5,1143509,-315805,273926],[9758.5,1192500,80132,270626],[9766.5,1160202,473845,235326],[9774.5,1053692,816189,172839],[9782.5,917827,1085714,93082],[9790.5,775336,1297572,6299],[9798.5,628563,1451801,-81266],[9806.5,501017,1541917,-164314],[9814.5,411467,1594975,-236301],[9822.5,344975,1630364,-293570],[9830.5,294228,1640999,-334570],[9838.5,271295,1637972,-355965],[9846.5,257767,1643751,-355805],[9854.5,226634,1650574,-335566],[9862.5,180826,1643792,-296302],[9870.5,116436,1635600,-238437],[9878.5,8529,1618278,-165881],[9886.5,-144157,1561122,-83790],[9894.5,-320789,1458236,4536],[9902.5,-524313,1308941,93137],[9910.5,-748268,1087277,172593],[9918.5,-948866,780919,234046],[9926.5,-1093927,418789,269265],[9934.5,-1174087,25387,270122],[9942.5,-1174028,-375866,235858],[9950.5,-1092643,-735401,174781],[9958.5,-971234,-1023094,96447],[9966.5,-841279,-1250666,8661],[9974.5,-703739,-1423731,-79857],[9982.5,-577401,-1533027,-162239],[9990.5,-486009,-1598215,-235326],[9998.5,-419277,-1645126,-295545],[10006.5,-366023,-1667618,-338428],[10014.5,-338007,-1670218,-362833],[10022.5,-327278,-1677848,-368833],[10030.5,-304313,-1688824,-354662],[10038.5,-268611,-1687923,-320794],[10046.5,-222620,-1684511,-270501],[10054.5,-141286,-1681997,-205677],[10062.5,-15977,-1652078,-128136],[10070.5,136906,-1584826,-43185],[10078.5,318497,-1485328,43510],[10086.5,536009,-1329915,127734],[10094.5,758071,-1096645,201646],[10102.5,952385,-797768,255037],[10110.5,1108188,-446670,280214],[10118.5,1198074,-50523,272663],[10126.5,1196609,345695,231438],[10134.5,1125801,691738,163421],[10142.5,1021163,981862,80049],[10150.5,890123,1216223,-10201],[10158.5,750341,1379862,-100798],[10166.5,635369,1483383,-184204],[10174.5,545536,1555262,-255244],[10182.5,470039,1596231,-311701],[10190.5,421876,1605877,-350159],[10198.5,401061,1612055,-367255],[10206.5,379540,1622956,-363343],[10214.5,348161,1623808,-339247],[10222.5,312403,1622292,-294489],[10230.5,248104,1627090,-231739],[10238.5,136814,1615120,-155833],[10246.5,-7710,1567850,-69935],[10254.5,-184223,1490838,21678],[10262.5,-402689,1364872,110976],[10270.5,-640164,1160068,189813],[10278.5,-857924,882556,250629],[10286.5,-1041023,546130,282835],[10294.5,-1165229,157605,278571],[10302.5,-1197390,-245363,239224],[10310.5,-1151446,-605828,172380],[10318.5,-1065005,-908885,86894],[10326.5,-950925,-1159400,-6820],[10334.5,-820740,-1342068,-99143],[10342.5,-708031,-1461111,-185113],[10350.5,-621598,-1544912,-260600],[10358.5,-547039,-1599970,-320255],[10366.5,-494648,-1621090,-361579],[10374.5,-471492,-1631415,-384199],[10382.5,-453174,-1647216,-386137],[10390.5,-426243,-1653837,-366409],[10398.5,-398240,-1654488,-327630],[10406.5,-352955,-1664126,-271854],[10414.5,-265484,-1666252,-200107],[10422.5,-144912,-1640996,-116841],[10430.5,3807,-1593688,-27661],[10438.5,197284,-1515196,63625],[10446.5,424585,-1373e3,151018],[10454.5,654378,-1163303,225130],[10462.5,873925,-895187,277401],[10470.5,1066398,-558877,300722],[10478.5,1186624,-171353,288185],[10486.5,1219957,214246,240172],[10494.5,1192012,564257,165817],[10502.5,1114228,872868,75307],[10510.5,997290,1117950,-22795],[10518.5,876273,1289343,-119343],[10526.5,773305,1412517,-206799],[10534.5,679432,1497881,-281723],[10542.5,602928,1539394,-340272],[10550.5,560457,1556453,-377869],[10558.5,533241,1573251,-393434],[10566.5,503588,1581950,-387254],[10574.5,477834,1581154,-358207],[10582.5,444224,1590829,-307324],[10590.5,373383,1602168,-238966],[10598.5,264900,1591696,-156346],[10606.5,127286,1561736,-62632],[10614.5,-57005,1507223,35095],[10622.5,-286478,1395714,129089],[10630.5,-528813,1212695,212574],[10638.5,-767225,967448,275537],[10646.5,-986297,651557,306456],[10654.5,-1142250,272375,299334],[10662.5,-1207758,-116930,255422],[10670.5,-1204626,-475102,180803],[10678.5,-1150675,-793189,86552],[10686.5,-1051885,-1054199,-14701],[10694.5,-941090,-1241509,-114862],[10702.5,-845183,-1375729,-208237],[10710.5,-758645,-1474805,-288339],[10718.5,-683088,-1530258,-350732],[10726.5,-637823,-1556041,-394290],[10734.5,-612428,-1578432,-416657],[10742.5,-584320,-1594868,-415464],[10750.5,-559969,-1598774,-392205],[10758.5,-535012,-1609220,-348765],[10766.5,-480901,-1627546,-285689],[10774.5,-391169,-1629576,-206194],[10782.5,-276103,-1615724,-115907],[10790.5,-121015,-1589092,-18729],[10798.5,84386,-1521737,80637],[10806.5,314957,-1394356,173527],[10814.5,555615,-1212962,251368],[10822.5,802944,-967427,306438],[10830.5,1019597,-644441,328991],[10838.5,1165038,-276730,312435],[10846.5,1238559,92145,259493],[10854.5,1249093,446340,178620],[10862.5,1194643,760318,79197],[10870.5,1101244,1005083,-27661],[10878.5,1006090,1187592,-131522],[10886.5,910841,1327026,-226674],[10894.5,818222,1416029,-308274],[10902.5,750886,1460337,-370560],[10910.5,709755,1490926,-410501],[10918.5,672885,1511925,-427669],[10926.5,642115,1516767,-420161],[10934.5,620512,1523731,-387215],[10942.5,578612,1543328,-332139],[10950.5,501999,1554841,-257873],[10958.5,399064,1551986,-166781],[10966.5,257780,1542638,-64675],[10974.5,61064,1501920,40789],[10982.5,-172961,1402862,143260],[10990.5,-423150,1247518,234113],[10998.5,-687103,1028067,300916],[11006.5,-932715,726857,333470],[11014.5,-1111222,367261,326085],[11022.5,-1214016,-1425,278085],[11030.5,-1251391,-357501,196715],[11038.5,-1222932,-680683,95535],[11046.5,-1147293,-937967,-13819],[11054.5,-1064043,-1130467,-123252],[11062.5,-981998,-1279163,-224368],[11070.5,-897341,-1381708,-310387],[11078.5,-832273,-1437017,-378699],[11086.5,-793470,-1473485,-426303],[11094.5,-760488,-1503384,-449570],[11102.5,-729935,-1515624,-448229],[11110.5,-710045,-1525259,-423787],[11118.5,-678566,-1547872,-376136],[11126.5,-614169,-1567731,-306981],[11134.5,-526547,-1574448,-221526],[11142.5,-408402,-1578624,-123666],[11150.5,-238355,-1566047,-17258],[11158.5,-25551,-1506523,90086],[11166.5,210231,-1400307,189744],[11174.5,471107,-1243424,274106],[11182.5,741271,-1010597,333117],[11190.5,973294,-705291,355754],[11198.5,1145306,-363855,337868],[11206.5,1256747,-8016,282274],[11214.5,1294654,342759,195806],[11222.5,1264613,646839,89604],[11230.5,1203871,887417,-23521],[11238.5,1131066,1080851,-134790],[11246.5,1043817,1224261,-237958],[11254.5,963410,1310781,-325736],[11262.5,908866,1364141,-392931],[11270.5,863881,1403963,-437937],[11278.5,823308,1422338,-457982],[11286.5,798045,1429244,-450604],[11294.5,772236,1449075,-417249],[11302.5,719429,1471978,-360348],[11310.5,642438,1485407,-281183],[11318.5,539659,1499482,-183839],[11326.5,384384,1506628,-75518],[11334.5,177642,1474851,37954],[11342.5,-60346,1395109,149301],[11350.5,-328975,1267150,246839],[11358.5,-617927,1063517,318697],[11366.5,-880338,777687,355036],[11374.5,-1082261,444764,348451],[11382.5,-1222083,93020,298244],[11390.5,-1289409,-258548,214337],[11398.5,-1283342,-571118,109441],[11406.5,-1239418,-819299,-6051],[11414.5,-1182417,-1017751,-121660],[11422.5,-1110430,-1170851,-228046],[11430.5,-1038083,-1267482,-320241],[11438.5,-988829,-1327019,-394467],[11446.5,-951757,-1373119,-445686],[11454.5,-914617,-1400667,-471614],[11462.5,-890583,-1412714,-472934],[11470.5,-870509,-1434100,-448732],[11478.5,-827361,-1463655,-399137],[11486.5,-759978,-1483834,-328050],[11494.5,-672229,-1504946,-239228],[11502.5,-540750,-1527302,-135536],[11510.5,-356128,-1522561,-23074],[11518.5,-138491,-1478047,89769],[11526.5,112693,-1396597,195949],[11534.5,398873,-1255573,286162],[11542.5,684320,-1033575,347852],[11550.5,932626,-752179,371929],[11558.5,1134249,-432316,354946],[11566.5,1273031,-85595,298360],[11574.5,1330191,250147,209756],[11582.5,1329690,536847,102153],[11590.5,1300456,775539,-13404],[11598.5,1243003,970934,-129119],[11606.5,1169894,1106522,-236280],[11614.5,1109950,1192020,-327624],[11622.5,1063109,1254724,-399763],[11630.5,1016263,1293369,-449298],[11638.5,982176,1308087,-472047],[11646.5,961723,1324765,-467309],[11654.5,926363,1352219,-436660],[11662.5,869186,1374849,-380084],[11670.5,795234,1398647,-299718]]};var a5={voyager1:["map","kuiper"],voyager2:["map","kuiper"],newhorizons:["map","kuiper"],parker:["inner"],juno:["jupiter"],jwst:["earth"]},r5=Math.sqrt(1266865319e-1*86400**2/1495978707e-1**3),Ic=[["voyager1","Voyager 1",1977,"It flew past Jupiter and Saturn and is now the farthest thing people have ever made."],["voyager2","Voyager 2",1977,"The only spacecraft that has visited Uranus and Neptune."],["newhorizons","New Horizons",2006,"It took the close photos of Pluto, Charon and Arrokoth."],["parker","Parker Solar Probe",2018,"It dives closer to the Sun than anything before it."],["juno","Juno",2011,"It circles Jupiter and took many of the photos here."],["jwst","Webb telescope",2021,"The space telescope behind the Webb photos. It stays about 1.5 million km from Earth."]].map(([e,t,i,a])=>{let r=Cc[e],n=e==="jwst";return{key:"s:"+e,id:e,tag:!0,where:a5[e],name:t,year:i,line:a,near:n?"earth":e==="juno"?"jupiter":null,from:r[0][0],to:r[r.length-1][0],far:/voyager|pioneer|newhor/.test(e),at(s){if(s<r[0][0]||s>r[r.length-1][0])return null;if(!n)return hn(r,s,e==="juno"?r5:void 0).map(h=>h*1495978707e-1);let o=Math.min(r.length-2,Math.max(0,Math.floor((s-r[0][0])/(r[1][0]-r[0][0])))),c=(s-r[o][0])/(r[o+1][0]-r[o][0]);return[1,2,3].map(h=>r[o][h]*(1-c)+r[o+1][h]*c)}}});var Gi=Math.PI,Ft=Gi*2,dn=Gi/180,y9=180/Gi,n5=398600.8,ui=6378.135,ia=60/Math.sqrt(ui*ui*ui/n5),Ml=ui*ia/60,s5=1/ia,Fa=.001082616,o5=-253881e-11,l5=-165597e-11,Ba=o5/Fa,un=2/3,xl=1440/(2*Gi);function c5(e,t){let i=[31,e%4===0?29:28,31,30,31,30,31,31,30,31,30,31],a=Math.floor(t),r=1,n=0;for(;a>n+i[r-1]&&r<12;)n+=i[r-1],r+=1;let s=r,o=a-n,c=(t-a)*24,h=Math.floor(c);c=(c-h)*60;let u=Math.floor(c),p=(c-u)*60;return{mon:s,day:o,hr:h,minute:u,sec:p}}function Rc(e,t,i,a,r,n,s=0){return 367*e-Math.floor(7*(e+Math.floor((t+9)/12))*.25)+Math.floor(275*t/9)+i+17210135e-1+((s/6e4+n/60+r)/60+a)/24}function Tl(e,t,i,a,r,n,s=0){if(e instanceof Date){let o=e;return Rc(o.getUTCFullYear(),o.getUTCMonth()+1,o.getUTCDate(),o.getUTCHours(),o.getUTCMinutes(),o.getUTCSeconds(),o.getUTCMilliseconds())}return Rc(e,t,i,a,r,n,s)}function Lc(e,t){let{e3:i,ee2:a,peo:r,pgho:n,pho:s,pinco:o,plo:c,se2:h,se3:u,sgh2:p,sgh3:d,sgh4:m,sh2:_,sh3:S,si2:v,si3:f,sl2:x,sl3:b,sl4:y,t:w,xgh2:E,xgh3:g,xgh4:T,xh2:C,xh3:G,xi2:N,xi3:B,xl2:$,xl3:R,xl4:k,zmol:W,zmos:z}=e,{init:ue,opsmode:Y}=t,{ep:K,inclp:oe,nodep:fe,argpp:Z,mp:ae}=t,le,ve,Ce,me,He,Be,ne,et,Ye,ke,we,Fe,Ke,Oe,qe,Xe,Je,dt,D,tt,Ve,nt=119459e-10,Se=.01675,Ze=.00015835218,Ne=.0549;Ve=z+nt*w,ue==="y"&&(Ve=z),tt=Ve+2*Se*Math.sin(Ve),Je=Math.sin(tt),ke=.5*Je*Je-.25,we=-.5*Je*Math.cos(tt);let ze=h*ke+u*we,_t=v*ke+f*we,P=x*ke+b*we+y*Je,l=p*ke+d*we+m*Je,V=_*ke+S*we;Ve=W+Ze*w,ue==="y"&&(Ve=W),tt=Ve+2*Ne*Math.sin(Ve),Je=Math.sin(tt),ke=.5*Je*Je-.25,we=-.5*Je*Math.cos(tt);let de=a*ke+i*we,ie=N*ke+B*we,Ae=$*ke+R*we+k*Je,ye=E*ke+g*we+T*Je,U=C*ke+G*we;return Fe=ze+de,qe=_t+ie,Xe=P+Ae,Ke=l+ye,Oe=V+U,ue==="n"&&(Fe-=r,qe-=o,Xe-=c,Ke-=n,Oe-=s,oe+=qe,K+=Fe,me=Math.sin(oe),Ce=Math.cos(oe),oe>=.2?(Oe/=me,Ke-=Ce*Oe,Z+=Ke,fe+=Oe,ae+=Xe):(Be=Math.sin(fe),He=Math.cos(fe),le=me*Be,ve=me*He,ne=Oe*He+qe*Ce*Be,et=-Oe*Be+qe*Ce*He,le+=ne,ve+=et,fe%=Ft,fe<0&&Y==="a"&&(fe+=Ft),dt=ae+Z+Ce*fe,Ye=Xe+Ke-qe*fe*me,dt+=Ye,D=fe,fe=Math.atan2(le,ve),fe<0&&Y==="a"&&(fe+=Ft),Math.abs(D-fe)>Gi&&(fe<D?fe+=Ft:fe-=Ft),ae+=Xe,Z=dt-ae-Ce*fe)),{ep:K,inclp:oe,nodep:fe,argpp:Z,mp:ae}}function h5(e){let{epoch:t,ep:i,argpp:a,tc:r,inclp:n,nodep:s,np:o}=e,c,h,u,p,d,m,_,S,v,f,x,b,y,w,E,g,T,C,G,N,B,$,R,k,W,z,ue,Y,K,oe,fe,Z,ae,le,ve,Ce,me,He,Be,ne,et,Ye,ke,we,Fe,Ke,Oe,qe,Xe,Je,dt,D,tt,Ve,nt,Se,Ze,Ne,ze,_t,P,l,V,de=.01675,ie=.0549,Ae=29864797e-13,ye=47968065e-14,U=.39785416,ce=.91744867,xe=.1945905,I=-.98088458,q=o,he=i,ge=Math.sin(s),Ee=Math.cos(s),Me=Math.sin(a),Le=Math.cos(a),M=Math.sin(n),O=Math.cos(n),L=he*he,te=1-L,H=Math.sqrt(te),re=0,_e=0,pe=0,se=0,st=0,ot=t+18261.5+r/1440,it=(4.523602-.00092422029*ot)%Ft,Ge=Math.sin(it),ct=Math.cos(it),lt=.91375164-.03568096*ct,zt=Math.sqrt(1-lt*lt),Pt=.089683511*Ge/zt,Mt=Math.sqrt(1-Pt*Pt),yt=5.8351514+.001944368*ot,Nt=.39785416*Ge/zt,xi=Mt*ct+.91744867*Pt*Ge;Nt=Math.atan2(Nt,xi),Nt+=yt-it;let Va=Math.cos(Nt),Wa=Math.sin(Nt);N=xe,B=I,k=ce,W=U,$=Ee,R=ge,x=Ae;let Fr=1/q,Ma=0;for(;Ma<2;)Ma+=1,c=N*$+B*k*R,u=-B*$+N*k*R,_=-N*R+B*k*$,S=B*W,v=B*R+N*k*$,f=N*W,h=O*_+M*S,p=O*v+M*f,d=-M*_+O*S,m=-M*v+O*f,b=c*Le+h*Me,y=u*Le+p*Me,w=-c*Me+h*Le,E=-u*Me+p*Le,g=d*Me,T=m*Me,C=d*Le,G=m*Le,P=12*b*b-3*w*w,l=24*b*y-6*w*E,V=12*y*y-3*E*E,D=3*(c*c+h*h)+P*L,tt=6*(c*u+h*p)+l*L,Ve=3*(u*u+p*p)+V*L,nt=-6*c*d+L*(-24*b*C-6*w*g),Se=-6*(c*m+u*d)+L*(-24*(y*C+b*G)+-6*(w*T+E*g)),Ze=-6*u*m+L*(-24*y*G-6*E*T),Ne=6*h*d+L*(24*b*g-6*w*C),ze=6*(p*d+h*m)+L*(24*(y*g+b*T)-6*(E*C+w*G)),_t=6*p*m+L*(24*y*T-6*E*G),D=D+D+te*P,tt=tt+tt+te*l,Ve=Ve+Ve+te*V,Oe=x*Fr,Ke=-.5*Oe/H,qe=Oe*H,Fe=-15*he*qe,Xe=b*w+y*E,Je=y*w+b*E,dt=y*E-b*w,Ma===1&&(z=Fe,ue=Ke,Y=Oe,K=qe,oe=Xe,fe=Je,Z=dt,ae=D,le=tt,ve=Ve,Ce=nt,me=Se,He=Ze,Be=Ne,ne=ze,et=_t,Ye=P,ke=l,we=V,N=Va,B=Wa,k=lt,W=zt,$=Mt*Ee+Pt*ge,R=ge*Mt-Ee*Pt,x=ye);let xa=(4.7199672+(.2299715*ot-yt))%Ft,Xa=(6.2565837+.017201977*ot)%Ft,A=2*z*fe,F=2*z*Z,Q=2*ue*me,j=2*ue*(He-Ce),X=-2*Y*le,Te=-2*Y*(ve-ae),Pe=-2*Y*(-21-9*L)*de,be=2*K*ke,De=2*K*(we-Ye),je=-18*K*de,at=-2*ue*ne,pt=-2*ue*(et-Be),Ue=2*Fe*Je,St=2*Fe*dt,It=2*Ke*Se,Tt=2*Ke*(Ze-nt),bt=-2*Oe*tt,Rt=-2*Oe*(Ve-D),We=-2*Oe*(-21-9*L)*ie,qt=2*qe*l,Vi=2*qe*(V-P),Wi=-18*qe*ie,Jt=-2*Ke*ze,Ja=-2*Ke*(_t-Ne);return{snodm:ge,cnodm:Ee,sinim:M,cosim:O,sinomm:Me,cosomm:Le,day:ot,e3:St,ee2:Ue,em:he,emsq:L,gam:yt,peo:re,pgho:se,pho:st,pinco:_e,plo:pe,rtemsq:H,se2:A,se3:F,sgh2:be,sgh3:De,sgh4:je,sh2:at,sh3:pt,si2:Q,si3:j,sl2:X,sl3:Te,sl4:Pe,s1:Fe,s2:Ke,s3:Oe,s4:qe,s5:Xe,s6:Je,s7:dt,ss1:z,ss2:ue,ss3:Y,ss4:K,ss5:oe,ss6:fe,ss7:Z,sz1:ae,sz2:le,sz3:ve,sz11:Ce,sz12:me,sz13:He,sz21:Be,sz22:ne,sz23:et,sz31:Ye,sz32:ke,sz33:we,xgh2:qt,xgh3:Vi,xgh4:Wi,xh2:Jt,xh3:Ja,xi2:It,xi3:Tt,xl2:bt,xl3:Rt,xl4:We,nm:q,z1:D,z2:tt,z3:Ve,z11:nt,z12:Se,z13:Ze,z21:Ne,z22:ze,z23:_t,z31:P,z32:l,z33:V,zmol:xa,zmos:Xa}}function d5(e){let{cosim:t,argpo:i,s1:a,s2:r,s3:n,s4:s,s5:o,sinim:c,ss1:h,ss2:u,ss3:p,ss4:d,ss5:m,sz1:_,sz3:S,sz11:v,sz13:f,sz21:x,sz23:b,sz31:y,sz33:w,t:E,tc:g,gsto:T,mo:C,mdot:G,no:N,nodeo:B,nodedot:$,xpidot:R,z1:k,z3:W,z11:z,z13:ue,z21:Y,z23:K,z31:oe,z33:fe,ecco:Z,eccsq:ae}=e,{emsq:le,em:ve,argpm:Ce,inclm:me,mm:He,nm:Be,nodem:ne,irez:et,atime:Ye,d2201:ke,d2211:we,d3210:Fe,d3222:Ke,d4410:Oe,d4422:qe,d5220:Xe,d5232:Je,d5421:dt,d5433:D,dedt:tt,didt:Ve,dmdt:nt,dnodt:Se,domdt:Ze,del1:Ne,del2:ze,del3:_t,xfact:P,xlamo:l,xli:V,xni:de}=e,ie,Ae,ye,U,ce,xe,I,q,he,ge,Ee,Me,Le,M,O,L,te,H,re,_e,pe,se,st,ot,it,Ge,ct,lt,zt,Pt,Mt,yt,Nt=17891679e-13,xi=21460748e-13,Va=22123015e-14,Wa=17891679e-13,Fr=73636953e-16,Ma=21765803e-16,xa=.0043752690880113,Xa=37393792e-14,A=11428639e-14,F=.00015835218,Q=119459e-10;et=0,Be<.0052359877&&Be>.0034906585&&(et=1),Be>=.00826&&Be<=.00924&&ve>=.5&&(et=2);let j=h*Q*m,X=u*Q*(v+f),Te=-Q*p*(_+S-14-6*le),Pe=d*Q*(y+w-6),be=-Q*u*(x+b);(me<.052359877||me>Gi-.052359877)&&(be=0),c!==0&&(be/=c);let De=Pe-t*be;tt=j+a*F*o,Ve=X+r*F*(z+ue),nt=Te-F*n*(k+W-14-6*le);let je=s*F*(oe+fe-6),at=-F*r*(Y+K);(me<.052359877||me>Gi-.052359877)&&(at=0),Ze=De+je,Se=be,c!==0&&(Ze-=t/c*at,Se+=at/c);let pt=0,Ue=(T+g*xa)%Ft;if(ve+=tt*E,me+=Ve*E,Ce+=Ze*E,ne+=Se*E,He+=nt*E,et!==0){if(Pt=(Be/ia)**un,et===2){Mt=t*t;let St=ve;ve=Z;let It=le;le=ae,yt=ve*le,M=-.306-(ve-.64)*.44,ve<=.65?(O=3.616-13.247*ve+16.29*le,te=-19.302+117.39*ve-228.419*le+156.591*yt,H=-18.9068+109.7927*ve-214.6334*le+146.5816*yt,re=-41.122+242.694*ve-471.094*le+313.953*yt,_e=-146.407+841.88*ve-1629.014*le+1083.435*yt,pe=-532.114+3017.977*ve-5740.032*le+3708.276*yt):(O=-72.099+331.819*ve-508.738*le+266.724*yt,te=-346.844+1582.851*ve-2415.925*le+1246.113*yt,H=-342.585+1554.908*ve-2366.899*le+1215.972*yt,re=-1052.797+4758.686*ve-7193.992*le+3651.957*yt,_e=-3581.69+16178.11*ve-24462.77*le+12422.52*yt,ve>.715?pe=-5149.66+29936.92*ve-54087.36*le+31324.56*yt:pe=1464.74-4664.75*ve+3763.64*le),ve<.7?(ot=-919.2277+4988.61*ve-9064.77*le+5542.21*yt,se=-822.71072+4568.6173*ve-8491.4146*le+5337.524*yt,st=-853.666+4690.25*ve-8624.77*le+5341.4*yt):(ot=-37995.78+161616.52*ve-229838.2*le+109377.94*yt,se=-51752.104+218913.95*ve-309468.16*le+146349.42*yt,st=-40023.88+170470.89*ve-242699.48*le+115605.82*yt),it=c*c,ie=.75*(1+2*t+Mt),Ae=1.5*it,U=1.875*c*(1-2*t-3*Mt),ce=-1.875*c*(1+2*t-3*Mt),I=35*it*ie,q=39.375*it*it,he=9.84375*c*(it*(1-2*t-5*Mt)+.33333333*(-2+4*t+6*Mt)),ge=c*(4.92187512*it*(-2-4*t+10*Mt)+6.56250012*(1+2*t-3*Mt)),Ee=29.53125*c*(2-8*t+Mt*(-12+8*t+10*Mt)),Me=29.53125*c*(-2-8*t+Mt*(12+8*t-10*Mt)),lt=Be*Be,zt=Pt*Pt,ct=3*lt*zt,Ge=ct*Wa,ke=Ge*ie*M,we=Ge*Ae*O,ct*=Pt,Ge=ct*Xa,Fe=Ge*U*te,Ke=Ge*ce*H,ct*=Pt,Ge=2*ct*Fr,Oe=Ge*I*re,qe=Ge*q*_e,ct*=Pt,Ge=ct*A,Xe=Ge*he*pe,Je=Ge*ge*st,Ge=2*ct*Ma,dt=Ge*Ee*se,D=Ge*Me*ot,l=(C+B+B-(Ue+Ue))%Ft,P=G+nt+2*($+Se-xa)-N,ve=St,le=It}et===1&&(Le=1+le*(-2.5+.8125*le),te=1+2*le,L=1+le*(-6+6.60937*le),ie=.75*(1+t)*(1+t),ye=.9375*c*c*(1+3*t)-.75*(1+t),xe=1+t,xe=1.875*xe*xe*xe,Ne=3*Be*Be*Pt*Pt,ze=2*Ne*ie*Le*Nt,_t=3*Ne*xe*L*Va*Pt,Ne=Ne*ye*te*xi*Pt,l=(C+B+i-Ue)%Ft,P=G+R+nt+Ze+Se-(N+xa)),V=l,de=N,Ye=0,Be=N+pt}return{em:ve,argpm:Ce,inclm:me,mm:He,nm:Be,nodem:ne,irez:et,atime:Ye,d2201:ke,d2211:we,d3210:Fe,d3222:Ke,d4410:Oe,d4422:qe,d5220:Xe,d5232:Je,d5421:dt,d5433:D,dedt:tt,didt:Ve,dmdt:nt,dndt:pt,dnodt:Se,domdt:Ze,del1:Ne,del2:ze,del3:_t,xfact:P,xlamo:l,xli:V,xni:de}}function Nc(e){let t=(e-2451545)/36525,i=-62e-7*t*t*t+.093104*t*t+(876600*3600+8640184812866e-6)*t+67310.54841;return i=i*dn/240%Ft,i<0&&(i+=Ft),i}function u5(e,t,i,a,r,n,s){return e instanceof Date?Nc(Tl(e)):Nc(t!==void 0?Tl(e,t,i,a,r,n,s):e)}function p5(e){let{ecco:t,epoch:i,inclo:a,opsmode:r}=e,{no:n}=e,s=t*t,o=1-s,c=Math.sqrt(o),h=Math.cos(a),u=h*h,p=(ia/n)**un,d=.75*Fa*(3*u-1)/(c*o),m=d/(p*p),_=p*(1-m*m-m*(1/3+134*m*m/81));m=d/(_*_),n/=1+m;let S=(ia/n)**un,v=Math.sin(a),f=S*o,x=1-5*u,b=-x-u-u,y=1/S,w=f*f,E=S*(1-t),g="n",T;if(r==="a"){let C=i-7305,G=Math.floor(C+1e-8),N=C-G,B=.017202791694070362,$=1.7321343856509375,R=5075514194322695e-30,k=B+Ft;T=($+B*G+k*N+C*C*R)%Ft,T<0&&(T+=Ft)}else T=u5(i+24332815e-1);return{no:n,method:g,ainv:y,ao:S,con41:b,con42:x,cosio:h,cosio2:u,eccsq:s,omeosq:o,posq:w,rp:E,rteosq:c,sinio:v,gsto:T}}function f5(e){let{irez:t,d2201:i,d2211:a,d3210:r,d3222:n,d4410:s,d4422:o,d5220:c,d5232:h,d5421:u,d5433:p,dedt:d,del1:m,del2:_,del3:S,didt:v,dmdt:f,dnodt:x,domdt:b,argpo:y,argpdot:w,t:E,tc:g,gsto:T,xfact:C,xlamo:G,no:N}=e,{atime:B,em:$,argpm:R,inclm:k,xli:W,mm:z,xni:ue,nodem:Y,nm:K}=e,oe=.13130908,fe=2.8843198,Z=.37448087,ae=5.7686396,le=.95240898,ve=1.8014998,Ce=1.050833,me=4.4108898,He=.0043752690880113,Be=720,ne=-720,et=259200,Ye,ke,we,Fe,Ke,Oe,qe,Xe,Je=0,dt=0,D=(T+g*He)%Ft;if($+=d*E,k+=v*E,R+=b*E,Y+=x*E,z+=f*E,t!==0){(B===0||E*B<=0||Math.abs(E)<Math.abs(B))&&(B=0,ue=N,W=G),E>0?Ye=Be:Ye=ne;let tt=381;for(;tt===381;)t!==2?(qe=m*Math.sin(W-oe)+_*Math.sin(2*(W-fe))+S*Math.sin(3*(W-Z)),Ke=ue+C,Oe=m*Math.cos(W-oe)+2*_*Math.cos(2*(W-fe))+3*S*Math.cos(3*(W-Z)),Oe*=Ke):(Xe=y+w*B,we=Xe+Xe,ke=W+W,qe=i*Math.sin(we+W-ae)+a*Math.sin(W-ae)+r*Math.sin(Xe+W-le)+n*Math.sin(-Xe+W-le)+s*Math.sin(we+ke-ve)+o*Math.sin(ke-ve)+c*Math.sin(Xe+W-Ce)+h*Math.sin(-Xe+W-Ce)+u*Math.sin(Xe+ke-me)+p*Math.sin(-Xe+ke-me),Ke=ue+C,Oe=i*Math.cos(we+W-ae)+a*Math.cos(W-ae)+r*Math.cos(Xe+W-le)+n*Math.cos(-Xe+W-le)+c*Math.cos(Xe+W-Ce)+h*Math.cos(-Xe+W-Ce)+2*(s*Math.cos(we+ke-ve)+o*Math.cos(ke-ve)+u*Math.cos(Xe+ke-me)+p*Math.cos(-Xe+ke-me)),Oe*=Ke),Math.abs(E-B)>=Be?tt=381:(dt=E-B,tt=0),tt===381&&(W+=Ke*Ye+qe*et,ue+=qe*Ye+Oe*et,B+=Ye);K=ue+qe*dt+Oe*dt*dt*.5,Fe=W+Ke*dt+qe*dt*dt*.5,t!==1?(z=Fe-2*Y+2*D,Je=K-N):(z=Fe-Y-R+D,Je=K-N),K=N+Je}return{atime:B,em:$,argpm:R,inclm:k,xli:W,mm:z,xni:ue,nodem:Y,dndt:Je,nm:K}}var ga;(function(e){e[e.None=0]="None",e[e.MeanEccentricityOutOfRange=1]="MeanEccentricityOutOfRange",e[e.MeanMotionBelowZero=2]="MeanMotionBelowZero",e[e.PerturbedEccentricityOutOfRange=3]="PerturbedEccentricityOutOfRange",e[e.SemiLatusRectumBelowZero=4]="SemiLatusRectumBelowZero",e[e.Decayed=6]="Decayed"})(ga||(ga={}));function El(e,t){let i,a,r,n,s,o,c,h,u,p,d,m,_,S,v,f,x,b,y,w,E,g,T,C,G,N,B;e.t=t,e.error=ga.None;let $=e.mo+e.mdot*e.t,R=e.argpo+e.argpdot*e.t,k=e.nodeo+e.nodedot*e.t;u=R,E=$;let W=e.t*e.t;if(T=k+e.nodecf*W,x=1-e.cc1*e.t,b=e.bstar*e.cc4*e.t,y=e.t2cof*W,e.isimp!==1){c=e.omgcof*e.t;let I=1+e.eta*Math.cos($);o=e.xmcof*(I*I*I-e.delmo),f=c+o,E=$+f,u=R-f,m=W*e.t,_=m*e.t,x=x-e.d2*W-e.d3*m-e.d4*_,b+=e.bstar*e.cc5*(Math.sin(E)-e.sinmao),y=y+e.t3cof*m+_*(e.t4cof+e.t*e.t5cof)}e.tempa=x,g=e.no;let z=e.ecco;if(w=e.inclo,e.method==="d"){S=e.t;let I={irez:e.irez,d2201:e.d2201,d2211:e.d2211,d3210:e.d3210,d3222:e.d3222,d4410:e.d4410,d4422:e.d4422,d5220:e.d5220,d5232:e.d5232,d5421:e.d5421,d5433:e.d5433,dedt:e.dedt,del1:e.del1,del2:e.del2,del3:e.del3,didt:e.didt,dmdt:e.dmdt,dnodt:e.dnodt,domdt:e.domdt,argpo:e.argpo,argpdot:e.argpdot,t:e.t,tc:S,gsto:e.gsto,xfact:e.xfact,xlamo:e.xlamo,no:e.no,atime:e.atime,em:z,argpm:u,inclm:w,xli:e.xli,mm:E,xni:e.xni,nodem:T,nm:g},q=f5(I);({em:z,argpm:u,inclm:w,mm:E,nodem:T,nm:g}=q),e.atime=q.atime,e.xli=q.xli,e.xni=q.xni}if(g<=0)return e.error=ga.MeanMotionBelowZero,null;let ue=(ia/g)**un*x*x;if(g=ia/ue**1.5,z-=b,z>=1||z<-.001)return e.error=ga.MeanEccentricityOutOfRange,null;z<1e-6&&(z=1e-6),E+=e.no*y,G=E+u+T,T%=Ft,u%=Ft,G%=Ft,E=(G-u-T)%Ft;let Y={am:ue,em:z,im:w,Om:T,om:u,mm:E,nm:g},K=Math.sin(w),oe=Math.cos(w),fe=z;if(C=w,p=u,B=T,N=E,n=K,r=oe,e.method==="d"){let I={inclo:e.inclo,init:"n",ep:fe,inclp:C,nodep:B,argpp:p,mp:N,opsmode:e.operationmode},q=Lc(e,I);if({ep:fe,nodep:B,argpp:p,mp:N}=q,C=q.inclp,C<0&&(C=-C,B+=Gi,p-=Gi),fe<0||fe>1)return e.error=ga.PerturbedEccentricityOutOfRange,null}e.method==="d"&&(n=Math.sin(C),r=Math.cos(C),e.aycof=-.5*Ba*n,Math.abs(r+1)>15e-13?e.xlcof=-.25*Ba*n*(3+5*r)/(1+r):e.xlcof=-.25*Ba*n*(3+5*r)/15e-13);let Z=fe*Math.cos(p);f=1/(ue*(1-fe*fe));let ae=fe*Math.sin(p)+f*e.aycof,le=(N+p+B+f*e.xlcof*Z-B)%Ft;h=le,v=9999.9;let ve=1;for(;Math.abs(v)>=1e-12&&ve<=10;)a=Math.sin(h),i=Math.cos(h),v=1-i*Z-a*ae,v=(le-ae*i+Z*a-h)/v,Math.abs(v)>=.95&&(v>0?v=.95:v=-.95),h+=v,ve+=1;let Ce=Z*i+ae*a,me=Z*a-ae*i,He=Z*Z+ae*ae,Be=ue*(1-He);if(Be<0)return e.error=ga.SemiLatusRectumBelowZero,null;let ne=ue*(1-Ce),et=Math.sqrt(ue)*me/ne,Ye=Math.sqrt(Be)/ne,ke=Math.sqrt(1-He);f=me/(1+ke);let we=ue/ne*(a-ae-Z*f),Fe=ue/ne*(i-Z+ae*f);d=Math.atan2(we,Fe);let Ke=(Fe+Fe)*we,Oe=1-2*we*we;f=1/Be;let qe=.5*Fa*f,Xe=qe*f;e.method==="d"&&(s=r*r,e.con41=3*s-1,e.x1mth2=1-s,e.x7thm1=7*s-1);let Je=ne*(1-1.5*Xe*ke*e.con41)+.5*qe*e.x1mth2*Oe;if(Je<1)return e.error=ga.Decayed,null;d-=.25*Xe*e.x7thm1*Ke;let dt=B+1.5*Xe*r*Ke,D=C+1.5*Xe*r*n*Oe,tt=et-g*qe*e.x1mth2*Ke/ia,Ve=Ye+g*qe*(e.x1mth2*Oe+1.5*e.con41)/ia,nt=Math.sin(d),Se=Math.cos(d),Ze=Math.sin(dt),Ne=Math.cos(dt),ze=Math.sin(D),_t=Math.cos(D),P=-Ze*_t,l=Ne*_t,V=P*nt+Ne*Se,de=l*nt+Ze*Se,ie=ze*nt,Ae=P*Se-Ne*nt,ye=l*Se-Ze*nt,U=ze*Se,ce={x:Je*V*ui,y:Je*de*ui,z:Je*ie*ui},xe={x:(tt*V+Ve*Ae)*Ml,y:(tt*de+Ve*ye)*Ml,z:(tt*ie+Ve*U)*Ml};return{position:ce,velocity:xe,meanElements:Y}}function m5(e,t){let{opsmode:i,satn:a,epoch:r,xbstar:n,xecco:s,xargpo:o,xinclo:c,xmo:h,xno:u,xnodeo:p}=t,d,m,_,S,v,f,x,b,y,w,E,g,T,C,G,N,B,$,R,k,W,z,ue,Y,K,oe,fe,Z,ae,le,ve,Ce,me,He,Be,ne,et,Ye,ke,we,Fe,Ke,Oe,qe,Xe,Je,dt,D,tt,Ve,nt,Se,Ze,Ne,ze,_t,P=15e-13,l=e;l.isimp=0,l.method="n",l.aycof=0,l.con41=0,l.cc1=0,l.cc4=0,l.cc5=0,l.d2=0,l.d3=0,l.d4=0,l.delmo=0,l.eta=0,l.argpdot=0,l.omgcof=0,l.sinmao=0,l.t=0,l.t2cof=0,l.t3cof=0,l.t4cof=0,l.t5cof=0,l.x1mth2=0,l.x7thm1=0,l.mdot=0,l.nodedot=0,l.xlcof=0,l.xmcof=0,l.nodecf=0,l.irez=0,l.d2201=0,l.d2211=0,l.d3210=0,l.d3222=0,l.d4410=0,l.d4422=0,l.d5220=0,l.d5232=0,l.d5421=0,l.d5433=0,l.dedt=0,l.del1=0,l.del2=0,l.del3=0,l.didt=0,l.dmdt=0,l.dnodt=0,l.domdt=0,l.e3=0,l.ee2=0,l.peo=0,l.pgho=0,l.pho=0,l.pinco=0,l.plo=0,l.se2=0,l.se3=0,l.sgh2=0,l.sgh3=0,l.sgh4=0,l.sh2=0,l.sh3=0,l.si2=0,l.si3=0,l.sl2=0,l.sl3=0,l.sl4=0,l.gsto=0,l.xfact=0,l.xgh2=0,l.xgh3=0,l.xgh4=0,l.xh2=0,l.xh3=0,l.xi2=0,l.xi3=0,l.xl2=0,l.xl3=0,l.xl4=0,l.xlamo=0,l.zmol=0,l.zmos=0,l.atime=0,l.xli=0,l.xni=0,l.bstar=n,l.ecco=s,l.argpo=o,l.inclo=c,l.mo=h,l.no=u,l.nokozai=u,l.nodeo=p,l.operationmode=i;let V=78/ui+1,de=42/ui,ie=de*de*de*de;l.init="y",l.t=0;let Ae={satn:a,ecco:l.ecco,epoch:r,inclo:l.inclo,no:l.no,method:l.method,opsmode:l.operationmode},ye=p5(Ae),{ao:U,con42:ce,cosio:xe,cosio2:I,eccsq:q,omeosq:he,posq:ge,rp:Ee,rteosq:Me,sinio:Le}=ye;if(l.no=ye.no,l.con41=ye.con41,l.gsto=ye.gsto,l.a=(l.no*s5)**(-2/3),l.alta=l.a*(1+l.ecco)-1,l.altp=l.a*(1-l.ecco)-1,l.error=0,he>=0||l.no>=0){if(l.isimp=0,Ee<220/ui+1&&(l.isimp=1),fe=V,W=ie,$=(Ee-1)*ui,$<156){fe=$-78,$<98&&(fe=20);let O=(120-fe)/ui;W=O*O*O*O,fe=fe/ui+1}R=1/ge,Je=1/(U-fe),l.eta=U*l.ecco*Je,g=l.eta*l.eta,E=l.ecco*l.eta,k=Math.abs(1-g),f=W*Je**4,x=f/k**3.5,S=x*l.no*(U*(1+1.5*g+E*(4+g))+.375*Fa*Je/k*l.con41*(8+3*g*(8+g))),l.cc1=l.bstar*S,v=0,l.ecco>1e-4&&(v=-2*f*Je*Ba*l.no*Le/l.ecco),l.x1mth2=1-I,l.cc4=2*l.no*x*U*he*(l.eta*(2+.5*g)+l.ecco*(.5+2*g)-Fa*Je/(U*k)*(-3*l.con41*(1-2*E+g*(1.5-.5*E))+.75*l.x1mth2*(2*g-E*(1+g))*Math.cos(2*l.argpo))),l.cc5=2*x*U*he*(1+2.75*(g+E)+E*g),b=I*I,Oe=1.5*Fa*R*l.no,qe=.5*Oe*Fa*R,Xe=-.46875*l5*R*R*l.no,l.mdot=l.no+.5*Oe*Me*l.con41+.0625*qe*Me*(13-78*I+137*b),l.argpdot=-.5*Oe*ce+.0625*qe*(7-114*I+395*b)+Xe*(3-36*I+49*b),D=-Oe*xe,l.nodedot=D+(.5*qe*(4-19*I)+2*Xe*(3-7*I))*xe,dt=l.argpdot+l.nodedot,l.omgcof=l.bstar*v*Math.cos(l.argpo),l.xmcof=0,l.ecco>1e-4&&(l.xmcof=-un*f*l.bstar/E),l.nodecf=3.5*he*D*l.cc1,l.t2cof=1.5*l.cc1,Math.abs(xe+1)>15e-13?l.xlcof=-.25*Ba*Le*(3+5*xe)/(1+xe):l.xlcof=-.25*Ba*Le*(3+5*xe)/P,l.aycof=-.5*Ba*Le;let M=1+l.eta*Math.cos(l.mo);if(l.delmo=M*M*M,l.sinmao=Math.sin(l.mo),l.x7thm1=7*I-1,2*Gi/l.no>=225){l.method="d",l.isimp=1,Fe=0,G=l.inclo;let O={epoch:r,ep:l.ecco,argpp:l.argpo,tc:Fe,inclp:l.inclo,nodep:l.nodeo,np:l.no,e3:l.e3,ee2:l.ee2,peo:l.peo,pgho:l.pgho,pho:l.pho,pinco:l.pinco,plo:l.plo,se2:l.se2,se3:l.se3,sgh2:l.sgh2,sgh3:l.sgh3,sgh4:l.sgh4,sh2:l.sh2,sh3:l.sh3,si2:l.si2,si3:l.si3,sl2:l.sl2,sl3:l.sl3,sl4:l.sl4,xgh2:l.xgh2,xgh3:l.xgh3,xgh4:l.xgh4,xh2:l.xh2,xh3:l.xh3,xi2:l.xi2,xi3:l.xi3,xl2:l.xl2,xl3:l.xl3,xl4:l.xl4,zmol:l.zmol,zmos:l.zmos},L=h5(O);l.e3=L.e3,l.ee2=L.ee2,l.peo=L.peo,l.pgho=L.pgho,l.pho=L.pho,l.pinco=L.pinco,l.plo=L.plo,l.se2=L.se2,l.se3=L.se3,l.sgh2=L.sgh2,l.sgh3=L.sgh3,l.sgh4=L.sgh4,l.sh2=L.sh2,l.sh3=L.sh3,l.si2=L.si2,l.si3=L.si3,l.sl2=L.sl2,l.sl3=L.sl3,l.sl4=L.sl4,{sinim:m,cosim:d,em:y,emsq:w,s1:z,s2:ue,s3:Y,s4:K,s5:oe,ss1:Z,ss2:ae,ss3:le,ss4:ve,ss5:Ce,sz1:me,sz3:He,sz11:Be,sz13:ne,sz21:et,sz23:Ye,sz31:ke,sz33:we}=L,l.xgh2=L.xgh2,l.xgh3=L.xgh3,l.xgh4=L.xgh4,l.xh2=L.xh2,l.xh3=L.xh3,l.xi2=L.xi2,l.xi3=L.xi3,l.xl2=L.xl2,l.xl3=L.xl3,l.xl4=L.xl4,l.zmol=L.zmol,l.zmos=L.zmos,{nm:B,z1:tt,z3:Ve,z11:nt,z13:Se,z21:Ze,z23:Ne,z31:ze,z33:_t}=L;let te={inclo:G,init:l.init,ep:l.ecco,inclp:l.inclo,nodep:l.nodeo,argpp:l.argpo,mp:l.mo,opsmode:l.operationmode},H=Lc(l,te);l.ecco=H.ep,l.inclo=H.inclp,l.nodeo=H.nodep,l.argpo=H.argpp,l.mo=H.mp,T=0,C=0,N=0;let re={cosim:d,emsq:w,argpo:l.argpo,s1:z,s2:ue,s3:Y,s4:K,s5:oe,sinim:m,ss1:Z,ss2:ae,ss3:le,ss4:ve,ss5:Ce,sz1:me,sz3:He,sz11:Be,sz13:ne,sz21:et,sz23:Ye,sz31:ke,sz33:we,t:l.t,tc:Fe,gsto:l.gsto,mo:l.mo,mdot:l.mdot,no:l.no,nodeo:l.nodeo,nodedot:l.nodedot,xpidot:dt,z1:tt,z3:Ve,z11:nt,z13:Se,z21:Ze,z23:Ne,z31:ze,z33:_t,ecco:l.ecco,eccsq:q,em:y,argpm:T,inclm:G,mm:N,nm:B,nodem:C,irez:l.irez,atime:l.atime,d2201:l.d2201,d2211:l.d2211,d3210:l.d3210,d3222:l.d3222,d4410:l.d4410,d4422:l.d4422,d5220:l.d5220,d5232:l.d5232,d5421:l.d5421,d5433:l.d5433,dedt:l.dedt,didt:l.didt,dmdt:l.dmdt,dnodt:l.dnodt,domdt:l.domdt,del1:l.del1,del2:l.del2,del3:l.del3,xfact:l.xfact,xlamo:l.xlamo,xli:l.xli,xni:l.xni},_e=d5(re);l.irez=_e.irez,l.atime=_e.atime,l.d2201=_e.d2201,l.d2211=_e.d2211,l.d3210=_e.d3210,l.d3222=_e.d3222,l.d4410=_e.d4410,l.d4422=_e.d4422,l.d5220=_e.d5220,l.d5232=_e.d5232,l.d5421=_e.d5421,l.d5433=_e.d5433,l.dedt=_e.dedt,l.didt=_e.didt,l.dmdt=_e.dmdt,l.dnodt=_e.dnodt,l.domdt=_e.domdt,l.del1=_e.del1,l.del2=_e.del2,l.del3=_e.del3,l.xfact=_e.xfact,l.xlamo=_e.xlamo,l.xli=_e.xli,l.xni=_e.xni}l.isimp!==1&&(_=l.cc1*l.cc1,l.d2=4*U*Je*_,Ke=l.d2*Je*l.cc1/3,l.d3=(17*U+fe)*Ke,l.d4=.5*Ke*U*Je*(221*U+31*fe)*l.cc1,l.t3cof=l.d2+2*_,l.t4cof=.25*(3*l.d3+l.cc1*(12*l.d2+10*_)),l.t5cof=.2*(3*l.d4+12*l.cc1*l.d3+6*l.d2*l.d2+15*_*(2*l.d2+_)))}El(l,0),l.init="n"}function g5(e,t){m5(e,{opsmode:t,satn:e.satnum,epoch:e.jdsatepoch-24332815e-1,xbstar:e.bstar,xecco:e.ecco,xargpo:e.argpo,xinclo:e.inclo,xmo:e.mo,xno:e.no,xnodeo:e.nodeo})}function Dc(e,t="i"){let i=e.NORAD_CAT_ID.toString(),a=e.EPOCH.endsWith("Z")?e.EPOCH:`${e.EPOCH}Z`,r=new Date(a),n=/\.(\d+)Z$/.exec(a)?.[1]??"",s=n.length>3?+`0.${n.slice(3)}`/1e3:0,o=r.getUTCFullYear(),c=Number(o.toString().slice(-2)),h=(r.valueOf()-new Date(Date.UTC(o,0,1,0,0,0)).valueOf())/(86400*1e3)+s/86400+1,u=Number(e.MEAN_MOTION_DOT),p=Number(e.MEAN_MOTION_DDOT);u/=xl*1440,p/=xl*1440*1440;let d=Number(e.BSTAR),m=Number(e.INCLINATION)*dn,_=Number(e.RA_OF_ASC_NODE)*dn,S=Number(e.ECCENTRICITY),v=Number(e.ARG_OF_PERICENTER)*dn,f=Number(e.MEAN_ANOMALY)*dn,x=Number(e.MEAN_MOTION)/xl,b=c5(o,h),{mon:y,day:w,hr:E,minute:g,sec:T}=b,C=Tl(o,y,w,E,g,T),G={error:0,satnum:i,epochyr:c,epochdays:h,ndot:u,nddot:p,bstar:d,inclo:m,nodeo:_,ecco:S,argpo:v,mo:f,no:x,jdsatepoch:C};return g5(G,t),G}var M9=3*Float64Array.BYTES_PER_ELEMENT;var Uc="2026-12-26",Oc=[{id:"iss",name:"Space Station",tag:1,year:1998,line:"People have lived on it since 2000.",gp:{OBJECT_NAME:"ISS (ZARYA)",OBJECT_ID:"1998-067A",EPOCH:"2026-12-25T16:51:43.133184",MEAN_MOTION:15.4999616,ECCENTRICITY:66468e-8,INCLINATION:51.6324,RA_OF_ASC_NODE:72.1812,ARG_OF_PERICENTER:167.1757,MEAN_ANOMALY:192.9402,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:25544,ELEMENT_SET_NO:999,REV_AT_EPOCH:60144,BSTAR:.00011918023,MEAN_MOTION_DOT:6352e-8,MEAN_MOTION_DDOT:0}},{id:"hubble",name:"Hubble",tag:1,year:1990,line:"The telescope behind many of the photos of nebulae and galaxies here.",gp:{OBJECT_NAME:"HST",OBJECT_ID:"1990-037B",EPOCH:"2026-12-25T18:16:00.365376",MEAN_MOTION:15.32690169,ECCENTRICITY:23576e-8,INCLINATION:28.4712,RA_OF_ASC_NODE:209.2904,ARG_OF_PERICENTER:110.7823,MEAN_ANOMALY:249.3026,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:20580,ELEMENT_SET_NO:999,REV_AT_EPOCH:81797,BSTAR:89454532e-12,MEAN_MOTION_DOT:3141e-8,MEAN_MOTION_DDOT:0}},{id:"chandra",name:"Chandra",tag:0,year:1999,line:"A telescope that sees X-rays from very hot things, like exploded stars.",gp:{OBJECT_NAME:"CXO",OBJECT_ID:"1999-040B",EPOCH:"2026-12-25T18:43:02.978112",MEAN_MOTION:.37803664,ECCENTRICITY:.7544235,INCLINATION:58.8025,RA_OF_ASC_NODE:111.73,ARG_OF_PERICENTER:308.2591,MEAN_ANOMALY:.3415,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:25867,ELEMENT_SET_NO:999,REV_AT_EPOCH:1804,BSTAR:0,MEAN_MOTION_DOT:7e-6,MEAN_MOTION_DDOT:0}},{id:"landsat9",name:"Landsat 9",tag:0,year:2021,line:"It photographs the whole of Earth's land every 16 days.",gp:{OBJECT_NAME:"LANDSAT 9",OBJECT_ID:"2021-088A",EPOCH:"2026-12-25T15:32:45.584448",MEAN_MOTION:14.57115813,ECCENTRICITY:12144e-8,INCLINATION:98.2079,RA_OF_ASC_NODE:67.2822,ARG_OF_PERICENTER:103.2699,MEAN_ANOMALY:256.8635,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:49260,ELEMENT_SET_NO:999,REV_AT_EPOCH:27888,BSTAR:42334693e-12,MEAN_MOTION_DOT:145e-8,MEAN_MOTION_DDOT:0}},{id:"goes19",name:"GOES-19",tag:0,year:2024,line:"It watches the weather over the Americas from one fixed spot in the sky.",gp:{OBJECT_NAME:"GOES 19",OBJECT_ID:"2024-119A",EPOCH:"2026-12-25T05:19:12.986112",MEAN_MOTION:1.00270159,ECCENTRICITY:1295e-7,INCLINATION:.0428,RA_OF_ASC_NODE:129.5603,ARG_OF_PERICENTER:184.7866,MEAN_ANOMALY:144.0095,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:60133,ELEMENT_SET_NO:999,REV_AT_EPOCH:888,BSTAR:0,MEAN_MOTION_DOT:-241e-8,MEAN_MOTION_DDOT:0}},{id:"sdo",name:"Solar Dynamics Observatory",tag:0,year:2010,line:"It takes a picture of the Sun every few seconds.",gp:{OBJECT_NAME:"SDO",OBJECT_ID:"2010-005A",EPOCH:"2026-12-25T07:40:44.202720",MEAN_MOTION:1.00268753,ECCENTRICITY:6938e-8,INCLINATION:35.0526,RA_OF_ASC_NODE:83.4492,ARG_OF_PERICENTER:85.6484,MEAN_ANOMALY:297.8362,EPHEMERIS_TYPE:0,CLASSIFICATION_TYPE:"U",NORAD_CAT_ID:36395,ELEMENT_SET_NO:999,REV_AT_EPOCH:6198,BSTAR:0,MEAN_MOTION_DOT:-93e-8,MEAN_MOTION_DDOT:0}}];var v5=864e5,pn=Date.parse(Uc),Fc=e=>Math.abs(e-pn)<14*v5,bl=Oc.map(e=>{let t,i,a=r=>{t=Dc(r),i=Date.parse(r.EPOCH+"Z")};return a(e.gp),{set:a,key:"e:"+e.id,id:e.id,name:e.name,tag:!!e.tag,year:e.year,line:e.line,lap:864e5/e.gp.MEAN_MOTION,at(r){let n=El(t,(r-i)/6e4);return n&&Number.isFinite(n.position?.x)?n.position:null}}});function Bc(e){let t=Date.parse(e?.made);if(!(t>pn))return!1;for(let i of bl){let a=e.gp?.[i.id];a&&Date.parse(a.EPOCH+"Z")>0&&a.MEAN_MOTION>0&&i.set(a)}return pn=t,!0}var wl={deimos:"#858585",jupiter:"#9b9890",arrokoth:"#6f6f6f",europa:"#c8b6a2",ceres:"#727272",mercury:"#777776",moon:"#bfb9b6",phobos:"#727272",pluto:"#a59e9c",enceladus:"#b9b8b7",charon:"#927e6e",vesta:"#757575",venus:"#e1d1b5",ganymede:"#86796b",earth:"#3e4b5f",bennu:"#c5c5c5",mars:"#b57353",saturn:"#d1b793",io:"#9c8b57"},zc=new Set(["ceres","charon","earth","enceladus","europa","ganymede","io","jupiter","mars","mercury","moon","pluto","saturn","venus","vesta"]),Pl={moon:1.1,mars:2.2,mercury:1.5};var wr="webp",kc={inner:"inner-solar-system",belt:"asteroid-belt",outer:"outer-solar-system",kuiper:"kuiper-belt",galaxy:"milky-way",deep:"deep-universe",halebopp:"hale-bopp",neowise:"comet-neowise",orion:"orion-nebula",carina:"carina-nebula",eagle:"eagle-nebula",crab:"crab-nebula",centre:"milky-way-centre",andromeda:"andromeda-galaxy",field:"webb-first-deep-field"};var Pr={curiosity:{lat:-4.589467,lon:137.441633,last:5109,km:38.9,path:[[0,0],[120,-50],[416,-27],[425,-58],[458,20],[452,-40],[349,-44],[119,-259],[-87,-339],[-104,-405],[-273,-444],[-309,-539],[-466,-618],[-658,-655],[-649,-689],[-811,-857],[-848,-980],[-1017,-1133],[-1057,-1281],[-1138,-1325],[-1138,-1398],[-1190,-1416],[-1269,-1675],[-1574,-1948],[-1684,-1954],[-1760,-2015],[-1915,-2197],[-2213,-2225],[-2435,-2386],[-2429,-2539],[-2476,-2537],[-2517,-2599],[-2494,-2661],[-2398,-2685],[-2312,-2774],[-2285,-2839],[-2333,-2970],[-2379,-3018],[-2562,-2992],[-2733,-3048],[-2796,-3021],[-3144,-3208],[-3253,-3389],[-3356,-3454],[-3365,-3551],[-3402,-3558],[-3354,-3640],[-3416,-3729],[-3402,-3880],[-3367,-3912],[-3482,-4198],[-3517,-4133],[-3781,-4149],[-3832,-4243],[-3773,-4381],[-3796,-4349],[-3802,-4411],[-3947,-4536],[-4221,-4614],[-4157,-4628],[-4153,-4665],[-4162,-4628],[-4213,-4629],[-4255,-4695],[-4284,-4811],[-4243,-4882],[-4466,-5148],[-4454,-5265],[-4491,-5329],[-4349,-5369],[-4404,-5307],[-4446,-5329],[-4604,-5222],[-4677,-5284],[-4897,-5258],[-4959,-5287],[-4930,-5388],[-4972,-5587],[-5114,-5720],[-5247,-6023],[-5212,-6242],[-5236,-6267],[-5137,-6392],[-5126,-6538],[-5057,-6644],[-5074,-6834],[-4902,-7054],[-4904,-7167],[-4989,-7215],[-4952,-7166],[-4862,-7272],[-4892,-7318],[-4868,-7365],[-4777,-7340],[-4811,-7372],[-4793,-7457],[-4692,-7636],[-4572,-7679],[-4549,-7779],[-4472,-7811],[-4339,-7773],[-4266,-7787],[-4219,-7844],[-4170,-7820],[-4072,-7863],[-4085,-8018],[-3993,-8062],[-4015,-8120],[-3973,-8146],[-3970,-8219],[-3919,-8227],[-3861,-8319],[-3620,-8020],[-3539,-8061],[-3693,-7970],[-3759,-8020],[-3809,-7988],[-3730,-8075],[-3622,-8023],[-3641,-8073],[-3756,-8069],[-3740,-8188],[-3785,-8242],[-3715,-8241],[-3683,-8287],[-3578,-8278],[-3551,-8195],[-3395,-8076],[-3481,-8150],[-3387,-8200],[-3461,-8336],[-3424,-8346],[-3438,-8470],[-3513,-8480],[-3563,-8528],[-3550,-8575],[-3627,-8609],[-3593,-8587],[-3600,-8746],[-3579,-8640],[-3316,-8572],[-3279,-8485],[-3233,-8475],[-3158,-8547],[-2976,-8393],[-2983,-8289],[-2898,-8380],[-2827,-8339],[-2831,-8407],[-2714,-8489],[-2574,-8526],[-2541,-8593],[-2548,-8514],[-2317,-8562],[-2099,-8537],[-1842,-8562],[-1705,-8654],[-1743,-8651],[-1800,-8783],[-2002,-8933],[-2415,-9076],[-2598,-9195],[-2673,-9162],[-2754,-9323],[-2785,-9303],[-2820,-9600],[-2849,-9488],[-2994,-9437],[-2874,-9477],[-2774,-9583],[-2721,-9675],[-2741,-9717],[-2647,-9848],[-2652,-9945],[-2602,-9951],[-2474,-10115],[-2606,-10195],[-2775,-10148],[-2667,-10173],[-2593,-10281],[-2558,-10609],[-2380,-10637],[-2512,-10723],[-2419,-10803],[-2394,-10856],[-2423,-10898],[-2350,-10924],[-2114,-11147],[-2115,-11249],[-2022,-11305],[-2026,-11477],[-1935,-11542],[-1921,-11570],[-1961,-11582],[-1902,-11634],[-1943,-11644],[-1921,-11727],[-1947,-11683],[-1955,-11746],[-2015,-11697],[-1976,-11700],[-2035,-11697],[-2060,-11601],[-2193,-11421],[-2345,-11490],[-2638,-11504],[-2657,-11563],[-2706,-11560],[-2944,-11778],[-2961,-11897],[-3012,-11963],[-2999,-12052],[-3049,-12099],[-3118,-12077],[-3153,-12114],[-3198,-12314],[-3403,-12408],[-3517,-12592],[-3615,-12628],[-3682,-12760],[-3646,-12804],[-3661,-12862],[-3694,-12856],[-3627,-12949],[-3542,-12996],[-3583,-12954],[-3543,-12915],[-3473,-12961],[-3482,-13045],[-3544,-13107],[-3515,-13241],[-3582,-13296],[-3467,-13478],[-3446,-13677],[-3367,-13759],[-3322,-13675],[-3250,-13788],[-3250,-13891],[-3141,-13938],[-3119,-13969],[-3192,-13941],[-3101,-14001],[-3144,-14116],[-3069,-14207]],pins:[["PIA16707",120,425,-58],["PIA16804",174,443,-1],["PIA17071",193,443,-1],["PIA17944",538,-2076,-2210],["PIA19400",956,-3947,-4536],["PIA21043",1454,-5229,-6278],["PIA21263",1555,-5017,-6919],["PIA22209",1856,-3991,-8114],["PIA24662",3048,-1721,-8618],["PIA25740",3724,-2577,-10366],["PIA26011",3865,-2455,-10624],["PIA26367",4142,-2022,-11396],["PIA26560",4536,-3261,-12338]]},perseverance:{lat:18.444627,lon:77.450886,last:2072,km:45.3,path:[[0,0],[50,34],[8,7],[96,-30],[-65,-208],[-83,-329],[-52,-430],[47,-526],[65,-628],[41,-1030],[-573,-716],[-442,-632],[-556,-708],[-521,-800],[-361,-814],[-139,-928],[83,-914],[32,-269],[87,-43],[33,95],[193,259],[453,390],[617,536],[621,751],[689,958],[601,1177],[420,1338],[200,1403],[-277,1348],[-831,1026],[-1007,1006],[-1413,871],[-1816,638],[-2066,546],[-2355,568],[-2385,498],[-2521,434],[-2590,218],[-2769,247],[-2781,352],[-2608,318],[-2564,409],[-2404,488],[-2360,771],[-2505,760],[-2528,831],[-2364,805],[-2417,634],[-2593,324],[-2760,338],[-2909,534],[-2907,492],[-2780,415],[-2758,321],[-2595,336],[-2573,389],[-2378,500],[-2368,799],[-2696,1010],[-2743,1151],[-2825,1238],[-2914,1591],[-3006,1763],[-3403,1838],[-3434,1767],[-3491,1777],[-3757,1516],[-4025,1527],[-4134,1584],[-3992,1722],[-4152,1737],[-4474,1920],[-4576,2041],[-4630,2301],[-4784,2172],[-4942,2158],[-5023,2164],[-5082,2322],[-5106,2144],[-5197,2254],[-5633,2292],[-5693,2573],[-5722,2511],[-5785,2521],[-5846,2612],[-5765,2820],[-5833,3016],[-5541,3075],[-5593,3137],[-5599,3262],[-5848,3015],[-5968,2940],[-5991,2977],[-6112,2849],[-6620,2873],[-6740,2756],[-6824,2744],[-6992,2815],[-7044,2739],[-7203,2757],[-7281,2719],[-7278,2628],[-7327,2603],[-7377,2686],[-7612,2678],[-7767,2769],[-7695,2932],[-7708,3049],[-8264,2998],[-8268,3052],[-8183,3115],[-8196,3140],[-8276,3044],[-8302,2867],[-8423,2891],[-8432,2757],[-8548,2625],[-8582,2525],[-8471,2467],[-8450,2345],[-8455,2014],[-8529,1891],[-8508,1740],[-8540,1707],[-8469,1614],[-8772,1544],[-8966,1368],[-8947,1433],[-8985,1348],[-8994,1380],[-9001,1242],[-9180,1181],[-9231,1214],[-9367,1083],[-9719,998],[-10254,765],[-10322,848],[-10457,837],[-10467,944],[-10597,903],[-10467,944],[-10456,835],[-10472,948],[-10642,924],[-10861,1050],[-10825,982],[-10887,964],[-10850,1043],[-11072,941],[-10987,750],[-10965,550],[-11034,477],[-11129,466],[-10904,497],[-10889,567],[-10963,550],[-10979,956],[-10889,967],[-11038,917],[-11057,868],[-10984,674],[-10839,480],[-10979,364],[-10679,112],[-10477,166],[-10460,259],[-10888,-403],[-10952,-630],[-11153,-896],[-11298,-948],[-11761,-1009],[-11902,-889],[-12050,-1002],[-12130,-1009],[-12281,-883],[-12438,-872],[-12549,-1043],[-12597,-1e3],[-12804,-1018],[-13076,-769],[-12967,-721],[-12981,-674],[-12961,-813],[-12917,-839],[-13101,-978],[-13099,-1102],[-12941,-1343],[-13037,-1426],[-12975,-1462],[-12941,-1297],[-13096,-1092],[-13064,-1169],[-12844,-1160],[-12536,-984],[-12358,-851],[-12323,-778],[-12257,-543],[-12315,-443],[-12266,-537]],pins:[["PIA24935",257,-442,-632],["PIA25916",832,-4650,2274],["PIA25963",845,-4783,2182],["PIA26249",1037,-6261,2835],["PIA26333",1162,-7695,2932],["PIA26378",1282,-8540,1707]]}};var aa=[...ea,...Er],Cr=[...pc,...Al],wt=(e=0,t=0,i=0)=>new J(e,t,i),Xt=4/71492,Si=Oa*Xt,Ai=wt(0,1,0),za=Math.PI/180,Il=(e,t,i,a=wt())=>a.set(e,i,-t),ka=(e,t)=>Il(e[0],e[1],e[2],t).multiplyScalar(Xt),Cl=`
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vUv=uv; mat3 m=mat3(modelMatrix); vN=normalMatrix*normal; vN=(vec4(vN,0.)*viewMatrix).xyz; vP=m*position; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz-cameraPosition;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,_5=`
uniform sampler2D map; uniform sampler2D ringMap; uniform vec3 sun; uniform vec3 haze; uniform vec3 warm; uniform vec3 pole; uniform vec2 ring; uniform float hazy; uniform float plain; uniform sampler2D relief; uniform float bumpy;
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec2 vUv;
void main(){ vec3 n=normalize(vN); float l=dot(n,sun);
 if(bumpy>0.){ vec2 s=(texture2D(relief,vUv).rg-.502)*bumpy; vec3 e=normalize(cross(pole,n)); l=dot(normalize(n-e*s.x-cross(n,e)*s.y),sun)*smoothstep(-.12,.02,l)+min(l,0.); }
 float day=mix(smoothstep(-.06,.9,l),1.,plain);
 if(ring.y>0.){ float d=dot(sun,pole); float t=-dot(vP,pole)/d; if(t>0.){ float q=(length(vP+sun*t)-ring.x)/(ring.y-ring.x); if(q>0.&&q<1.) day*=1.-.72*texture2D(ringMap,vec2(q,.5)).a; } }
 vec3 c=texture2D(map,vUv).rgb*warm*(day*1.18+.012);
 float rim=pow(1.-max(dot(n,normalize(-vW)),0.),3.5);
 gl_FragColor=vec4(c+haze*rim*hazy*smoothstep(-.18,.55,l),1.);
 #include <colorspace_fragment>
}`,S5=`
uniform sampler2D map; uniform vec3 sun; uniform vec3 pole; uniform vec2 ring; uniform float body; varying vec3 vP; varying vec3 vW;
void main(){ float q=(length(vP)-ring.x)/(ring.y-ring.x); vec4 c=texture2D(map,vec2(q,.5)); float b=dot(vP,sun);
 float m=length(vP-sun*b); float sh=b<0.?smoothstep(body*.96,body*1.0,m):1.;
 float lit=dot(sun,pole)*dot(-vW,pole)>0.?1.:.42;
 gl_FragColor=vec4(c.rgb*(.04+.96*sh)*lit,c.a);
 #include <colorspace_fragment>
}`,A5=`
varying vec3 vN; varying vec3 vW; varying vec3 vO; uniform float time,plain;
float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float no(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ float m=max(dot(normalize(vN),normalize(-vW)),0.); float g=.5*no(vO*13.+time)+.3*no(vO*36.-time)+.2*no(vO*90.); float s=smoothstep(.3,.75,g);
 vec3 c=mix(vec3(.97,.5,.12),vec3(1.,.78,.34),s); c+=vec3(.5,.35,.2)*smoothstep(.62,.85,g); gl_FragColor=vec4(mix(c*(.45+.62*pow(m,.55)),vec3(1.,.95,.8),plain),1.); }`,y5="attribute float k; varying float vk; void main(){ vk=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",M5="uniform vec3 color; uniform float now,power,loop; varying float vk; void main(){ float b=loop>.5?fract(now-vk):now-vk; if(b<0.) discard; gl_FragColor=vec4(color,power*(loop>.5?.16+.84*pow(1.-b,2.5):.25+.75*pow(max(0.,1.-b),1.5))); }";function Gc(e,t,i){let a=document.createElement("canvas");a.width=e,a.height=t,i(a.getContext("2d"));let r=new Es(a);return r.colorSpace=Qt,r}var x5=e=>Gc(4,512,t=>{let i=t.createLinearGradient(0,0,0,512);e.forEach(([a,r])=>i.addColorStop(a,r)),t.fillStyle=i,t.fillRect(0,0,4,512)});function Hc({canvas:e,gl:t,Astronomy:i,date:a=new Date,base:r="./",onChange:n=()=>{}}){let s=new uc({canvas:e,context:t,antialias:!0,powerPreference:"high-performance"});s.setClearColor("#0b0710");let o=new L1,c=new mi(38,1,.01,1e7),h=yc(i),u=new Z1,p=[],d=i.Rotation_EQJ_ECL(),m=M=>{let O=i.RotateVector(d,M);return Il(O.x,O.y,O.z)},_=(M,O,L)=>m(new i.Vector(M,O,L,i.MakeTime(a))),S=M=>v(M+"."+wr),v=M=>{let O,L=new Promise(H=>{O=H}),te=u.load(r+"tex/"+M,()=>{n(),O(!0)},void 0,()=>O(!1));return L.tex=te,te.colorSpace=Qt,te.anisotropy=8,p.push(L),te},f=M=>{let O=M.then(L=>(n(),L)).catch(L=>(console.error(L),null));return p.push(O),O},x=i.MakeTime(a),b=+a;function y(M,O,L=!0){let te=new Ut,H={color:{value:new ut(M).convertLinearToSRGB()},now:{value:0},power:{value:O},loop:{value:L?1:0}},re=new Ts(te,new Dt({vertexShader:y5,fragmentShader:M5,uniforms:H,transparent:!0,depthWrite:!1,blending:di}));return re.frustumCulled=!1,re.visible=!1,re.renderOrder=-2,o.add(re),{l:re,u:H,power:O,t0:null,days:1,set(_e,pe){te.setAttribute("position",new Lt(_e,3)),te.setAttribute("k",new Lt(pe,1))}}}let w=(M,O,L)=>{let te=new Float32Array((O+1)*3),H=new Float32Array(O+1),re=wt();for(let _e=0;_e<=O;_e++)L(_e/O,re),re.toArray(te,_e*3),H[_e]=_e/O;M.set(te,H)},E={},g=Pc(o),T=new nn(1,224,112),C=new nn(1,64,32);for(let M of ea){let O=E[M.id]={...M,pos:wt(),off:null,R:(M.span||M.r*(M.shape,1))*Xt,pole:Ai.clone(),sunDir:wt(1,0,0),sunAU:1,s:1,px:1};M.of&&(O.host=E[M.of]);let L=O.group=new mr;o.add(L);let te=M.map||M.mesh,H=M.id==="sun"?null:x5(M.bands||[[0,wl[te]],[1,wl[te]]]),re=M.rings?v("rings.png"):null,_e={x:0,y:0},pe=M.id==="sun"?{time:O.clock={value:0},plain:O.plain={value:0}}:{map:{value:H},ringMap:{value:re||H},plain:O.plain={value:0},relief:{value:H},bumpy:{value:0},sun:{value:O.sunDir},haze:{value:new ut(M.haze||"#fff")},warm:{value:new ut(M.warm||"#fff")},hazy:{value:M.hazy??(M.haze?M.of?.1:.5:0)},pole:{value:O.pole},ring:{value:_e}};O.ringUniform=_e;let se=M.id==="sun"?new Dt({vertexShader:Cl.replace("varying vec3 vN;","varying vec3 vN; varying vec3 vO;").replace("vUv=uv;","vUv=uv; vO=normal;"),fragmentShader:A5,uniforms:pe}):new Dt({vertexShader:Cl,fragmentShader:_5,uniforms:pe}),st=O.globe=new ri(C,se);O.u=pe,O.file=te,O.first=H,O.hazy=pe.hazy?.value,st.frustumCulled=!1,M.shape?st.scale.set(...M.shape.map(it=>it*Xt)):st.scale.set(O.R,O.R*(1-(M.flat||0)),O.R),O.full=te?()=>{O.full=null;let it=S(te);M.mesh&&(it.wrapS=it.wrapT=Sr,it.flipY=!1);let Ge=M.mesh?f(fetch(r+`mesh/${M.mesh}.bin`).then(ct=>{if(!ct.ok)throw Error(M.mesh);return ct.arrayBuffer()}).then(ct=>{let[lt,zt]=new Uint32Array(ct,0,2),Pt=new Int16Array(ct,8,lt*3),Mt=new Int16Array(ct,8+lt*6,lt*2),yt=new Uint16Array(ct.slice(8+lt*10,8+lt*10+zt*2)),Nt=new Ut;return Nt.setAttribute("position",new Lt(Float32Array.from(Pt,xi=>xi/32767),3)),Nt.setAttribute("uv",new Lt(Float32Array.from(Mt,xi=>xi/16384),2)),Nt.setIndex(new Lt(yt,1)),Nt.computeVertexNormals(),Nt})):null;Promise.all([p.find(ct=>ct.tex===it),Ge]).then(([ct,lt])=>{!ct||M.mesh&&!lt||(lt&&(O.shaped=!0,st.geometry=lt),pe.map.value=O.soft=it,n())})}:null,L.add(st);let ot=(it,Ge,ct)=>{let lt=new ri(new J1(it,Ge,128,1),ct);lt.rotation.x=-Math.PI/2,lt.frustumCulled=!1,L.add(lt)};M.rings&&(O.ringR=M.rings[1]*Xt,O.ringMat=new Dt({vertexShader:Cl,fragmentShader:S5,side:ei,transparent:!0,depthWrite:!1,uniforms:{map:{value:re},sun:{value:O.sunDir},pole:{value:O.pole},ring:{value:{x:M.rings[0]*Xt,y:M.rings[1]*Xt}},body:{value:O.R}}}),ot(M.rings[0]*Xt,M.rings[1]*Xt,O.ringMat));for(let[it,Ge,ct,lt]of M.thin||[])ot((it-Ge)*Xt,(it+Ge)*Xt,new ul({color:ct,transparent:!0,opacity:lt,side:ei,depthWrite:!1}));M.id!=="sun"&&(O.path=y(M.tint,M.of?.32:.42)),M.comet&&(O.tailOf=g.make())}let G=new xs(new rn({map:Gc(128,128,M=>{let O=M.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"#fff"),O.addColorStop(.1,"#fff6dc"),O.addColorStop(.17,"rgba(255,221,150,.5)"),O.addColorStop(.45,"rgba(255,190,110,.13)"),O.addColorStop(1,"rgba(255,170,90,0)"),M.fillStyle=O,M.fillRect(0,0,128,128)}),blending:di,depthWrite:!1,transparent:!0}));o.add(G);let N=null,B=null,$=null,R=!0,k=null,W=Ec(o,(()=>{let M=S("milkyway");return M.generateMipmaps=!1,M.minFilter=ti,M.colorSpace="",M})(),_);f(Tc(o,r,_).then(M=>{N=M,ie()})),f(bc(o,r,Si).then(M=>{B=M,ie(),me(!0)})),$=wc(o,["jupiter","saturn","uranus","neptune"],new Set(ea.map(M=>M.id)),h,Xt);let z=[...Ic.map(M=>({...M,pos:wt(),on:!1,trail:M.far?y("#9fe3d0",.5,!1):null})),...bl.map(M=>({...M,pos:wt(),near:"earth",where:["earth","moon"],sat:!0}))],ue=new xt,Y=(()=>{let M=new Ut,O=new Float32Array(z.length*3),L=new Lt(O,3);L.setUsage(ys),M.setAttribute("position",L);let te=new Da(M,new Dt({transparent:!0,depthTest:!0,depthWrite:!1,uniforms:{px:{value:9}},vertexShader:"uniform float px; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_PointSize=px; }",fragmentShader:"void main(){ vec2 q=abs(gl_PointCoord-.5)*2.; float d=q.x+q.y; if(d>1.) discard; gl_FragColor=vec4(.62,.95,.84,d<.55?1.:.45); }"}));return te.frustumCulled=!1,te.renderOrder=4,o.add(te),{p:te,a:O,b:L}})(),K=y("#ffffff",.9),oe=new Da(new Ut().setAttribute("position",new Lt(new Float32Array(3),3)),new Dt({transparent:!0,depthTest:!1,uniforms:{px:{value:14}},vertexShader:"uniform float px; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=px; }",fragmentShader:"void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(1.,1.,1.,smoothstep(1.,.86,d)*(smoothstep(.5,.62,d)+1.-smoothstep(.2,.3,d))); }"}));oe.frustumCulled=!1,oe.renderOrder=5,oe.visible=!1,o.add(oe);let fe=mc(o,S,_,Xt);Object.assign(E,fe.items);let Z=new xt,ae=wt(),le=wt();function ve(M,O){let L=i.RotationAxis(M.axis,O),te=m(L.north).normalize(),H=ae.crossVectors(_(0,0,1),te).normalize(),re=le.copy(H).applyAxisAngle(te,L.spin*za);M.pole.copy(te),M.group.quaternion.setFromRotationMatrix(Z.makeBasis(re,te,wt().crossVectors(re,te)))}let Ce=null;function me(M){let O=x,L=O.tt,te=M||Ce===null||Math.abs(L-Ce)>.5;te&&(Ce=L);for(let H of ea){let re=E[H.id];if(H.id!=="sun"&&(re.host?(re.off=ka(h.at(H.id,O),re.off||wt()),re.pos.copy(re.host.pos).add(re.off)):(te||!["pluto","uranus","neptune"].includes(H.id))&&ka(h.at(H.id,O),re.pos)),re.sunAU=re.pos.length()/Si,H.id!=="sun"&&re.sunDir.copy(re.pos).negate().normalize(),H.axis)ve(re,O);else if(H.face)re.group.quaternion.setFromUnitVectors(ae.set(0,0,1),le.copy(re.sunDir).applyAxisAngle(Ai,-.5));else if(re.host){re.pole.copy(re.host.pole);let _e=ae.copy(re.off).negate().normalize(),pe=re.pole.clone().addScaledVector(_e,-re.pole.dot(_e)).normalize();re.group.quaternion.setFromRotationMatrix(Z.makeBasis(_e,pe,wt().crossVectors(_e,pe)))}if(H.comet){let _e=re.sunAU<4?H.tail*Math.min(1.25,(1.15/Math.max(.25,re.sunAU))**1.1)*Math.min(1,(4-re.sunAU)/1.6):0,pe=re.tailOf;re.L=_e*Si,pe.len=re.L,pe.power=Math.min(1,_e/H.tail*1.6),pe.away.copy(re.pos).normalize(),_e&&(ka(hn(Ua[H.id],L+.5).map(se=>se*Oa),ae).sub(re.pos).negate().normalize(),pe.back.copy(ae).addScaledVector(pe.away,-ae.dot(pe.away)))}}B&&(B.u.days.value=L-9855.5),ue.copy(He(O));for(let H of z){if(H.sat)continue;let re=H.at(L);H.on=!!re,re&&(ka(re,H.pos),H.near&&H.pos.add(E[H.near].pos))}if(M)for(let H of Object.values($))H.made=null}function He(M){let O=i.Rotation_EQD_EQJ(M),L=(te,H,re)=>m(i.RotateVector(O,new i.Vector(te,H,re,M)));return new xt().makeBasis(L(1,0,0),L(0,1,0),L(0,0,1))}function Be(M,O){let L=M.path,te=x.tt,H=M;if(L.t0!==null&&Math.abs(te-L.t0)<(M.host?40*Math.max(1,L.days/30):9e3)){L.u.now.value=(te-L.t0)/L.days;return}if(L.t0=te,L.u.now.value=0,H.comet||Ua[O]&&!H.host){let re=Ua[O],_e=0;for(;_e<re.length-1&&Math.abs(re[_e+1][0]-te)<Math.abs(re[_e][0]-te);)_e++;let pe=re[_e],se=pe[1],st=pe[2]/(1-se),ot=160,it=st*(1+se)<ot;L.days=365.256*st**1.5;let Ge=it?Math.PI:Math.acos((1-ot/st)/se),ct=Mt=>(Mt-se*Math.sin(Mt))/(2*Math.PI)+(pe[6]-te)/L.days,lt=360,zt=new Float32Array((lt+1)*3),Pt=new Float32Array(lt+1);for(let Mt=0;Mt<=lt;Mt++){let yt=Mt/lt*2-1,Nt=Ge*(se>.6?Math.sign(yt)*Math.abs(yt)**1.5:yt),xi=Rs(st,se,pe[3]*za,pe[4]*za,pe[5]*za,Nt-se*Math.sin(Nt));Il(...xi,ae).multiplyScalar(Si).toArray(zt,Mt*3),Pt[Mt]=ct(Nt)}L.set(zt,Pt),it||(L.u.loop.value=1);return}L.days=h.period(O),w(L,M.host?180:360,(re,_e)=>ka(h.at(O,x.AddDays(L.days*re)),_e))}let ne={focus:wt(),up:Ai.clone(),dir:wt(0,1,0),dist:1,yaw:0,pitch:0,zoom:1},et=1,Ye=1,ke={left:0,bottom:0},we="map",Fe=null,Ke=1,Oe=Math.tan(c.fov*Math.PI/360),qe=(M,O)=>{let L=et-ke.left,te=Ye-ke.bottom-56;return M*Ye/Oe/(O*Math.min(L,te*1.15))},Xe=M=>Cr.find(O=>O.id===M);function Je(M){let O=Xe(M);if(O?.deep||E[M]?.half)return fe.goal(M,et,Ye,ke,Oe);if(M==="map"||O){let H=(M==="map"?34:M==="kuiper"?24:42)*za,re={map:1.1,inner:.7,belt:1.5,outer:1.1,kuiper:2.2}[M],_e=et-ke.left,pe=(Ye-ke.bottom-56)/Math.sin(H),se=M==="map"?47:O.au;return{focus:wt(),dir:wt(Math.cos(H)*Math.sin(re),Math.sin(H),Math.cos(H)*Math.cos(re)),dist:se*Si*Ye/Oe/(.98*Math.min(_e,pe))*1.06}}let L=E[M],te=L.sunDir.clone();if(M==="sun")return{focus:wt(),dir:wt(.5,.22,.84).normalize(),dist:qe(L.R,.62)};if(L.L>.02*Si){let H=L.tailOf.away,re=wt().crossVectors(H,L.tailOf.back).normalize();return re.y<0&&re.negate(),re.addScaledVector(H,-.18).normalize(),{focus:L.pos.clone(),look:H.clone().multiplyScalar(L.L*.36),dir:re,dist:qe(L.L*.5,.9)}}if(L.off){let H=L.off.clone().normalize();return H.dot(te)>-.15?te.multiplyScalar(Math.max(0,.75-H.dot(te))).add(H).normalize().applyAxisAngle(Ai,L.host.R/L.off.length()*.75+.06).addScaledVector(Ai,-.05).normalize():te.multiplyScalar(.85).addScaledVector(H,.8).addScaledVector(L.pole,.1).normalize(),{focus:L.pos.clone(),dir:te,dist:qe(L.R,.5)}}return te.applyAxisAngle(Ai,-.62).addScaledVector(L.pole.y<.3?Ai:L.pole,L.rings?.3:.12).normalize(),{focus:L.pos.clone(),dir:te,dist:L.rings?qe(L.ringR,.98):qe(L.R,M==="earth"?.62:L.r<1e3?.6:.7)}}function dt(M,O){let te=M.focus.distanceTo(O.focus),H=M.dist,re=O.dist,_e,pe;if(te<1e-9){let se=Math.log(re/H);_e=Math.abs(se)/3,pe=st=>[0,H*Math.exp(Math.sign(se)*3*st),1]}else{let se=(it,Ge)=>(re*re-H*H+(it?-1:1)*81*te*te)/(2*Ge*3*3*te),st=-Math.asinh(se(0,H));_e=(-Math.asinh(se(1,re))-st)/3,pe=it=>{let Ge=Math.cosh(3*it+st);return[H*Math.sinh(3*it)/Ge/9/te,H*Math.cosh(st)/Ge,re*Math.sinh(3*(_e-it))/Ge/9/te]}}return{S:_e,at:pe,ms:Math.min(M.far||O.far?7400:5600,Math.max(900,Math.abs(_e)*580))}}let D=null,tt=[];function Ve(M){if(D===M)return;if(D?.u){D.u.map.value=D.soft||D.first,D.u.bumpy.value=0,D.u.hazy.value=D.hazy;for(let re of tt)re.image?.close?.(),re.dispose();tt=[]}D=M;let O=s.capabilities.maxTextureSize<4096,L=M?.peek?M.under.map:M?.file;if(!M||O&&!M.peek)return;let te=re=>createImageBitmap(re,{imageOrientation:M.mesh?"none":"flipY",colorSpaceConversion:"none"}),H=(re,_e)=>p.push(fetch(r+`tex/${L}${O?"":"-"+re}.${wr}`).then(pe=>{if(!pe.ok)throw Error(M.file);return pe.blob()}).then(te).then(pe=>{if(D!==M||L!==(M.peek?M.under.map:M.file)){pe.close?.();return}let se=new li(pe);se.flipY=!1,se.anisotropy=8,M.mesh&&(se.wrapS=se.wrapT=Sr),se.colorSpace=re==="hd"?Qt:"",se.needsUpdate=!0,s.initTexture(se),tt.push(se),_e(se),n()}).catch(()=>{}));H("hd",re=>{M.u.map.value=re,M.peek&&(M.u.hazy.value=.12)}),!M.peek&&Pl[M.file]&&H("relief",re=>{M.u.relief.value=re,M.u.bumpy.value=Pl[M.file]})}function nt(M,O){let L=E[M];L?.under&&(D===L&&Ve(null),L.peek=O,n())}function Se(M){(M==="galaxy"||E[M]?.half)&&fe.wake();for(let O of ea)(O.id===M||O.of===M||E[M]?.of===O.id)&&E[O.id].full?.()}let Ze=()=>({focus:ne.focus.clone(),up:ne.up.clone(),far:ne.far,dir:Ne(),dist:ne.dist*ne.zoom});function Ne(){let M=ne.dir.clone(),O=wt().crossVectors(ne.up,M).normalize(),L=Math.asin(Math.max(-1,Math.min(1,M.dot(ne.up)))),te=Math.max(-1.45,Math.min(1.45,L+ne.pitch))-L;return M.applyAxisAngle(O,-te).applyAxisAngle(ne.up,ne.yaw)}let ze=M=>(M.far=!!M.up,M.up||=Ai.clone(),M.focus=M.focus.clone().add(M.look||wt()),M);function _t(M,{jump:O=!1,t:L=0}={}){(M==="kuiper"||Xe(M)?.deep||E[M]?.half)&&fe.wake(),Se(M),D&&D.id!==M&&Ve(null);for(let re of ea)re.under&&re.id!==M&&(E[re.id].peek=!1);let te=Ze(),H=ze(Je(M));return we=M,Object.assign(ne,{yaw:0,pitch:0,zoom:1}),O?(Fe=null,Object.assign(ne,{look:null},H),0):(Fe={...dt(te,H),a:te,b:H,t0:L,qa:new Ci().setFromUnitVectors(te.dir,H.dir)},te.dir.dot(H.dir)<-.999&&Fe.qa.setFromAxisAngle(Ai,Math.PI),Fe.ms)}let P=M=>M<.5?4*M**3:1-(2-2*M)**3/2,l=new Ci,V=new Ci;function de(M){if(!Fe){let st=E[we];st&&(ne.look&&st.tailOf&&ne.look.copy(st.tailOf.away).multiplyScalar(st.L*.36),ne.focus.copy(st.pos),ne.look&&ne.focus.add(ne.look));return}Fe.t0||(Fe.t0=M);let O=Math.min(1,(M-Fe.t0)/Fe.ms),L=Fe.a.focus.distanceTo(Fe.b.focus)>.1*Si?O-.88*Math.sin(4*Math.PI*O)/(4*Math.PI):P(O),[te,H,re]=Fe.at(L*Fe.S),{a:_e,b:pe}=Fe;te<.5?ne.focus.copy(pe.focus).sub(_e.focus).multiplyScalar(te).add(_e.focus):ne.focus.copy(_e.focus).sub(pe.focus).multiplyScalar(re).add(pe.focus),ne.up.copy(_e.up).lerp(pe.up,U(.15,.85,L)),ne.up.lengthSq()<1e-4&&ne.up.copy(pe.up),ne.up.normalize(),ne.dist=H,ne.dir.copy(_e.dir).applyQuaternion(V.copy(l).slerp(Fe.qa,L)).normalize();let se=_e.far||pe.far?0:Math.sin(Math.PI*L)*U(.05,.8,H/Si/Math.max(1,ne.focus.length()/Si/10));se&&(ne.dir.addScaledVector(Ai,(.95-ne.dir.y)*se).normalize(),ne.focus.multiplyScalar(1-.72*se)),O===1&&(Fe=null,ne.look=null,Object.assign(ne,pe))}function ie(){let M=Ke;N&&(N.px.value=1.15*M),B&&(B.u.px.value=1.25*M);for(let O of Object.values($||{}))O.u.px.value=1.7*M,O.u.h.value=Ye*M;Y.p.material.uniforms.px.value=7*M,oe.material.uniforms.px.value=20*M}let Ae=wt(),ye=wt(),U=(M,O,L)=>{let te=Math.min(1,Math.max(0,(L-M)/(O-M)));return te*te*(3-2*te)},ce=0;function xe(M=0,O=!0){O&&!Fe&&M-ce<120&&M>ce&&we!=="map"&&(ne.yaw+=(M-ce)*(ne.far?1e-5*Math.cos(M/9e3):Xe(we)?6e-6:14e-6)),ce=M,de(M),Ae.copy(ne.focus);let L=ne.dist*ne.zoom,te=Ne();c.position.copy(te).multiplyScalar(L),c.up.copy(ne.up),c.lookAt(0,0,0),c.near=L*.02,c.far=Math.max(L*60,4e6,L>1e5*fe.LY?6e9*fe.LY:0),c.updateProjectionMatrix(),c.updateMatrixWorld();let H=fe.draw(c,Ae,L,we,!!Fe,Ye,Oe);W.material.uniforms.fade.value=H.sky,N&&(N.fade.value=H.sky,N.stars.visible=H.sky>0);let re=U(.02,1.2,L/Si);G.position.copy(Ae).negate();let _e=G.position.distanceTo(c.position);G.scale.setScalar(Math.max(_e*(.1-.055*(1-H.belt)),E.sun.R*5.2)),G.material.opacity=(we==="sun"&&!Fe?.5:1)*H.sun,G.visible=H.sun>0,B&&(B.u.origin.value.copy(Ae),B.u.fade.value=(we==="belt"||we==="kuiper"?1:.75)*U(.1,1.6,L/Si)*H.belt,B.mesh.visible=H.belt>0,B.u.core.value=Math.min(1,Math.max(.12,11*Si/L)));for(let pe of ea){let se=E[pe.id];ye.copy(se.pos).sub(Ae),se.group.position.copy(ye);let st=c.position.distanceTo(ye);se.px=se.R/st/Oe*Ye/2;let ot=se.host?se.off.length():se.pos.length();se.sep=ot/st/Oe*Ye/2;let ct=!(pe.id===we||pe.of===we||ea.find(lt=>lt.id===we)?.of===pe.id||se.host&&se.host.of===we)&&re<.5&&!Fe?1.4:pe.id==="sun"?7-4*(1-H.belt):se.host?2.6:se.rings?6.5:pe.comet?1.3:pe.r>2e3?4+2.6*Math.min(1,pe.r/6e4):pe.r>1e3?2.6:2.1;if(se.s=Math.max(1,ct/se.px),se.px*=se.s,se.full&&se.px>14&&se.group.visible&&!Fe&&se.full(),se.group.scale.setScalar(se.s),se.shaped||(se.globe.geometry=se.px>40?T:C),pe.id===we&&!Fe&&(se.peek||se.soft&&zc.has(se.file))&&Ve(se),se.plain&&(se.plain.value=Math.min(pe.id==="sun"?1:se.host?.35:.6,(se.s-1)*.5)||(se.peek?.55:0)),se.group.visible=pe.id==="sun"?H.sun>.5:we===pe.id||se.sep>(se.host?se.host.px+5:9),se.ringMat||pe.id==="saturn"){let lt=se.s*Xt,zt=se.ringMat.uniforms;se.ringUniform.x=pe.rings[0]*lt,se.ringUniform.y=pe.rings[1]*lt,zt.ring.value.x=se.ringUniform.x,zt.ring.value.y=se.ringUniform.y,zt.body.value=se.R*se.s}if(pe.spin&&O&&(se.globe.rotation.y=M/1e3*pe.spin),se.clock&&(se.clock.value=O?M/9e3:0),se.path){let lt=se.path,zt=se.group.visible&&(se.host?se.sep<Ye*6&&we!==pe.id:se.px<60||se.s>1)&&(se.host||pe.r>2e3||we===pe.id||we===pe.zone);lt.l.visible=zt,zt&&(Be(se,pe.id),lt.l.position.copy(se.host?se.host.pos:Ai).sub(se.host?Ae:Ai),se.host||lt.l.position.copy(Ae).negate(),lt.u.power.value=lt.power*(se.host?U(6,40,se.sep)*.8:re)*(pe.r<2e3&&!se.host?.45:1))}se.tailOf&&se.tailOf.show(se.L>0,ye,st/Ye*Oe*2)}for(let[pe,se]of Object.entries($)){let st=E[pe],ot=c.position.distanceTo(st.group.position),it=900/ot/Oe*Ye/2;se.points.visible=it>st.px+6&&it>14,se.points.visible&&((se.made===null||Math.abs(se.made-b)>1e3)&&(se.made=b,se.list.forEach((Ge,ct)=>{Ge.pos||=wt(),ka(Ge.at(x),Ge.pos),Ge.pos.toArray(se.pos,ct*3)}),se.points.geometry.attributes.position.needsUpdate=!0),se.points.position.copy(st.group.position),se.u.sun.value.copy(st.sunDir),se.u.fade.value=U(14,60,it))}if(z.forEach((pe,se)=>{if(pe.sat){let ot=E.earth,it=R&&Fc(b)&&ot.px>12,Ge=it&&pe.at(b);pe.on=!!Ge,Ge&&pe.pos.set(Ge.x,Ge.y,Ge.z).applyMatrix4(ue).multiplyScalar(Xt).add(ot.pos)}pe.show=R&&pe.on&&pe.where.includes(we)&&!Fe;let st=pe.near?pe.pos.distanceTo(E[pe.near].pos):pe.pos.length();if(ye.copy(pe.pos).sub(Ae),pe.far2=c.position.distanceTo(ye),pe.show&&st/pe.far2/Oe*Ye/2<16&&(pe.show=!1),(pe.show?ye:ae.set(0,0,0).copy(c.position).addScaledVector(te,L)).toArray(Y.a,se*3),pe.trail){let ot=pe.trail;if(ot.l.visible=pe.show&&k===pe,ot.l.visible){if(ot.t0===null){ot.t0=pe.from,ot.days=pe.to-pe.from,w(ot,480,(Ge,ct)=>ka(pe.at(Math.min(pe.to,pe.from+ot.days*Ge**1.7))||[0,0,0],ct));let it=ot.l.geometry.attributes.k;for(let Ge=0;Ge<=480;Ge++)it.array[Ge]=(Ge/480)**1.7}ot.u.now.value=(x.tt-ot.t0)/ot.days,ot.l.position.copy(Ae).negate(),ot.u.power.value=ot.power*re}}}),Y.b.needsUpdate=!0,Y.p.visible=R,oe.visible=!1,K.l.visible=!1,k){let pe=I(k);pe&&(oe.position.copy(pe).sub(Ae),oe.visible=!0,k.sat&&(K.l.visible=!0,K.l.position.copy(E.earth.group.position)))}s.render(o,c)}function I(M){if(M.rover)return M.pos.set(M.up[0],M.up[1],M.up[2]).applyQuaternion(E.mars.group.quaternion).multiplyScalar(E.mars.R).add(E.mars.pos);if(M.key[0]==="m"){let L=M.host;return $[L].points.visible&&M.pos?wt().copy(M.pos).add(E[L].pos):null}return M.show?M.pos:null}for(let[M,O]of Object.entries($))for(let L of O.list)L.host=M;let q=wt(),he=(M,O=1)=>(q.copy(M).sub(Ae).project(c),q.z>1||q.z<-1?null:{x:(q.x+1)/2*et,y:(1-q.y)/2*Ye,r:O}),ge=M=>{let O=E[we];if(!O||we==="sun"||O.half)return!1;let L=c.position.clone().add(Ae),te=O.pos.clone().sub(L),H=wt().copy(M).sub(L),re=te.length();return H.length()>re&&H.angleTo(te)<Math.asin(Math.min(1,O.R/re))};function Ee(M){let O=E[M];return O.half?O.shown>.5?he(O.pos,O.px*.8):null:!O.group.visible||M!==we&&!Fe&&ge(O.pos)?null:he(O.pos,Math.max(O.px,1))}function Me(){let M=[];for(let[O,L]of Object.entries($))if(L.points.visible){for(let te of L.list)if(te.pos){let H=te.pos.length()/c.position.distanceTo(E[O].group.position)/Oe*Ye/2;H>E[O].px*1.15+6&&H<Ye*3&&M.push(te)}}return we==="mars"&&!Fe&&M.push(...Le),R&&M.push(...z.filter(O=>O.show)),M.push(...fe.marks.filter(O=>O.show)),M}let Le=Object.entries(Pr).map(([M,O])=>{let L=O.lat*za,te=O.lon*za;return{key:"r:"+M,rover:M,name:M[0].toUpperCase()+M.slice(1),tag:!0,pos:wt(),up:[Math.cos(L)*Math.cos(te),Math.sin(L),-Math.cos(L)*Math.sin(te)]}});return me(!0),{items:E,renderer:s,render:xe,go:_t,under:nt,closer:Se,spot:Ee,extras:Me,screen:he,where:I,hidden:ge,dots:$,craft:z,ready:()=>Promise.all(p),get at(){return we},get flying(){return!!Fe},get ratio(){return Ke},get belt(){return B},get starry(){return!!N},get time(){return x},get ms(){return b},get dist(){return ne.dist*ne.zoom},get focus(){return ne.focus},setTime(M,O=!1){let L=Math.abs(M-b)>2592e5;b=M,x=i.MakeTime(new Date(M)),me(O||L)},get satsOn(){return R},setSats(M){R=M,!M&&/^[es]/.test(k?.key||"")&&(k=null),n()},pick(M){if(k=M,M?.sat){let O=new Float32Array(387),L=new Float32Array(129).map((te,H)=>H/128);for(let te=0;te<=128;te++){let H=M.at(b+M.lap*te/128);H&&ae.set(H.x,H.y,H.z).applyMatrix4(ue).multiplyScalar(Xt).toArray(O,te*3)}K.set(O,L),K.u.now.value=0}n()},get picked(){return k},size(M,O,L,te){if(et=M,Ye=O,ke=L,Ke=te,s.setPixelRatio(te),s.setSize(M,O,!1),c.aspect=M/O,c.setViewOffset(M,O,-ke.left/2,(ke.bottom-56)/2,M,O),ie(),!Fe){let H=ze(Je(we));ne.look=null,Object.assign(ne,H)}},turn(M,O){ne.yaw-=M*.006,ne.pitch+=O*.006,E[we]?.half&&(ne.yaw=Math.max(-.6,Math.min(.6,ne.yaw)),ne.pitch=Math.max(-.5,Math.min(.5,ne.pitch)))},zoom(M){if(ne.far){ne.zoom=Math.max(.3,Math.min(3,ne.zoom*M));return}ne.zoom=Math.max(Xe(we)||we==="map"?.06:.4,Math.min(Xe(we)||we==="map"?5:60,ne.zoom*M))},calls:()=>s.info.render}}var fn={jupiter:[{n:1,id:"PIA26077",title:"Juno images Jupiter's belts and zones",date:"Sept 7, 2023",caption:"Bands of cloud wrap around the giant planet.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Tanya Oleksuik",page:"https://images.nasa.gov/details/PIA26077",lic:"CC BY-NC-SA 3.0"},{n:2,id:"PIA25013",title:"A view of crescent Jupiter from Juno",date:"Jan 12, 2022",caption:"Sunlight catches one edge of Jupiter while the rest stays dark.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Kevin M. Gill",page:"https://images.nasa.gov/details/PIA25013",lic:"CC BY"},{n:3,id:"PIA25020",title:"Juno captures lightning on Jupiter",date:"Dec 30, 2020",caption:"A green glow of lightning inside a swirling storm.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Kevin M. Gill",page:"https://images.nasa.gov/details/PIA25020",lic:"CC BY"},{n:4,id:"PIA26595",title:"Turbulence in Jupiter's atmosphere",date:"Jan 28, 2025",caption:"Tangled clouds in Jupiter's restless atmosphere.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Jackie Branc",page:"https://images.nasa.gov/details/PIA26595",lic:"CC BY"},{n:5,id:"PIA25729",title:"Colourful and chaotic clouds of Jupiter",date:"May 12, 2024",caption:"Clouds and storms twist together in a stormy region.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gary Eason",page:"https://images.nasa.gov/details/PIA25729",lic:"CC BY"},{n:6,id:"PIA25692",title:"Northern cyclones on Jupiter",date:"Sept 29, 2022",caption:"Cyclones crowd Jupiter's far north.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Navaneeth Krishnan S",page:"https://images.nasa.gov/details/PIA25692",lic:"CC BY 3.0"},{n:7,id:"PIA21384",title:"Jupiter cloudscape in high resolution",date:"Dec 11, 2016",caption:"A close look at a cloud pattern from Juno.",credit:"NASA/JPL-Caltech/SwRI/MSSS/Sergey Dushkin",page:"https://images.nasa.gov/details/PIA21384"},{n:8,id:"PIA25725",title:"High-altitude hazes on Jupiter",date:"Mar 1, 2023",caption:"Thin bands of haze float above the clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Bj\xF6rn J\xF3nsson",page:"https://images.nasa.gov/details/PIA25725",lic:"CC BY-NC-SA"},{n:9,id:"PIA21033",title:"Jupiter's southern lights",date:"Aug 27, 2016",caption:"The aurora around Jupiter's south pole, seen in infrared.",credit:"NASA/JPL-Caltech/SwRI/ASI/INAF/JIRAM",page:"https://images.nasa.gov/details/PIA21033"},{n:10,id:"PIA22964",title:"Jupiter's dark side",date:"Feb 7, 2018",caption:"The night side of Jupiter, lit by its moon, with lightning.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA22964"},{n:11,id:"PIA22963",title:"Jupiter's ring",date:"July 16, 2018",caption:"Jupiter's faint ring, which is much harder to see than Saturn's.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA22963"},{n:12,id:"PIA25015",title:"Moon shadow on Jupiter",date:"",caption:"A moon casts a round shadow on the clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25015",lic:"CC BY"},{n:13,id:"PIA22942",title:"Two massive storms on Jupiter",date:"Dec 21, 2018",caption:"Two huge storms in one view, the Great Red Spot among them.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gerald Eichst\xE4dt and Se\xE1n Doran",page:"https://images.nasa.gov/details/PIA22942",lic:"CC BY-NC-SA"},{n:14,id:"PIA25018",title:"Jupiter's complex colours",date:"July 5, 2022",caption:"The subtle colours of Jupiter's clouds.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Bj\xF6rn J\xF3nsson",page:"https://images.nasa.gov/details/PIA25018",lic:"CC BY-NC-SA"},{n:15,id:"jupiter-auroras1",title:"Auroras and hazes",date:"",caption:"Webb's infrared view. Auroras glow at both poles.",credit:"NASA, ESA, Jupiter ERS Team; image processing by Judy Schmidt",page:"https://esawebb.org/images/jupiter-auroras1/",lic:"CC BY 4.0"}],io:[{n:16,id:"PIA01368",title:"Io with a volcanic plume",date:"",caption:"A volcano sends up a plume at the edge of the moon. Colours are enhanced.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01368"},{n:17,id:"PIA25698",title:"Io in infrared light",date:"July 5, 2022",caption:"Brighter spots are hotter: this is a map of Io's volcanoes at work.",credit:"NASA/JPL-Caltech/SwRI/ASI/INAF/JIRAM",page:"https://images.nasa.gov/details/PIA25698"},{n:18,id:"PIA00282",title:"Full disk of Io",date:"",caption:"Io's mottled, sulphur-stained face, centred on Media Regio.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00282"},{n:19,id:"PIA25697",title:"Io's south polar region",date:"Apr 9, 2024",caption:"The first picture of the area around Io's south pole.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Gerald Eichst\xE4dt and Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25697",lic:"CC BY"},{n:20,id:"PIA02599",title:"Colourful Tupan Patera",date:"",caption:"A volcanic crater where lava meets sulphur-rich ground.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA02599"},{n:21,id:"PIA09359",title:"Tvashtar volcano plume",date:"Feb 2007",caption:"Several views of one giant plume as it changes shape.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09359"},{n:22,id:"PIA26234",title:"Io's northern volcanoes",date:"2023",caption:"The north of Io, including three peaks new to this camera.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Ted Stryk",page:"https://images.nasa.gov/details/PIA26234"},{n:23,id:"PIA00703",title:"Two active plumes on Io",date:"1997",caption:"Two eruptions caught in one frame, with close-ups.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00703"}],europa:[{n:24,id:"PIA19048",title:"Europa's stunning surface",date:"",caption:"Long cracks cross a shell of ice.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA19048"},{n:25,id:"PIA23873",title:"Chaos near Agenor Linea",date:"Sept 26, 1998",caption:"Broken, jumbled ground that scientists call chaos terrain.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA23873"},{n:26,id:"PIA23871",title:"Chaos transition",date:"Sept 26, 1998",caption:"Ridged ice gives way to broken blocks.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA23871"},{n:27,id:"PIA23166",title:"Rhadamanthys Linea",date:"Sept 26, 1998",caption:"Dark spots line a long crack in the ice.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA23166"},{n:28,id:"PIA20028",title:"Varied surface features",date:"Sept 25, 1998",caption:"Ridges, bands and rough patches side by side.",credit:"NASA/JPL-Caltech/SETI Institute",page:"https://images.nasa.gov/details/PIA20028"},{n:29,id:"PIA00291",title:"Europa's broken ice",date:"June 27, 1996",caption:"Plates of ice that have cracked and shifted.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00291"},{n:30,id:"PIA00294",title:"Europa's active surface",date:"June 27, 1996",caption:"Overlapping ridges show how often the surface has changed.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00294"},{n:31,id:"PIA02528",title:"The side that faces Jupiter",date:"",caption:"The half of Europa that always looks towards Jupiter.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA02528"},{n:32,id:"PIA01295",title:"Europa in natural and enhanced colour",date:"",caption:"The same moon twice: as the eye would see it, and with colours boosted.",credit:"NASA/JPL/University of Arizona",page:"https://images.nasa.gov/details/PIA01295"}],ganymede:[{n:33,id:"PIA00716",title:"Ganymede in natural colour",date:"1996",caption:"Dark, old, cratered ground beside lighter, younger regions.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00716"},{n:34,id:"PIA25012",title:"A striking crater on Ganymede",date:"June 7, 2021",caption:"Kittu crater, about 15 km across, with dark rays around it.",credit:"NASA/JPL-Caltech/SwRI/MSSS; processing by Thomas Thomopoulos",page:"https://images.nasa.gov/details/PIA25012",lic:"CC BY"},{n:35,id:"PIA24681",title:"Juno's Ganymede close-up",date:"June 7, 2021",caption:"The moon seen from Juno's close flyby.",credit:"NASA/JPL-Caltech/SwRI/MSSS",page:"https://images.nasa.gov/details/PIA24681"},{n:36,id:"PIA09245",title:"Ganymede from New Horizons",date:"",caption:"Seen by the spacecraft that later went on to Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09245"},{n:37,id:"PIA01666",title:"Trailing side in enhanced colour",date:"",caption:"Boosted colours bring out the frosty poles.",credit:"NASA/JPL/DLR",page:"https://images.nasa.gov/details/PIA01666"},{n:38,id:"PIA01090",title:"Khensu Crater",date:"",caption:"A dark-floored crater in brighter ground.",credit:"NASA/JPL/Brown University",page:"https://images.nasa.gov/details/PIA01090"},{n:39,id:"PIA00276",title:"Ridges and grooves of Uruk Sulcus",date:"June 27, 1996",caption:"Grooved ice, craters and smooth patches up close.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00276"},{n:40,id:"PIA24682",title:"Ganymede's dark side",date:"June 7, 2021",caption:"The night side, lit only by light reflected from Jupiter.",credit:"NASA/JPL-Caltech/SwRI",page:"https://images.nasa.gov/details/PIA24682"},{n:41,id:"PIA00334",title:"Crater rays on Ganymede",date:"",caption:"Bright streaks thrown out by impacts, in natural and false colour.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00334"}],saturn:[{n:42,id:"PIA06193",title:"The greatest Saturn portrait",date:"Oct 6, 2004",caption:"A natural-colour mosaic made from 126 pictures.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06193"},{n:43,id:"PIA17474",title:"Jewel of the solar system",date:"",caption:"Saturn and its main rings from high above.",credit:"NASA/JPL-Caltech/SSI/Cornell",page:"https://images.nasa.gov/details/PIA17474"},{n:44,id:"PIA14945",title:"Spring at the north pole",date:"",caption:"Spring sunlight reaches the six-sided pattern at the pole.",credit:"NASA/JPL-Caltech/SSI",page:"https://images.nasa.gov/details/PIA14945"},{n:45,id:"PIA18273",title:"The eye of Saturn",date:"Apr 2, 2014",caption:"The great vortex at the north pole, in near-infrared light.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA18273"},{n:46,id:"PIA12826",title:"A storm catching its tail",date:"",caption:"A huge storm wraps around the northern half of the planet.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA12826"},{n:47,id:"PIA12567",title:"Planet six",date:"Jan 2, 2010",caption:"Saturn in half-light, with the dark side of the rings brightened.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA12567"},{n:48,id:"PIA21893",title:"Daphnis makes waves",date:"Sept 13, 2017",caption:"A tiny moon ripples the edge of a gap in the rings.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA21893"},{n:49,id:"PIA14579",title:"Four moons and the rings",date:"",caption:"Moons large and small line up with the rings, Titan behind them.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14579"},{n:50,id:"saturn1",title:"Bright rings, dark planet",date:"June 25, 2023",caption:"Methane makes Saturn look dark to Webb, while the icy rings shine.",credit:"NASA, ESA, CSA, STScI, M. Tiscareno (SETI Institute), M. Hedman (University of Idaho), M. El Moutamid (Cornell University), M. Showalter (SETI Institute), L. Fletcher (University of Leicester), H. Hammel (AURA), J. DePasquale (STScI)",page:"https://esawebb.org/images/saturn1/",lic:"CC BY 4.0"},{n:51,id:"weic2606c",title:"Saturn in infrared",date:"Nov 29, 2024",caption:"Icy rings glow around the banded planet in Webb's view.",credit:"NASA, ESA, CSA, STScI; Image Processing: J. DePasquale (STScI)",page:"https://esawebb.org/images/weic2606c/",lic:"CC BY 4.0"}],titan:[{n:52,id:"PIA14922",title:"Titan in front of Saturn",date:"",caption:"Natural colours as Saturn's seasons change.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14922"},{n:53,id:"PIA14910",title:"Titan and Dione",date:"",caption:"Little Dione peeks through Titan's haze, with Saturn behind.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14910"},{n:54,id:"PIA14924",title:"A ring of colour",date:"",caption:"Sunlight glows through the air around Titan's night side.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14924"},{n:55,id:"PIA21902",title:"Twilight haze",date:"Mar 31, 2005",caption:"Separate layers of haze high above the moon.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA21902"},{n:56,id:"PIA14913",title:"Orange and blue hazes",date:"",caption:"The layers of haze dip near the south pole.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14913"},{n:57,id:"PIA14584",title:"Kraken Mare",date:"",caption:"The dark patch near the top is a sea of liquid methane and ethane.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA14584"},{n:58,id:"PIA13172",title:"Ontario Lacus",date:"",caption:"A smooth lake shows up dark in this radar picture. It has a scale bar in it.",credit:"NASA/JPL-Caltech/ASI",page:"https://images.nasa.gov/details/PIA13172"},{n:59,id:"PIA12678",title:"A study in contrasts",date:"",caption:"Crisp Dione below hazy Titan.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA12678"}],enceladus:[{n:60,id:"PIA06254",title:"Enceladus mosaic",date:"",caption:"Blue-tinted cracks known as tiger stripes run across the south.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06254"},{n:61,id:"PIA06249",title:"Enceladus in false colour",date:"",caption:"Added colour brings out fresher ice.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA06249"},{n:62,id:"JPL-2015_10_28-PIA17202",title:"Approaching Enceladus",date:"Oct 28, 2015",caption:"Cassini closes in: craters in the north, cracks in the south.",credit:"JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/JPL-2015_10_28-PIA17202"},{n:63,id:"PIA18347",title:"Enceladus, old and new",date:"",caption:"Old, cratered ground next to young, wrinkled ground.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA18347"},{n:64,id:"PIA01950",title:"Surface of Enceladus",date:"",caption:"An older view of craters beside smooth plains.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01950"},{n:65,id:"PIA08321",title:"Ghostly fingers of Enceladus",date:"",caption:"The tiny moon feeds wisps of ice into Saturn's faint E ring.",credit:"NASA/JPL/Space Science Institute",page:"https://images.nasa.gov/details/PIA08321"},{n:66,id:"PIA17121",title:"Crescent Enceladus",date:"",caption:"A thin crescent of ice in the dark.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA17121"},{n:67,id:"PIA17205",title:"Departing Enceladus",date:"",caption:"Looking back at the moon and the rings after a close flyby.",credit:"NASA/JPL-Caltech/Space Science Institute",page:"https://images.nasa.gov/details/PIA17205"}],uranus:[{n:68,id:"PIA18182",title:"Uranus from Voyager 2",date:"1986",caption:"The calm, pale blue-green face of Uranus.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA18182"},{n:69,id:"PIA00143",title:"Farewell to Uranus",date:"Jan 25, 1986",caption:"A thin crescent as Voyager 2 left the planet behind.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00143"},{n:70,id:"PIA00346",title:"Crescent Uranus",date:"Jan 24, 1986",caption:"A view that can never be seen from Earth.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00346"},{n:71,id:"PIA01360",title:"Uranus in true and false colour",date:"Jan 10, 1986",caption:"The same view twice: natural on the left, colours boosted on the right.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01360"},{n:72,id:"PIA00370",title:"A cloud on Uranus",date:"Jan 14, 1986",caption:"A bright streak of cloud. The dark rings are camera marks.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00370"},{n:73,id:"PIA00142",title:"The rings of Uranus",date:"1986",caption:"Lanes of fine dust, with stars drawn out into short lines.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00142"},{n:74,id:"PIA18185",title:"Miranda",date:"Jan 24, 1986",caption:"A small moon with a patchwork surface.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA18185"},{n:75,id:"PIA00037",title:"Ariel",date:"Jan 24, 1986",caption:"Valleys and craters on a busy surface.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00037"},{n:76,id:"weic2310a",title:"Uranus and its rings",date:"Feb 6, 2023",caption:"Webb shows the rings and a bright polar cap.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI)",page:"https://esawebb.org/images/weic2310a/",lic:"CC BY 4.0"},{n:77,id:"weic2332a",title:"Uranus close up",date:"",caption:"The rings, the polar cap and several moons, from Webb.",credit:"NASA, ESA, CSA, STScI",page:"https://esawebb.org/images/weic2332a/",lic:"CC BY 4.0"},{n:78,id:"weic2602a",title:"Auroras on Uranus",date:"Jan 2025",caption:"Two bright bands of aurora near the magnetic poles.",credit:"ESA/Webb, NASA, CSA, STScI, P. Tiranti, H. Melin, M. Zamani (ESA/Webb)",page:"https://esawebb.org/images/weic2602a/",lic:"CC BY 4.0"}],neptune:[{n:79,id:"PIA01492",title:"Neptune's full face",date:"Aug 1989",caption:"The Great Dark Spot and bright clouds, days before the flyby.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01492"},{n:80,id:"PIA00052",title:"The Great Dark Spot",date:"Aug 1989",caption:"White clouds along the edge of a storm.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00052"},{n:81,id:"PIA00058",title:"Clouds with shadows",date:"Aug 1989",caption:"Streaks of cloud cast shadows on the blue below.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00058"},{n:82,id:"PIA00063",title:"Clouds in true colour",date:"Aug 1989",caption:"Trails of cloud east of the Great Dark Spot.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00063"},{n:83,id:"PIA00057",title:"Neptune's haze in false colour",date:"Aug 1989",caption:"Red marks a thin layer of haze around the planet.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00057"},{n:84,id:"PIA01539",title:"Neptune's south pole",date:"Aug 1989",caption:"Looking back after the flyby.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01539"},{n:85,id:"PIA02215",title:"Crescents of Neptune and Triton",date:"Aug 1989",caption:"The planet and its largest moon, about three days after closest approach.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02215"},{n:86,id:"PIA01493",title:"Neptune's rings",date:"Aug 1989",caption:"Material gathers into brighter arcs in the outer ring.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01493"},{n:87,id:"PIA02211",title:"Triton in colour",date:"Aug 22, 1989",caption:"Summer in the south of Neptune's largest moon.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02211"},{n:88,id:"PIA00059",title:"Triton's southern ice",date:"Aug 25, 1989",caption:"Dark streaks left by wind and plumes.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00059"},{n:89,id:"PIA01538",title:"Triton's frozen plains",date:"Aug 1989",caption:"A smooth basin with a single fresh crater.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01538"},{n:90,id:"PIA02247",title:"Parting shot of Triton",date:"Aug 25, 1989",caption:"A thin crescent, shortly after the closest pass.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA02247"},{n:91,id:"weic2214c",title:"Neptune's rings from Webb",date:"July 12, 2022",caption:"The clearest view of the rings in more than thirty years.",credit:"NASA, ESA, CSA, and STScI",page:"https://esawebb.org/images/weic2214c/",lic:"CC BY 4.0"}],sun:[{n:92,id:"PIA17669",title:"Pulses from the Sun",date:"Mar 2013",caption:"A dark coronal hole, where fast solar wind streams out.",credit:"NASA/SDO/AIA",page:"https://images.nasa.gov/details/PIA17669"},{n:93,id:"PIA19680",title:"The active Sun",date:"July 6, 2015",caption:"An eruption leaves the Sun at the lower left. The colour is added to ultraviolet light.",credit:"NASA/GSFC/SDO",page:"https://images.nasa.gov/details/PIA19680"},{n:94,id:"PIA17914",title:"A large coronal hole",date:"Jan 29, 2014",caption:"The big dark area at the bottom is a gap in the Sun's hot outer layer.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA17914"},{n:95,id:"PIA22645",title:"Loops above an active region",date:"July 2018",caption:"Glowing gas follows magnetic loops.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22645"},{n:96,id:"PIA22113",title:"A coronal hole spread wide",date:"Nov 2017",caption:"A broad dark opening across the top of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22113"},{n:97,id:"PIA22723",title:"The Moon crosses the Sun",date:"Sept 2018",caption:"The Moon passes in front of a solar observatory's view.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22723"},{n:98,id:"PIA20008",title:"A hefty eruption",date:"Oct 13, 2015",caption:"A twisting mass of hot gas rises from the edge and breaks apart.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA20008"},{n:99,id:"PIA22673",title:"Twisting outburst",date:"Aug 13, 2018",caption:"Charged gas rises, twists and falls back.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22673"},{n:100,id:"PIA21783",title:"A lone group of sunspots",date:"July 2017",caption:"Dark, cooler spots on the visible face of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21783"},{n:101,id:"PIA22050",title:"A quick outburst",date:"Oct 18, 2017",caption:"A broken stream of hot gas is thrown into space.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA22050"},{n:102,id:"PIA21552",title:"Delicate ballet",date:"Feb 20, 2017",caption:"A cone of gas lifts off and falls apart.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21552"},{n:103,id:"PIA21584",title:"Flares in profile",date:"Apr 3, 2017",caption:"Medium-sized flares burst from the edge of the Sun.",credit:"NASA/GSFC/Solar Dynamics Observatory",page:"https://images.nasa.gov/details/PIA21584"},{n:104,id:"PIA18906",title:"The Sun in X-rays",date:"",caption:"High-energy X-rays, in blue and green, laid over an ultraviolet view.",credit:"NASA/JPL-Caltech/GSFC",page:"https://images.nasa.gov/details/PIA18906"}],mercury:[{n:105,id:"PIA10189",title:"Mercury in colour",date:"Jan 14, 2008",caption:"A crescent Mercury about 80 minutes before a close flyby.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10189"},{n:106,id:"PIA12842",title:"Mercury in boosted colour",date:"Jan 2008",caption:"Colours are strengthened to show different kinds of rock.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12842"},{n:107,id:"PIA10179",title:"Crescent Mercury",date:"Jan 14, 2008",caption:"The planet as MESSENGER approached.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10179"},{n:108,id:"PIA10176",title:"Mercury's horizon",date:"",caption:"Craters fade away towards the edge of the planet.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10176"},{n:109,id:"PIA10193",title:"Looking north",date:"Jan 14, 2008",caption:"Smooth plains and craters towards the north.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA10193"},{n:110,id:"PIA12054",title:"A cliff through a crater",date:"",caption:"A long cliff cuts straight across an old crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Arizona State University/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12054"},{n:111,id:"PIA18584",title:"Watchers of the wall",date:"",caption:"The sharp rim of an unnamed crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA18584"},{n:112,id:"PIA19410",title:"Apollodorus Crater",date:"",caption:"Troughs spread out from the crater like spokes.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19410"},{n:113,id:"PIA19445",title:"One of the last",date:"Apr 2015",caption:"Sent home a day before MESSENGER struck the planet.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19445"},{n:114,id:"PIA19024",title:"Han Kan Crater",date:"",caption:"A 50 km crater with a clear central peak.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA19024"},{n:115,id:"PIA12998",title:"Rachmaninoff Crater",date:"",caption:"A fresh-looking double-ringed crater.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12998"},{n:116,id:"PIA18808",title:"Hemingway Crater",date:"",caption:"A 130 km crater in colour.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA18808"},{n:117,id:"PIA12079",title:"Colours reveal what lies beneath",date:"",caption:"The orange floor was probably filled by lava.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington",page:"https://images.nasa.gov/details/PIA12079"}],venus:[{n:118,id:"PIA23791",title:"Venus from Mariner 10",date:"Feb 1974",caption:"The same view twice, with stronger contrast on one side.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA23791"},{n:119,id:"PIA00072",title:"Venus cloud patterns",date:"Feb 14, 1990",caption:"Colour and filtering bring out bands of cloud.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00072"},{n:120,id:"PIA00111",title:"Venus in added colour",date:"Feb 14, 1990",caption:"Galileo's view a few days after its closest pass.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00111"},{n:121,id:"PIA00124",title:"Low clouds on the night side",date:"Feb 10, 1990",caption:"Heat from below glows through gaps in the clouds. The colours are added.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00124"},{n:123,id:"GSFC_20171208_Archive_e001744",title:"Venus transit, close up",date:"June 5, 2012",caption:"Venus as a black dot against the Sun.",credit:"NASA/SDO, HMI",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001744"},{n:124,id:"PIA00214",title:"Three craters in Lavinia",date:"",caption:"A radar view of three large impact craters.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00214"},{n:125,id:"PIA00089",title:"Eistla Region",date:"",caption:"A radar view of a round volcanic feature with ridges like legs.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00089"},{n:126,id:"PIA00487",title:"Domes on Maat Mons",date:"",caption:"Small volcanic domes on the side of a large volcano, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00487"},{n:127,id:"PIA00084",title:"Pancake domes in Eistla",date:"",caption:"Wide, flat volcanic domes, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00084"},{n:128,id:"PIA00242",title:"Ovda Regio",date:"",caption:"Folded highlands near the equator, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00242"},{n:129,id:"PIA00218",title:"Inside Ovda Regio",date:"",caption:"Ridges and dark, flooded valleys, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00218"},{n:130,id:"PIA00259",title:"Bereghinya Planitia",date:"",caption:"Northern plains. The orange is added to a radar image.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00259"},{n:131,id:"PIA00480",title:"Isabella Crater",date:"",caption:"The second largest impact crater on Venus, seen by radar.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00480"}],earth:[{n:132,id:"GSFC_20171208_Archive_e001386",title:"Blue Marble, Americas",date:"Jan 2012",caption:"A composite made from several passes of one satellite.",credit:"NASA/NOAA/GSFC/Suomi NPP/VIIRS/Norman Kuring",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001386"},{n:133,id:"GSFC_20171208_Archive_e001016",title:"Blue Marble, eastern half",date:"Mar 2014",caption:"Africa and Asia from satellite data.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001016"},{n:134,id:"GSFC_20171208_Archive_e001788",title:"Blue Marble, Africa",date:"2012",caption:"A composite centred on Africa and the Indian Ocean.",credit:"NASA/NOAA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001788"},{n:135,id:"GSFC_20171208_Archive_e001587",title:"The Americas at night",date:"2012",caption:"City lights, combined from many clear nights.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001587"},{n:136,id:"GSFC_20171208_Archive_e001592",title:"Asia and Australia at night",date:"2012",caption:"City lights, combined from many clear nights.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001592"},{n:137,id:"GSFC_20171208_Archive_e002000",title:"Susitna Glacier, Alaska",date:"Aug 27, 2009",caption:"Plants look red in this false-colour view of flowing ice.",credit:"NASA Earth Observatory",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002000"},{n:138,id:"GSFC_20171208_Archive_e000534",title:"Hurricane Olaf",date:"",caption:"A clear eye over the Pacific.",credit:"NASA Goddard's MODIS Rapid Response Team",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000534"},{n:139,id:"GSFC_20171208_Archive_e001629",title:"Hurricane Sandy at night",date:"Oct 28, 2012",caption:"Clouds lit by moonlight, with city lights around them.",credit:"NASA Earth Observatory image by Jesse Allen and Robert Simmon, with Suomi NPP data",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001629"},{n:140,id:"GSFC_20171208_Archive_e000028",title:"Hurricane Dora",date:"June 26, 2017",caption:"The storm near its strongest, off Mexico.",credit:"NASA/NOAA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000028"},{n:141,id:"GSFC_20171208_Archive_e000712",title:"Wave clouds by the Kuril Islands",date:"",caption:"Islands stir the air like ships leaving a wake.",credit:"Jeff Schmaltz, MODIS Land Rapid Response Team, NASA GSFC",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000712"},{n:142,id:"GSFC_20171208_Archive_e000856",title:"The Americas from high orbit",date:"Dec 13, 2014",caption:"The full disc from a weather satellite.",credit:"NASA/NOAA GOES Project",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000856"},{n:143,id:"GSFC_20171208_Archive_e001129",title:"Earth from the Moon",date:"Feb 1, 2014",caption:"A small blue Earth above the grey lunar surface.",credit:"NASA/Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001129"},{n:144,id:"PIA00122",title:"India and Australia",date:"Dec 11, 1990",caption:"Earth from Galileo, about 1.5 million miles away.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00122"},{n:145,id:"PIA00127",title:"Northeast Africa and Arabia",date:"Dec 9, 1992",caption:"The Red Sea runs between them.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00127"},{n:146,id:"epic-view-of-africa-and-europe-from-a-million-miles-away_19927967400_o",title:"Africa and Europe from a million miles",date:"",caption:"The sunlit side of Earth from deep space.",credit:"NASA",page:"https://images.nasa.gov/details/epic-view-of-africa-and-europe-from-a-million-miles-away_19927967400_o"},{n:147,id:"sts001-012-0350",title:"The Himalaya",date:"Apr 1981",caption:"Snow and shadow pick out the ridges.",credit:"NASA",page:"https://images.nasa.gov/details/sts001-012-0350"},{n:148,id:"sts087-707-092",title:"Ganges River delta",date:"1997",caption:"River channels branch out before they reach the sea.",credit:"NASA",page:"https://images.nasa.gov/details/sts087-707-092"}],moon:[{n:149,id:"PIA12893",title:"Bright crater rays",date:"",caption:"A young crater with pale streaks of thrown-out rock.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12893"},{n:150,id:"PIA12892",title:"Terraced wall in B\xFCrg Crater",date:"",caption:"The crater wall has slipped down in steps.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12892"},{n:151,id:"PIA12937",title:"Near the north pole",date:"",caption:"Sunlight catches the meeting point of three crater rims.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12937"},{n:152,id:"PIA12915",title:"A crater on a slope",date:"",caption:"A small fresh crater on the rim of a bigger one.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12915"},{n:153,id:"PIA12902",title:"Tsiolkovskiy's peak",date:"",caption:"Boulders sit on top of the central mountain.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12902"},{n:154,id:"PIA12906",title:"Crater rim and debris",date:"",caption:"Bright walls and rough ground thrown out by the impact.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12906"},{n:155,id:"PIA12901",title:"A recent impact",date:"",caption:"Dark streamers are rock that melted and splashed out.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA12901"},{n:156,id:"PIA13095",title:"Copernicus Crater's peak",date:"",caption:"Pale bedrock shows on the higher slopes.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA13095"},{n:157,id:"PIA00224",title:"Crescent Moon",date:"",caption:"The western near side as Galileo flew towards Earth.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00224"},{n:158,id:"PIA00130",title:"The Moon's north pole",date:"Dec 1992",caption:"A mosaic of 18 pictures.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA00130"},{n:159,id:"GSFC_20171208_Archive_e001939",title:"The far side",date:"",caption:"The half of the Moon we never see from Earth.",credit:"NASA/Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001939"},{n:160,id:"PIA13694",title:"Debris in Tycho Crater",date:"",caption:"Rough rock thrown out inside Tycho.",credit:"NASA/GSFC/Arizona State University",page:"https://images.nasa.gov/details/PIA13694"},{n:161,id:"GSFC_20171208_Archive_e001873",title:"Sunrise on Tycho's peak",date:"June 10, 2011",caption:"A long shadow falls from the central mountain.",credit:"NASA Goddard/Arizona State University",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001873"},{n:162,id:"PIA00405",title:"The near side in colour",date:"Dec 7, 1992",caption:"Tycho's bright rays spread across the bottom.",credit:"NASA/JPL/USGS",page:"https://images.nasa.gov/details/PIA00405"},{n:163,id:"art002e020686",title:"Orientale at the edge of light",date:"Apr 6, 2026",caption:"Low sunlight draws long shadows on the far side.",credit:"NASA",page:"https://images.nasa.gov/details/art002e020686"},{n:164,id:"PIA15515",title:"Far side from MoonKAM",date:"",caption:"Craters in the north of the far side.",credit:"NASA/Caltech-JPL/MIT/SRS",page:"https://images.nasa.gov/details/PIA15515"}],mars:[{n:165,id:"PIA22209",title:"Gale Crater from the ridge",date:"2017",caption:"Curiosity looks back to where its mission began.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA22209"},{n:166,id:"PIA17944",title:"A dune after crossing it",date:"Feb 2014",caption:"Wheel tracks run over a small dune.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA17944"},{n:167,id:"PIA17071",title:"Point Lake outcrop",date:"2013",caption:"Layered, pitted rock in Gale Crater.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA17071"},{n:168,id:"PIA16707",title:"Signs of a stream",date:"",caption:"Tilted layers laid down by flowing water long ago.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA16707"},{n:169,id:"PIA16804",title:"A broken blue rock",date:"",caption:"The inside of the rock is bluer than its dusty surface.",credit:"NASA/JPL-Caltech/MSSS/ASU",page:"https://images.nasa.gov/details/PIA16804"},{n:170,id:"PIA24662",title:"Mother-of-pearl clouds",date:"Mar 5, 2021",caption:"Thin clouds shimmer in the Martian sky.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA24662"},{n:171,id:"PIA24544",title:"Rafael Navarro Mountain",date:"2021",caption:"A hill inside Gale Crater.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA24544"},{n:172,id:"PIA21043",title:"Murray Buttes",date:"Sept 2016",caption:"Thin layers of old sandstone.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA21043"},{n:173,id:"PIA21263",title:"Cracks in dried mud",date:"",caption:"Small shapes that may be mud cracks over 3 billion years old.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA21263"},{n:174,id:"PIA01249",title:"Hubble's sharp view of Mars",date:"",caption:"Dark Syrtis Major and a white polar cap.",credit:"NASA/JPL",page:"https://images.nasa.gov/details/PIA01249"},{n:175,id:"PIA01253",title:"Springtime on Mars",date:"",caption:"Hubble shows clouds and the northern ice cap.",credit:"JPL/NASA/STScI",page:"https://images.nasa.gov/details/PIA01253"},{n:176,id:"PIA03154",title:"Mars close to Earth",date:"",caption:"Hubble's view when the planet passed near us.",credit:"NASA and the Hubble Heritage Team STScI/AURA. Acknowledgment: J. Bell Cornell U., P. James U. Toledo, M. Wolff Space Science Institute, A. Lubenow STScI, J. Neubert MIT/Cornell",page:"https://images.nasa.gov/details/PIA03154"},{n:177,id:"PIA23513",title:"A dust tower",date:"2010",caption:"A cloud of dust rises high above the ground.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA23513"},{n:178,id:"PIA24036",title:"A dune and ripples",date:"",caption:"Wind has shaped the sand at two sizes.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA24036"},{n:179,id:"PIA26517",title:"Frosty dunes",date:"",caption:"Dark dunes dusted with frost in the north.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA26517"},{n:180,id:"PIA18244",title:"Dunes of Nili Patera",date:"",caption:"One of the most active dune fields on Mars.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA18244"},{n:181,id:"PIA25899",title:"Waxing and waning winds",date:"",caption:"Sand ridges in rugged Hellespontus Montes.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA25899"},{n:182,id:"PIA21654",title:"Gullies, craters and dunes",date:"",caption:"Channels run down a crater wall towards the sand.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA21654"},{n:183,id:"PIA21063",title:"River of sand",date:"",caption:"Dark sand gathers in a channel. Colours are stretched.",credit:"NASA/JPL-Caltech/Univ. of Arizona",page:"https://images.nasa.gov/details/PIA21063"},{n:184,id:"PIA19308",title:"Gullies and layers",date:"",caption:"Channels start near the top of a long ridge.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA19308"},{n:185,id:"PIA26407",title:"Dusty ice in gullies",date:"",caption:"The pale edges are thought to be water ice mixed with dust.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA26407"},{n:321,id:"PIA24935",title:"Perseverance's first sunset",date:"Nov 9, 2021",caption:"Less dust than usual leaves the sky a muted grey.",credit:"NASA/JPL-Caltech/ASU/MSSS",page:"https://images.nasa.gov/details/PIA24935"},{n:322,id:"PIA25916",title:"A doughnut-shaped rock",date:"June 22, 2023",caption:"Seen from about 100 metres away.",credit:"NASA/JPL-Caltech/ASU/MSSS/LANL/CNES/IRAP",page:"https://images.nasa.gov/details/PIA25916"},{n:323,id:"PIA25963",title:"Boulders left by a river",date:"",caption:"Fast or deep water carried these rocks here long ago.",credit:"NASA/JPL-Caltech/ASU/MSSS",page:"https://images.nasa.gov/details/PIA25963"},{n:324,id:"PIA26333",title:"Mount Washburn",date:"May 27, 2024",caption:"One pale boulder stands out among the dark ones.",credit:"NASA/JPL-Caltech/ASU/MSSS",page:"https://images.nasa.gov/details/PIA26333"},{n:325,id:"PIA26378",title:"Climbing the crater wall",date:"Sept 27, 2024",caption:"Looking back over Jezero Crater. Colours are enhanced.",credit:"NASA/JPL-Caltech/ASU/MSSS",page:"https://images.nasa.gov/details/PIA26378"},{n:326,id:"PIA19400",title:"Blue sunset",date:"Apr 15, 2015",caption:"Fine dust lets blue light through around the Sun.",credit:"NASA/JPL-Caltech/MSSS/Texas A&M Univ.",page:"https://images.nasa.gov/details/PIA19400"},{n:327,id:"PIA25740",title:"A feather-shaped cloud",date:"Jan 27, 2023",caption:"Colours shimmer in a cloud just after sunset.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA25740"},{n:328,id:"PIA26011",title:"Marker Band Valley",date:"June 21, 2023",caption:"The view back down after a steep climb.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA26011"},{n:329,id:"PIA26367",title:"Gediz Vallis channel",date:"Mar 31, 2024",caption:"Floods and falling debris probably shaped this channel.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA26367"},{n:330,id:"PIA26560",title:"Boxwork ridges",date:"May 22, 2025",caption:"Low ridges criss-cross the ground ahead.",credit:"NASA/JPL-Caltech/MSSS",page:"https://images.nasa.gov/details/PIA26560"}],phobos:[{n:186,id:"PIA10368",title:"Phobos",date:"Mar 23, 2008",caption:"Mars's larger moon, with Stickney Crater at the right.",credit:"NASA/JPL-Caltech/University of Arizona",page:"https://images.nasa.gov/details/PIA10368"},{n:187,id:"PIA01333",title:"Phobos up close",date:"",caption:"Grooves and craters in the dusty surface.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA01333"},{n:188,id:"PIA01335",title:"Stickney Crater",date:"",caption:"Streaks run down the wall of the largest crater on Phobos.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA01335"},{n:189,id:"PIA04521",title:"The edge of Phobos",date:"",caption:"A lumpy moon that is far from round.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA04521"},{n:190,id:"PIA25179",title:"Phobos crosses the Sun",date:"",caption:"A solar eclipse seen by the Perseverance rover.",credit:"NASA/JPL-Caltech/ASU/MSSS/SSI",page:"https://images.nasa.gov/details/PIA25179"},{n:191,id:"PIA08667",title:"Deimos",date:"",caption:"The smaller, smoother moon of Mars.",credit:"NASA/JPL/Malin Space Science Systems",page:"https://images.nasa.gov/details/PIA08667"},{n:192,id:"PIA26249",title:"Deimos crosses the Sun",date:"Jan 19, 2024",caption:"A tiny dark dot against the Sun.",credit:"NASA/JPL-Caltech/ASU/MSSS/SSI",page:"https://images.nasa.gov/details/PIA26249"},{n:193,id:"PIA21837",title:"Phobos beside Mars",date:"May 12, 2016",caption:"Hubble caught the moon as a row of dots.",credit:"NASA/ESA/STScI",page:"https://images.nasa.gov/details/PIA21837"}],bennu:[{n:194,id:"2019-02-25_regolith_image_compilation",title:"Bennu's rocky ground",date:"Feb 25, 2019",caption:"One wide view and two close-ups of the rubble.",credit:"NASA/Goddard/University of Arizona",page:"https://images.nasa.gov/details/2019-02-25_regolith_image_compilation"},{n:195,id:"bennu-mosaic",title:"The whole of Bennu",date:"Dec 2, 2018",caption:"Twelve pictures joined into one.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/bennu-mosaic/"},{n:196,id:"bennu-four-sides",title:"Four sides of Bennu",date:"Dec 2, 2018",caption:"Four views of the same asteroid.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/four-sides-of-asteroid-bennu/"},{n:197,id:"bennu-boulders",title:"Bennu's boulders",date:"Mar 7, 2019",caption:"Rocks cover the southern half, with space beyond.",credit:"NASA/Goddard/University of Arizona",page:"https://science.nasa.gov/resource/bennus-boulders-and-limb-from-detailed-survey/"}],vesta:[{n:198,id:"PIA14317",title:"The whole of Vesta",date:"July 24, 2011",caption:"Grooves circle this giant asteroid.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA14317"},{n:199,id:"PIA14313",title:"First view from orbit",date:"July 17, 2011",caption:"Taken just after Dawn arrived.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA14313"},{n:200,id:"PIA15675",title:"A last look back",date:"2012",caption:"Vesta's north as Dawn was leaving.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15675"},{n:201,id:"PIA15676",title:"Shadows of the north",date:"",caption:"Low sunlight on the northern craters.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15676"},{n:202,id:"PIA15175",title:"Orbiting over Vesta",date:"",caption:"Overlapping craters from Dawn's orbit.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15175"},{n:203,id:"PIA15551",title:"A chain of craters",date:"",caption:"Made by debris from a larger impact.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15551"},{n:204,id:"PIA15651",title:"Scantia Crater",date:"",caption:"Deep shadows fill the crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15651"},{n:205,id:"PIA15597",title:"Justina Crater",date:"",caption:"A bright, fresh crater in the south.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15597"},{n:206,id:"PIA15646",title:"Lepida Crater",date:"",caption:"A wide, worn-down crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15646"},{n:207,id:"PIA15774",title:"Rows of small craters",date:"",caption:"Chains left by falling debris.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15774"},{n:208,id:"PIA15384",title:"Sunrise on Vesta",date:"",caption:"Long shadows under a low Sun.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA15384"}],ceres:[{n:209,id:"PIA19543",title:"Dwarf planet Ceres",date:"May 4, 2015",caption:"Bright spots stand out on a dark world.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19543"},{n:210,id:"PIA19889",title:"Occator Crater",date:"",caption:"Home of the brightest spots on Ceres.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19889"},{n:211,id:"PIA20132",title:"Occator at an angle",date:"",caption:"Salt-bright patches on the crater floor.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20132"},{n:212,id:"PIA22769",title:"Last look at Ahuna Mons",date:"Sept 1, 2018",caption:"One of the final views that Dawn sent home.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22769"},{n:213,id:"PIA19549",title:"Crescent Ceres",date:"Apr 29, 2015",caption:"A thin arc of light over the craters.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19549"},{n:214,id:"PIA19560",title:"Ceres from 4,500 miles",date:"May 16, 2015",caption:"Craters cover the surface.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA19560"},{n:215,id:"PIA20679",title:"One crater falls into another",date:"",caption:"A newer rim has partly collapsed next door.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20679"},{n:216,id:"PIA22759",title:"Urvara Crater's ridge",date:"July 24, 2018",caption:"A large block and slides of loose rock, seen from 36 miles up.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22759"},{n:217,id:"PIA20673",title:"Inside Meanderi Crater",date:"",caption:"Smaller craters dot the floor.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20673"},{n:218,id:"PIA20828",title:"Sekhet Crater",date:"June 15, 2016",caption:"A shadowy scene around a 41 km crater.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA20828"},{n:219,id:"PIA22984",title:"Haulani and Oxo",date:"",caption:"Two young craters with bright debris.",credit:"NASA/JPL-Caltech/UCLA/MPS/DLR/IDA",page:"https://images.nasa.gov/details/PIA22984"}],pluto:[{n:220,id:"PIA20291",title:"Pluto",date:"July 13, 2015",caption:"The pale heart shape is a plain of frozen nitrogen.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20291"},{n:221,id:"PIA09113",title:"Pluto in boosted colour",date:"",caption:"Stronger colours show how varied the surface is.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA09113"},{n:222,id:"PIA21590",title:"Blue haze",date:"July 14, 2015",caption:"Sunlight scatters in Pluto's thin air.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA21590"},{n:223,id:"PIA19947",title:"Mountains and frozen plains",date:"July 14, 2015",caption:"A near-sunset view with layers of haze.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19947"},{n:224,id:"PIA20473",title:"Canyons at the north pole",date:"",caption:"Long, wide canyons in boosted colour.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20473"},{n:225,id:"PIA20641",title:"The icy spider",date:"July 14, 2015",caption:"Cracks meet at one point like the legs of a spider.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20641"},{n:226,id:"PIA14458",title:"Pluto's surface up close",date:"July 14, 2015",caption:"Pits and dark hills on the frozen plain.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA14458"},{n:227,id:"PIA20200",title:"Layered craters",date:"",caption:"Layers show in the crater walls.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20200"},{n:228,id:"PIA19934",title:"Broken ground",date:"July 14, 2015",caption:"Jumbled blocks at the edge of the icy plain.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19934"},{n:229,id:"PIA20543",title:"A frozen pond",date:"",caption:"This may once have been a lake of liquid nitrogen.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20543"},{n:230,id:"PIA20199",title:"Pluto's badlands",date:"",caption:"Rugged hills cut by erosion and faults.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20199"},{n:231,id:"PIA20038",title:"Crescent Pluto",date:"July 14, 2015",caption:"Looking back as New Horizons left.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA20038"}],charon:[{n:232,id:"PIA19968",title:"Charon in boosted colour",date:"July 14, 2015",caption:"A reddish cap sits over the north pole.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19968"},{n:233,id:"PIA19932",title:"Charon in detail",date:"July 14, 2015",caption:"A belt of canyons runs around the middle.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19932"},{n:234,id:"PIA19709",title:"Charon's surprising face",date:"July 13, 2015",caption:"Cliffs, troughs and a dark polar cap.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19709"},{n:235,id:"PIA21128",title:"Landslides on Charon",date:"July 14, 2015",caption:"Debris spread far across the flat ground.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA21128"},{n:236,id:"PIA19966",title:"Charon and Pluto",date:"July 14, 2015",caption:"A composite that sets the two side by side.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA19966"},{n:237,id:"PIA11708",title:"Charon by the light of Pluto",date:"July 2015",caption:"The night side, lit faintly by Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://images.nasa.gov/details/PIA11708"}],arrokoth:[{n:238,id:"arrokoth-colour",title:"Arrokoth in boosted colour",date:"Jan 1, 2019",caption:"Two lobes that touch, far beyond Pluto.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute/Roman Tkachenko",page:"https://science.nasa.gov/resource/enhanced-color-composite-image-of-kuiper-belt-object-arrokoth-2014-mu69/"},{n:239,id:"arrokoth-grey",title:"Arrokoth from New Horizons",date:"Jan 1, 2019",caption:"Seen as the spacecraft flew past.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://science.nasa.gov/resource/kuiper-belt-object-arrokoth-2014-mu69/"},{n:240,id:"arrokoth-first-colour",title:"First colour picture",date:"Jan 1, 2019",caption:"Three versions of one view, taken from 45,601 miles away.",credit:"NASA/Johns Hopkins University Applied Physics Laboratory/Southwest Research Institute",page:"https://science.nasa.gov/resource/first-color-image-of-arrokoth-2014-mu69/"}],eris:[{n:241,id:"PIA03034",title:"The discovery of Eris",date:"Oct 21, 2003",caption:"Three frames show a dim dot moving among the stars.",credit:"NASA/JPL/Caltech",page:"https://images.nasa.gov/details/PIA03034"},{n:242,id:"eris-dysnomia",title:"Eris and its moon",date:"Aug 30, 2006",caption:"Tiny Dysnomia sits to the left of Eris in this Hubble view.",credit:"NASA, ESA, and M. Brown (California Institute of Technology)",page:"https://science.nasa.gov/asset/hubble/hubble-view-of-eris-and-dysnomia/"}],halley:[{n:243,id:"PIA17485",title:"The heart of Halley",date:"Mar 1986",caption:"Giotto's view of the dark nucleus and its jets.",credit:"NASA/ESA/Giotto Project",page:"https://images.nasa.gov/details/PIA17485"}],halebopp:[{n:245,id:"KSC-97pc558",title:"Hale-Bopp in the evening",date:"Mar 31, 1997",caption:"Its bright head and dust tail over Florida.",credit:"NASA/George Shelton",page:"https://images.nasa.gov/details/KSC-97pc558"},{n:246,id:"KSC-97pc472",title:"Hale-Bopp before dawn",date:"Mar 9, 1997",caption:"Photographed over Florida.",credit:"NASA",page:"https://images.nasa.gov/details/KSC-97pc472"},{n:247,id:"PIA01291",title:"Hubble's view of Hale-Bopp",date:"",caption:"The comet at left, and its centre up close at right.",credit:"NASA/JPL/H. Weaver (ARC), P. Feldman (JHU)",page:"https://images.nasa.gov/details/PIA01291"},{n:248,id:"sts083-507-023",title:"Hale-Bopp over Earth",date:"Apr 1997",caption:"The comet above the bright edge of our planet.",credit:"NASA",page:"https://images.nasa.gov/details/sts083-507-023"},{n:249,id:"sts083-410-009",title:"Hale-Bopp above the airglow",date:"Apr 1997",caption:"Stars, the comet and city lights in one long exposure.",credit:"NASA",page:"https://images.nasa.gov/details/sts083-410-009"}],neowise:[{n:250,id:"NHQ202007120001",title:"NEOWISE before sunrise",date:"July 12, 2020",caption:"The comet's tail in the dark sky.",credit:"NASA/Bill Ingalls",page:"https://images.nasa.gov/details/NHQ202007120001"},{n:251,id:"iss063e040072",title:"NEOWISE from orbit",date:"July 5, 2020",caption:"The comet above the edge of the Earth.",credit:"NASA",page:"https://images.nasa.gov/details/iss063e040072"},{n:252,id:"PIA23792",title:"The discovery pictures",date:"Mar 27, 2020",caption:"A string of red dots shows the comet moving.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA23792"}],orion:[{n:253,id:"PIA01322",title:"Chaos at the heart of Orion",date:"",caption:"Two space telescopes show young stars shaping the gas.",credit:"NASA/JPL-Caltech/STScI",page:"https://images.nasa.gov/details/PIA01322"},{n:254,id:"PIA04227",title:"A bow shock in Orion",date:"",caption:"Gas piles up in an arc in front of a young star.",credit:"NASA and the Hubble Heritage Team STScI/AURA",page:"https://images.nasa.gov/details/PIA04227"},{n:255,id:"PIA25434",title:"Orion's hollow caverns",date:"",caption:"Giant stars have carved two huge spaces in the dust.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA25434"},{n:256,id:"PIA16684",title:"The cosmic hearth",date:"",caption:"A wide infrared view of the nebula.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA16684"},{n:257,id:"PIA13959",title:"Orion's infrared rainbow",date:"",caption:"Newborn stars hide in the glowing gas.",credit:"NASA/ESA/JPL-Caltech/IRAM",page:"https://images.nasa.gov/details/PIA13959"},{n:258,id:"PIA08653",title:"The sword of Orion",date:"",caption:"The nearest place where massive stars are forming.",credit:"NASA/JPL-Caltech/Univ. of Toledo",page:"https://images.nasa.gov/details/PIA08653"},{n:259,id:"PIA13005",title:"Orion's dreamy stars",date:"",caption:"Hot young stars stir up the cloud.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA13005"},{n:260,id:"PIA21073",title:"The dusty side of Orion",date:"",caption:"Warm dust glows in far infrared light.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA21073"},{n:261,id:"weic2315b",title:"The Orion Bar",date:"",caption:"Fierce starlight wears away a wall of gas and dust.",credit:"ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",page:"https://esawebb.org/images/weic2315b/",lic:"CC BY 4.0"},{n:262,id:"weic2315c",title:"The Orion Bar, closer",date:"",caption:"A small part of the bar in mid-infrared light.",credit:"ESA/Webb, NASA, CSA, M. Zamani (ESA/Webb), the PDRs4All ERS Team",page:"https://esawebb.org/images/weic2315c/",lic:"CC BY 4.0"}],carina:[{n:263,id:"GSFC_20171208_Archive_e002064",title:"Mystic Mountain, wide",date:"Feb 2010",caption:"The same pillar with its surroundings.",credit:"NASA, ESA, and M. Livio and the Hubble 20th Anniversary Team (STScI)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002064"},{n:264,id:"carina_nebula",title:"Cosmic Cliffs",date:"",caption:"Webb shows the edge of a hollow carved by young stars.",credit:"NASA ESA CSA STScI",page:"https://images.nasa.gov/details/carina_nebula"},{n:265,id:"PIA15985",title:"Mystic Mountain",date:"",caption:"A pillar of gas three light-years tall.",credit:"NASA/ESA/STScI",page:"https://images.nasa.gov/details/PIA15985"},{n:266,id:"GSFC_20171208_Archive_e002076",title:"A landscape in Carina",date:"Feb 2010",caption:"Cold gas rises from a stormy nursery of stars.",credit:"NASA, ESA, and M. Livio and the Hubble 20th Anniversary Team (STScI)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002076"},{n:267,id:"GSFC_20171208_Archive_e001963",title:"Cosmic ice sculptures",date:"",caption:"Dark clouds slowly eaten away by starlight.",credit:"NASA, ESA, and the Hubble Heritage Project (STScI/AURA)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001963"},{n:268,id:"GSFC_20171208_Archive_e002152",title:"Great clouds",date:"",caption:"A detail from Hubble's huge mosaic.",credit:"Hubble: NASA, ESA, N. Smith (University of California, Berkeley), and the Hubble Heritage Team (STScI/AURA). CTIO: N. Smith (University of California, Berkeley) and NOAO/AURA/NSF",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002152",lic:"CC BY 4.0"},{n:269,id:"PIA17257",title:"The tortured clouds of Eta Carinae",date:"",caption:"One massive star has shredded the cloud around it.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA17257"},{n:270,id:"PIA03515",title:"All pillars point to Eta",date:"",caption:"Pillars of dust lean towards one massive star.",credit:"NASA/JPL-Caltech/University of Colorado",page:"https://images.nasa.gov/details/PIA03515"},{n:271,id:"GSFC_20171208_Archive_e000436",title:"A tapestry of stars",date:"",caption:"Trumpler 14, a cluster of brilliant young stars.",credit:"NASA/ESA/J. Ma\xEDz Apell\xE1niz (Institute of Astrophysics of Andalusia, Spain)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000436"},{n:272,id:"GSFC_20171208_Archive_e002153",title:"The Caterpillar",date:"",caption:"A dark, glowing-edged cloud in Carina.",credit:"Hubble: NASA, ESA, N. Smith (University of California, Berkeley), and the Hubble Heritage Team (STScI/AURA). CTIO: N. Smith (University of California, Berkeley) and NOAO/AURA/NSF",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e002153",lic:"CC BY 4.0"},{n:273,id:"PIA20294",title:"Eta Carinae",date:"",caption:"Two lobes of gas thrown out by a giant star.",credit:"NASA, ESA and the Hubble SM4 ERO Team",page:"https://images.nasa.gov/details/PIA20294"},{n:274,id:"carinanebula3",title:"Hidden jets",date:"",caption:"Webb picks out jets from young stars that dust had hidden.",credit:"NASA, ESA, CSA, and STScI, J. DePasquale (STScI)",page:"https://esawebb.org/images/carinanebula3/",lic:"CC BY 4.0"}],eagle:[{n:275,id:"weic2216b",title:"The full pillars from Webb",date:"",caption:"Newborn stars show as red points along the edges.",credit:"NASA, ESA, CSA, STScI; J. DePasquale, A. Koekemoer, A. Pagan (STScI)",page:"https://esawebb.org/images/weic2216b/",lic:"CC BY 4.0"},{n:276,id:"GSFC_20171208_Archive_e000842",title:"Pillars of Creation in infrared",date:"",caption:"The pillars turn into thin silhouettes among the stars.",credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000842"},{n:277,id:"9514774",title:"Pillars of Creation, 1995",date:"Apr 1995",caption:"The famous first Hubble view of the pillars.",credit:"NASA/J. Hester and P. Scowen (Arizona State University)",page:"https://images.nasa.gov/details/9514774"},{n:278,id:"PIA25433",title:"The dusty Eagle",date:"",caption:"A wide infrared view of the nebula.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA25433"},{n:279,id:"PIA09108",title:"Infrared feathers",date:"",caption:"Warm dust seen by the Spitzer telescope.",credit:"NASA/JPL-Caltech/Institut d'Astrophysique Spatiale",page:"https://images.nasa.gov/details/PIA09108"},{n:280,id:"PIA09107",title:"A cosmic epic",date:"",caption:"Stars are born and die in this busy cloud.",credit:"NASA/JPL-Caltech/STScI/Institut d'Astrophysique Spatiale",page:"https://images.nasa.gov/details/PIA09107"},{n:281,id:"PIA15260",title:"Through the ghostly pillars",date:"",caption:"Very cold gas and dust glow in blue and red.",credit:"Far-infrared: ESA/Herschel/PACS/SPIRE/Hill, Motte, HOBYS Key Programme Consortium; X-ray: ESA/XMM-Newton/EPIC/XMM-Newton-SOC/Boulanger",page:"https://images.nasa.gov/details/PIA15260"},{n:282,id:"pillarsofcreation_composite",title:"Pillars in two kinds of light",date:"",caption:"Webb's near- and mid-infrared views in one picture.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI), A. M. Koekemoer (STScI)",page:"https://esawebb.org/images/pillarsofcreation_composite/",lic:"CC BY 4.0"},{n:283,id:"weic2218a",title:"Ghostly pillars",date:"",caption:"In mid-infrared light most stars vanish and the dust stands out.",credit:"NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI)",page:"https://esawebb.org/images/weic2218a/",lic:"CC BY 4.0"}],crab:[{n:284,id:"PIA03606",title:"The Crab in fine detail",date:"",caption:"Built from 24 separate Hubble pictures.",credit:"NASA/ESA/JPL/Arizona State Univ.",page:"https://images.nasa.gov/details/PIA03606"},{n:285,id:"GSFC_20171208_Archive_e000053",title:"Five telescopes, one Crab",date:"",caption:"Radio to X-ray light in a single picture.",credit:"NASA, ESA, NRAO/AUI/NSF and G. Dubner (University of Buenos Aires)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000053"},{n:286,id:"PIA17563",title:"Dust in the Crab",date:"",caption:"Hubble and Herschel show gas and cold dust.",credit:"ESA/Herschel/PACS/MESS Key Programme Supernova Remnant Team; NASA, ESA and Allison Loll/Jeff Hester Arizona State University",page:"https://images.nasa.gov/details/PIA17563"},{n:287,id:"PIA01320",title:"Celestial havoc",date:"",caption:"The remains of a star that people saw explode in 1054.",credit:"NASA/JPL-Caltech/ESA/CXC/Univ. of Ariz./Univ. of Szeged",page:"https://images.nasa.gov/details/PIA01320"},{n:288,id:"GSFC_20171208_Archive_e000193",title:"A ghostly glow",date:"",caption:"Wisps race out from the dead star at the centre.",credit:"NASA and ESA, Acknowledgment: M. Weisskopf/Marshall Space Flight Center",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000193"},{n:289,id:"GSFC_20171208_Archive_e000273",title:"The Crab's beating heart",date:"",caption:"A close look at the core, where a dead star spins.",credit:"NASA and ESA, Acknowledgment: J. Hester (ASU) and M. Weisskopf (NASA/MSFC)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000273"},{n:290,id:"GSFC_20171208_Archive_e001915",title:"The Crab in X-rays",date:"",caption:"Rings and jets around the spinning star.",credit:"NASA/CXC/SAO/F. Seward et al.",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001915"},{n:291,id:"9905980",title:"Chandra's Crab",date:"",caption:"An early X-ray view that revealed the ring.",credit:"NASA/CXC/SAO",page:"https://images.nasa.gov/details/9905980"},{n:292,id:"weic2417a",title:"The Crab from Webb",date:"",caption:"Warm dust forms a cage around glowing gas.",credit:"NASA, ESA, CSA, STScI, T. Temim (Princeton University)",page:"https://esawebb.org/images/weic2417a/",lic:"CC BY 4.0"}],centre:[{n:293,id:"PIA03653",title:"The centre aglow with dust",date:"",caption:"Infrared light cuts through the dust that hides the centre.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA03653"},{n:294,id:"PIA13932",title:"Downtown Milky Way",date:"",caption:"Crowded stars and dust at the middle of our galaxy.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA13932"},{n:295,id:"PIA14400",title:"A warped ring",date:"",caption:"Cold gas forms a twisted ring around the centre.",credit:"ESA/NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA14400"},{n:296,id:"0200010",title:"The centre in X-rays",date:"",caption:"White dwarfs, neutron stars and hot gas light up the scene.",credit:"NASA/UMass/D. Wang et al.",page:"https://images.nasa.gov/details/0200010"},{n:297,id:"0300607",title:"Around the black hole",date:"",caption:"Hot gas near Sagittarius A*, the giant black hole.",credit:"NASA/CXC/MIT/F.K. Baganoff et al.",page:"https://images.nasa.gov/details/0300607"},{n:298,id:"0401556",title:"Hot gas at the centre",date:"",caption:"X-ray view of a 130 light-year wide region.",credit:"NASA/CXC/UCLA/M. Muno et al.",page:"https://images.nasa.gov/details/0401556"},{n:299,id:"weic2328a",title:"Sagittarius C",date:"",caption:"About half a million stars near the heart of our galaxy.",credit:"NASA, ESA, CSA, STScI, S. Crowe (UVA)",page:"https://esawebb.org/images/weic2328a/",lic:"CC BY 4.0"},{n:300,id:"weic2520a",title:"Sagittarius B2",date:"",caption:"Colourful stars crowd a huge cloud near the centre.",credit:"NASA, ESA, CSA, STScI, A. Ginsburg (University of Florida), N. Budaiev (University of Florida), T. Yoo (University of Florida). Image processing: A. Pagan (STScI)",page:"https://esawebb.org/images/weic2520a/",lic:"CC BY 4.0"},{n:301,id:"weic2520b",title:"Sagittarius B2 in mid-infrared",date:"",caption:"The warm dust glows and most of the stars fade.",credit:"NASA, ESA, CSA, STScI, A. Ginsburg (University of Florida), N. Budaiev (University of Florida), T. Yoo (University of Florida). Image processing: A. Pagan (STScI)",page:"https://esawebb.org/images/weic2520b/",lic:"CC BY 4.0"}],andromeda:[{n:302,id:"PIA12832",title:"Our neighbour Andromeda",date:"",caption:"The whole galaxy and its small companions.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA12832"},{n:303,id:"PIA04921",title:"Andromeda in ultraviolet",date:"",caption:"Rings of hot young stars.",credit:"NASA/JPL/California Institute of Technology",page:"https://images.nasa.gov/details/PIA04921"},{n:304,id:"PIA25163",title:"Gas and dust in Andromeda",date:"",caption:"Several telescopes combined.",credit:"ESA/NASA/JPL-Caltech/GBT/WSRT/IRAM/C. Clark (STScI)",page:"https://images.nasa.gov/details/PIA25163"},{n:305,id:"GSFC_20171208_Archive_e000839",title:"Hubble's huge mosaic",date:"",caption:"Part of the galaxy in the sharpest wide view made.",credit:"NASA, ESA, J. Dalcanton, B.F. Williams, and L.C. Johnson (University of Washington), the PHAT team, and R. Gendler",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e000839",lic:"CC BY 4.0"},{n:306,id:"PIA26276",title:"Andromeda's infrared face",date:"",caption:"Stars in blue and dust in red.",credit:"NASA/JPL-Caltech",page:"https://images.nasa.gov/details/PIA26276"},{n:307,id:"PIA16681",title:"Colourful rings",date:"",caption:"Swirls of cold dust.",credit:"ESA/NASA/JPL-Caltech/NHSC",page:"https://images.nasa.gov/details/PIA16681"},{n:308,id:"PIA08506",title:"Fade to red",date:"",caption:"Visible and infrared light in one view.",credit:"NASA/JPL-Caltech/Harvard-Smithsonian CfA/NOAO",page:"https://images.nasa.gov/details/PIA08506"},{n:309,id:"PIA16682",title:"Cool Andromeda",date:"",caption:"Lanes of dust where stars are forming.",credit:"ESA/Herschel/PACS & SPIRE Consortium, O. Krause, HSC, H. Linz",page:"https://images.nasa.gov/details/PIA16682"},{n:310,id:"PIA13771",title:"Hot and cold",date:"",caption:"X-rays from exploded stars inside rings of cool dust.",credit:"ESA/Herschel/PACS/SPIRE/J. Fritz, U. Gent; X-ray: ESA/XMM Newton/EPIC/W. Pietsch, MPE",page:"https://images.nasa.gov/details/PIA13771"},{n:311,id:"GSFC_20171208_Archive_e001792",title:"Andromeda, wide view",date:"",caption:"The bright core and dusty arms.",credit:"T.A. Rector and B.A. Wolpa/NOIRLab/NSF/AURA",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001792",lic:"CC BY 4.0"}],m83:[{n:312,id:"GSFC_20171208_Archive_e001262",title:"M83 ablaze",date:"2014",caption:"Pink clouds mark where stars are being born.",credit:"NASA, ESA, and the Hubble Heritage Team (STScI/AURA) Acknowledgement: W. Blair (STScI/Johns Hopkins University) and R. O'Connell (University of Virginia)",page:"https://images.nasa.gov/details/GSFC_20171208_Archive_e001262"},{n:313,id:"PIA04629",title:"M83 in ultraviolet",date:"June 7, 2003",caption:"A nearly face-on spiral.",credit:"NASA/JPL/Caltech",page:"https://images.nasa.gov/details/PIA04629"},{n:314,id:"PIA10374",title:"Far-reaching arms",date:"",caption:"Young stars far outside the main disc.",credit:"NASA/JPL-Caltech/MPIA",page:"https://images.nasa.gov/details/PIA10374"},{n:315,id:"PIA10373",title:"Beyond the borders",date:"",caption:"Radio light in red shows gas far from the centre.",credit:"NASA/JPL-Caltech/VLA/MPIA",page:"https://images.nasa.gov/details/PIA10373"},{n:316,id:"PIA13117",title:"The Southern Pinwheel",date:"",caption:"M83 in infrared light.",credit:"NASA/JPL-Caltech/UCLA",page:"https://images.nasa.gov/details/PIA13117"},{n:317,id:"0300606",title:"M83 in X-rays",date:"",caption:"Dots are neutron stars and black holes.",credit:"NASA/CXC/U.Leicester/U.London/R.Soria & K.Wu",page:"https://images.nasa.gov/details/0300606"},{n:318,id:"potm2310a",title:"M83's dusty arms",date:"",caption:"Webb's mid-infrared view of the spiral.",credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team",page:"https://esawebb.org/images/potm2310a/",lic:"CC BY 4.0"},{n:319,id:"potm2310b",title:"M83 in near-infrared",date:"",caption:"Pink patches mark gas lit by new stars.",credit:"ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team",page:"https://esawebb.org/images/potm2310b/",lic:"CC BY 4.0"}],field:[{n:320,id:"webb_first_deep_field",title:"Webb's First Deep Field",date:"",caption:"Galaxy cluster SMACS 0723 bends the light of far older galaxies.",credit:"NASA ESA CSA STScI",page:"https://images.nasa.gov/details/webb_first_deep_field"}]};var ee=e=>document.getElementById(e),Bt=(e,t={})=>Object.assign(document.createElement(e),t),Ns=matchMedia("(prefers-reduced-motion:reduce)"),Ga=Object.fromEntries(aa.map(e=>[e.id,e])),Us=Object.fromEntries(Cr.map(e=>[e.id,e])),pi=Cr.flatMap(e=>[e.id,...aa.filter(t=>t.zone===e.id).map(t=>t.id)]),Nr={map:"Whole map"};for(let e of[...Cr,...aa])Nr[e.id]=e.name;var Sa=e=>fn[e]||[],T5=Object.values(fn).reduce((e,t)=>e+t.length,0),Qc=864e5,E5=Date.UTC(1950,0,1),Dl=Date.UTC(2099,11,31,12),Lr=new URL(document.documentElement.dataset.root||"./",location.href).href,eh=e=>kc[e]||e,b5=Object.fromEntries(pi.map(e=>[eh(e),e]));if(!0){let e=Bt("base");e.href=Lr,document.head.prepend(e)}var th=e=>Lr+(e==="map"?"":eh(e)+"/"),ih=()=>{let e=b5[location.href.split(/[?#]/)[0].slice(Lr.length).replace(/\/(index\.html)?$/,"")];return pi.includes(e)?e:"map"},Ie=null,ft="map",ah={},Ir=[],Ii=null,Rr=Math.min(devicePixelRatio||1,innerWidth<820?3:2),kt=3,kl=0;function Gl(e,t,i){let a=Sa(e).length,r=Bt("button",{className:"th",title:Sa(e)[t].title});return r.setAttribute("aria-label",Sa(e)[t].title),r.style.backgroundImage=`url(${Lr}thumb/${e}.${wr})`,r.style.backgroundSize=a*100+"% 100%",r.style.backgroundPosition=(a>1?t/(a-1)*100:0)+"% 0",r.onclick=i,r}var _n=[],rh=null;function nh(e,t){Hl(Sa(e),t)}function Hl(e,t){rh=document.activeElement,_n=e,ee("slides").replaceChildren(..._n.map(i=>{let a=Bt("div",{className:"sl"}),r=Bt("img",{alt:i.title+". "+i.caption,loading:"lazy",src:`${Lr}img/${i.n}.${wr}`}),n=Bt("div");return n.append(Bt("h2",{textContent:i.title}),Bt("p",{textContent:[i.date,i.caption].filter(Boolean).join(". ")}),...Ul[i.id]?[Bt("p",{textContent:Ul[i.id]})]:[],Bt("p",{className:"cr",textContent:"Credit: "+i.credit+(i.lic?`. ${i.lic}`:"")}),Bt("a",{href:i.page,target:"_blank",rel:"noopener",textContent:"See it at its source"})),a.append(r,n),a})),ee("view").showModal(),An(t,"instant"),sh(t)}var Sn=()=>Math.round(ee("slides").scrollLeft/(ee("slides").clientWidth||1)),An=(e,t=Ns.matches?"instant":"smooth")=>ee("slides").scrollTo({left:Math.max(0,Math.min(_n.length-1,e))*ee("slides").clientWidth,behavior:t});function sh(e=Sn()){let t=`${e+1} of ${_n.length}`;ee("count").textContent!==t&&(ee("count").textContent=t),ee("vprev").disabled=e===0,ee("vnext").disabled=e===_n.length-1}ee("slides").onscroll=()=>sh();ee("vprev").onclick=()=>An(Sn()-1);ee("vnext").onclick=()=>An(Sn()+1);ee("vclose").onclick=()=>ee("view").close();ee("view").onkeydown=e=>{e.key==="ArrowRight"&&(e.preventDefault(),An(Sn()+1)),e.key==="ArrowLeft"&&(e.preventDefault(),An(Sn()-1))};ee("view").onclose=()=>{ee("slides").replaceChildren(),rh?.focus?.(),kt=3};var yn=Object.fromEntries(Object.values(fn).flat().map(e=>[e.id,e])),Ul={},Ls={},oh=e=>e[0].toUpperCase()+e.slice(1),Ol=e=>e.toLocaleString("en");for(let[e,t]of Object.entries(Pr)){Ls[e]=t.pins.filter(i=>yn[i[0]]);for(let[i,a]of Ls[e])Ul[i]=`${oh(e)} took it on its Martian day ${Ol(a)}.`}var lh="curiosity",ra=(e,t,i)=>{let a=document.createElementNS("http://www.w3.org/2000/svg",e);for(let r in t)a.setAttribute(r,t[r]);return i&&(a.textContent=i),a};function w5(e){let t=Pr[e],i=Ls[e],a=t.path.map(b=>b[0]),r=t.path.map(b=>b[1]),n=Math.max(280,Math.min(720,ee("rmap").clientWidth||358)),s=30,o=Math.min(...a),c=Math.max(...a),h=Math.min(...r),u=Math.max(...r),p=Math.min((n-s*2)/(c-o),400/(u-h)),d=Math.round((u-h)*p+s*2+34),m=(n-(c-o)*p)/2,_=(b,y)=>[m+(b-o)*p,s+(u-y)*p],S=ra("svg",{viewBox:`0 0 ${n} ${d}`,width:n,height:d,role:"group","aria-label":`${oh(e)}'s path, north up`});S.append(ra("path",{d:"M"+t.path.map(b=>_(...b).map(y=>y.toFixed(1)).join()).join("L"),class:"way"}));let v=[];i.forEach(([b,y,w,E],g)=>{let T=_(w,E),C=v.find(G=>Math.hypot(G.p[0]-T[0],G.p[1]-T[1])<30);C?C.n.push(g):v.push({p:T,n:[g]})});for(let{p:b,n:y}of v){let w=y.length>1?y[y.length-1]-y[0]===y.length-1?`${y[0]+1}\u2013${y[y.length-1]+1}`:y.map(C=>C+1).join(", "):`${y[0]+1}`,E=Math.max(26,12+w.length*8.5),g=ra("g",{class:"pin",tabindex:0,role:"button","aria-label":y.length>1?`Photos ${w}`:`Photo ${w}, ${yn[i[y[0]][0]].title}`});g.append(ra("rect",{x:b[0]-Math.max(22,E/2),y:b[1]-22,width:Math.max(44,E),height:44,fill:"transparent"}),ra("rect",{x:b[0]-E/2,y:b[1]-13,width:E,height:26,rx:13}),ra("text",{x:b[0],y:b[1]+5,"text-anchor":"middle"},w));let T=()=>Hl(i.map(C=>yn[C[0]]),y[0]);g.onclick=T,g.onkeydown=C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),T())},S.append(g)}let f=[5e3,2e3,1e3].find(b=>b*p<n*.4)||500,x=d-12;return S.append(ra("path",{d:`M16 ${x-6}V${x}H${(16+f*p).toFixed(1)}V${x-6}`,class:"bar"}),ra("text",{x:24+f*p,y:x+1,class:"small"},`${f/1e3} km`),ra("text",{x:n-16,y:x+1,"text-anchor":"end",class:"small"},"North is up")),S}function Vl(e){lh=e;let t=Pr[e],i=Ls[e];ee("rover").open||ee("rover").showModal();for(let a of["curiosity","perseverance"])ee("r-"+a).setAttribute("aria-pressed",a===e);ee("rmap").replaceChildren(w5(e)),ee("rline").textContent=`${{curiosity:"Gale Crater",perseverance:"Jezero Crater"}[e]}. The line is its drive of ${t.km} km up to Martian day ${Ol(t.last)}.`,ee("rlist").replaceChildren(...i.map(([a,r],n)=>{let s=yn[a],o=Bt("button",{className:"row"}),c=Bt("span");c.append(Bt("b",{textContent:`${n+1}. ${s.title}`}),[`Martian day ${Ol(r)}`,s.date].filter(Boolean).join(", "));let h=Object.entries(fn).find(([,d])=>d.includes(s)),u=Gl(h[0],h[1].indexOf(s)),p=Bt("span",{className:"rth"});return p.style.cssText=u.style.cssText,o.append(p,c),o.onclick=()=>Hl(i.map(d=>yn[d[0]]),n),o})),ee("rover").scrollTop=0}for(let e of["curiosity","perseverance"])ee("r-"+e).onclick=()=>Vl(e);ee("rclose2").onclick=()=>ee("rover").close();ee("rover").onclose=()=>{kt=3};ee("rovers").onclick=()=>Vl(lh);var Vc=!1;function Wl(e){if(!Vc){Vc=!0;for(let{id:t}of aa){if(!Sa(t).length)continue;let i=Bt("div",{className:"g"});i.append(...Sa(t).map((a,r)=>Gl(t,r,()=>nh(t,r)))),ee("all").append(Bt("h3",{textContent:Nr[t]}),i)}}ee("lnote").hidden=!e,ee("lnote").textContent=e||"",ee("lclose").hidden=!!e&&!Ie,ee("list").showModal(),ee("list").scrollTop=0}var Dr=(e,t)=>{ee(e).onclick=()=>{ee("menu").close(),t()}};ee("menub").onclick=()=>ee("menu").showModal();ee("mclose").onclick=()=>ee("menu").close();ee("menu").onclose=()=>{kt=3};Dr("listb",()=>Wl());Dr("aboutb",()=>{Wl(),ee("about").scrollIntoView()});ee("lclose").onclick=()=>ee("list").close();ee("list").onclose=()=>{kt=3};var yi=null,Aa=!1,ch={map:150,inner:6,belt:25,outer:150,kuiper:1500,sun:2,earth:1/240,moon:.4,mars:1/24,phobos:1/48,jupiter:1/6,io:1/24,saturn:1/4,uranus:1/4,neptune:1/2,pluto:1/2,charon:1/2,halley:1,halebopp:1.5,neowise:1},Fl=e=>new Date(e).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),Xl=()=>yi??Date.now();function P5(e){let t=(i,a)=>`${Math.round(i*10)/10} ${a}${i>=1.05?"s":""}`;return"One second is "+(e>=360?t(e/365.25,"year"):e>=1?t(e,"day"):e>=1/24?t(e*24,"hour"):t(e*1440,"minute"))}var Jl=()=>!!(Ga[ft]?.ly||Us[ft]?.deep);function Tn(){ee("bar").hidden=yi===null||Jl(),ee("pause").hidden=!Aa;let e=Aa?`${Fl(yi)}. ${P5(ch[ft]??1)}`:yi===null?"":Fl(yi);ee("rate").textContent!==e&&(ee("rate").textContent=e)}function En(e,{go:t=null}={}){Aa=!1,yi=e,Ie.setTime(Xl(),!0),Tn(),Or(),t&&t!==ft?Mi(t):Jl()?Mi("map"):(Ur(),Ie.go(ft)),kt=3}function jl(){Aa=!1,Tn()}Dr("play",()=>{Ie&&(Jl()&&Mi("map"),Aa=!0,yi=Xl(),Tn())});ee("pause").onclick=()=>{jl(),Ur(!1)};ee("today").onclick=()=>En(null);var C5=[["1986-02-09","halley","Halley's Comet at its closest to the Sun"],["1989-08-25","outer","Voyager 2 reaches Neptune"],["1997-04-01","halebopp","Hale-Bopp at its brightest"],["2015-07-14","kuiper","New Horizons reaches Pluto"],["2020-07-12","neowise","Comet NEOWISE in the sky"],["2061-07-28","halley","Halley's Comet comes back"]];for(let[e,t,i]of C5){let a=Bt("button");a.append(Bt("b",{textContent:i}),Fl(Date.parse(e+"T12:00Z"))),a.onclick=()=>{ee("when").close(),En(Date.parse(e+"T12:00Z"),{go:t})},ee("moments").append(a)}Dr("dateb",()=>{Ie&&(ee("day").value=new Date(Xl()).toISOString().slice(0,10),ee("derr").textContent="",ee("when").showModal())});ee("dgo").onclick=()=>{let e=Date.parse(ee("day").value+"T12:00Z");if(!(e>=E5&&e<=Dl)){ee("derr").textContent="Please pick a day from 1950 to 2099.";return}ee("when").close(),En(e)};ee("dclose").onclick=()=>ee("when").close();ee("when").onclose=()=>{kt=3};var Mn=new Intl.NumberFormat("en"),Wc=e=>{let t=Bt("button",{className:"chip",textContent:Ga[e]?.short||Nr[e]});return t.onclick=()=>Mi(e),t};function I5(e){return e>=1e9?(e/1e9).toFixed(1)+" billion":e>=1e6?Mn.format(e/1e6)+" million":Mn.format(e)}function hh(e,t){if(e.ly)return`About ${I5(e.ly)} light-years from the Sun`;if(e.id==="sun")return"1.4 million km wide";let i=(t.host?t.off.length():t.pos.length())/Xt,a=i/1e6;return`${i<1e6?Mn.format(Math.round(i/1e3)*1e3):a<1e3?Mn.format(a<10?Math.round(a*10)/10:Math.round(a))+" million":(a/1e3).toFixed(1)+" billion"} km from ${t.host?t.host.name:"the Sun"}`}function Ur(e=!0){let t=Ga[ft],i=Us[ft],a=pi.indexOf(ft),r=Ie?.items[ft];if(document.documentElement.style.setProperty("--tint",t?.tint||i?.tint||"#e9d8c4"),ee("name").textContent=t?.name||i?.name||"The solar system",ee("far").textContent=t&&r?hh(t,r):"",ee("far").hidden=!t,ee("line").textContent=t?.line||i?.line||`${T5} real photos, each at the place it shows.`,ee("rovers").hidden=ft!=="mars",R5(t,r),ee("visit").hidden=!t?.comet||!Ie,t?.comet){let n=r&&r.sunAU<4;ee("visit").textContent=n?"Back to today":`See it near the Sun in ${t.visit.slice(0,4)}`,ee("visit").onclick=()=>En(n?null:Date.parse(t.visit+"T12:00Z"))}ee("prev").hidden=a<0,ee("prev").textContent=a>0?Xc(pi[a-1]):"Whole map",ee("next").textContent=a<0?"Start at the Sun":a<pi.length-1?Xc(pi[a+1]):"Whole map",e&&(ee("strip").replaceChildren(...ft==="map"?Cr.map(n=>Wc(n.id)):i?aa.filter(n=>n.zone===ft).map(n=>Wc(n.id)):Sa(ft).map((n,s)=>Gl(ft,s,()=>nh(ft,s)))),ee("strip").scrollLeft=0,ee("strip").setAttribute("aria-label",ft==="map"?"Zones":i?"Places here":`Photos of ${t.name}`))}function R5(e,t){let i=Ie&&e?.under,a=!!(i&&t.peek),r=ee("under");r.hidden=!i,i&&(r.textContent=a?i.back:i.ask,r.onclick=()=>{Ie.under(ft,!a),Ur(!1),Ha(),kt=3,ee("say").textContent=a?e.line:i.line},a&&(ee("line").textContent=i.line))}var Xc=e=>Ga[e]?.short||Nr[e],Jc=0;function N5(e){clearTimeout(Jc),Jc=setTimeout(()=>{let t=Sa(e).length;ee("say").textContent=[ee("name").textContent,ee("far").textContent,ee("line").textContent,t?`${t} photo${t>1?"s":""}.`:""].filter(Boolean).join(". ").replace(/\.\./g,".");let i=pi[pi.indexOf(e)+1];e!=="map"&&i&&!Us[i]&&Ie?.closer(i)},1500)}function Mi(e,{jump:t=!1,hash:i=!0}={}){if(!(!Ie||Ii||e===ft&&!i)){if(Aa&&jl(),ft=e,Tn(),Or(),Ur(),Ha(!1),i)if(!0)history.pushState(null,"",th(e)+location.search);else{let a=e==="map"?"#map":"#"+e;location.hash!==a&&(location.hash=a)}document.title=e==="map"?"Not Another Space App":`${Nr[e]} \xB7 Not Another Space App`,N5(e),t||Ns.matches?(ee("map").style.opacity=0,setTimeout(()=>{Ie.go(e,{jump:!0}),kt=3,ee("map").style.opacity=1},t?0:250)):Ie.go(e),kt=3}}var xn=e=>{if(ft==="map"){Mi(e>0?"sun":pi[pi.length-1]);return}let t=pi.indexOf(ft)+e;Mi(t<0||t>=pi.length?"map":pi[t])};ee("next").onclick=()=>xn(1);ee("prev").onclick=()=>xn(-1);ee("home").onclick=()=>Mi("map");addEventListener("popstate",()=>{let e=ih();e!==ft&&Mi(e,{hash:!1})});addEventListener("keydown",e=>{if(!(document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey||e.target.closest?.("#strip"))){if(e.key==="ArrowRight")xn(1);else if(e.key==="ArrowLeft")xn(-1);else if(e.key==="Escape")Ie?.picked?Or():Mi("map");else return;e.preventDefault()}});ee("satb").onclick=()=>{if(!Ie)return;let e=!Ie.satsOn;Ie.setSats(e),ee("satb").setAttribute("aria-checked",e),ee("sats").textContent=e?"On":"Off",Ie.picked||Or(),kt=3};var Bl=0;function Or(){ee("card").hidden=!0,Ie?.pick(null),kt=3}ee("cclose").onclick=Or;var Rl=e=>Mn.format(e>=1e6?Math.round(e/1e5)/10:e>=1e4?Math.round(e/1e3)*1e3:Math.round(e))+(e>=1e6?" million":"");function L5(e){let t=e*24;return t<3?`${Math.round(t*60)} minutes`:t<72?`${Math.round(t*10)/10} hours`:e<900?`${Math.round(e*(e<30?10:1))/(e<30?10:1)} days`:`${Math.round(e/36.525)/10} years`}function dh(e){let t=Ie.items,i=(e.host?e.pos.length():e.near?e.pos.distanceTo(t[e.near].pos):e.pos.length())/Xt;return e.sat?[e.name,`${Rl(i-6371)} km up`,`${e.line} It circles Earth every ${L5(e.lap/Qc)}.`]:e.key[0]==="s"?[e.name,`${i>5e8?(i/1e9).toFixed(1)+" billion km":Rl(i)+" km"} from ${e.near?t[e.near].name:"the Sun"}`,e.line]:[e.name,`Moon of ${t[e.host].name}`,`About ${Rl(e.r*2)} km wide. It has no photos here yet.`]}function uh(e){if(e.rover){Vl(e.rover);return}if(e.go){Mi(e.go);return}Ie.pick(e);let[t,i,a]=dh(e);ee("ch").textContent=t,ee("ck").textContent=i,ee("cf").textContent=a,ee("card").hidden=!1,Bl=performance.now(),kt=3}var _a=new Map,Ds=0,vn=0,ya=ee("map");ya.onpointerdown=e=>{_a.set(e.pointerId,[e.clientX,e.clientY]),ya.setPointerCapture(e.pointerId),_a.size===1&&(Ds=0),vn=0};ya.onpointermove=e=>{let t=_a.get(e.pointerId);if(!t||!Ie||Ii)return;let i=e.clientX-t[0],a=e.clientY-t[1];if(Ds+=Math.abs(i)+Math.abs(a),_a.set(e.pointerId,[e.clientX,e.clientY]),_a.size===2){let[r,n]=[..._a.values()],s=Math.hypot(r[0]-n[0],r[1]-n[1]);vn&&Ie.zoom(vn/s),vn=s}else Ds>6&&Ie.turn(i,a);kt=3,kl=performance.now()};function D5(e,t){if(Ie.flying)return;let i=null,a=30;for(let s of aa){if(s.id===ft)continue;let o=Ie.spot(s.id);if(!o)continue;let c=Math.hypot(o.x-e,o.y-t)-o.r;c<a&&(a=c,i=s.id)}let r=null,n=24;for(let s of Ie.extras()){let o=Ie.where(s);if(!o||Ie.hidden(o))continue;let c=Ie.screen(o);if(!c)continue;let h=Math.hypot(c.x-e,c.y-t);h<n&&(n=h,r=s)}if(i&&a<=n){Mi(i);return}if(r){uh(r);return}Or()}ya.onpointerup=ya.onpointercancel=e=>{let t=_a.size===1;_a.delete(e.pointerId),vn=0,!(e.type!=="pointerup"||!t||Ds>10||!Ie||Ii)&&D5(e.clientX,e.clientY)};ya.onwheel=e=>{e.preventDefault(),Ie?.zoom(1+Math.max(-60,Math.min(60,e.deltaY))*.003),kt=3,kl=performance.now()};var gn=null;ee("head").onpointerdown=e=>{gn=e.clientX};ee("head").onpointerup=e=>{gn!==null&&Math.abs(e.clientX-gn)>50&&xn(e.clientX<gn?1:-1),gn=null};var jc="",qc=[0,1].map(()=>{let e=Bt("i",{className:"dot",hidden:!0});return ee("labels").append(e),e});function Ha(e=!0){if(!Ie)return;let t=ee("panel").getBoundingClientRect(),i=innerWidth>=820,a=i?{left:t.width,bottom:0}:{left:0,bottom:t.height},r=[innerWidth,innerHeight,a.left,Math.round(a.bottom),Rr].join();!e&&r===jc||(jc=r,Ie.size(innerWidth,innerHeight,a,Rr),kt=3)}addEventListener("resize",()=>Ha());function U5(){let e=[],t=ee("panel").getBoundingClientRect(),i=innerWidth>=820,a=Us[ft],r=Ga[ft],n=d=>Ie.flying?d.id===ft:ft==="map"?d.r>2e4&&d.id!=="sun"||d.id==="pluto":a?d.zone===ft&&!d.of:d.of===ft||d.id===r.of||r.of&&d.of===r.of,s=(d,m,_)=>d>0&&d<innerWidth-_&&m>40&&(i?d>t.right:m<t.top-96)&&!e.some(S=>d<S[0]+S[2]&&S[0]<d+_&&Math.abs(S[1]-m)<21),o=(d,m,_)=>{let S=m.y-22,v=m.x+m.r;return!s(v,S,_)&&(v=m.x-m.r-_,!s(v,S,_))?!1:(e.push([v,S,_]),d.style.transform=`translate(${v.toFixed(1)}px,${S.toFixed(1)}px)`,!0)},c=0,h=Ie.flying?[]:Ie.extras(),u=d=>{if(c>=Ir.length||!d.tag&&d!==Ie.picked)return;let m=Ie.where(d);if(!m||Ie.hidden(m))return;let _=Ie.screen(m,3);if(!_)return;let S=Ir[c];o(S,_,20+d.name.length*7)&&(S.x!==d&&(S.x=d,S.textContent=d.name),S.hidden=!1,c++)};for(let d of h)d.go&&u(d);for(let d of aa){let m=ah[d.id],_=n(d)&&(d.id!==ft||Ie.flying)?Ie.spot(d.id):null,S=!!_&&_.r<90&&o(m,_,20+(d.short||d.name).length*8);m.hidden===S&&(m.hidden=!S)}for(let d of h)d.go||u(d);let p=0;for(let d of h)if(d.rover){let m=Ie.where(d),_=Ie.hidden(m)?null:Ie.screen(m),S=qc[p++];S.hidden=!_,_&&(S.style.transform=`translate(${_.x.toFixed(1)}px,${_.y.toFixed(1)}px)`)}for(;p<2;p++)qc[p].hidden=!0;for(;c<Ir.length;c++)Ir[c].hidden||(Ir[c].hidden=!0)}var va=0,mn=0,Nl=!1,Yc=0;function ph(e){if(requestAnimationFrame(ph),!Ie||document.hidden||document.querySelector("dialog[open]")){va=0;return}let t=Ii||Aa||Ie.flying||kt>0||e-kl<400;if(!t&&(Nl=!Nl,Nl||Ns.matches)){va=0;return}if(t&&va){let i=e-va;Ii?.d.push(i),mn=i>30?mn+1:Math.max(0,mn-.25),mn>24&&Rr>1&&(Rr=Math.max(1,Rr-.5),mn=0,Ha())}Aa&&!Ie.flying&&va?(yi+=Math.min(100,e-va)/1e3*(ch[ft]??1)*Qc,yi>=Dl&&(yi=Dl,jl()),Ie.setTime(yi),e-Yc>250&&(Yc=e,Tn(),Ga[ft]&&(ee("far").textContent=hh(Ga[ft],Ie.items[ft])))):yi===null&&!Ie.flying&&Ie.setTime(Date.now()),va=t?e:0,kt>0&&kt--,Ie.picked&&e-Bl>1e3&&(Bl=e,ee("ck").textContent=dh(Ie.picked)[1]),Ie.render(e,!Ns.matches),U5()}var Kc=e=>new Promise(t=>setTimeout(t,e)),Ll=["belt","earth","saturn","galaxy","orion","map"],zl=null;async function fh(){if(!Ie||Ii)return;En(null),ee("status").textContent="Getting the test ready\u2026",Ll.forEach(c=>Ie.closer(c)),await Ie.ready();for(let c of Ll)Ie.go(c,{jump:!0}),Ie.render(performance.now());Ie.go("map",{jump:!0}),Ie.render(performance.now()),await Kc(400),Ii={d:[],stopped:!1},ee("panel").inert=!0,va=0;let e=()=>{document.hidden&&(Ii.stopped=!0)};document.addEventListener("visibilitychange",e);for(let c of Ll){if(Ii.stopped)break;ee("status").textContent="Speed test: "+(c==="map"?"back to the map":Nr[c]),await Kc(Ie.go(c)+500)}document.removeEventListener("visibilitychange",e);let{d:t,stopped:i}=Ii;if(Ii=null,ee("panel").inert=!1,ee("status").textContent="",ft="map",Ur(),Ha(),i||t.length<60){Ie.go("map",{jump:!0}),$c("The test stopped early","Keep this page in front until it finishes, about half a minute.","");return}let a=[...t].sort((c,h)=>c-h),r=1e3*t.length/t.reduce((c,h)=>c+h,0),n=1e3/a[Math.floor(a.length*.95)],s=Ie.renderer.getContext().getExtension("WEBGL_debug_renderer_info"),o={version:7,at:new Date().toISOString(),fps:+r.toFixed(1),low:+n.toFixed(1),frames:t.length,over50ms:t.filter(c=>c>50).length,satellites:Ie.satsOn,layers:[Ie.belt&&"belts",Ie.starry&&"stars","calm"].filter(Boolean).join(),ratio:Rr,w:innerWidth,h:innerHeight,ua:navigator.userAgent.slice(0,200),gpu:s?String(Ie.renderer.getContext().getParameter(s.UNMASKED_RENDERER_WEBGL)).slice(0,120):""};if($c(Math.round(r)+" frames a second",`The target is 30. In the slowest moments it dropped to about ${Math.round(n)}.`,"Nothing is saved or sent."),!!0)try{if(!zl)throw 0;await zl.doc("runs/"+Date.now()).set(o),ee("rs").textContent="The result is saved with this page, with your browser, screen size and graphics chip."}catch{ee("rs").textContent="The result couldn't be saved. Please send the number in the chat.",ee("words").textContent=`Speed test: ${o.fps} average, ${o.low} at its slowest.`}}function $c(e,t,i){ee("rh").textContent=e,ee("rt").textContent=t,ee("rs").textContent=i,ee("note").textContent="",ee("result").showModal()}Dr("test",fh);ee("again").onclick=()=>{ee("result").close(),fh()};ee("rclose").onclick=()=>ee("result").close();ee("result").onclose=()=>{kt=3};var mh=e=>window.claude?.use?window.claude.use(e).catch(()=>null):Promise.resolve(null);mh("db").then(e=>{zl=e});mh("room").then(async e=>{let t=await e?.canSendToClaudeSession?.().catch(()=>"off");ee("send").hidden=t!=="available";let i="userActivation"in MessageEvent.prototype?"send":"stage";ee("send").onclick=()=>{ee("note").textContent="",e.sendToClaudeSession({choice:ee("words").textContent},{deliver:i}).then(()=>{ee("note").textContent="Check the channel."}).catch(()=>{ee("note").textContent="This may not have reached Claude."})}});ee("test").hidden=!/[?&]test\b/.test(location.search),ee("send").hidden=ee("wordsp").hidden=!0,ee("share").hidden=!1,Dr("share",async()=>{let e=th(ft);try{navigator.share?await navigator.share({title:document.title,url:e}):(await navigator.clipboard.writeText(e),Zc("Link copied"))}catch(t){t?.name!=="AbortError"&&Zc(e)}});function Zc(e){ee("status").textContent=e,setTimeout(()=>{ee("status").textContent===e&&(ee("status").textContent="")},4e3)}var gh=()=>{ee("madeon").textContent=new Date(pn).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};gh();try{Ie=Hc({canvas:ya,Astronomy:window.Astronomy,date:new Date,onChange:()=>{kt=3}});for(let e of aa){let t=ah[e.id]=Bt("button",{textContent:e.short||e.name,hidden:!0,tabIndex:-1});t.onclick=()=>Mi(e.id),ee("labels").append(t)}for(let e=0;e<4;e++){let t=Bt("button",{className:"x",hidden:!0,tabIndex:-1});t.onclick=()=>t.x&&uh(t.x),Ir.push(t),ee("labels").append(t)}ft=ih(),Ur(),Ha(),Ie.go(ft,{jump:!0}),requestAnimationFrame(ph),ee("status").textContent="",document.fonts?.ready.then(()=>Ha()),fetch(Lr+"data/sats.json").then(e=>e.ok?e.json():null).then(e=>{Bc(e)&&(gh(),kt=3)}).catch(()=>{}),Ie.ready().then(()=>{(!Ie.belt||!Ie.starry)&&(ee("status").textContent="The belts or stars didn't load. Reload the page to try again.")}),ya.addEventListener("webglcontextlost",e=>{e.preventDefault(),ee("status").textContent="The 3D view stopped. Reload the page, or open All photos."})}catch(e){console.error(e),Ie=null,ee("status").textContent="",ee("move").hidden=ee("start").hidden=ee("menub").hidden=!0,Wl("The 3D map can't run in this browser, so here is every photo instead.")}
