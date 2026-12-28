var Abertura=(()=>{var Ql=Object.defineProperty;var y0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var M0=Object.prototype.hasOwnProperty;var Vu=(r,t)=>{for(var n in t)Ql(r,n,{get:t[n],enumerable:!0})},S0=(r,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _0(t))!M0.call(r,s)&&s!==n&&Ql(r,s,{get:()=>t[s],enumerable:!(i=y0(t,s))||i.enumerable});return r};var b0=r=>S0(Ql({},"__esModule",{value:!0}),r);var zg={};Vu(zg,{start:()=>Og});var bf=0,Gh=1,wf=2;var kh=1,Nc=2,Zi=3,hr=0,hn=1,yt=2,mr=0,ts=1,gr=2,Vh=3,Hh=4,Tf=5,Ur=100,Ef=101,Af=102,Cf=103,Rf=104,Pf=200,If=201,Df=202,Lf=203,nc=204,ic=205,Uf=206,Nf=207,Bf=208,Ff=209,Of=210,zf=211,Gf=212,kf=213,Vf=214,Bc=0,Fc=1,Oc=2,ns=3,zc=4,Gc=5,kc=6,Vc=7,Wh=0,Hf=1,Wf=2,xr=0,Xf=1,qf=2,Yf=3,Hc=4,Zf=5,$f=6,Jf=7;var Xh=300,as=301,cs=302,Wc=303,Xc=304,sa=306,Nr=1e3,Lr=1001,rc=1002,Rn=1003,Kf=1004;var oa=1005;var Ui=1006,qc=1007;var Vr=1008;var Fi=1009,qh=1010,Yh=1011,to=1012,Yc=1013,Hr=1014,Oi=1015,no=1016,Zc=1017,$c=1018,io=1020,Zh=35902,$h=35899,Jh=1021,Kh=1022,yi=1023,Ws=1026,ro=1027,Jc=1028,Kc=1029,jh=1030,jc=1031;var Qc=1033,aa=33776,ca=33777,la=33778,ha=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,ol=37496,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,yl=37819,_l=37820,Ml=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,El=36284,Al=36285,Cl=36286;var Io=2300,sc=2301,ec=2302,Rh=2400,Ph=2401,Ih=2402;var jf=3200,Qf=3201;var Qh=0,ed=1,_i="",Mn="srgb",is="srgb-linear",Do="linear",Dt="srgb";var es=7680;var Dh=519,td=512,nd=513,id=514,eu=515,rd=516,sd=517,od=518,ad=519,oc=35044,tu=35048;var nu="300 es",Li=2e3,Lo=2001;var ur=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(n);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eh=Math.PI/180,ac=180/Math.PI;function cr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[r&255]+En[r>>8&255]+En[r>>16&255]+En[r>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[n&63|128]+En[n>>8&255]+"-"+En[n>>16&255]+En[n>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function vt(r,t,n){return Math.max(t,Math.min(n,r))}function w0(r,t){return(r%t+t)%t}function th(r,t,n){return(1-n)*r+n*t}function Hi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ut(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var _e=class r{constructor(t=0,n=0){r.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=vt(this.x,t.x,n.x),this.y=vt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=vt(this.x,t,n),this.y=vt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*s+t.x,this.y=o*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,o,a,c){let l=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=o[a+0],p=o[a+1],x=o[a+2],v=o[a+3];if(c===0){t[n+0]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u;return}if(c===1){t[n+0]=d,t[n+1]=p,t[n+2]=x,t[n+3]=v;return}if(u!==v||l!==d||h!==p||f!==x){let g=1-c,m=l*d+h*p+f*x+u*v,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let A=Math.sqrt(S),R=Math.atan2(A,m*M);g=Math.sin(g*R)/A,c=Math.sin(c*R)/A}let _=c*M;if(l=l*g+d*_,h=h*g+p*_,f=f*g+x*_,u=u*g+v*_,g===1-c){let A=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=A,h*=A,f*=A,u*=A}}t[n]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,o,a){let c=i[s],l=i[s+1],h=i[s+2],f=i[s+3],u=o[a],d=o[a+1],p=o[a+2],x=o[a+3];return t[n]=c*x+f*u+l*p-h*d,t[n+1]=l*x+f*d+h*u-c*p,t[n+2]=h*x+f*p+c*d-l*u,t[n+3]=f*x-c*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,o=t._z,a=t._order,c=Math.cos,l=Math.sin,h=c(i/2),f=c(s/2),u=c(o/2),d=l(i/2),p=l(s/2),x=l(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"YXZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"ZXY":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"ZYX":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"YZX":this._x=d*f*u+h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u-d*p*x;break;case"XZY":this._x=d*f*u-h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],o=n[8],a=n[1],c=n[5],l=n[9],h=n[2],f=n[6],u=n[10],d=i+c+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(o-h)*p,this._z=(a-s)*p}else if(i>c&&i>u){let p=2*Math.sqrt(1+i-c-u);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(o+h)/p}else if(c>u){let p=2*Math.sqrt(1+c-i-u);this._w=(o-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-c);this._w=(a-s)/p,this._x=(o+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,o=t._z,a=t._w,c=n._x,l=n._y,h=n._z,f=n._w;return this._x=i*f+a*c+s*h-o*l,this._y=s*f+a*l+o*c-i*h,this._z=o*f+a*h+i*l-s*c,this._w=a*f-i*c-s*l-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+s*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=s,this._z=o,this;let l=1-c*c;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,c),u=Math.sin((1-n)*f)/h,d=Math.sin(n*f)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class r{constructor(t=0,n=0,i=0){r.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Hu.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*s,this.y=o[1]*n+o[4]*i+o[7]*s,this.z=o[2]*n+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*s+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*s+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*s+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,o=t.x,a=t.y,c=t.z,l=t.w,h=2*(a*s-c*i),f=2*(c*n-o*s),u=2*(o*i-a*n);return this.x=n+l*h+a*u-c*f,this.y=i+l*f+c*h-o*u,this.z=s+l*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s,this.y=o[1]*n+o[5]*i+o[9]*s,this.z=o[2]*n+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=vt(this.x,t.x,n.x),this.y=vt(this.y,t.y,n.y),this.z=vt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=vt(this.x,t,n),this.y=vt(this.y,t,n),this.z=vt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,o=t.z,a=n.x,c=n.y,l=n.z;return this.x=s*l-o*c,this.y=o*a-i*l,this.z=i*c-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new V,Hu=new en,xt=class r{constructor(t,n,i,s,o,a,c,l,h){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,a,c,l,h)}set(t,n,i,s,o,a,c,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=c,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],p=i[5],x=i[8],v=s[0],g=s[3],m=s[6],M=s[1],S=s[4],_=s[7],A=s[2],R=s[5],I=s[8];return o[0]=a*v+c*M+l*A,o[3]=a*g+c*S+l*R,o[6]=a*m+c*_+l*I,o[1]=h*v+f*M+u*A,o[4]=h*g+f*S+u*R,o[7]=h*m+f*_+u*I,o[2]=d*v+p*M+x*A,o[5]=d*g+p*S+x*R,o[8]=d*m+p*_+x*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8];return n*a*f-n*c*h-i*o*f+i*c*l+s*o*h-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=f*a-c*h,d=c*l-f*o,p=h*o-a*l,x=n*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*h-f*i)*v,t[2]=(c*i-s*a)*v,t[3]=d*v,t[4]=(f*n-s*l)*v,t[5]=(s*o-c*n)*v,t[6]=p*v,t[7]=(i*l-h*n)*v,t[8]=(a*n-i*o)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,o,a,c){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*a+h*c)+a+t,-s*h,s*l,-s*(-h*a+l*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(ih.makeScale(t,n)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,n){return this.premultiply(ih.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ih=new xt;function iu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Xs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cd(){let r=Xs("canvas");return r.style.display="block",r}var Wu={};function qs(r){r in Wu||(Wu[r]=!0,console.warn(r))}function ld(r,t,n){return new Promise(function(i,s){function o(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var Xu=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let r={enabled:!0,workingColorSpace:is,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Dt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[is]:{primaries:t,whitePoint:i,transfer:Do,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:i,transfer:Dt,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),r}var Tt=T0();function lr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ts,cc=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Xs("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=lr(o[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(lr(n[i]/255)*255):n[i]=lr(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?o.push(rh(s[a].image)):o.push(rh(s[a]))}else o=rh(s);i.url=o}return n||(t.images[this.uuid]=i),i}};function rh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?cc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A0=0,sh=new V,Sn=class r extends ur{constructor(t=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=Lr,s=Lr,o=Ui,a=Vr,c=yi,l=Fi,h=r.DEFAULT_ANISOTROPY,f=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=cr(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Lr:t.x=t.x<0?0:1;break;case rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Lr:t.y=t.y<0?0:1;break;case rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Xh;Sn.DEFAULT_ANISOTROPY=1;var Ot=class r{constructor(t=0,n=0,i=0,s=1){r.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,o,l=t.elements,h=l[0],f=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(h+1)/2,_=(p+1)/2,A=(m+1)/2,R=(f+d)/4,I=(u+v)/4,T=(x+g)/4;return S>_&&S>A?S<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(S),s=R/i,o=I/i):_>A?_<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),i=R/s,o=T/s):A<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),i=I/o,s=T/o),this.set(i,s,o,n),this}let M=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-v)/M,this.z=(d-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=vt(this.x,t.x,n.x),this.y=vt(this.y,t.y,n.y),this.z=vt(this.z,t.z,n.z),this.w=vt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=vt(this.x,t,n),this.y=vt(this.y,t,n),this.z=vt(this.z,t,n),this.w=vt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends ur{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ot(0,0,t,n),this.scissorTest=!1,this.viewport=new Ot(0,0,t,n);let s={width:t,height:n,depth:i.depth},o=new Sn(s);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends lc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Uo=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Sn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Pi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Pi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Pi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Pi):Pi.fromBufferAttribute(o,a),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Ea.subVectors(this.max,vo),Es.subVectors(t.a,vo),As.subVectors(t.b,vo),Cs.subVectors(t.c,vo),Ar.subVectors(As,Es),Cr.subVectors(Cs,As),Jr.subVectors(Es,Cs);let n=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-Jr.z,Jr.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,Jr.z,0,-Jr.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-Jr.y,Jr.x,0];return!oh(n,Es,As,Cs,Ea)||(n=[1,0,0,0,1,0,0,0,1],!oh(n,Es,As,Cs,Ea))?!1:(Aa.crossVectors(Ar,Cr),n=[Aa.x,Aa.y,Aa.z],oh(n,Es,As,Cs,Ea))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},nr=[new V,new V,new V,new V,new V,new V,new V,new V],Pi=new V,Ta=new xi,Es=new V,As=new V,Cs=new V,Ar=new V,Cr=new V,Jr=new V,vo=new V,Ea=new V,Aa=new V,Kr=new V;function oh(r,t,n,i,s){for(let o=0,a=r.length-3;o<=a;o+=3){Kr.fromArray(r,o);let c=s.x*Math.abs(Kr.x)+s.y*Math.abs(Kr.y)+s.z*Math.abs(Kr.z),l=t.dot(Kr),h=n.dot(Kr),f=i.dot(Kr);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>c)return!1}return!0}var C0=new xi,yo=new V,ah=new V,Xi=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):C0.setFromPoints(t).getCenter(i);let s=0;for(let o=0,a=t.length;o<a;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let n=yo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(ah)),this.expandByPoint(yo.copy(t.center).sub(ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ir=new V,ch=new V,Ca=new V,Rr=new V,lh=new V,Ra=new V,hh=new V,Zs=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ir)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=ir.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ir.copy(this.origin).addScaledVector(this.direction,n),ir.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){ch.copy(t).add(n).multiplyScalar(.5),Ca.copy(n).sub(t).normalize(),Rr.copy(this.origin).sub(ch);let o=t.distanceTo(n)*.5,a=-this.direction.dot(Ca),c=Rr.dot(this.direction),l=-Rr.dot(Ca),h=Rr.lengthSq(),f=Math.abs(1-a*a),u,d,p,x;if(f>0)if(u=a*l-c,d=a*c-l,x=o*f,u>=0)if(d>=-x)if(d<=x){let v=1/f;u*=v,d*=v,p=u*(u+a*d+2*c)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d<=-x?(u=Math.max(0,-(-a*o+c)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h):d<=x?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+h):(u=Math.max(0,-(a*o+c)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ch).addScaledVector(Ca,d),p}intersectSphere(t,n){ir.subVectors(t.center,this.origin);let i=ir.dot(this.direction),s=ir.dot(ir)-i*i,o=t.radius*t.radius;if(s>o)return null;let a=Math.sqrt(o-s),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,o,a,c,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||o>s||((o>i||isNaN(i))&&(i=o),(a<s||isNaN(s))&&(s=a),u>=0?(c=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||c>s)||((c>i||i!==i)&&(i=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,ir)!==null}intersectTriangle(t,n,i,s,o){lh.subVectors(n,t),Ra.subVectors(i,t),hh.crossVectors(lh,Ra);let a=this.direction.dot(hh),c;if(a>0){if(s)return null;c=1}else if(a<0)c=-1,a=-a;else return null;Rr.subVectors(this.origin,t);let l=c*this.direction.dot(Ra.crossVectors(Rr,Ra));if(l<0)return null;let h=c*this.direction.dot(lh.cross(Rr));if(h<0||l+h>a)return null;let f=-c*Rr.dot(hh);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class r{constructor(t,n,i,s,o,a,c,l,h,f,u,d,p,x,v,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,a,c,l,h,f,u,d,p,x,v,g)}set(t,n,i,s,o,a,c,l,h,f,u,d,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=o,m[5]=a,m[9]=c,m[13]=l,m[2]=h,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),o=1/Rs.setFromMatrixColumn(t,1).length(),a=1/Rs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=-l*u,n[8]=h,n[1]=p+x*h,n[5]=d-v*h,n[9]=-c*l,n[2]=v-d*h,n[6]=x+p*h,n[10]=a*l}else if(t.order==="YXZ"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d+v*c,n[4]=x*c-p,n[8]=a*h,n[1]=a*u,n[5]=a*f,n[9]=-c,n[2]=p*c-x,n[6]=v+d*c,n[10]=a*l}else if(t.order==="ZXY"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d-v*c,n[4]=-a*u,n[8]=x+p*c,n[1]=p+x*c,n[5]=a*f,n[9]=v-d*c,n[2]=-a*h,n[6]=c,n[10]=a*l}else if(t.order==="ZYX"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=x*h-p,n[8]=d*h+v,n[1]=l*u,n[5]=v*h+d,n[9]=p*h-x,n[2]=-h,n[6]=c*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=v-d*u,n[8]=x*u+p,n[1]=u,n[5]=a*f,n[9]=-c*f,n[2]=-h*f,n[6]=p*u+x,n[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=-u,n[8]=h*f,n[1]=d*u+v,n[5]=a*f,n[9]=p*u-x,n[2]=x*u-p,n[6]=c*f,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,P0)}lookAt(t,n,i){let s=this.elements;return jn.subVectors(t,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Pr.crossVectors(i,jn),Pr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Pr.crossVectors(i,jn)),Pr.normalize(),Pa.crossVectors(jn,Pr),s[0]=Pr.x,s[4]=Pa.x,s[8]=jn.x,s[1]=Pr.y,s[5]=Pa.y,s[9]=jn.y,s[2]=Pr.z,s[6]=Pa.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,a=i[0],c=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],M=i[3],S=i[7],_=i[11],A=i[15],R=s[0],I=s[4],T=s[8],b=s[12],y=s[1],E=s[5],F=s[9],O=s[13],k=s[2],G=s[6],J=s[10],le=s[14],ne=s[3],ye=s[7],$=s[11],q=s[15];return o[0]=a*R+c*y+l*k+h*ne,o[4]=a*I+c*E+l*G+h*ye,o[8]=a*T+c*F+l*J+h*$,o[12]=a*b+c*O+l*le+h*q,o[1]=f*R+u*y+d*k+p*ne,o[5]=f*I+u*E+d*G+p*ye,o[9]=f*T+u*F+d*J+p*$,o[13]=f*b+u*O+d*le+p*q,o[2]=x*R+v*y+g*k+m*ne,o[6]=x*I+v*E+g*G+m*ye,o[10]=x*T+v*F+g*J+m*$,o[14]=x*b+v*O+g*le+m*q,o[3]=M*R+S*y+_*k+A*ne,o[7]=M*I+S*E+_*G+A*ye,o[11]=M*T+S*F+_*J+A*$,o[15]=M*b+S*O+_*le+A*q,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],o=t[12],a=t[1],c=t[5],l=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15];return x*(+o*l*u-s*h*u-o*c*d+i*h*d+s*c*p-i*l*p)+v*(+n*l*p-n*h*d+o*a*d-s*a*p+s*h*f-o*l*f)+g*(+n*h*u-n*c*p-o*a*u+i*a*p+o*c*f-i*h*f)+m*(-s*c*f-n*l*u+n*c*d+s*a*u-i*a*d+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],M=u*g*h-v*d*h+v*l*p-c*g*p-u*l*m+c*d*m,S=x*d*h-f*g*h-x*l*p+a*g*p+f*l*m-a*d*m,_=f*v*h-x*u*h+x*c*p-a*v*p-f*c*m+a*u*m,A=x*u*l-f*v*l-x*c*d+a*v*d+f*c*g-a*u*g,R=n*M+i*S+s*_+o*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=M*I,t[1]=(v*d*o-u*g*o-v*s*p+i*g*p+u*s*m-i*d*m)*I,t[2]=(c*g*o-v*l*o+v*s*h-i*g*h-c*s*m+i*l*m)*I,t[3]=(u*l*o-c*d*o-u*s*h+i*d*h+c*s*p-i*l*p)*I,t[4]=S*I,t[5]=(f*g*o-x*d*o+x*s*p-n*g*p-f*s*m+n*d*m)*I,t[6]=(x*l*o-a*g*o-x*s*h+n*g*h+a*s*m-n*l*m)*I,t[7]=(a*d*o-f*l*o+f*s*h-n*d*h-a*s*p+n*l*p)*I,t[8]=_*I,t[9]=(x*u*o-f*v*o-x*i*p+n*v*p+f*i*m-n*u*m)*I,t[10]=(a*v*o-x*c*o+x*i*h-n*v*h-a*i*m+n*c*m)*I,t[11]=(f*c*o-a*u*o-f*i*h+n*u*h+a*i*p-n*c*p)*I,t[12]=A*I,t[13]=(f*v*s-x*u*s+x*i*d-n*v*d-f*i*g+n*u*g)*I,t[14]=(x*c*s-a*v*s-x*i*l+n*v*l+a*i*g-n*c*g)*I,t[15]=(a*u*s-f*c*s+f*i*l-n*u*l-a*i*d+n*c*d)*I,this}scale(t){let n=this.elements,i=t.x,s=t.y,o=t.z;return n[0]*=i,n[4]*=s,n[8]*=o,n[1]*=i,n[5]*=s,n[9]*=o,n[2]*=i,n[6]*=s,n[10]*=o,n[3]*=i,n[7]*=s,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),o=1-i,a=t.x,c=t.y,l=t.z,h=o*a,f=o*c;return this.set(h*a+i,h*c-s*l,h*l+s*c,0,h*c+s*l,f*c+i,f*l-s*a,0,h*l-s*c,f*l+s*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,o,a){return this.set(1,i,o,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,o=n._x,a=n._y,c=n._z,l=n._w,h=o+o,f=a+a,u=c+c,d=o*h,p=o*f,x=o*u,v=a*f,g=a*u,m=c*u,M=l*h,S=l*f,_=l*u,A=i.x,R=i.y,I=i.z;return s[0]=(1-(v+m))*A,s[1]=(p+_)*A,s[2]=(x-S)*A,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(d+m))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(x+S)*I,s[9]=(g-M)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,o=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),c=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let h=1/o,f=1/a,u=1/c;return Ii.elements[0]*=h,Ii.elements[1]*=h,Ii.elements[2]*=h,Ii.elements[4]*=f,Ii.elements[5]*=f,Ii.elements[6]*=f,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,n.setFromRotationMatrix(Ii),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,s,o,a,c=Li,l=!1){let h=this.elements,f=2*o/(n-t),u=2*o/(i-s),d=(n+t)/(n-t),p=(i+s)/(i-s),x,v;if(l)x=o/(a-o),v=a*o/(a-o);else if(c===Li)x=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(c===Lo)x=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,s,o,a,c=Li,l=!1){let h=this.elements,f=2/(n-t),u=2/(i-s),d=-(n+t)/(n-t),p=-(i+s)/(i-s),x,v;if(l)x=1/(a-o),v=a/(a-o);else if(c===Li)x=-2/(a-o),v=-(a+o)/(a-o);else if(c===Lo)x=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Rs=new V,Ii=new ht,R0=new V(0,0,0),P0=new V(1,1,1),Pr=new V,Pa=new V,jn=new V,Yu=new ht,Zu=new en,Nn=class r{constructor(t=0,n=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,o=s[0],a=s[4],c=s[8],l=s[1],h=s[5],f=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,$u=new V,Ps=new en,rr=new ht,Ia=new V,_o=new V,D0=new V,L0=new en,Ju=new V(1,0,0),Ku=new V(0,1,0),ju=new V(0,0,1),Qu={type:"added"},U0={type:"removed"},Is={type:"childadded",child:null},uh={type:"childremoved",child:null},Bt=class r extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new V,n=new Nn,i=new en,s=new V(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new xt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ps.setFromAxisAngle(t,n),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,n){return Ps.setFromAxisAngle(t,n),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,n){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ia.copy(t):Ia.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(_o,Ia,this.up):rr.lookAt(Ia,_o,this.up),this.quaternion.setFromRotationMatrix(rr),s&&(rr.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(rr),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(U0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(o(t.materials,this.material[l]));s.material=c}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(o(t.animations,l))}}if(n){let c=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(c){let l=[];for(let h in c){let f=c[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new V(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=new V,sr=new V,fh=new V,or=new V,Ds=new V,Ls=new V,ef=new V,dh=new V,ph=new V,mh=new V,gh=new Ot,xh=new Ot,vh=new Ot,ar=class r{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Di.subVectors(t,n),s.cross(Di);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,n,i,s,o){Di.subVectors(s,n),sr.subVectors(i,n),fh.subVectors(t,n);let a=Di.dot(Di),c=Di.dot(sr),l=Di.dot(fh),h=sr.dot(sr),f=sr.dot(fh),u=a*h-c*c;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*l-c*f)*d,x=(a*f-c*l)*d;return o.set(1-p-x,x,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,n,i,s,o,a,c,l){return this.getBarycoord(t,n,i,s,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,or.x),l.addScaledVector(a,or.y),l.addScaledVector(c,or.z),l)}static getInterpolatedAttribute(t,n,i,s,o,a){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(t,n),xh.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gh,o.x),a.addScaledVector(xh,o.y),a.addScaledVector(vh,o.z),a}static isFrontFacing(t,n,i,s){return Di.subVectors(i,n),sr.subVectors(t,n),Di.cross(sr).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),Di.cross(sr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return r.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,o){return r.getInterpolation(t,this.a,this.b,this.c,n,i,s,o)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,o=this.c,a,c;Ds.subVectors(s,i),Ls.subVectors(o,i),dh.subVectors(t,i);let l=Ds.dot(dh),h=Ls.dot(dh);if(l<=0&&h<=0)return n.copy(i);ph.subVectors(t,s);let f=Ds.dot(ph),u=Ls.dot(ph);if(f>=0&&u<=f)return n.copy(s);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Ds,a);mh.subVectors(t,o);let p=Ds.dot(mh),x=Ls.dot(mh);if(x>=0&&p<=x)return n.copy(o);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return c=h/(h-x),n.copy(i).addScaledVector(Ls,c);let g=f*x-p*u;if(g<=0&&u-f>=0&&p-x>=0)return ef.subVectors(o,s),c=(u-f)/(u-f+(p-x)),n.copy(s).addScaledVector(ef,c);let m=1/(g+v+d);return a=v*m,c=d*m,n.copy(i).addScaledVector(Ds,a).addScaledVector(Ls,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ir={h:0,s:0,l:0},Da={h:0,s:0,l:0};function yh(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}var ze=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Tt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Tt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Tt.workingColorSpace){if(t=w0(t,1),n=vt(n,0,1),i=vt(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=yh(a,o,t+1/3),this.g=yh(a,o,t),this.b=yh(a,o,t-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(t,n=Mn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Mn){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return Tt.workingToColorSpace(An.copy(this),t),Math.round(vt(An.r*255,0,255))*65536+Math.round(vt(An.g*255,0,255))*256+Math.round(vt(An.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Tt.workingColorSpace){Tt.workingToColorSpace(An.copy(this),n);let i=An.r,s=An.g,o=An.b,a=Math.max(i,s,o),c=Math.min(i,s,o),l,h,f=(c+a)/2;if(c===a)l=0,h=0;else{let u=a-c;switch(h=f<=.5?u/(a+c):u/(2-a-c),a){case i:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-i)/u+2;break;case o:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,n=Tt.workingColorSpace){return Tt.workingToColorSpace(An.copy(this),n),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Mn){Tt.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,s=An.b;return t!==Mn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ir),this.setHSL(Ir.h+t,Ir.s+n,Ir.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ir),t.getHSL(Da);let i=th(Ir.h,Da.h,n),s=th(Ir.s,Da.s,n),o=th(Ir.l,Da.l,n);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*s,this.g=o[1]*n+o[4]*i+o[7]*s,this.b=o[2]*n+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ze;ze.NAMES=hd;var N0=0,Ni=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ts,this.side=hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==hr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==Ur&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}if(n){let o=s(t.textures),a=s(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new V,La=new _e,B0=0,Nt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=oc,this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)La.fromBufferAttribute(this,n),La.applyMatrix3(t),this.setXY(n,La.x,La.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.applyMatrix3(t),this.setXYZ(n,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.applyMatrix4(t),this.setXYZ(n,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.applyNormalMatrix(t),this.setXYZ(n,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)sn.fromBufferAttribute(this,n),sn.transformDirection(t),this.setXYZ(n,sn.x,sn.y,sn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ut(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Hi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Hi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Hi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Hi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,o){return t*=this.itemSize,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array),o=Ut(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var Bo=class extends Nt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Fo=class extends Nt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var We=class extends Nt{constructor(t,n,i){super(new Float32Array(t),n,i)}},F0=0,mi=new ht,_h=new Bt,Us=new V,Qn=new xi,Mo=new xi,pn=new V,dt=class r extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?Fo:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new xt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,n,i){return mi.makeTranslation(t,n,i),this.applyMatrix4(mi),this}scale(t,n,i){return mi.makeScale(t,n,i),this.applyMatrix4(mi),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let o=t[s];n.setXYZ(s,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let o=n[i];Qn.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];Mo.setFromBufferAttribute(c),this.morphTargetsRelative?(pn.addVectors(Qn.min,Mo.min),Qn.expandByPoint(pn),pn.addVectors(Qn.max,Mo.max),Qn.expandByPoint(pn)):(Qn.expandByPoint(Mo.min),Qn.expandByPoint(Mo.max))}Qn.getCenter(i);let s=0;for(let o=0,a=t.count;o<a;o++)pn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(pn));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],l=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)pn.fromBufferAttribute(c,h),l&&(Us.fromBufferAttribute(t,h),pn.add(Us)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let T=0;T<i.count;T++)c[T]=new V,l[T]=new V;let h=new V,f=new V,u=new V,d=new _e,p=new _e,x=new _e,v=new V,g=new V;function m(T,b,y){h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(o,T),p.fromBufferAttribute(o,b),x.fromBufferAttribute(o,y),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(E),c[T].add(v),c[b].add(v),c[y].add(v),l[T].add(g),l[b].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,b=M.length;T<b;++T){let y=M[T],E=y.start,F=y.count;for(let O=E,k=E+F;O<k;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new V,_=new V,A=new V,R=new V;function I(T){A.fromBufferAttribute(s,T),R.copy(A);let b=c[T];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(R,b);let E=_.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,E)}for(let T=0,b=M.length;T<b;++T){let y=M[T],E=y.start,F=y.count;for(let O=E,k=E+F;O<k;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new V,o=new V,a=new V,c=new V,l=new V,h=new V,f=new V,u=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),c.add(f),l.add(f),h.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,o),u.subVectors(s,o),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)pn.fromBufferAttribute(t,n),pn.normalize(),t.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function t(c,l){let h=c.array,f=c.itemSize,u=c.normalized,d=new h.constructor(l.length*f),p=0,x=0;for(let v=0,g=l.length;v<g;v++){c.isInterleavedBufferAttribute?p=l[v]*c.data.stride+c.offset:p=l[v]*f;for(let m=0;m<f;m++)d[x++]=h[p++]}return new Nt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new r,i=this.index.array,s=this.attributes;for(let c in s){let l=s[c],h=t(l,i);n.setAttribute(c,h)}let o=this.morphAttributes;for(let c in o){let l=[],h=o[c];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,i);l.push(p)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(n))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(n));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tf=new ht,jr=new Zs,Ua=new Xi,nf=new V,Na=new V,Ba=new V,Fa=new V,Mh=new V,Oa=new V,rf=new V,za=new V,Le=class extends Bt{constructor(t=new dt,n=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Oa.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let f=c[l],u=o[l];f!==0&&(Mh.fromBufferAttribute(u,t),a?Oa.addScaledVector(Mh,f):Oa.addScaledVector(Mh.sub(n),f))}n.add(Oa)}return n}raycast(t,n){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(o),jr.copy(t.ray).recast(t.near),!(Ua.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Ua,nf)===null||jr.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(tf.copy(o).invert(),jr.copy(t.ray).applyMatrix4(tf),!(i.boundingBox!==null&&jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,jr)))}_computeIntersections(t,n,i){let s,o=this.geometry,a=this.material,c=o.index,l=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let R=c.getX(_),I=c.getX(_+1),T=c.getX(_+2);s=Ga(this,m,t,i,h,f,u,R,I,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=c.getX(g),S=c.getX(g+1),_=c.getX(g+2);s=Ga(this,a,t,i,h,f,u,M,S,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let R=_,I=_+1,T=_+2;s=Ga(this,m,t,i,h,f,u,R,I,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=g,S=g+1,_=g+2;s=Ga(this,a,t,i,h,f,u,M,S,_),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function O0(r,t,n,i,s,o,a,c){let l;if(t.side===hn?l=i.intersectTriangle(a,o,s,!0,c):l=i.intersectTriangle(s,o,a,t.side===hr,c),l===null)return null;za.copy(c),za.applyMatrix4(r.matrixWorld);let h=n.ray.origin.distanceTo(za);return h<n.near||h>n.far?null:{distance:h,point:za.clone(),object:r}}function Ga(r,t,n,i,s,o,a,c,l,h){r.getVertexPosition(c,Na),r.getVertexPosition(l,Ba),r.getVertexPosition(h,Fa);let f=O0(r,t,n,i,Na,Ba,Fa,rf);if(f){let u=new V;ar.getBarycoord(rf,Na,Ba,Fa,u),s&&(f.uv=ar.getInterpolatedAttribute(s,c,l,h,u,new _e)),o&&(f.uv1=ar.getInterpolatedAttribute(o,c,l,h,u,new _e)),a&&(f.normal=ar.getInterpolatedAttribute(a,c,l,h,u,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:c,b:l,c:h,normal:new V,materialIndex:0};ar.getNormal(Na,Ba,Fa,d.normal),f.face=d,f.barycoord=u}return f}var ve=class r extends dt{constructor(t=1,n=1,i=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:o,depthSegments:a};let c=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let l=[],h=[],f=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,s,a,2),x("x","z","y",1,-1,t,i,-n,s,a,3),x("x","y","z",1,-1,t,n,i,s,o,4),x("x","y","z",-1,-1,t,n,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(u,2));function x(v,g,m,M,S,_,A,R,I,T,b){let y=_/I,E=A/T,F=_/2,O=A/2,k=R/2,G=I+1,J=T+1,le=0,ne=0,ye=new V;for(let $=0;$<J;$++){let q=$*E-O;for(let Z=0;Z<G;Z++){let ce=Z*y-F;ye[v]=ce*M,ye[g]=q*S,ye[m]=k,h.push(ye.x,ye.y,ye.z),ye[v]=0,ye[g]=0,ye[m]=R>0?1:-1,f.push(ye.x,ye.y,ye.z),u.push(Z/I),u.push(1-$/T),le+=1}}for(let $=0;$<T;$++)for(let q=0;q<I;q++){let Z=d+q+G*$,ce=d+q+G*($+1),Me=d+(q+1)+G*($+1),U=d+(q+1)+G*$;l.push(Z,ce,U),l.push(ce,Me,U),ne+=6}c.addGroup(p,ne,b),p+=ne,d+=le}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(r){let t={};for(let n in r){t[n]={};for(let i in r[n]){let s=r[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Pn(r){let t={};for(let n=0;n<r.length;n++){let i=ls(r[n]);for(let s in i)t[s]=i[s]}return t}function z0(r){let t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function ru(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tt.workingColorSpace}var ud={clone:ls,merge:Pn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Oo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dr=new V,sf=new _e,of=new _e,Cn=class extends Oo{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z)}getViewSize(t,n){return this.getViewBounds(t,sf,of),n.subVectors(of,sf)}setViewOffset(t,n,i,s,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(eh*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*s/l,n-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ns=-90,Bs=1,uc=class extends Bt{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Ns,Bs,t,n);s.layers=this.layers,this.add(s);let o=new Cn(Ns,Bs,t,n);o.layers=this.layers,this.add(o);let a=new Cn(Ns,Bs,t,n);a.layers=this.layers,this.add(a);let c=new Cn(Ns,Bs,t,n);c.layers=this.layers,this.add(c);let l=new Cn(Ns,Bs,t,n);l.layers=this.layers,this.add(l);let h=new Cn(Ns,Bs,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,o,a,c,l]=n;for(let h of n)this.remove(h);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,l,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,o),t.setRenderTarget(i,1,s),t.render(n,a),t.setRenderTarget(i,2,s),t.render(n,c),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},zo=class extends Sn{constructor(t=[],n=as,i,s,o,a,c,l,h,f){super(t,n,i,s,o,a,c,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fc=class extends gi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ve(5,5,5),o=new Jt({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:mr});o.uniforms.tEquirect.value=n;let a=new Le(s,o),c=n.minFilter;return n.minFilter===Vr&&(n.minFilter=Ui),new uc(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(o)}},pt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,o=null,a=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Bi=class r{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=n,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tn=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Go=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new V,Js=class r{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Un.fromBufferAttribute(this,n),Un.applyMatrix4(t),this.setXYZ(n,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Un.fromBufferAttribute(this,n),Un.applyNormalMatrix(t),this.setXYZ(n,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Un.fromBufferAttribute(this,n),Un.transformDirection(t),this.setXYZ(n,Un.x,Un.y,Un.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Hi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Hi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Hi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Hi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=Ut(n,this.array),i=Ut(i,this.array),s=Ut(s,this.array),o=Ut(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return new Nt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cn=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,So=new V,Os=new V,zs=new V,Gs=new _e,bo=new _e,fd=new ht,ka=new V,wo=new V,Va=new V,af=new _e,Sh=new _e,cf=new _e,on=class extends Bt{constructor(t=new cn){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new dt;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Go(n,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Js(i,3,0,!1)),Fs.setAttribute("uv",new Js(i,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new _e(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),fd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-zs.z);let i=this.material.rotation,s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));let a=this.center;Ha(ka.set(-.5,-.5,0),zs,a,Os,s,o),Ha(wo.set(.5,-.5,0),zs,a,Os,s,o),Ha(Va.set(.5,.5,0),zs,a,Os,s,o),af.set(0,0),Sh.set(1,0),cf.set(1,1);let c=t.ray.intersectTriangle(ka,wo,Va,!1,So);if(c===null&&(Ha(wo.set(-.5,.5,0),zs,a,Os,s,o),Sh.set(0,1),c=t.ray.intersectTriangle(ka,Va,wo,!1,So),c===null))return;let l=t.ray.origin.distanceTo(So);l<t.near||l>t.far||n.push({distance:l,point:So.clone(),uv:ar.getInterpolation(So,ka,wo,Va,af,Sh,cf,new _e),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ha(r,t,n,i,s,o){Gs.subVectors(r,n).addScalar(.5).multiply(i),s!==void 0?(bo.x=o*Gs.x-s*Gs.y,bo.y=s*Gs.x+o*Gs.y):bo.copy(Gs),r.copy(t),r.x+=bo.x,r.y+=bo.y,r.applyMatrix4(fd)}var dc=class extends Sn{constructor(t=null,n=1,i=1,s,o,a,c,l,h=Rn,f=Rn,u,d){super(null,a,c,l,h,f,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Nt{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ht,lf=new ht,Wa=[],hf=new xi,H0=new ht,To=new Le,Eo=new Xi,mn=class extends Le{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),hf.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ks),Eo.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Eo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=s[a+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),t.ray.intersectsSphere(Eo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ks),lf.multiplyMatrices(i,ks),To.matrixWorld=lf,To.raycast(t,Wa);for(let a=0,c=Wa.length;a<c;a++){let l=Wa[a];l.instanceId=o,l.object=this,n.push(l)}Wa.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(s*this.count),s,this.count,Jc,Oi));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let c=this.geometry.morphTargetsRelative?1:1-a,l=s*t;o[l]=c,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bh=new V,W0=new V,X0=new xt,Vi=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=bh.subVectors(i,n).cross(W0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(bh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||X0.getNormalMatrix(t),s=this.coplanarPoint(bh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new Xi,q0=new _e(.5,.5),Xa=new V,Fr=class{constructor(t=new Vi,n=new Vi,i=new Vi,s=new Vi,o=new Vi,a=new Vi){this.planes=[t,n,i,s,o,a]}set(t,n,i,s,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Li,i=!1){let s=this.planes,o=t.elements,a=o[0],c=o[1],l=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],x=o[8],v=o[9],g=o[10],m=o[11],M=o[12],S=o[13],_=o[14],A=o[15];if(s[0].setComponents(h-a,p-f,m-x,A-M).normalize(),s[1].setComponents(h+a,p+f,m+x,A+M).normalize(),s[2].setComponents(h+c,p+u,m+v,A+S).normalize(),s[3].setComponents(h-c,p-u,m-v,A-S).normalize(),i)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(h-l,p-d,m-g,A-_).normalize();else if(s[4].setComponents(h-l,p-d,m-g,A-_).normalize(),n===Li)s[5].setComponents(h+l,p+d,m+g,A+_).normalize();else if(n===Lo)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(t){Qr.center.set(0,0,0);let n=q0.distanceTo(t.center);return Qr.radius=.7071067811865476+n,Qr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pc=new V,mc=new V,uf=new ht,Ao=new Zs,qa=new Xi,wh=new V,ff=new V,gc=class extends Bt{constructor(t=new dt,n=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,o=n.count;s<o;s++)pc.fromBufferAttribute(n,s-1),mc.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=pc.distanceTo(mc);t.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=o,t.ray.intersectsSphere(qa)===!1)return;uf.copy(s).invert(),Ao.copy(t.ray).applyMatrix4(uf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=f.getX(v),M=f.getX(v+1),S=Ya(this,t,Ao,l,m,M,v);S&&n.push(S)}if(this.isLineLoop){let v=f.getX(x-1),g=f.getX(p),m=Ya(this,t,Ao,l,v,g,x-1);m&&n.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=Ya(this,t,Ao,l,v,v+1,v);m&&n.push(m)}if(this.isLineLoop){let v=Ya(this,t,Ao,l,x-1,p,x-1);v&&n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Ya(r,t,n,i,s,o,a){let c=r.geometry.attributes.position;if(pc.fromBufferAttribute(c,s),mc.fromBufferAttribute(c,o),n.distanceSqToSegment(pc,mc,wh,ff)>i)return;wh.applyMatrix4(r.matrixWorld);let h=t.ray.origin.distanceTo(wh);if(!(h<t.near||h>t.far))return{distance:h,point:ff.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var df=new V,pf=new V,ko=class extends gc{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let s=0,o=n.count;s<o;s+=2)df.fromBufferAttribute(n,s),pf.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+df.distanceTo(pf);t.setAttribute("lineDistance",new We(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fr=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mf=new ht,Lh=new Zs,Za=new Xi,$a=new V,Or=class extends Bt{constructor(t=new dt,n=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(s),Za.radius+=o,t.ray.intersectsSphere(Za)===!1)return;mf.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(mf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,v=p;x<v;x++){let g=h.getX(x);$a.fromBufferAttribute(u,g),gf($a,g,l,s,t,n,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,v=p;x<v;x++)$a.fromBufferAttribute(u,x),gf($a,x,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let c=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function gf(r,t,n,i,s,o,a){let c=Lh.distanceSqToPoint(r);if(c<n){let l=new V;Lh.closestPointToPoint(r,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends Sn{constructor(t,n){super({width:t,height:n}),this.isFramebufferTexture=!0,this.magFilter=Rn,this.minFilter=Rn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ho=class extends Sn{constructor(t,n,i,s,o,a,c,l,h){super(t,n,i,s,o,a,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wo=class extends Sn{constructor(t,n,i=Hr,s,o,a,c=Rn,l=Rn,h,f=Ws,u=1){if(f!==Ws&&f!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,s,o,a,c,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Xo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ei=class r extends dt{constructor(t=1,n=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:o},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let a=[],c=[],l=[],h=[],f=n/2,u=Math.PI/2*t,d=n,p=2*u+d,x=i*2+o,v=s+1,g=new V,m=new V;for(let M=0;M<=x;M++){let S=0,_=0,A=0,R=0;if(M<=i){let b=M/i,y=b*Math.PI/2;_=-f-t*Math.cos(y),A=t*Math.sin(y),R=-t*Math.cos(y),S=b*u}else if(M<=i+o){let b=(M-i)/o;_=-f+b*n,A=t,R=0,S=u+b*d}else{let b=(M-i-o)/i,y=b*Math.PI/2;_=f+t*Math.sin(y),A=t*Math.cos(y),R=t*Math.sin(y),S=u+d+b*u}let I=Math.max(0,Math.min(1,S/p)),T=0;M===0?T=.5/s:M===x&&(T=-.5/s);for(let b=0;b<=s;b++){let y=b/s,E=y*Math.PI*2,F=Math.sin(E),O=Math.cos(E);m.x=-A*O,m.y=_,m.z=A*F,c.push(m.x,m.y,m.z),g.set(-A*O,R,A*F),g.normalize(),l.push(g.x,g.y,g.z),h.push(y+T,I)}if(M>0){let b=(M-1)*v;for(let y=0;y<s;y++){let E=b+y,F=b+y+1,O=M*v+y,k=M*v+y+1;a.push(E,F,O),a.push(F,k,O)}}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class r extends dt{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let o=[],a=[],c=[],l=[],h=new V,f=new _e;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let p=i+u/n*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=n;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class r extends dt{constructor(t=1,n=1,i=1,s=32,o=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:l};let h=this;s=Math.floor(s),o=Math.floor(o);let f=[],u=[],d=[],p=[],x=0,v=[],g=i/2,m=0;M(),a===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function M(){let _=new V,A=new V,R=0,I=(n-t)/i;for(let T=0;T<=o;T++){let b=[],y=T/o,E=y*(n-t)+t;for(let F=0;F<=s;F++){let O=F/s,k=O*l+c,G=Math.sin(k),J=Math.cos(k);A.x=E*G,A.y=-y*i+g,A.z=E*J,u.push(A.x,A.y,A.z),_.set(G,I,J).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-y),b.push(x++)}v.push(b)}for(let T=0;T<s;T++)for(let b=0;b<o;b++){let y=v[b][T],E=v[b+1][T],F=v[b+1][T+1],O=v[b][T+1];(t>0||b!==0)&&(f.push(y,E,O),R+=3),(n>0||b!==o-1)&&(f.push(E,F,O),R+=3)}h.addGroup(m,R,0),m+=R}function S(_){let A=x,R=new _e,I=new V,T=0,b=_===!0?t:n,y=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),x++;let E=x;for(let F=0;F<=s;F++){let k=F/s*l+c,G=Math.cos(k),J=Math.sin(k);I.x=b*J,I.y=g*y,I.z=b*G,u.push(I.x,I.y,I.z),d.push(0,y,0),R.x=G*.5+.5,R.y=J*.5*y+.5,p.push(R.x,R.y),x++}for(let F=0;F<s;F++){let O=A+F,k=E+F;_===!0?f.push(k,k+1,O):f.push(k+1,k,O),T+=3}h.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nn=class r extends Be{constructor(t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,s,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xc=class r extends dt{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let o=[],a=[];c(s),h(i),f(),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(o.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let S=new V,_=new V,A=new V;for(let R=0;R<n.length;R+=3)p(n[R+0],S),p(n[R+1],_),p(n[R+2],A),l(S,_,A,M)}function l(M,S,_,A){let R=A+1,I=[];for(let T=0;T<=R;T++){I[T]=[];let b=M.clone().lerp(_,T/R),y=S.clone().lerp(_,T/R),E=R-T;for(let F=0;F<=E;F++)F===0&&T===R?I[T][F]=b:I[T][F]=b.clone().lerp(y,F/E)}for(let T=0;T<R;T++)for(let b=0;b<2*(R-T)-1;b++){let y=Math.floor(b/2);b%2===0?(d(I[T][y+1]),d(I[T+1][y]),d(I[T][y])):(d(I[T][y+1]),d(I[T+1][y+1]),d(I[T+1][y]))}}function h(M){let S=new V;for(let _=0;_<o.length;_+=3)S.x=o[_+0],S.y=o[_+1],S.z=o[_+2],S.normalize().multiplyScalar(M),o[_+0]=S.x,o[_+1]=S.y,o[_+2]=S.z}function f(){let M=new V;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];let _=g(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;a.push(_,1-A)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],_=a[M+2],A=a[M+4],R=Math.max(S,_,A),I=Math.min(S,_,A);R>.9&&I<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function p(M,S){let _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function x(){let M=new V,S=new V,_=new V,A=new V,R=new _e,I=new _e,T=new _e;for(let b=0,y=0;b<o.length;b+=9,y+=6){M.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),R.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),A.copy(M).add(S).add(_).divideScalar(3);let E=g(A);v(R,y+0,M,E),v(I,y+2,S,E),v(T,y+4,_,E)}}function v(M,S,_,A){A<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(s),n.push(o),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,o=i.length,a;n?a=n:a=t*i[o-1];let c=0,l=o-1,h;for(;c<=l;)if(s=Math.floor(c+(l-c)/2),h=i[s]-a,h<0)c=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(o-1);let f=i[s],d=i[s+1]-f,p=(a-f)/d;return(s+p)/(o-1)}getTangent(t,n){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let a=this.getPoint(s),c=this.getPoint(o),l=n||(a.isVector2?new _e:new V);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new V,s=[],o=[],a=[],c=new V,l=new ht;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new V)}o[0]=new V,a[0]=new V;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=h&&(h=f,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],c),a[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(s[p-1],s[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(vt(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(c,x))}a[p].crossVectors(s[p],o[p])}if(n===!0){let p=Math.acos(vt(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends Bn{constructor(t=0,n=0,i=1,s=1,o=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,n=new _e){let i=n,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);let c=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends js{constructor(t,n,i,s,o,a){super(t,n,i,i,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let r=0,t=0,n=0,i=0;function s(o,a,c,l){r=o,t=c,n=-3*o+3*a-2*c-l,i=2*o-2*a+c+l}return{initCatmullRom:function(o,a,c,l,h){s(a,c,h*(c-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,c,l,h,f,u){let d=(a-o)/h-(c-o)/(h+f)+(c-a)/f,p=(c-a)/f-(l-a)/(f+u)+(l-c)/u;d*=f,p*=f,s(a,c,d,p)},calc:function(o){let a=o*o,c=a*o;return r+t*o+n*a+i*c}}}var Ja=new V,Th=new ou,Eh=new ou,Ah=new ou,kn=class extends Bn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new V){let i=n,s=this.points,o=s.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let h,f;this.closed||c>0?h=s[(c-1)%o]:(Ja.subVectors(s[0],s[1]).add(s[0]),h=Ja);let u=s[c%o],d=s[(c+1)%o];if(this.closed||c+2<o?f=s[(c+2)%o]:(Ja.subVectors(s[o-1],s[o-2]).add(s[o-1]),f=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Th.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,x,v,g),Eh.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,x,v,g),Ah.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,x,v,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),Eh.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),Ah.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return i.set(Th.calc(l),Eh.calc(l),Ah.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xf(r,t,n,i,s){let o=(i-t)*.5,a=(s-n)*.5,c=r*r,l=r*c;return(2*n-2*i+o+a)*l+(-3*n+3*i-2*o-a)*c+o*r+n}function Y0(r,t){let n=1-r;return n*n*t}function Z0(r,t){return 2*(1-r)*r*t}function $0(r,t){return r*r*t}function Ro(r,t,n,i){return Y0(r,t)+Z0(r,n)+$0(r,i)}function J0(r,t){let n=1-r;return n*n*n*t}function K0(r,t){let n=1-r;return 3*n*n*r*t}function j0(r,t){return 3*(1-r)*r*r*t}function Q0(r,t){return r*r*r*t}function Po(r,t,n,i,s){return J0(r,t)+K0(r,n)+j0(r,i)+Q0(r,s)}var qo=class extends Bn{constructor(t=new _e,n=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new _e){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(Po(t,s.x,o.x,a.x,c.x),Po(t,s.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yc=class extends Bn{constructor(t=new V,n=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new V){let i=n,s=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(Po(t,s.x,o.x,a.x,c.x),Po(t,s.y,o.y,a.y,c.y),Po(t,s.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends Bn{constructor(t=new _e,n=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new _e){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new _e){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends Bn{constructor(t=new V,n=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new V){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new V){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Bn{constructor(t=new _e,n=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new _e){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Ro(t,s.x,o.x,a.x),Ro(t,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Bn{constructor(t=new V,n=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new V){let i=n,s=this.v0,o=this.v1,a=this.v2;return i.set(Ro(t,s.x,o.x,a.x),Ro(t,s.y,o.y,a.y),Ro(t,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new _e){let i=n,s=this.points,o=(s.length-1)*t,a=Math.floor(o),c=o-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(xf(c,l.x,h.x,f.x,u.x),xf(c,l.y,h.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new _e().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:kn,CubicBezierCurve:qo,CubicBezierCurve3:yc,EllipseCurve:js,LineCurve:Yo,LineCurve3:_c,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:$o,SplineCurve:dr}),Sc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let a=s[o]-i,c=this.curves[o],l=c.getLength(),h=l===0?0:1-a/l;return c.getPointAt(h,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,o=this.curves;s<o.length;s++){let a=o[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}},pr=class extends Sc{constructor(t){super(),this.type="Path",this.currentPoint=new _e,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Yo(this.currentPoint.clone(),new _e(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let o=new Zo(this.currentPoint.clone(),new _e(t,n),new _e(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,o,a){let c=new qo(this.currentPoint.clone(),new _e(t,n),new _e(i,s),new _e(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new dr(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,n+l,i,s,o,a),this}absarc(t,n,i,s,o,a){return this.absellipse(t,n,i,i,s,o,a),this}ellipse(t,n,i,s,o,a,c,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,n+f,i,s,o,a,c,l),this}absellipse(t,n,i,s,o,a,c,l){let h=new js(t,n,i,s,o,a,c,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kt=class extends pr{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new pr().fromJSON(s))}return this}};function ep(r,t,n=2){let i=t&&t.length,s=i?t[0]*n:r.length,o=dd(r,0,s,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,h;if(i&&(o=sp(r,t,o,n)),r.length>80*n){c=1/0,l=1/0;let f=-1/0,u=-1/0;for(let d=n;d<s;d+=n){let p=r[d],x=r[d+1];p<c&&(c=p),x<l&&(l=x),p>f&&(f=p),x>u&&(u=x)}h=Math.max(f-c,u-l),h=h!==0?32767/h:0}return Jo(o,a,n,c,l,h,0),a}function dd(r,t,n,i,s){let o;if(s===gp(r,t,n,i)>0)for(let a=t;a<n;a+=i)o=vf(a/i|0,r[a],r[a+1],o);else for(let a=n-i;a>=t;a-=i)o=vf(a/i|0,r[a],r[a+1],o);return o&&Qs(o,o.next)&&(jo(o),o=o.next),o}function rs(r,t){if(!r)return r;t||(t=r);let n=r,i;do if(i=!1,!n.steiner&&(Qs(n,n.next)||$t(n.prev,n,n.next)===0)){if(jo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Jo(r,t,n,i,s,o,a){if(!r)return;!a&&o&&hp(r,i,s,o);let c=r;for(;r.prev!==r.next;){let l=r.prev,h=r.next;if(o?np(r,i,s,o):tp(r)){t.push(l.i,r.i,h.i),jo(r),r=h.next,c=h.next;continue}if(r=h,r===c){a?a===1?(r=ip(rs(r),t),Jo(r,t,n,i,s,o,2)):a===2&&rp(r,t,n,i,s,o):Jo(rs(r),t,n,i,s,o,1);break}}}function tp(r){let t=r.prev,n=r,i=r.next;if($t(t,n,i)>=0)return!1;let s=t.x,o=n.x,a=i.x,c=t.y,l=n.y,h=i.y,f=Math.min(s,o,a),u=Math.min(c,l,h),d=Math.max(s,o,a),p=Math.max(c,l,h),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=d&&x.y>=u&&x.y<=p&&Co(s,c,o,l,a,h,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function np(r,t,n,i){let s=r.prev,o=r,a=r.next;if($t(s,o,a)>=0)return!1;let c=s.x,l=o.x,h=a.x,f=s.y,u=o.y,d=a.y,p=Math.min(c,l,h),x=Math.min(f,u,d),v=Math.max(c,l,h),g=Math.max(f,u,d),m=Uh(p,x,t,n,i),M=Uh(v,g,t,n,i),S=r.prevZ,_=r.nextZ;for(;S&&S.z>=m&&_&&_.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&Co(c,f,l,u,h,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&Co(c,f,l,u,h,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==s&&S!==a&&Co(c,f,l,u,h,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==s&&_!==a&&Co(c,f,l,u,h,d,_.x,_.y)&&$t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ip(r,t){let n=r;do{let i=n.prev,s=n.next.next;!Qs(i,s)&&md(i,n,n.next,s)&&Ko(i,s)&&Ko(s,i)&&(t.push(i.i,n.i,s.i),jo(n),jo(n.next),n=r=s),n=n.next}while(n!==r);return rs(n)}function rp(r,t,n,i,s,o){let a=r;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&dp(a,c)){let l=gd(a,c);a=rs(a,a.next),l=rs(l,l.next),Jo(a,t,n,i,s,o,0),Jo(l,t,n,i,s,o,0);return}c=c.next}a=a.next}while(a!==r)}function sp(r,t,n,i){let s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,l=o<a-1?t[o+1]*i:r.length,h=dd(r,c,l,i,!1);h===h.next&&(h.steiner=!0),s.push(fp(h))}s.sort(op);for(let o=0;o<s.length;o++)n=ap(s[o],n);return n}function op(r,t){let n=r.x-t.x;if(n===0&&(n=r.y-t.y,n===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function ap(r,t){let n=cp(r,t);if(!n)return t;let i=gd(n,r);return rs(i,i.next),rs(n,n.next)}function cp(r,t){let n=t,i=r.x,s=r.y,o=-1/0,a;if(Qs(r,n))return n;do{if(Qs(r,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>o&&(o=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,l=a.x,h=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&pd(s<h?i:o,s,l,h,s<h?o:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);Ko(n,r)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&lp(a,n)))&&(a=n,f=u)}n=n.next}while(n!==c);return a}function lp(r,t){return $t(r.prev,r,t.prev)<0&&$t(t.next,r,r.next)<0}function hp(r,t,n,i){let s=r;do s.z===0&&(s.z=Uh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,up(s)}function up(r){let t,n=1;do{let i=r,s;r=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let h=0;h<n&&(c++,a=a.nextZ,!!a);h++);let l=n;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,c--):(s=a,a=a.nextZ,l--),o?o.nextZ=s:r=s,s.prevZ=o,o=s;i=a}o.nextZ=null,n*=2}while(t>1);return r}function Uh(r,t,n,i,s){return r=(r-n)*s|0,t=(t-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function fp(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function pd(r,t,n,i,s,o,a,c){return(s-a)*(t-c)>=(r-a)*(o-c)&&(r-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(o-c)>=(s-a)*(i-c)}function Co(r,t,n,i,s,o,a,c){return!(r===a&&t===c)&&pd(r,t,n,i,s,o,a,c)}function dp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!pp(r,t)&&(Ko(r,t)&&Ko(t,r)&&mp(r,t)&&($t(r.prev,r,t.prev)||$t(r,t.prev,t))||Qs(r,t)&&$t(r.prev,r,r.next)>0&&$t(t.prev,t,t.next)>0)}function $t(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function Qs(r,t){return r.x===t.x&&r.y===t.y}function md(r,t,n,i){let s=ja($t(r,t,n)),o=ja($t(r,t,i)),a=ja($t(n,i,r)),c=ja($t(n,i,t));return!!(s!==o&&a!==c||s===0&&Ka(r,n,t)||o===0&&Ka(r,i,t)||a===0&&Ka(n,r,i)||c===0&&Ka(n,t,i))}function Ka(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function ja(r){return r>0?1:r<0?-1:0}function pp(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&md(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function Ko(r,t){return $t(r.prev,r,r.next)<0?$t(r,t,r.next)>=0&&$t(r,r.prev,t)>=0:$t(r,t,r.prev)<0||$t(r,r.next,t)<0}function mp(r,t){let n=r,i=!1,s=(r.x+t.x)/2,o=(r.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&s<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==r);return i}function gd(r,t){let n=Nh(r.i,r.x,r.y),i=Nh(t.i,t.x,t.y),s=r.next,o=t.prev;return r.next=t,t.prev=r,n.next=s,s.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function vf(r,t,n,i){let s=Nh(r,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Nh(r,t,n){return{i:r,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(r,t,n,i){let s=0;for(let o=t,a=n-i;o<n;o+=i)s+=(r[a]-r[o])*(r[o+1]+r[a+1]),a=o;return s}var Bh=class{static triangulate(t,n,i=2){return ep(t,n,i)}},Wi=class r{static area(t){let n=t.length,i=0;for(let s=n-1,o=0;o<n;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,n){let i=[],s=[],o=[];yf(t),_f(i,t);let a=t.length;n.forEach(yf);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,_f(i,n[l]);let c=Bh.triangulate(i,s);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}};function yf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function _f(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}var gn=class r extends dt{constructor(t=new Kt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let c=0,l=t.length;c<l;c++){let h=t[c];a(h)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(o,2)),this.computeVertexNormals();function a(c){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:p-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:xp,S,_=!1,A,R,I,T;m&&(S=m.getSpacedPoints(f),_=!0,d=!1,A=m.computeFrenetFrames(f,!1),R=new V,I=new V,T=new V),d||(g=0,p=0,x=0,v=0);let b=c.extractPoints(h),y=b.shape,E=b.holes;if(!Wi.isClockWise(y)){y=y.reverse();for(let j=0,se=E.length;j<se;j++){let W=E[j];Wi.isClockWise(W)&&(E[j]=W.reverse())}}function O(j){let W=10000000000000001e-36,Q=j[0];for(let ge=1;ge<=j.length;ge++){let me=ge%j.length,be=j[me],Ze=be.x-Q.x,it=be.y-Q.y,N=Ze*Ze+it*it,w=Math.max(Math.abs(be.x),Math.abs(be.y),Math.abs(Q.x),Math.abs(Q.y)),K=W*w*w;if(N<=K){j.splice(me,1),ge--;continue}Q=be}}O(y),E.forEach(O);let k=E.length,G=y;for(let j=0;j<k;j++){let se=E[j];y=y.concat(se)}function J(j,se,W){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(se,W)}let le=y.length;function ne(j,se,W){let Q,ge,me,be=j.x-se.x,Ze=j.y-se.y,it=W.x-j.x,N=W.y-j.y,w=be*be+Ze*Ze,K=be*N-Ze*it;if(Math.abs(K)>Number.EPSILON){let ae=Math.sqrt(w),Se=Math.sqrt(it*it+N*N),ue=se.x-Ze/ae,we=se.y+be/ae,Pe=W.x-N/Se,qe=W.y+it/Se,Je=((Pe-ue)*N-(qe-we)*it)/(be*N-Ze*it);Q=ue+be*Je-j.x,ge=we+Ze*Je-j.y;let H=Q*Q+ge*ge;if(H<=2)return new _e(Q,ge);me=Math.sqrt(H/2)}else{let ae=!1;be>Number.EPSILON?it>Number.EPSILON&&(ae=!0):be<-Number.EPSILON?it<-Number.EPSILON&&(ae=!0):Math.sign(Ze)===Math.sign(N)&&(ae=!0),ae?(Q=-Ze,ge=be,me=Math.sqrt(w)):(Q=be,ge=Ze,me=Math.sqrt(w/2))}return new _e(Q/me,ge/me)}let ye=[];for(let j=0,se=G.length,W=se-1,Q=j+1;j<se;j++,W++,Q++)W===se&&(W=0),Q===se&&(Q=0),ye[j]=ne(G[j],G[W],G[Q]);let $=[],q,Z=ye.concat();for(let j=0,se=k;j<se;j++){let W=E[j];q=[];for(let Q=0,ge=W.length,me=ge-1,be=Q+1;Q<ge;Q++,me++,be++)me===ge&&(me=0),be===ge&&(be=0),q[Q]=ne(W[Q],W[me],W[be]);$.push(q),Z=Z.concat(q)}let ce;if(g===0)ce=Wi.triangulateShape(G,E);else{let j=[],se=[];for(let W=0;W<g;W++){let Q=W/g,ge=p*Math.cos(Q*Math.PI/2),me=x*Math.sin(Q*Math.PI/2)+v;for(let be=0,Ze=G.length;be<Ze;be++){let it=J(G[be],ye[be],me);de(it.x,it.y,-ge),Q===0&&j.push(it)}for(let be=0,Ze=k;be<Ze;be++){let it=E[be];q=$[be];let N=[];for(let w=0,K=it.length;w<K;w++){let ae=J(it[w],q[w],me);de(ae.x,ae.y,-ge),Q===0&&N.push(ae)}Q===0&&se.push(N)}}ce=Wi.triangulateShape(j,se)}let Me=ce.length,U=x+v;for(let j=0;j<le;j++){let se=d?J(y[j],Z[j],U):y[j];_?(I.copy(A.normals[0]).multiplyScalar(se.x),R.copy(A.binormals[0]).multiplyScalar(se.y),T.copy(S[0]).add(I).add(R),de(T.x,T.y,T.z)):de(se.x,se.y,0)}for(let j=1;j<=f;j++)for(let se=0;se<le;se++){let W=d?J(y[se],Z[se],U):y[se];_?(I.copy(A.normals[j]).multiplyScalar(W.x),R.copy(A.binormals[j]).multiplyScalar(W.y),T.copy(S[j]).add(I).add(R),de(T.x,T.y,T.z)):de(W.x,W.y,u/f*j)}for(let j=g-1;j>=0;j--){let se=j/g,W=p*Math.cos(se*Math.PI/2),Q=x*Math.sin(se*Math.PI/2)+v;for(let ge=0,me=G.length;ge<me;ge++){let be=J(G[ge],ye[ge],Q);de(be.x,be.y,u+W)}for(let ge=0,me=E.length;ge<me;ge++){let be=E[ge];q=$[ge];for(let Ze=0,it=be.length;Ze<it;Ze++){let N=J(be[Ze],q[Ze],Q);_?de(N.x,N.y+S[f-1].y,S[f-1].x+W):de(N.x,N.y,u+W)}}}D(),z();function D(){let j=s.length/3;if(d){let se=0,W=le*se;for(let Q=0;Q<Me;Q++){let ge=ce[Q];oe(ge[2]+W,ge[1]+W,ge[0]+W)}se=f+g*2,W=le*se;for(let Q=0;Q<Me;Q++){let ge=ce[Q];oe(ge[0]+W,ge[1]+W,ge[2]+W)}}else{for(let se=0;se<Me;se++){let W=ce[se];oe(W[2],W[1],W[0])}for(let se=0;se<Me;se++){let W=ce[se];oe(W[0]+le*f,W[1]+le*f,W[2]+le*f)}}i.addGroup(j,s.length/3-j,0)}function z(){let j=s.length/3,se=0;ee(G,se),se+=G.length;for(let W=0,Q=E.length;W<Q;W++){let ge=E[W];ee(ge,se),se+=ge.length}i.addGroup(j,s.length/3-j,1)}function ee(j,se){let W=j.length;for(;--W>=0;){let Q=W,ge=W-1;ge<0&&(ge=j.length-1);for(let me=0,be=f+g*2;me<be;me++){let Ze=le*me,it=le*(me+1),N=se+Q+Ze,w=se+ge+Ze,K=se+ge+it,ae=se+Q+it;xe(N,w,K,ae)}}}function de(j,se,W){l.push(j),l.push(se),l.push(W)}function oe(j,se,W){Re(j),Re(se),Re(W);let Q=s.length/3,ge=M.generateTopUV(i,s,Q-3,Q-2,Q-1);L(ge[0]),L(ge[1]),L(ge[2])}function xe(j,se,W,Q){Re(j),Re(se),Re(Q),Re(se),Re(W),Re(Q);let ge=s.length/3,me=M.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);L(me[0]),L(me[1]),L(me[3]),L(me[1]),L(me[2]),L(me[3])}function Re(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function L(j){o.push(j.x),o.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return vp(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new r(i,t.options)}},xp={generateTopUV:function(r,t,n,i,s){let o=t[n*3],a=t[n*3+1],c=t[i*3],l=t[i*3+1],h=t[s*3],f=t[s*3+1];return[new _e(o,a),new _e(c,l),new _e(h,f)]},generateSideWallUV:function(r,t,n,i,s,o){let a=t[n*3],c=t[n*3+1],l=t[n*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],v=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(c-f)<Math.abs(a-h)?[new _e(a,1-l),new _e(h,1-u),new _e(d,1-x),new _e(v,1-m)]:[new _e(c,1-l),new _e(f,1-u),new _e(p,1-x),new _e(g,1-m)]}};function vp(r,t,n){if(n.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let o=r[i];n.shapes.push(o.uuid)}else n.shapes.push(r.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var zr=class r extends xc{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new r(t.radius,t.detail)}},bn=class r extends dt{constructor(t=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=vt(s,0,Math.PI*2);let o=[],a=[],c=[],l=[],h=[],f=1/n,u=new V,d=new _e,p=new V,x=new V,v=new V,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let M=0;M<=n;M++){let S=i+M*f*s,_=Math.sin(S),A=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*A,a.push(u.x,u.y,u.z),d.x=M/n,d.y=R/(t.length-1),c.push(d.x,d.y);let I=l[3*R+0]*_,T=l[3*R+1],b=l[3*R+0]*A;h.push(I,T,b)}}for(let M=0;M<n;M++)for(let S=0;S<t.length-1;S++){let _=S+M*t.length,A=_,R=_+t.length,I=_+t.length+1,T=_+1;o.push(A,R,T),o.push(I,T,R)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(c,2)),this.setAttribute("normal",new We(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Et=class r extends dt{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let o=t/2,a=n/2,c=Math.floor(i),l=Math.floor(s),h=c+1,f=l+1,u=t/c,d=n/l,p=[],x=[],v=[],g=[];for(let m=0;m<f;m++){let M=m*d-a;for(let S=0;S<h;S++){let _=S*u-o;x.push(_,-M,0),v.push(0,0,1),g.push(S/c),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<c;M++){let S=M+h*m,_=M+h*(m+1),A=M+1+h*(m+1),R=M+1+h*m;p.push(S,_,R),p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new We(x,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ss=class r extends dt{constructor(t=new Kt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],o=[],a=[],c=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(c,l,f),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(a,2));function h(f){let u=s.length/3,d=f.extractPoints(n),p=d.shape,x=d.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let M=x[g];Wi.isClockWise(M)===!0&&(x[g]=M.reverse())}let v=Wi.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let M=x[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];s.push(M.x,M.y,0),o.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){let M=v[g],S=M[0]+u,_=M[1]+u,A=M[2]+u;i.push(S,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return yp(n,t)}static fromJSON(t,n){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=n[t.shapes[s]];i.push(a)}return new r(i,t.curveSegments)}};function yp(r,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t}var ct=class r extends dt{constructor(t=1,n=32,i=16,s=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+c,Math.PI),h=0,f=[],u=new V,d=new V,p=[],x=[],v=[],g=[];for(let m=0;m<=i;m++){let M=[],S=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let A=0;A<=n;A++){let R=A/n;u.x=-t*Math.cos(s+R*o)*Math.sin(a+S*c),u.y=t*Math.cos(a+S*c),u.z=t*Math.sin(s+R*o)*Math.sin(a+S*c),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(R+_,1-S),M.push(h++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let S=f[m][M+1],_=f[m][M],A=f[m+1][M],R=f[m+1][M+1];(m!==0||a>0)&&p.push(S,_,R),(m!==i-1||l<Math.PI)&&p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new We(x,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class r extends dt{constructor(t=1,n=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],l=[],h=[],f=new V,u=new V,d=new V;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*o,g=p/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(v),u.y=(t+n*Math.cos(g))*Math.sin(v),u.z=n*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(x/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,M=(s+1)*p+x;a.push(v,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vn=class r extends dt{constructor(t=new $o(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),n=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new V,l=new V,h=new _e,f=new V,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(p,2));function v(){for(let S=0;S<n;S++)g(S);g(o===!1?n:0),M(),m()}function g(S){f=t.getPointAt(S/n,f);let _=a.normals[S],A=a.binormals[S];for(let R=0;R<=s;R++){let I=R/s*Math.PI*2,T=Math.sin(I),b=-Math.cos(I);l.x=b*_.x+T*A.x,l.y=b*_.y+T*A.y,l.z=b*_.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=f.x+i*l.x,c.y=f.y+i*l.y,c.z=f.z+i*l.z,u.push(c.x,c.y,c.z)}}function m(){for(let S=1;S<=n;S++)for(let _=1;_<=s;_++){let A=(s+1)*(S-1)+(_-1),R=(s+1)*S+(_-1),I=(s+1)*S+_,T=(s+1)*(S-1)+_;x.push(A,R,T),x.push(R,I,T)}}function M(){for(let S=0;S<=n;S++)for(let _=0;_<=s;_++)h.x=S/n,h.y=_/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Mc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ft=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bc=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qa(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function _p(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var os=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=s,s=n[++i],t<s)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];t<c&&(i=2,o=c);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(s=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let a=0;a!==s;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends os{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,n,i){let s=this.parameterPositions,o=t-2,a=t+1,c=s[o],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Ph:o=t,c=2*n-i;break;case Ih:o=s.length-2,c=n+s[o]-s[o+1];break;default:o=t,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,l=2*i-n;break;case Ih:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let h=(i-n)*.5,f=this.valueSize;this._weightPrev=h/(n-c),this._weightNext=h/(l-i),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-n)/(s-n),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,S=(-1-p)*g+(1.5+p)*v+.5*x,_=p*g-p*v;for(let A=0;A!==c;++A)o[A]=m*a[f+A]+M*a[h+A]+S*a[l+A]+_*a[u+A];return o}},Ec=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=(i-n)/(s-n),u=1-f;for(let d=0;d!==c;++d)o[d]=a[h+d]*u+a[l+d]*f;return o}},Ac=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qa(n,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Qa(t.times,Array),values:Qa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Io:n=this.InterpolantFactoryMethodDiscrete;break;case sc:n=this.InterpolantFactoryMethodLinear;break;case ec:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,o=0,a=s-1;for(;o!==s&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(s!==void 0&&_p(s))for(let c=0,l=s.length;c!==l;++c){let h=s[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,o=t.length-1,a=1;for(let c=1;c<o;++c){let l=!1,h=t[c],f=t[c+1];if(h!==f&&(c!==1||h!==t[0]))if(s)l=!0;else{let u=c*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let v=n[u+x];if(v!==n[d+x]||v!==n[p+x]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let u=c*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=sc;var Gr=class extends ti{constructor(t,n,i){super(t,n,i)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Io;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Cc.prototype.ValueTypeName="color";var Rc=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Rc.prototype.ValueTypeName="number";var Pc=class extends os{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(i-n)/(s-n),h=t*c;for(let f=h+c;h!==f;h+=4)en.slerpFlat(o,0,a,h-c,a,h,l);return o}},ea=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends ti{constructor(t,n,i){super(t,n,i)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Io;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Ic.prototype.ValueTypeName="vector";var tc={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Dc=class{constructor(t,n,i){let s=this,o=!1,a=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,o===!1&&s.onStart!==void 0&&s.onStart(f,a,c),o=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,c),a===c&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xd=new Dc,eo=class{constructor(t){this.manager=t!==void 0?t:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,o){i.load(t,s,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=new WeakMap,Lc=class extends eo{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=tc.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let u=Vs.get(a);u===void 0&&(u=[],Vs.set(a,u)),u.push({onLoad:n,onError:s})}return a}let c=Xs("img");function l(){f(),n&&n(this);let u=Vs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Vs.delete(this),o.manager.itemEnd(t)}function h(u){f(),s&&s(u),tc.remove(`image:${t}`);let d=Vs.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Vs.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),tc.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}};var ta=class extends eo{constructor(t){super(t)}load(t,n,i,s){let o=new Sn,a=new Lc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,n!==void 0&&n(o)},i,s),o}},na=class extends Bt{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},ni=class extends na{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},Ch=new ht,Mf=new V,Sf=new V,Fh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Mf.setFromMatrixPosition(t.matrixWorld),n.position.copy(Mf),Sf.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Sf),n.updateMatrixWorld(),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ia=class extends Oo{constructor(t=-1,n=1,i=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,a=i+t,c=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,c-=f*this.view.offsetY,l=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Oh=class extends Fh{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends na{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ra=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Uc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",Mp=new RegExp("["+au+"]","g"),cu="[^"+au+"]",Sp="[^"+au.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",cu),wp=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Ap=new RegExp("^"+bp+wp+Tp+Ep+"$"),Cp=["material","materials","bones","map"],zh=class{constructor(t,n,i){let s=i||Vt.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Vt=class r{constructor(t,n,i){this.path=n,this.parsedPath=i||r.parseTrackName(n),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,n,i):new r(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let n=Ap.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Cp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let l=i(c.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,o=n.propertyIndex;if(t||(t=r.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=zh;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);function lu(r,t,n,i){let s=Rp(i);switch(n){case Jh:return r*t;case Jc:return r*t/s.components*s.byteLength;case Kc:return r*t/s.components*s.byteLength;case jh:return r*t*2/s.components*s.byteLength;case jc:return r*t*2/s.components*s.byteLength;case Kh:return r*t*3/s.components*s.byteLength;case yi:return r*t*4/s.components*s.byteLength;case Qc:return r*t*4/s.components*s.byteLength;case aa:case ca:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case la:case ha:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tl:case il:return Math.max(r,16)*Math.max(t,8)/4;case el:case nl:return Math.max(r,8)*Math.max(t,8)/2;case rl:case sl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Al:case Cl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Rp(r){switch(r){case Fi:case qh:return{byteLength:1,components:1};case to:case Yh:case no:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case Hr:case Yc:case Oi:return{byteLength:4,components:1};case Zh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kd(){let r=null,t=!1,n=null,i=null;function s(o,a){n(o,a),i=r.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=r.requestAnimationFrame(s),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){r=o}}}function Up(r){let t=new WeakMap;function n(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(r.bindBuffer(h,c),u.length===0)r.bufferSubData(h,0,f);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];r.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,n(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bp=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r1=`#define PI 3.141592653589793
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
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o1=`vec3 transformedNormal = objectNormal;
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
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,v1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E1=`uniform bool receiveShadow;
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
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D1=`PhysicalMaterial material;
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
#endif`,L1=`struct PhysicalMaterial {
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
}`,U1=`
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,X1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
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
#endif`,K1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Qm=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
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
}`,r2=`#define STANDARD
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
}`,s2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,u2=`uniform vec3 color;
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
}`,f2=`uniform float rotation;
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
}`,d2=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Np,alphahash_pars_fragment:Bp,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:Gp,aomap_fragment:kp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:r1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:o1,displacementmap_pars_vertex:a1,displacementmap_vertex:c1,emissivemap_fragment:l1,emissivemap_pars_fragment:h1,colorspace_fragment:u1,colorspace_pars_fragment:f1,envmap_fragment:d1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:A1,envmap_vertex:x1,fog_vertex:v1,fog_pars_vertex:y1,fog_fragment:_1,fog_pars_fragment:M1,gradientmap_pars_fragment:S1,lightmap_pars_fragment:b1,lights_lambert_fragment:w1,lights_lambert_pars_fragment:T1,lights_pars_begin:E1,lights_toon_fragment:C1,lights_toon_pars_fragment:R1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:D1,lights_physical_pars_fragment:L1,lights_fragment_begin:U1,lights_fragment_maps:N1,lights_fragment_end:B1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:G1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:Y1,morphcolor_vertex:Z1,morphnormal_vertex:$1,morphtarget_pars_vertex:J1,morphtarget_vertex:K1,normal_fragment_begin:j1,normal_fragment_maps:Q1,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:sm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:cm,packing:lm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:fm,dithering_pars_fragment:dm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:_m,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Am,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Um,background_frag:Nm,backgroundCube_vert:Bm,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:zm,depth_vert:Gm,depth_frag:km,distanceRGBA_vert:Vm,distanceRGBA_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:r2,meshphysical_frag:s2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:c2,points_frag:l2,shadow_vert:h2,shadow_frag:u2,sprite_vert:f2,sprite_frag:d2},Xe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},$i={basic:{uniforms:Pn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Pn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ze(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Pn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Pn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Pn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ze(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Pn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Pn([Xe.points,Xe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Pn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Pn([Xe.common,Xe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Pn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Pn([Xe.sprite,Xe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Pn([Xe.common,Xe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Pn([Xe.lights,Xe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};$i.physical={uniforms:Pn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Rl={r:0,b:0,g:0},hs=new Nn,p2=new ht;function m2(r,t,n,i,s,o,a){let c=new ze(0),l=o===!0?0:1,h,f,u=null,d=0,p=null;function x(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?n:t).get(_)),_}function v(S){let _=!1,A=x(S);A===null?m(c,l):A&&A.isColor&&(m(A,1),_=!0);let R=r.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(S,_){let A=x(_);A&&(A.isCubeTexture||A.mapping===sa)?(f===void 0&&(f=new Le(new ve(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ls($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),hs.copy(_.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(hs)),f.material.toneMapped=Tt.getTransfer(A.colorSpace)!==Dt,(u!==A||d!==A.version||p!==r.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=r.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Le(new Et(2,2),new Jt({name:"BackgroundMaterial",uniforms:ls($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(A.colorSpace)!==Dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=r.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,_){S.getRGB(Rl,ru(r)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,_,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(S,_=1){c.set(S),l=_,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(c,l)},render:v,addToRenderList:g,dispose:M}}function g2(r,t){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),o=s,a=!1;function c(y,E,F,O,k){let G=!1,J=u(O,F,E);o!==J&&(o=J,h(o.object)),G=p(y,O,F,k),G&&x(y,O,F,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(y,E,F,O),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function h(y){return r.bindVertexArray(y)}function f(y){return r.deleteVertexArray(y)}function u(y,E,F){let O=F.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let G=k[E.id];G===void 0&&(G={},k[E.id]=G);let J=G[O];return J===void 0&&(J=d(l()),G[O]=J),J}function d(y){let E=[],F=[],O=[];for(let k=0;k<n;k++)E[k]=0,F[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,E,F,O){let k=o.attributes,G=E.attributes,J=0,le=F.getAttributes();for(let ne in le)if(le[ne].location>=0){let $=k[ne],q=G[ne];if(q===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),$===void 0||$.attribute!==q||q&&$.data!==q.data)return!0;J++}return o.attributesNum!==J||o.index!==O}function x(y,E,F,O){let k={},G=E.attributes,J=0,le=F.getAttributes();for(let ne in le)if(le[ne].location>=0){let $=G[ne];$===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&($=y.instanceColor));let q={};q.attribute=$,$&&$.data&&(q.data=$.data),k[ne]=q,J++}o.attributes=k,o.attributesNum=J,o.index=O}function v(){let y=o.newAttributes;for(let E=0,F=y.length;E<F;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let F=o.newAttributes,O=o.enabledAttributes,k=o.attributeDivisors;F[y]=1,O[y]===0&&(r.enableVertexAttribArray(y),O[y]=1),k[y]!==E&&(r.vertexAttribDivisor(y,E),k[y]=E)}function M(){let y=o.newAttributes,E=o.enabledAttributes;for(let F=0,O=E.length;F<O;F++)E[F]!==y[F]&&(r.disableVertexAttribArray(F),E[F]=0)}function S(y,E,F,O,k,G,J){J===!0?r.vertexAttribIPointer(y,E,F,k,G):r.vertexAttribPointer(y,E,F,O,k,G)}function _(y,E,F,O){v();let k=O.attributes,G=F.getAttributes(),J=E.defaultAttributeValues;for(let le in G){let ne=G[le];if(ne.location>=0){let ye=k[le];if(ye===void 0&&(le==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),le==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),ye!==void 0){let $=ye.normalized,q=ye.itemSize,Z=t.get(ye);if(Z===void 0)continue;let ce=Z.buffer,Me=Z.type,U=Z.bytesPerElement,D=Me===r.INT||Me===r.UNSIGNED_INT||ye.gpuType===Yc;if(ye.isInterleavedBufferAttribute){let z=ye.data,ee=z.stride,de=ye.offset;if(z.isInstancedInterleavedBuffer){for(let oe=0;oe<ne.locationSize;oe++)m(ne.location+oe,z.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<ne.locationSize;oe++)g(ne.location+oe);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let oe=0;oe<ne.locationSize;oe++)S(ne.location+oe,q/ne.locationSize,Me,$,ee*U,(de+q/ne.locationSize*oe)*U,D)}else{if(ye.isInstancedBufferAttribute){for(let z=0;z<ne.locationSize;z++)m(ne.location+z,ye.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let z=0;z<ne.locationSize;z++)g(ne.location+z);r.bindBuffer(r.ARRAY_BUFFER,ce);for(let z=0;z<ne.locationSize;z++)S(ne.location+z,q/ne.locationSize,Me,$,q*U,q/ne.locationSize*z*U,D)}}else if(J!==void 0){let $=J[le];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(ne.location,$);break;case 3:r.vertexAttrib3fv(ne.location,$);break;case 4:r.vertexAttrib4fv(ne.location,$);break;default:r.vertexAttrib1fv(ne.location,$)}}}}M()}function A(){T();for(let y in i){let E=i[y];for(let F in E){let O=E[F];for(let k in O)f(O[k].object),delete O[k];delete E[F]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let E=i[y.id];for(let F in E){let O=E[F];for(let k in O)f(O[k].object),delete O[k];delete E[F]}delete i[y.id]}function I(y){for(let E in i){let F=i[E];if(F[y.id]===void 0)continue;let O=F[y.id];for(let k in O)f(O[k].object),delete O[k];delete F[y.id]}}function T(){b(),a=!0,o!==s&&(o=s,h(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:T,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function x2(r,t,n){let i;function s(h){i=h}function o(h,f){r.drawArrays(i,h,f),n.update(f,i,1)}function a(h,f,u){u!==0&&(r.drawArraysInstanced(i,h,f,u),n.update(f,i,u))}function c(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];n.update(p,i,1)}function l(h,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,f,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=f[v]*d[v];n.update(x,i,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function v2(r,t,n,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==yi&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){let T=I===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Fi&&i.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Oi&&!T)}function l(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,R=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function y2(r){let t=this,n=null,i=0,s=!1,o=!1,a=new Vi,c=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=r.get(u);if(!s||x===null||x.length===0||o&&!g)o?f(null):h();else{let M=o?0:i,S=M*4,_=m.clippingState||null;l.value=_,_=f(x,d,S,p);for(let A=0;A!==S;++A)_[A]=n[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,p,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(M,c),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function _2(r){let t=new WeakMap;function n(a,c){return c===Wc?a.mapping=as:c===Xc&&(a.mapping=cs),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===Wc||c===Xc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new fc(l.height);return h.fromEquirectangularTexture(r,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var oo=4,vd=[.125,.215,.35,.446,.526,.582],ds=20,hu=new ia,yd=new ze,uu=null,fu=0,du=0,pu=!1,fs=(1+Math.sqrt(5))/2,so=1/fs,_d=[new V(-fs,so,0),new V(fs,so,0),new V(-so,0,fs),new V(so,0,fs),new V(0,fs,-so),new V(0,fs,so),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],M2=new V,Mi=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,o={}){let{size:a=256,position:c=M2}=o;uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,c),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,fu,du),this._renderer.xr.enabled=pu,t.scissorTest=!1,Pl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===as||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),fu=this._renderer.getActiveCubeFace(),du=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ui,minFilter:Ui,generateMipmaps:!1,type:no,format:yi,colorSpace:is,depthBuffer:!1},s=Md(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(o)),this._blurMaterial=b2(o,t,n)}return s}_compileMaterial(t){let n=new Le(this._lodPlanes[0],t);this._renderer.compile(n,hu)}_sceneToCubeUV(t,n,i,s,o){let l=new Cn(90,1,n,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(yd),u.toneMapping=xr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new vi({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),g=new Le(new ve,v),m=!1,M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(yd),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[S],o.y,o.z)):_===1?(l.up.set(0,0,h[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[S],o.z)):(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[S]));let A=this._cubeSize;Pl(s,_*A,S>2?A:0,A,A),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===as||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let o=s?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let l=this._cubeSize;Pl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,hu)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=_d[(s-o-1)%_d.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,s,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,s,"latitudinal",o),this._halfBlur(a,t,i,i,s,"longitudinal",o)}_halfBlur(t,n,i,s,o,a,c){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Le(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ds-1),v=o/x,g=isFinite(o)?1+Math.floor(f*v):ds;g>ds&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let m=[],M=0;for(let I=0;I<ds;++I){let T=I/v,b=Math.exp(-T*T/2);m.push(b),I===0?M+=b:I<g&&(M+=2*b)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let _=this._sizeLods[s],A=3*_*(s>S-oo?s-S+oo:0),R=4*(this._cubeSize-_);Pl(n,A,R,3*_,2*_),l.setRenderTarget(n),l.render(u,hu)}};function S2(r){let t=[],n=[],i=[],s=r,o=r-oo+1+vd.length;for(let a=0;a<o;a++){let c=Math.pow(2,s);n.push(c);let l=1/c;a>r-oo?l=vd[a-r+oo-1]:a===0&&(l=0),i.push(l);let h=1/(c-2),f=-h,u=1+h,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,v=3,g=2,m=1,M=new Float32Array(v*x*p),S=new Float32Array(g*x*p),_=new Float32Array(m*x*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,T=R>2?0:-1,b=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];M.set(b,v*x*R),S.set(d,g*x*R);let y=[R,R,R,R,R,R];_.set(y,m*x*R)}let A=new dt;A.setAttribute("position",new Nt(M,v)),A.setAttribute("uv",new Nt(S,g)),A.setAttribute("faceIndex",new Nt(_,m)),t.push(A),s>oo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Md(r,t,n){let i=new gi(r,t,n);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pl(r,t,n,i,s){r.viewport.set(t,n,i,s),r.scissor.set(t,n,i,s)}function b2(r,t,n){let i=new Float32Array(ds),s=new V(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Sd(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function bd(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function w2(r){let t=new WeakMap,n=null;function i(c){if(c&&c.isTexture){let l=c.mapping,h=l===Wc||l===Xc,f=l===as||l===cs;if(h||f){let u=t.get(c),d=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Mi(r)),u=h?n.fromEquirectangular(c,u):n.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let p=c.image;return h&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Mi(r)),u=h?n.fromEquirectangular(c):n.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function s(c){let l=0,h=6;for(let f=0;f<h;f++)c[f]!==void 0&&l++;return l===h}function o(c){let l=c.target;l.removeEventListener("dispose",o);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function T2(r){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function E2(r,t,n,i){let s={},o=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id];let p=o.get(d);p&&(t.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function c(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,_=M.length;S<_;S+=3){let A=M[S+0],R=M[S+1],I=M[S+2];d.push(A,R,R,I,I,A)}}else if(x!==void 0){let M=x.array;v=x.version;for(let S=0,_=M.length/3-1;S<_;S+=3){let A=S+0,R=S+1,I=S+2;d.push(A,R,R,I,I,A)}}else return;let g=new(iu(d)?Fo:Bo)(d,1);g.version=v;let m=o.get(u);m&&t.remove(m),o.set(u,g)}function f(u){let d=o.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return o.get(u)}return{get:c,update:l,getWireframeAttribute:f}}function A2(r,t,n){let i;function s(d){i=d}let o,a;function c(d){o=d.type,a=d.bytesPerElement}function l(d,p){r.drawElements(i,p,o,d*a),n.update(p,i,1)}function h(d,p,x){x!==0&&(r.drawElementsInstanced(i,p,o,d*a,x),n.update(p,i,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];n.update(g,i,1)}function u(d,p,x,v){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/a,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,v,0,x);let m=0;for(let M=0;M<x;M++)m+=p[M]*v[M];n.update(m,i,1)}}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function C2(r){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(n.calls++,a){case r.TRIANGLES:n.triangles+=c*(o/3);break;case r.LINES:n.lines+=c*(o/2);break;case r.LINE_STRIP:n.lines+=c*(o-1);break;case r.LINE_LOOP:n.lines+=c*o;break;case r.POINTS:n.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function R2(r,t,n){let i=new WeakMap,s=new Ot;function o(a,c,l){let h=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(c);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(c),c.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let _=c.attributes.position.count*S,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*A*4*u),I=new Uo(R,_,A,u);I.type=Oi,I.needsUpdate=!0;let T=S*4;for(let y=0;y<u;y++){let E=g[y],F=m[y],O=M[y],k=_*A*4*y;for(let G=0;G<E.count;G++){let J=G*T;p===!0&&(s.fromBufferAttribute(E,G),R[k+J+0]=s.x,R[k+J+1]=s.y,R[k+J+2]=s.z,R[k+J+3]=0),x===!0&&(s.fromBufferAttribute(F,G),R[k+J+4]=s.x,R[k+J+5]=s.y,R[k+J+6]=s.z,R[k+J+7]=0),v===!0&&(s.fromBufferAttribute(O,G),R[k+J+8]=s.x,R[k+J+9]=s.y,R[k+J+10]=s.z,R[k+J+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new _e(_,A)},i.set(c,d),c.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let x=c.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:o}}function P2(r,t,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=t.get(l,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(n.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var Vd=new Sn,wd=new Wo(1,1),Hd=new Uo,Wd=new hc,Xd=new zo,Td=[],Ed=[],Ad=new Float32Array(16),Cd=new Float32Array(9),Rd=new Float32Array(4);function co(r,t,n){let i=r[0];if(i<=0||i>0)return r;let s=t*n,o=Td[s];if(o===void 0&&(o=new Float32Array(s),Td[s]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=n,r[a].toArray(o,c)}return o}function un(r,t){if(r.length!==t.length)return!1;for(let n=0,i=r.length;n<i;n++)if(r[n]!==t[n])return!1;return!0}function fn(r,t){for(let n=0,i=t.length;n<i;n++)r[n]=t[n]}function Ll(r,t){let n=Ed[t];n===void 0&&(n=new Int32Array(t),Ed[t]=n);for(let i=0;i!==t;++i)n[i]=r.allocateTextureUnit();return n}function I2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function D2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2fv(this.addr,t),fn(n,t)}}function L2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;r.uniform3fv(this.addr,t),fn(n,t)}}function U2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4fv(this.addr,t),fn(n,t)}}function N2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Rd.set(i),r.uniformMatrix2fv(this.addr,!1,Rd),fn(n,i)}}function B2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Cd.set(i),r.uniformMatrix3fv(this.addr,!1,Cd),fn(n,i)}}function F2(r,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),fn(n,t)}else{if(un(n,i))return;Ad.set(i),r.uniformMatrix4fv(this.addr,!1,Ad),fn(n,i)}}function O2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function z2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2iv(this.addr,t),fn(n,t)}}function G2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;r.uniform3iv(this.addr,t),fn(n,t)}}function k2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4iv(this.addr,t),fn(n,t)}}function V2(r,t){let n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function H2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;r.uniform2uiv(this.addr,t),fn(n,t)}}function W2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;r.uniform3uiv(this.addr,t),fn(n,t)}}function X2(r,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;r.uniform4uiv(this.addr,t),fn(n,t)}}function q2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let o;this.type===r.SAMPLER_2D_SHADOW?(wd.compareFunction=eu,o=wd):o=Vd,n.setTexture2D(t||o,s)}function Y2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Wd,s)}function Z2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||Xd,s)}function $2(r,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Hd,s)}function J2(r){switch(r){case 5126:return I2;case 35664:return D2;case 35665:return L2;case 35666:return U2;case 35674:return N2;case 35675:return B2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return z2;case 35668:case 35672:return G2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return H2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return $2}}function K2(r,t){r.uniform1fv(this.addr,t)}function j2(r,t){let n=co(t,this.size,2);r.uniform2fv(this.addr,n)}function Q2(r,t){let n=co(t,this.size,3);r.uniform3fv(this.addr,n)}function e3(r,t){let n=co(t,this.size,4);r.uniform4fv(this.addr,n)}function t3(r,t){let n=co(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function n3(r,t){let n=co(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function i3(r,t){let n=co(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function r3(r,t){r.uniform1iv(this.addr,t)}function s3(r,t){r.uniform2iv(this.addr,t)}function o3(r,t){r.uniform3iv(this.addr,t)}function a3(r,t){r.uniform4iv(this.addr,t)}function c3(r,t){r.uniform1uiv(this.addr,t)}function l3(r,t){r.uniform2uiv(this.addr,t)}function h3(r,t){r.uniform3uiv(this.addr,t)}function u3(r,t){r.uniform4uiv(this.addr,t)}function f3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Vd,o[a])}function d3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Wd,o[a])}function p3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Xd,o[a])}function m3(r,t,n){let i=this.cache,s=t.length,o=Ll(n,s);un(i,o)||(r.uniform1iv(this.addr,o),fn(i,o));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Hd,o[a])}function g3(r){switch(r){case 5126:return K2;case 35664:return j2;case 35665:return Q2;case 35666:return e3;case 35674:return t3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return r3;case 35667:case 35671:return s3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return c3;case 36294:return l3;case 36295:return h3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}var gu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J2(n.type)}},xu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=g3(n.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let c=s[o];c.setValue(t,n[c.id],i)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Pd(r,t){r.seq.push(t),r.map[t.id]=t}function x3(r,t,n){let i=r.name,s=i.length;for(mu.lastIndex=0;;){let o=mu.exec(i),a=mu.lastIndex,c=o[1],l=o[2]==="]",h=o[3];if(l&&(c=c|0),h===void 0||h==="["&&a+2===s){Pd(n,h===void 0?new gu(c,r,t):new xu(c,r,t));break}else{let u=n.map[c];u===void 0&&(u=new vu(c),Pd(n,u)),n=u}}}var ao=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),a=t.getUniformLocation(n,o.name);x3(o,a,this)}}setValue(t,n,i,s){let o=this.map[n];o!==void 0&&o.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let o=0,a=n.length;o!==a;++o){let c=n[o],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,o=t.length;s!==o;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function Id(r,t,n){let i=r.createShader(t);return r.shaderSource(i,n),r.compileShader(i),i}var v3=37297,y3=0;function _3(r,t){let n=r.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=s;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var Dd=new xt;function M3(r){Tt._getMatrix(Dd,Tt.workingColorSpace,r);let t=`mat3( ${Dd.elements.map(n=>n.toFixed(4))} )`;switch(Tt.getTransfer(r)){case Do:return[t,"LinearTransferOETF"];case Dt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ld(r,t,n){let i=r.getShaderParameter(t,r.COMPILE_STATUS),o=(r.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+_3(r.getShaderSource(t),c)}else return o}function S3(r,t){let n=M3(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function b3(r,t){let n;switch(t){case Xf:n="Linear";break;case qf:n="Reinhard";break;case Yf:n="Cineon";break;case Hc:n="ACESFilmic";break;case $f:n="AgX";break;case Jf:n="Neutral";break;case Zf:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Il=new V;function w3(){Tt.getLuminanceCoefficients(Il);let r=Il.x.toFixed(4),t=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T3(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function E3(r){let t=[];for(let n in r){let i=r[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function A3(r,t){let n={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=r.getActiveAttrib(t,s),a=o.name,c=1;o.type===r.FLOAT_MAT2&&(c=2),o.type===r.FLOAT_MAT3&&(c=3),o.type===r.FLOAT_MAT4&&(c=4),n[a]={type:o.type,location:r.getAttribLocation(t,a),locationSize:c}}return n}function ua(r){return r!==""}function Ud(r,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C3=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(r){return r.replace(C3,P3)}var R3=new Map;function P3(r,t){let n=gt[t];if(n===void 0){let i=R3.get(t);if(i!==void 0)n=gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return yu(n)}var I3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(r){return r.replace(I3,D3)}function D3(r,t,n,i){let s="";for(let o=parseInt(t);o<parseInt(n);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function L3(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function U3(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case as:case cs:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N3(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===cs&&(t="ENVMAP_MODE_REFRACTION"),t}function B3(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Wf:t="ENVMAP_BLENDING_ADD";break}return t}function F3(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function O3(r,t,n,i){let s=r.getContext(),o=n.defines,a=n.vertexShader,c=n.fragmentShader,l=L3(n),h=U3(n),f=N3(n),u=B3(n),d=F3(n),p=T3(n),x=E3(o),v=s.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(ua).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(g=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==xr?"#define TONE_MAPPING":"",n.toneMapping!==xr?gt.tonemapping_pars_fragment:"",n.toneMapping!==xr?b3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,S3("linearToOutputTexel",n.outputColorSpace),w3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ua).join(`
`)),a=yu(a),a=Ud(a,n),a=Nd(a,n),c=yu(c),c=Ud(c,n),c=Nd(c,n),a=Bd(a),c=Bd(c),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+g+a,_=M+m+c,A=Id(s,s.VERTEX_SHADER,S),R=Id(s,s.FRAGMENT_SHADER,_);s.attachShader(v,A),s.attachShader(v,R),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(E){if(r.debug.checkShaderErrors){let F=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(R)||"",G=F.trim(),J=O.trim(),le=k.trim(),ne=!0,ye=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ne=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,v,A,R);else{let $=Ld(s,A,"vertex"),q=Ld(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+$+`
`+q)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(J===""||le==="")&&(ye=!1);ye&&(E.diagnostics={runnable:ne,programLog:G,vertexShader:{log:J,prefix:g},fragmentShader:{log:le,prefix:m}})}s.deleteShader(A),s.deleteShader(R),T=new ao(s,v),b=A3(s,v)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,v3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}var z3=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Mu(t),n.set(t,i)),i}},Mu=class{constructor(t){this.id=z3++,this.code=t,this.usedTimes=0}};function G3(r,t,n,i,s,o,a){let c=new No,l=new _u,h=new Set,f=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,y,E,F,O){let k=F.fog,G=O.geometry,J=b.isMeshStandardMaterial?F.environment:null,le=(b.isMeshStandardMaterial?n:t).get(b.envMap||J),ne=le&&le.mapping===sa?le.image.height:null,ye=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,q=$!==void 0?$.length:0,Z=0;G.morphAttributes.position!==void 0&&(Z=1),G.morphAttributes.normal!==void 0&&(Z=2),G.morphAttributes.color!==void 0&&(Z=3);let ce,Me,U,D;if(ye){let ke=$i[ye];ce=ke.vertexShader,Me=ke.fragmentShader}else ce=b.vertexShader,Me=b.fragmentShader,l.update(b),U=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);let z=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),de=O.isInstancedMesh===!0,oe=O.isBatchedMesh===!0,xe=!!b.map,Re=!!b.matcap,L=!!le,j=!!b.aoMap,se=!!b.lightMap,W=!!b.bumpMap,Q=!!b.normalMap,ge=!!b.displacementMap,me=!!b.emissiveMap,be=!!b.metalnessMap,Ze=!!b.roughnessMap,it=b.anisotropy>0,N=b.clearcoat>0,w=b.dispersion>0,K=b.iridescence>0,ae=b.sheen>0,Se=b.transmission>0,ue=it&&!!b.anisotropyMap,we=N&&!!b.clearcoatMap,Pe=N&&!!b.clearcoatNormalMap,qe=N&&!!b.clearcoatRoughnessMap,Je=K&&!!b.iridescenceMap,H=K&&!!b.iridescenceThicknessMap,pe=ae&&!!b.sheenColorMap,Te=ae&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Ce=!!b.specularColorMap,Qe=!!b.specularIntensityMap,X=Se&&!!b.transmissionMap,Ee=Se&&!!b.thicknessMap,Ne=!!b.gradientMap,Ye=!!b.alphaMap,C=b.alphaTest>0,B=!!b.alphaHash,Y=!!b.extensions,re=xr;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(re=r.toneMapping);let De={shaderID:ye,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:Me,defines:b.defines,customVertexShaderID:U,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:oe,batchingColor:oe&&O._colorsTexture!==null,instancing:de,instancingColor:de&&O.instanceColor!==null,instancingMorph:de&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?r.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:is,alphaToCoverage:!!b.alphaToCoverage,map:xe,matcap:Re,envMap:L,envMapMode:L&&le.mapping,envMapCubeUVHeight:ne,aoMap:j,lightMap:se,bumpMap:W,normalMap:Q,displacementMap:d&&ge,emissiveMap:me,normalMapObjectSpace:Q&&b.normalMapType===ed,normalMapTangentSpace:Q&&b.normalMapType===Qh,metalnessMap:be,roughnessMap:Ze,anisotropy:it,anisotropyMap:ue,clearcoat:N,clearcoatMap:we,clearcoatNormalMap:Pe,clearcoatRoughnessMap:qe,dispersion:w,iridescence:K,iridescenceMap:Je,iridescenceThicknessMap:H,sheen:ae,sheenColorMap:pe,sheenRoughnessMap:Te,specularMap:Ie,specularColorMap:Ce,specularIntensityMap:Qe,transmission:Se,transmissionMap:X,thicknessMap:Ee,gradientMap:Ne,opaque:b.transparent===!1&&b.blending===ts&&b.alphaToCoverage===!1,alphaMap:Ye,alphaTest:C,alphaHash:B,combine:b.combine,mapUv:xe&&v(b.map.channel),aoMapUv:j&&v(b.aoMap.channel),lightMapUv:se&&v(b.lightMap.channel),bumpMapUv:W&&v(b.bumpMap.channel),normalMapUv:Q&&v(b.normalMap.channel),displacementMapUv:ge&&v(b.displacementMap.channel),emissiveMapUv:me&&v(b.emissiveMap.channel),metalnessMapUv:be&&v(b.metalnessMap.channel),roughnessMapUv:Ze&&v(b.roughnessMap.channel),anisotropyMapUv:ue&&v(b.anisotropyMap.channel),clearcoatMapUv:we&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:H&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(b.sheenRoughnessMap.channel),specularMapUv:Ie&&v(b.specularMap.channel),specularColorMapUv:Ce&&v(b.specularColorMap.channel),specularIntensityMapUv:Qe&&v(b.specularIntensityMap.channel),transmissionMapUv:X&&v(b.transmissionMap.channel),thicknessMapUv:Ee&&v(b.thicknessMap.channel),alphaMapUv:Ye&&v(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Q||it),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(xe||Ye),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&E.length>0,shadowMapType:r.shadowMap.type,toneMapping:re,decodeVideoTexture:xe&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===Dt,decodeVideoTextureEmissive:me&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===Dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yt,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Y&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&b.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return De.vertexUv1s=h.has(1),De.vertexUv2s=h.has(2),De.vertexUv3s=h.has(3),h.clear(),De}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(y,b),S(y,b),y.push(r.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){c.disableAll(),y.supportsVertexTextures&&c.enable(0),y.instancing&&c.enable(1),y.instancingColor&&c.enable(2),y.instancingMorph&&c.enable(3),y.matcap&&c.enable(4),y.envMap&&c.enable(5),y.normalMapObjectSpace&&c.enable(6),y.normalMapTangentSpace&&c.enable(7),y.clearcoat&&c.enable(8),y.iridescence&&c.enable(9),y.alphaTest&&c.enable(10),y.vertexColors&&c.enable(11),y.vertexAlphas&&c.enable(12),y.vertexUv1s&&c.enable(13),y.vertexUv2s&&c.enable(14),y.vertexUv3s&&c.enable(15),y.vertexTangents&&c.enable(16),y.anisotropy&&c.enable(17),y.alphaHash&&c.enable(18),y.batching&&c.enable(19),y.dispersion&&c.enable(20),y.batchingColor&&c.enable(21),y.gradientMap&&c.enable(22),b.push(c.mask),c.disableAll(),y.fog&&c.enable(0),y.useFog&&c.enable(1),y.flatShading&&c.enable(2),y.logarithmicDepthBuffer&&c.enable(3),y.reversedDepthBuffer&&c.enable(4),y.skinning&&c.enable(5),y.morphTargets&&c.enable(6),y.morphNormals&&c.enable(7),y.morphColors&&c.enable(8),y.premultipliedAlpha&&c.enable(9),y.shadowMapEnabled&&c.enable(10),y.doubleSided&&c.enable(11),y.flipSided&&c.enable(12),y.useDepthPacking&&c.enable(13),y.dithering&&c.enable(14),y.transmission&&c.enable(15),y.sheen&&c.enable(16),y.opaque&&c.enable(17),y.pointsUvs&&c.enable(18),y.decodeVideoTexture&&c.enable(19),y.decodeVideoTextureEmissive&&c.enable(20),y.alphaToCoverage&&c.enable(21),b.push(c.mask)}function _(b){let y=x[b.type],E;if(y){let F=$i[y];E=ud.clone(F.uniforms)}else E=b.uniforms;return E}function A(b,y){let E;for(let F=0,O=f.length;F<O;F++){let k=f[F];if(k.cacheKey===y){E=k,++E.usedTimes;break}}return E===void 0&&(E=new O3(r,y,b,o),f.push(E)),E}function R(b){if(--b.usedTimes===0){let y=f.indexOf(b);f[y]=f[f.length-1],f.pop(),b.destroy()}}function I(b){l.remove(b)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:T}}function k3(){let r=new WeakMap;function t(a){return r.has(a)}function n(a){let c=r.get(a);return c===void 0&&(c={},r.set(a,c)),c}function i(a){r.delete(a)}function s(a,c,l){r.get(a)[c]=l}function o(){r=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:o}}function V3(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Od(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function zd(){let r=[],t=0,n=[],i=[],s=[];function o(){t=0,n.length=0,i.length=0,s.length=0}function a(u,d,p,x,v,g){let m=r[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},r[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function c(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):n.push(m)}function l(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):n.unshift(m)}function h(u,d){n.length>1&&n.sort(u||V3),i.length>1&&i.sort(d||Od),s.length>1&&s.sort(d||Od)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:o,push:c,unshift:l,finish:f,sort:h}}function H3(){let r=new WeakMap;function t(i,s){let o=r.get(i),a;return o===void 0?(a=new zd,r.set(i,[a])):s>=o.length?(a=new zd,o.push(a)):a=o[s],a}function n(){r=new WeakMap}return{get:t,dispose:n}}function W3(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new V,color:new ze};break;case"SpotLight":n={position:new V,direction:new V,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new V,halfWidth:new V,halfHeight:new V};break}return r[t.id]=n,n}}}function X3(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}var q3=0;function Y3(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Z3(r){let t=new W3,n=X3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new V);let s=new V,o=new ht,a=new ht;function c(h){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,v=0,g=0,m=0,M=0,S=0,_=0,A=0,R=0,I=0;h.sort(Y3);for(let b=0,y=h.length;b<y;b++){let E=h[b],F=E.color,O=E.intensity,k=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=F.r*O,u+=F.g*O,d+=F.b*O;else if(E.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(E.sh.coefficients[J],O);I++}else if(E.isDirectionalLight){let J=t.get(E);if(J.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let le=E.shadow,ne=n.get(E);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,i.directionalShadow[p]=ne,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=E.shadow.matrix,M++}i.directional[p]=J,p++}else if(E.isSpotLight){let J=t.get(E);J.position.setFromMatrixPosition(E.matrixWorld),J.color.copy(F).multiplyScalar(O),J.distance=k,J.coneCos=Math.cos(E.angle),J.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),J.decay=E.decay,i.spot[v]=J;let le=E.shadow;if(E.map&&(i.spotLightMap[A]=E.map,A++,le.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[v]=le.matrix,E.castShadow){let ne=n.get(E);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,i.spotShadow[v]=ne,i.spotShadowMap[v]=G,_++}v++}else if(E.isRectAreaLight){let J=t.get(E);J.color.copy(F).multiplyScalar(O),J.halfWidth.set(E.width*.5,0,0),J.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=J,g++}else if(E.isPointLight){let J=t.get(E);if(J.color.copy(E.color).multiplyScalar(E.intensity),J.distance=E.distance,J.decay=E.decay,E.castShadow){let le=E.shadow,ne=n.get(E);ne.shadowIntensity=le.intensity,ne.shadowBias=le.bias,ne.shadowNormalBias=le.normalBias,ne.shadowRadius=le.radius,ne.shadowMapSize=le.mapSize,ne.shadowCameraNear=le.camera.near,ne.shadowCameraFar=le.camera.far,i.pointShadow[x]=ne,i.pointShadowMap[x]=G,i.pointShadowMatrix[x]=E.shadow.matrix,S++}i.point[x]=J,x++}else if(E.isHemisphereLight){let J=t.get(E);J.skyColor.copy(E.color).multiplyScalar(O),J.groundColor.copy(E.groundColor).multiplyScalar(O),i.hemi[m]=J,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xe.LTC_FLOAT_1,i.rectAreaLTC2=Xe.LTC_FLOAT_2):(i.rectAreaLTC1=Xe.LTC_HALF_1,i.rectAreaLTC2=Xe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==M||T.numPointShadows!==S||T.numSpotShadows!==_||T.numSpotMaps!==A||T.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,T.directionalLength=p,T.pointLength=x,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=M,T.numPointShadows=S,T.numSpotShadows=_,T.numSpotMaps=A,T.numLightProbes=I,i.version=q3++)}function l(h,f){let u=0,d=0,p=0,x=0,v=0,g=f.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:c,setupView:l,state:i}}function Gd(r){let t=new Z3(r),n=[],i=[];function s(f){h.camera=f,n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(){t.setup(n)}function l(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $3(r){let t=new WeakMap;function n(s,o=0){let a=t.get(s),c;return a===void 0?(c=new Gd(r),t.set(s,[c])):o>=a.length?(c=new Gd(r),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var J3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K3=`uniform sampler2D shadow_pass;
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
}`;function j3(r,t,n){let i=new Fr,s=new _e,o=new _e,a=new Ot,c=new bc({depthPacking:Qf}),l=new wc,h={},f=n.maxTextureSize,u={[hr]:hn,[hn]:hr,[yt]:yt},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:J3,fragmentShader:K3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new dt;x.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let m=this.type;this.render=function(R,I,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let b=r.getRenderTarget(),y=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),F=r.state;F.setBlending(mr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=m!==Zi&&this.type===Zi,k=m===Zi&&this.type!==Zi;for(let G=0,J=R.length;G<J;G++){let le=R[G],ne=le.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);let ye=ne.getFrameExtents();if(s.multiply(ye),o.copy(ne.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/ye.x),s.x=o.x*ye.x,ne.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/ye.y),s.y=o.y*ye.y,ne.mapSize.y=o.y)),ne.map===null||O===!0||k===!0){let q=this.type!==Zi?{minFilter:Rn,magFilter:Rn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new gi(s.x,s.y,q),ne.map.texture.name=le.name+".shadowMap",ne.camera.updateProjectionMatrix()}r.setRenderTarget(ne.map),r.clear();let $=ne.getViewportCount();for(let q=0;q<$;q++){let Z=ne.getViewport(q);a.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),F.viewport(a),ne.updateMatrices(le,q),i=ne.getFrustum(),_(I,T,ne.camera,le,this.type)}ne.isPointLightShadow!==!0&&this.type===Zi&&M(ne,T),ne.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(b,y,E)};function M(R,I){let T=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new gi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,r.setRenderTarget(R.mapPass),r.clear(),r.renderBufferDirect(I,null,T,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,r.setRenderTarget(R.map),r.clear(),r.renderBufferDirect(I,null,T,p,v,null)}function S(R,I,T,b){let y=null,E=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)y=E;else if(y=T.isPointLight===!0?l:c,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=y.uuid,O=I.uuid,k=h[F];k===void 0&&(k={},h[F]=k);let G=k[O];G===void 0&&(G=y.clone(),k[O]=G,I.addEventListener("dispose",A)),y=G}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Zi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=r.properties.get(y);F.light=T}return y}function _(R,I,T,b,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Zi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let O=t.update(R),k=R.material;if(Array.isArray(k)){let G=O.groups;for(let J=0,le=G.length;J<le;J++){let ne=G[J],ye=k[ne.materialIndex];if(ye&&ye.visible){let $=S(R,ye,b,y);R.onBeforeShadow(r,R,I,T,O,$,ne),r.renderBufferDirect(T,null,O,$,R,ne),R.onAfterShadow(r,R,I,T,O,$,ne)}}}else if(k.visible){let G=S(R,k,b,y);R.onBeforeShadow(r,R,I,T,O,G,null),r.renderBufferDirect(T,null,O,G,R,null),R.onAfterShadow(r,R,I,T,O,G,null)}}let F=R.children;for(let O=0,k=F.length;O<k;O++)_(F[O],I,T,b,y)}function A(R){R.target.removeEventListener("dispose",A);for(let T in h){let b=h[T],y=R.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Q3={[Bc]:Fc,[Oc]:kc,[zc]:Vc,[ns]:Gc,[Fc]:Bc,[kc]:Oc,[Vc]:zc,[Gc]:ns};function eg(r,t){function n(){let X=!1,Ee=new Ot,Ne=null,Ye=new Ot(0,0,0,0);return{setMask:function(C){Ne!==C&&!X&&(r.colorMask(C,C,C,C),Ne=C)},setLocked:function(C){X=C},setClear:function(C,B,Y,re,De){De===!0&&(C*=re,B*=re,Y*=re),Ee.set(C,B,Y,re),Ye.equals(Ee)===!1&&(r.clearColor(C,B,Y,re),Ye.copy(Ee))},reset:function(){X=!1,Ne=null,Ye.set(-1,0,0,0)}}}function i(){let X=!1,Ee=!1,Ne=null,Ye=null,C=null;return{setReversed:function(B){if(Ee!==B){let Y=t.get("EXT_clip_control");B?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),Ee=B;let re=C;C=null,this.setClear(re)}},getReversed:function(){return Ee},setTest:function(B){B?z(r.DEPTH_TEST):ee(r.DEPTH_TEST)},setMask:function(B){Ne!==B&&!X&&(r.depthMask(B),Ne=B)},setFunc:function(B){if(Ee&&(B=Q3[B]),Ye!==B){switch(B){case Bc:r.depthFunc(r.NEVER);break;case Fc:r.depthFunc(r.ALWAYS);break;case Oc:r.depthFunc(r.LESS);break;case ns:r.depthFunc(r.LEQUAL);break;case zc:r.depthFunc(r.EQUAL);break;case Gc:r.depthFunc(r.GEQUAL);break;case kc:r.depthFunc(r.GREATER);break;case Vc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ye=B}},setLocked:function(B){X=B},setClear:function(B){C!==B&&(Ee&&(B=1-B),r.clearDepth(B),C=B)},reset:function(){X=!1,Ne=null,Ye=null,C=null,Ee=!1}}}function s(){let X=!1,Ee=null,Ne=null,Ye=null,C=null,B=null,Y=null,re=null,De=null;return{setTest:function(ke){X||(ke?z(r.STENCIL_TEST):ee(r.STENCIL_TEST))},setMask:function(ke){Ee!==ke&&!X&&(r.stencilMask(ke),Ee=ke)},setFunc:function(ke,Ae,Fe){(Ne!==ke||Ye!==Ae||C!==Fe)&&(r.stencilFunc(ke,Ae,Fe),Ne=ke,Ye=Ae,C=Fe)},setOp:function(ke,Ae,Fe){(B!==ke||Y!==Ae||re!==Fe)&&(r.stencilOp(ke,Ae,Fe),B=ke,Y=Ae,re=Fe)},setLocked:function(ke){X=ke},setClear:function(ke){De!==ke&&(r.clearStencil(ke),De=ke)},reset:function(){X=!1,Ee=null,Ne=null,Ye=null,C=null,B=null,Y=null,re=null,De=null}}}let o=new n,a=new i,c=new s,l=new WeakMap,h=new WeakMap,f={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,R=null,I=new ze(0,0,0),T=0,b=!1,y=null,E=null,F=null,O=null,k=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,le=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(ne)[1]),J=le>=1):ne.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),J=le>=2);let ye=null,$={},q=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),ce=new Ot().fromArray(q),Me=new Ot().fromArray(Z);function U(X,Ee,Ne,Ye){let C=new Uint8Array(4),B=r.createTexture();r.bindTexture(X,B),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Y=0;Y<Ne;Y++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Ee,0,r.RGBA,1,1,Ye,0,r.RGBA,r.UNSIGNED_BYTE,C):r.texImage2D(Ee+Y,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,C);return B}let D={};D[r.TEXTURE_2D]=U(r.TEXTURE_2D,r.TEXTURE_2D,1),D[r.TEXTURE_CUBE_MAP]=U(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[r.TEXTURE_2D_ARRAY]=U(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),D[r.TEXTURE_3D]=U(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),z(r.DEPTH_TEST),a.setFunc(ns),W(!1),Q(Gh),z(r.CULL_FACE),j(mr);function z(X){f[X]!==!0&&(r.enable(X),f[X]=!0)}function ee(X){f[X]!==!1&&(r.disable(X),f[X]=!1)}function de(X,Ee){return u[X]!==Ee?(r.bindFramebuffer(X,Ee),u[X]=Ee,X===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Ee),X===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Ee),!0):!1}function oe(X,Ee){let Ne=p,Ye=!1;if(X){Ne=d.get(Ee),Ne===void 0&&(Ne=[],d.set(Ee,Ne));let C=X.textures;if(Ne.length!==C.length||Ne[0]!==r.COLOR_ATTACHMENT0){for(let B=0,Y=C.length;B<Y;B++)Ne[B]=r.COLOR_ATTACHMENT0+B;Ne.length=C.length,Ye=!0}}else Ne[0]!==r.BACK&&(Ne[0]=r.BACK,Ye=!0);Ye&&r.drawBuffers(Ne)}function xe(X){return x!==X?(r.useProgram(X),x=X,!0):!1}let Re={[Ur]:r.FUNC_ADD,[Ef]:r.FUNC_SUBTRACT,[Af]:r.FUNC_REVERSE_SUBTRACT};Re[Cf]=r.MIN,Re[Rf]=r.MAX;let L={[Pf]:r.ZERO,[If]:r.ONE,[Df]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[Of]:r.SRC_ALPHA_SATURATE,[Bf]:r.DST_COLOR,[Uf]:r.DST_ALPHA,[Lf]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[Ff]:r.ONE_MINUS_DST_COLOR,[Nf]:r.ONE_MINUS_DST_ALPHA,[zf]:r.CONSTANT_COLOR,[Gf]:r.ONE_MINUS_CONSTANT_COLOR,[kf]:r.CONSTANT_ALPHA,[Vf]:r.ONE_MINUS_CONSTANT_ALPHA};function j(X,Ee,Ne,Ye,C,B,Y,re,De,ke){if(X===mr){v===!0&&(ee(r.BLEND),v=!1);return}if(v===!1&&(z(r.BLEND),v=!0),X!==Tf){if(X!==g||ke!==b){if((m!==Ur||_!==Ur)&&(r.blendEquation(r.FUNC_ADD),m=Ur,_=Ur),ke)switch(X){case ts:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gr:r.blendFunc(r.ONE,r.ONE);break;case Vh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ts:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case gr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Vh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,S=null,A=null,R=null,I.set(0,0,0),T=0,g=X,b=ke}return}C=C||Ee,B=B||Ne,Y=Y||Ye,(Ee!==m||C!==_)&&(r.blendEquationSeparate(Re[Ee],Re[C]),m=Ee,_=C),(Ne!==M||Ye!==S||B!==A||Y!==R)&&(r.blendFuncSeparate(L[Ne],L[Ye],L[B],L[Y]),M=Ne,S=Ye,A=B,R=Y),(re.equals(I)===!1||De!==T)&&(r.blendColor(re.r,re.g,re.b,De),I.copy(re),T=De),g=X,b=!1}function se(X,Ee){X.side===yt?ee(r.CULL_FACE):z(r.CULL_FACE);let Ne=X.side===hn;Ee&&(Ne=!Ne),W(Ne),X.blending===ts&&X.transparent===!1?j(mr):j(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),o.setMask(X.colorWrite);let Ye=X.stencilWrite;c.setTest(Ye),Ye&&(c.setMask(X.stencilWriteMask),c.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),c.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),me(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?z(r.SAMPLE_ALPHA_TO_COVERAGE):ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function W(X){y!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),y=X)}function Q(X){X!==bf?(z(r.CULL_FACE),X!==E&&(X===Gh?r.cullFace(r.BACK):X===wf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ee(r.CULL_FACE),E=X}function ge(X){X!==F&&(J&&r.lineWidth(X),F=X)}function me(X,Ee,Ne){X?(z(r.POLYGON_OFFSET_FILL),(O!==Ee||k!==Ne)&&(r.polygonOffset(Ee,Ne),O=Ee,k=Ne)):ee(r.POLYGON_OFFSET_FILL)}function be(X){X?z(r.SCISSOR_TEST):ee(r.SCISSOR_TEST)}function Ze(X){X===void 0&&(X=r.TEXTURE0+G-1),ye!==X&&(r.activeTexture(X),ye=X)}function it(X,Ee,Ne){Ne===void 0&&(ye===null?Ne=r.TEXTURE0+G-1:Ne=ye);let Ye=$[Ne];Ye===void 0&&(Ye={type:void 0,texture:void 0},$[Ne]=Ye),(Ye.type!==X||Ye.texture!==Ee)&&(ye!==Ne&&(r.activeTexture(Ne),ye=Ne),r.bindTexture(X,Ee||D[X]),Ye.type=X,Ye.texture=Ee)}function N(){let X=$[ye];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qe(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function H(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(X){ce.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ce.copy(X))}function Te(X){Me.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),Me.copy(X))}function Ie(X,Ee){let Ne=h.get(Ee);Ne===void 0&&(Ne=new WeakMap,h.set(Ee,Ne));let Ye=Ne.get(X);Ye===void 0&&(Ye=r.getUniformBlockIndex(Ee,X.name),Ne.set(X,Ye))}function Ce(X,Ee){let Ye=h.get(Ee).get(X);l.get(Ee)!==Ye&&(r.uniformBlockBinding(Ee,Ye,X.__bindingPointIndex),l.set(Ee,Ye))}function Qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},ye=null,$={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,R=null,I=new ze(0,0,0),T=0,b=!1,y=null,E=null,F=null,O=null,k=null,ce.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:z,disable:ee,bindFramebuffer:de,drawBuffers:oe,useProgram:xe,setBlending:j,setMaterial:se,setFlipSided:W,setCullFace:Q,setLineWidth:ge,setPolygonOffset:me,setScissorTest:be,activeTexture:Ze,bindTexture:it,unbindTexture:N,compressedTexImage2D:w,compressedTexImage3D:K,texImage2D:Je,texImage3D:H,updateUBOMapping:Ie,uniformBlockBinding:Ce,texStorage2D:Pe,texStorage3D:qe,texSubImage2D:ae,texSubImage3D:Se,compressedTexSubImage2D:ue,compressedTexSubImage3D:we,scissor:pe,viewport:Te,reset:Qe}}function tg(r,t,n,i,s,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _e,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return p?new OffscreenCanvas(N,w):Xs("canvas")}function v(N,w,K){let ae=1,Se=it(N);if((Se.width>K||Se.height>K)&&(ae=K/Math.max(Se.width,Se.height)),ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ue=Math.floor(ae*Se.width),we=Math.floor(ae*Se.height);u===void 0&&(u=x(ue,we));let Pe=w?x(ue,we):u;return Pe.width=ue,Pe.height=we,Pe.getContext("2d").drawImage(N,0,0,ue,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ue+"x"+we+")."),Pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){r.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(N,w,K,ae,Se=!1){if(N!==null){if(r[N]!==void 0)return r[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=w;if(w===r.RED&&(K===r.FLOAT&&(ue=r.R32F),K===r.HALF_FLOAT&&(ue=r.R16F),K===r.UNSIGNED_BYTE&&(ue=r.R8)),w===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(ue=r.R8UI),K===r.UNSIGNED_SHORT&&(ue=r.R16UI),K===r.UNSIGNED_INT&&(ue=r.R32UI),K===r.BYTE&&(ue=r.R8I),K===r.SHORT&&(ue=r.R16I),K===r.INT&&(ue=r.R32I)),w===r.RG&&(K===r.FLOAT&&(ue=r.RG32F),K===r.HALF_FLOAT&&(ue=r.RG16F),K===r.UNSIGNED_BYTE&&(ue=r.RG8)),w===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(ue=r.RG8UI),K===r.UNSIGNED_SHORT&&(ue=r.RG16UI),K===r.UNSIGNED_INT&&(ue=r.RG32UI),K===r.BYTE&&(ue=r.RG8I),K===r.SHORT&&(ue=r.RG16I),K===r.INT&&(ue=r.RG32I)),w===r.RGB_INTEGER&&(K===r.UNSIGNED_BYTE&&(ue=r.RGB8UI),K===r.UNSIGNED_SHORT&&(ue=r.RGB16UI),K===r.UNSIGNED_INT&&(ue=r.RGB32UI),K===r.BYTE&&(ue=r.RGB8I),K===r.SHORT&&(ue=r.RGB16I),K===r.INT&&(ue=r.RGB32I)),w===r.RGBA_INTEGER&&(K===r.UNSIGNED_BYTE&&(ue=r.RGBA8UI),K===r.UNSIGNED_SHORT&&(ue=r.RGBA16UI),K===r.UNSIGNED_INT&&(ue=r.RGBA32UI),K===r.BYTE&&(ue=r.RGBA8I),K===r.SHORT&&(ue=r.RGBA16I),K===r.INT&&(ue=r.RGBA32I)),w===r.RGB&&(K===r.UNSIGNED_INT_5_9_9_9_REV&&(ue=r.RGB9_E5),K===r.UNSIGNED_INT_10F_11F_11F_REV&&(ue=r.R11F_G11F_B10F)),w===r.RGBA){let we=Se?Do:Tt.getTransfer(ae);K===r.FLOAT&&(ue=r.RGBA32F),K===r.HALF_FLOAT&&(ue=r.RGBA16F),K===r.UNSIGNED_BYTE&&(ue=we===Dt?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT_4_4_4_4&&(ue=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(ue=r.RGB5_A1)}return(ue===r.R16F||ue===r.R32F||ue===r.RG16F||ue===r.RG32F||ue===r.RGBA16F||ue===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function _(N,w){let K;return N?w===null||w===Hr||w===io?K=r.DEPTH24_STENCIL8:w===Oi?K=r.DEPTH32F_STENCIL8:w===to&&(K=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hr||w===io?K=r.DEPTH_COMPONENT24:w===Oi?K=r.DEPTH_COMPONENT32F:w===to&&(K=r.DEPTH_COMPONENT16),K}function A(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Rn&&N.minFilter!==Ui?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function R(N){let w=N.target;w.removeEventListener("dispose",R),T(w),w.isVideoTexture&&f.delete(w)}function I(N){let w=N.target;w.removeEventListener("dispose",I),y(w)}function T(N){let w=i.get(N);if(w.__webglInit===void 0)return;let K=N.source,ae=d.get(K);if(ae){let Se=ae[w.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&b(N),Object.keys(ae).length===0&&d.delete(K)}i.remove(N)}function b(N){let w=i.get(N);r.deleteTexture(w.__webglTexture);let K=N.source,ae=d.get(K);delete ae[w.__cacheKey],a.memory.textures--}function y(N){let w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let Se=0;Se<w.__webglFramebuffer[ae].length;Se++)r.deleteFramebuffer(w.__webglFramebuffer[ae][Se]);else r.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)r.deleteFramebuffer(w.__webglFramebuffer[ae]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=N.textures;for(let ae=0,Se=K.length;ae<Se;ae++){let ue=i.get(K[ae]);ue.__webglTexture&&(r.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(K[ae])}i.remove(N)}let E=0;function F(){E=0}function O(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function k(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function G(N,w){let K=i.get(N);if(N.isVideoTexture&&be(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let ae=N.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(K,N,w);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+w)}function J(N,w){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){D(K,N,w);return}n.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+w)}function le(N,w){let K=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){D(K,N,w);return}n.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+w)}function ne(N,w){let K=i.get(N);if(N.version>0&&K.__version!==N.version){z(K,N,w);return}n.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+w)}let ye={[Nr]:r.REPEAT,[Lr]:r.CLAMP_TO_EDGE,[rc]:r.MIRRORED_REPEAT},$={[Rn]:r.NEAREST,[Kf]:r.NEAREST_MIPMAP_NEAREST,[oa]:r.NEAREST_MIPMAP_LINEAR,[Ui]:r.LINEAR,[qc]:r.LINEAR_MIPMAP_NEAREST,[Vr]:r.LINEAR_MIPMAP_LINEAR},q={[td]:r.NEVER,[ad]:r.ALWAYS,[nd]:r.LESS,[eu]:r.LEQUAL,[id]:r.EQUAL,[od]:r.GEQUAL,[rd]:r.GREATER,[sd]:r.NOTEQUAL};function Z(N,w){if(w.type===Oi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ui||w.magFilter===qc||w.magFilter===oa||w.magFilter===Vr||w.minFilter===Ui||w.minFilter===qc||w.minFilter===oa||w.minFilter===Vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(N,r.TEXTURE_WRAP_S,ye[w.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,ye[w.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,ye[w.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,$[w.magFilter]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rn||w.minFilter!==oa&&w.minFilter!==Vr||w.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ce(N,w){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",R));let ae=w.source,Se=d.get(ae);Se===void 0&&(Se={},d.set(ae,Se));let ue=k(w);if(ue!==N.__cacheKey){Se[ue]===void 0&&(Se[ue]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,K=!0),Se[ue].usedTimes++;let we=Se[N.__cacheKey];we!==void 0&&(Se[N.__cacheKey].usedTimes--,we.usedTimes===0&&b(w)),N.__cacheKey=ue,N.__webglTexture=Se[ue].texture}return K}function Me(N,w,K){return Math.floor(Math.floor(N/K)/w)}function U(N,w,K,ae){let ue=N.updateRanges;if(ue.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,K,ae,w.data);else{ue.sort((H,pe)=>H.start-pe.start);let we=0;for(let H=1;H<ue.length;H++){let pe=ue[we],Te=ue[H],Ie=pe.start+pe.count,Ce=Me(Te.start,w.width,4),Qe=Me(pe.start,w.width,4);Te.start<=Ie+1&&Ce===Qe&&Me(Te.start+Te.count-1,w.width,4)===Ce?pe.count=Math.max(pe.count,Te.start+Te.count-pe.start):(++we,ue[we]=Te)}ue.length=we+1;let Pe=r.getParameter(r.UNPACK_ROW_LENGTH),qe=r.getParameter(r.UNPACK_SKIP_PIXELS),Je=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let H=0,pe=ue.length;H<pe;H++){let Te=ue[H],Ie=Math.floor(Te.start/4),Ce=Math.ceil(Te.count/4),Qe=Ie%w.width,X=Math.floor(Ie/w.width),Ee=Ce,Ne=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,X),n.texSubImage2D(r.TEXTURE_2D,0,Qe,X,Ee,Ne,K,ae,w.data)}N.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Pe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,qe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Je)}}function D(N,w,K){let ae=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=r.TEXTURE_3D);let Se=ce(N,w),ue=w.source;n.bindTexture(ae,N.__webglTexture,r.TEXTURE0+K);let we=i.get(ue);if(ue.version!==we.__version||Se===!0){n.activeTexture(r.TEXTURE0+K);let Pe=Tt.getPrimaries(Tt.workingColorSpace),qe=w.colorSpace===_i?null:Tt.getPrimaries(w.colorSpace),Je=w.colorSpace===_i||Pe===qe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let H=v(w.image,!1,s.maxTextureSize);H=Ze(w,H);let pe=o.convert(w.format,w.colorSpace),Te=o.convert(w.type),Ie=S(w.internalFormat,pe,Te,w.colorSpace,w.isVideoTexture);Z(ae,w);let Ce,Qe=w.mipmaps,X=w.isVideoTexture!==!0,Ee=we.__version===void 0||Se===!0,Ne=ue.dataReady,Ye=A(w,H);if(w.isDepthTexture)Ie=_(w.format===ro,w.type),Ee&&(X?n.texStorage2D(r.TEXTURE_2D,1,Ie,H.width,H.height):n.texImage2D(r.TEXTURE_2D,0,Ie,H.width,H.height,0,pe,Te,null));else if(w.isDataTexture)if(Qe.length>0){X&&Ee&&n.texStorage2D(r.TEXTURE_2D,Ye,Ie,Qe[0].width,Qe[0].height);for(let C=0,B=Qe.length;C<B;C++)Ce=Qe[C],X?Ne&&n.texSubImage2D(r.TEXTURE_2D,C,0,0,Ce.width,Ce.height,pe,Te,Ce.data):n.texImage2D(r.TEXTURE_2D,C,Ie,Ce.width,Ce.height,0,pe,Te,Ce.data);w.generateMipmaps=!1}else X?(Ee&&n.texStorage2D(r.TEXTURE_2D,Ye,Ie,H.width,H.height),Ne&&U(w,H,pe,Te)):n.texImage2D(r.TEXTURE_2D,0,Ie,H.width,H.height,0,pe,Te,H.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&Ee&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,Ie,Qe[0].width,Qe[0].height,H.depth);for(let C=0,B=Qe.length;C<B;C++)if(Ce=Qe[C],w.format!==yi)if(pe!==null)if(X){if(Ne)if(w.layerUpdates.size>0){let Y=lu(Ce.width,Ce.height,w.format,w.type);for(let re of w.layerUpdates){let De=Ce.data.subarray(re*Y/Ce.data.BYTES_PER_ELEMENT,(re+1)*Y/Ce.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,re,Ce.width,Ce.height,1,pe,De)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,0,Ce.width,Ce.height,H.depth,pe,Ce.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,C,Ie,Ce.width,Ce.height,H.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ne&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,C,0,0,0,Ce.width,Ce.height,H.depth,pe,Te,Ce.data):n.texImage3D(r.TEXTURE_2D_ARRAY,C,Ie,Ce.width,Ce.height,H.depth,0,pe,Te,Ce.data)}else{X&&Ee&&n.texStorage2D(r.TEXTURE_2D,Ye,Ie,Qe[0].width,Qe[0].height);for(let C=0,B=Qe.length;C<B;C++)Ce=Qe[C],w.format!==yi?pe!==null?X?Ne&&n.compressedTexSubImage2D(r.TEXTURE_2D,C,0,0,Ce.width,Ce.height,pe,Ce.data):n.compressedTexImage2D(r.TEXTURE_2D,C,Ie,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ne&&n.texSubImage2D(r.TEXTURE_2D,C,0,0,Ce.width,Ce.height,pe,Te,Ce.data):n.texImage2D(r.TEXTURE_2D,C,Ie,Ce.width,Ce.height,0,pe,Te,Ce.data)}else if(w.isDataArrayTexture)if(X){if(Ee&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Ye,Ie,H.width,H.height,H.depth),Ne)if(w.layerUpdates.size>0){let C=lu(H.width,H.height,w.format,w.type);for(let B of w.layerUpdates){let Y=H.data.subarray(B*C/H.data.BYTES_PER_ELEMENT,(B+1)*C/H.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,B,H.width,H.height,1,pe,Te,Y)}w.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,pe,Te,H.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,H.width,H.height,H.depth,0,pe,Te,H.data);else if(w.isData3DTexture)X?(Ee&&n.texStorage3D(r.TEXTURE_3D,Ye,Ie,H.width,H.height,H.depth),Ne&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,pe,Te,H.data)):n.texImage3D(r.TEXTURE_3D,0,Ie,H.width,H.height,H.depth,0,pe,Te,H.data);else if(w.isFramebufferTexture){if(Ee)if(X)n.texStorage2D(r.TEXTURE_2D,Ye,Ie,H.width,H.height);else{let C=H.width,B=H.height;for(let Y=0;Y<Ye;Y++)n.texImage2D(r.TEXTURE_2D,Y,Ie,C,B,0,pe,Te,null),C>>=1,B>>=1}}else if(Qe.length>0){if(X&&Ee){let C=it(Qe[0]);n.texStorage2D(r.TEXTURE_2D,Ye,Ie,C.width,C.height)}for(let C=0,B=Qe.length;C<B;C++)Ce=Qe[C],X?Ne&&n.texSubImage2D(r.TEXTURE_2D,C,0,0,pe,Te,Ce):n.texImage2D(r.TEXTURE_2D,C,Ie,pe,Te,Ce);w.generateMipmaps=!1}else if(X){if(Ee){let C=it(H);n.texStorage2D(r.TEXTURE_2D,Ye,Ie,C.width,C.height)}Ne&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,pe,Te,H)}else n.texImage2D(r.TEXTURE_2D,0,Ie,pe,Te,H);g(w)&&m(ae),we.__version=ue.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function z(N,w,K){if(w.image.length!==6)return;let ae=ce(N,w),Se=w.source;n.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+K);let ue=i.get(Se);if(Se.version!==ue.__version||ae===!0){n.activeTexture(r.TEXTURE0+K);let we=Tt.getPrimaries(Tt.workingColorSpace),Pe=w.colorSpace===_i?null:Tt.getPrimaries(w.colorSpace),qe=w.colorSpace===_i||we===Pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Je=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let B=0;B<6;B++)!Je&&!H?pe[B]=v(w.image[B],!0,s.maxCubemapSize):pe[B]=H?w.image[B].image:w.image[B],pe[B]=Ze(w,pe[B]);let Te=pe[0],Ie=o.convert(w.format,w.colorSpace),Ce=o.convert(w.type),Qe=S(w.internalFormat,Ie,Ce,w.colorSpace),X=w.isVideoTexture!==!0,Ee=ue.__version===void 0||ae===!0,Ne=Se.dataReady,Ye=A(w,Te);Z(r.TEXTURE_CUBE_MAP,w);let C;if(Je){X&&Ee&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Ye,Qe,Te.width,Te.height);for(let B=0;B<6;B++){C=pe[B].mipmaps;for(let Y=0;Y<C.length;Y++){let re=C[Y];w.format!==yi?Ie!==null?X?Ne&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y,0,0,re.width,re.height,Ie,re.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y,Qe,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ne&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y,0,0,re.width,re.height,Ie,Ce,re.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y,Qe,re.width,re.height,0,Ie,Ce,re.data)}}}else{if(C=w.mipmaps,X&&Ee){C.length>0&&Ye++;let B=it(pe[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Ye,Qe,B.width,B.height)}for(let B=0;B<6;B++)if(H){X?Ne&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,pe[B].width,pe[B].height,Ie,Ce,pe[B].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Qe,pe[B].width,pe[B].height,0,Ie,Ce,pe[B].data);for(let Y=0;Y<C.length;Y++){let De=C[Y].image[B].image;X?Ne&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y+1,0,0,De.width,De.height,Ie,Ce,De.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y+1,Qe,De.width,De.height,0,Ie,Ce,De.data)}}else{X?Ne&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Ie,Ce,pe[B]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,Qe,Ie,Ce,pe[B]);for(let Y=0;Y<C.length;Y++){let re=C[Y];X?Ne&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y+1,0,0,Ie,Ce,re.image[B]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+B,Y+1,Qe,Ie,Ce,re.image[B])}}}g(w)&&m(r.TEXTURE_CUBE_MAP),ue.__version=Se.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function ee(N,w,K,ae,Se,ue){let we=o.convert(K.format,K.colorSpace),Pe=o.convert(K.type),qe=S(K.internalFormat,we,Pe,K.colorSpace),Je=i.get(w),H=i.get(K);if(H.__renderTarget=w,!Je.__hasExternalTextures){let pe=Math.max(1,w.width>>ue),Te=Math.max(1,w.height>>ue);Se===r.TEXTURE_3D||Se===r.TEXTURE_2D_ARRAY?n.texImage3D(Se,ue,qe,pe,Te,w.depth,0,we,Pe,null):n.texImage2D(Se,ue,qe,pe,Te,0,we,Pe,null)}n.bindFramebuffer(r.FRAMEBUFFER,N),me(w)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,Se,H.__webglTexture,0,ge(w)):(Se===r.TEXTURE_2D||Se>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,Se,H.__webglTexture,ue),n.bindFramebuffer(r.FRAMEBUFFER,null)}function de(N,w,K){if(r.bindRenderbuffer(r.RENDERBUFFER,N),w.depthBuffer){let ae=w.depthTexture,Se=ae&&ae.isDepthTexture?ae.type:null,ue=_(w.stencilBuffer,Se),we=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=ge(w);me(w)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe,ue,w.width,w.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe,ue,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ue,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,N)}else{let ae=w.textures;for(let Se=0;Se<ae.length;Se++){let ue=ae[Se],we=o.convert(ue.format,ue.colorSpace),Pe=o.convert(ue.type),qe=S(ue.internalFormat,we,Pe,ue.colorSpace),Je=ge(w);K&&me(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,qe,w.width,w.height):me(w)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je,qe,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,qe,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function oe(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(r.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let Se=ae.__webglTexture,ue=ge(w);if(w.depthTexture.format===Ws)me(w)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Se,0);else if(w.depthTexture.format===ro)me(w)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0,ue):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function xe(N){let w=i.get(N),K=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ae=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let Se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",Se)};ae.addEventListener("dispose",Se),w.__depthDisposeCallback=Se}w.__boundDepthTexture=ae}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let ae=N.texture.mipmaps;ae&&ae.length>0?oe(w.__webglFramebuffer[0],N):oe(w.__webglFramebuffer,N)}else if(K){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=r.createRenderbuffer(),de(w.__webglDepthbuffer[ae],N,!1);else{let Se=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,ue)}}else{let ae=N.texture.mipmaps;if(ae&&ae.length>0?n.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),de(w.__webglDepthbuffer,N,!1);else{let Se=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,ue)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(N,w,K){let ae=i.get(N);w!==void 0&&ee(ae.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&xe(N)}function L(N){let w=N.texture,K=i.get(N),ae=i.get(w);N.addEventListener("dispose",I);let Se=N.textures,ue=N.isWebGLCubeRenderTarget===!0,we=Se.length>1;if(we||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=w.version,a.memory.textures++),ue){K.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[Pe]=[];for(let qe=0;qe<w.mipmaps.length;qe++)K.__webglFramebuffer[Pe][qe]=r.createFramebuffer()}else K.__webglFramebuffer[Pe]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)K.__webglFramebuffer[Pe]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(we)for(let Pe=0,qe=Se.length;Pe<qe;Pe++){let Je=i.get(Se[Pe]);Je.__webglTexture===void 0&&(Je.__webglTexture=r.createTexture(),a.memory.textures++)}if(N.samples>0&&me(N)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Se.length;Pe++){let qe=Se[Pe];K.__webglColorRenderbuffer[Pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[Pe]);let Je=o.convert(qe.format,qe.colorSpace),H=o.convert(qe.type),pe=S(qe.internalFormat,Je,H,qe.colorSpace,N.isXRRenderTarget===!0),Te=ge(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,Te,pe,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,K.__webglColorRenderbuffer[Pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),de(K.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ue){n.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),Z(r.TEXTURE_CUBE_MAP,w);for(let Pe=0;Pe<6;Pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)ee(K.__webglFramebuffer[Pe][qe],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,qe);else ee(K.__webglFramebuffer[Pe],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);g(w)&&m(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(we){for(let Pe=0,qe=Se.length;Pe<qe;Pe++){let Je=Se[Pe],H=i.get(Je),pe=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(pe,H.__webglTexture),Z(pe,Je),ee(K.__webglFramebuffer,N,Je,r.COLOR_ATTACHMENT0+Pe,pe,0),g(Je)&&m(pe)}n.unbindTexture()}else{let Pe=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pe=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Pe,ae.__webglTexture),Z(Pe,w),w.mipmaps&&w.mipmaps.length>0)for(let qe=0;qe<w.mipmaps.length;qe++)ee(K.__webglFramebuffer[qe],N,w,r.COLOR_ATTACHMENT0,Pe,qe);else ee(K.__webglFramebuffer,N,w,r.COLOR_ATTACHMENT0,Pe,0);g(w)&&m(Pe),n.unbindTexture()}N.depthBuffer&&xe(N)}function j(N){let w=N.textures;for(let K=0,ae=w.length;K<ae;K++){let Se=w[K];if(g(Se)){let ue=M(N),we=i.get(Se).__webglTexture;n.bindTexture(ue,we),m(ue),n.unbindTexture()}}}let se=[],W=[];function Q(N){if(N.samples>0){if(me(N)===!1){let w=N.textures,K=N.width,ae=N.height,Se=r.COLOR_BUFFER_BIT,ue=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=i.get(N),Pe=w.length>1;if(Pe)for(let Je=0;Je<w.length;Je++)n.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Je,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Je,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let qe=N.texture.mipmaps;qe&&qe.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Je=0;Je<w.length;Je++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Se|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Se|=r.STENCIL_BUFFER_BIT)),Pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[Je]);let H=i.get(w[Je]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,K,ae,0,0,K,ae,Se,r.NEAREST),l===!0&&(se.length=0,W.length=0,se.push(r.COLOR_ATTACHMENT0+Je),N.depthBuffer&&N.resolveDepthBuffer===!1&&(se.push(ue),W.push(ue),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,W)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Pe)for(let Je=0;Je<w.length;Je++){n.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Je,r.RENDERBUFFER,we.__webglColorRenderbuffer[Je]);let H=i.get(w[Je]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Je,r.TEXTURE_2D,H,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let w=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ge(N){return Math.min(s.maxSamples,N.samples)}function me(N){let w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(N){let w=a.render.frame;f.get(N)!==w&&(f.set(N,w),N.update())}function Ze(N,w){let K=N.colorSpace,ae=N.format,Se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==is&&K!==_i&&(Tt.getTransfer(K)===Dt?(ae!==yi||Se!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function it(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=J,this.setTexture3D=le,this.setTextureCube=ne,this.rebindTextures=Re,this.setupRenderTarget=L,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=me}function ng(r,t){function n(i,s=_i){let o,a=Tt.getTransfer(s);if(i===Fi)return r.UNSIGNED_BYTE;if(i===Zc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return r.BYTE;if(i===Yh)return r.SHORT;if(i===to)return r.UNSIGNED_SHORT;if(i===Yc)return r.INT;if(i===Hr)return r.UNSIGNED_INT;if(i===Oi)return r.FLOAT;if(i===no)return r.HALF_FLOAT;if(i===Jh)return r.ALPHA;if(i===Kh)return r.RGB;if(i===yi)return r.RGBA;if(i===Ws)return r.DEPTH_COMPONENT;if(i===ro)return r.DEPTH_STENCIL;if(i===Jc)return r.RED;if(i===Kc)return r.RED_INTEGER;if(i===jh)return r.RG;if(i===jc)return r.RG_INTEGER;if(i===Qc)return r.RGBA_INTEGER;if(i===aa||i===ca||i===la||i===ha)if(a===Dt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===aa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===aa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===el)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===sl||i===ol)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===rl||i===sl)return a===Dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ol)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===Dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===bl||i===wl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Sl)return a===Dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===El||i===Al||i===Cl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Tl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===El)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===io?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:n}}var ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Xo(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Jt({vertexShader:ig,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Le(new Et(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends ur{constructor(t,n){super();let i=this,s=null,o=1,a=null,c="local-floor",l=1,h=null,f=null,u=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new Su,m={},M=n.getContextAttributes(),S=null,_=null,A=[],R=[],I=new _e,T=null,b=new Cn;b.viewport=new Ot;let y=new Cn;y.viewport=new Ot;let E=[b,y],F=new Uc,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let z=A[D];return z===void 0&&(z=new $s,A[D]=z),z.getTargetRaySpace()},this.getControllerGrip=function(D){let z=A[D];return z===void 0&&(z=new $s,A[D]=z),z.getGripSpace()},this.getHand=function(D){let z=A[D];return z===void 0&&(z=new $s,A[D]=z),z.getHandSpace()};function G(D){let z=R.indexOf(D.inputSource);if(z===-1)return;let ee=A[z];ee!==void 0&&(ee.update(D.inputSource,D.frame,h||a),ee.dispatchEvent({type:D.type,data:D.inputSource}))}function J(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",le);for(let D=0;D<A.length;D++){let z=R[D];z!==null&&(R[D]=null,A[D].disconnect(z))}O=null,k=null,g.reset();for(let D in m)delete m[D];t.setRenderTarget(S),p=null,d=null,u=null,s=null,_=null,U.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(D){h=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",J),s.addEventListener("inputsourceschange",le),M.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,de=null,oe=null;M.depth&&(oe=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ee=M.stencil?ro:Ws,de=M.stencil?io:Hr);let xe={colorFormat:n.RGBA8,depthFormat:oe,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new gi(d.textureWidth,d.textureHeight,{format:yi,type:Fi,depthTexture:new Wo(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,n,ee),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new gi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(c),U.setContext(s),U.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function le(D){for(let z=0;z<D.removed.length;z++){let ee=D.removed[z],de=R.indexOf(ee);de>=0&&(R[de]=null,A[de].disconnect(ee))}for(let z=0;z<D.added.length;z++){let ee=D.added[z],de=R.indexOf(ee);if(de===-1){for(let xe=0;xe<A.length;xe++)if(xe>=R.length){R.push(ee),de=xe;break}else if(R[xe]===null){R[xe]=ee,de=xe;break}if(de===-1)break}let oe=A[de];oe&&oe.connect(ee)}}let ne=new V,ye=new V;function $(D,z,ee){ne.setFromMatrixPosition(z.matrixWorld),ye.setFromMatrixPosition(ee.matrixWorld);let de=ne.distanceTo(ye),oe=z.projectionMatrix.elements,xe=ee.projectionMatrix.elements,Re=oe[14]/(oe[10]-1),L=oe[14]/(oe[10]+1),j=(oe[9]+1)/oe[5],se=(oe[9]-1)/oe[5],W=(oe[8]-1)/oe[0],Q=(xe[8]+1)/xe[0],ge=Re*W,me=Re*Q,be=de/(-W+Q),Ze=be*-W;if(z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Ze),D.translateZ(be),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),oe[10]===-1)D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let it=Re+be,N=L+be,w=ge-Ze,K=me+(de-Ze),ae=j*L/N*it,Se=se*L/N*it;D.projectionMatrix.makePerspective(w,K,ae,Se,it,N),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function q(D,z){z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let z=D.near,ee=D.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),F.near=y.near=b.near=z,F.far=y.far=b.far=ee,(O!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),O=F.near,k=F.far),F.layers.mask=D.layers.mask|6,b.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;let de=D.parent,oe=F.cameras;q(F,de);for(let xe=0;xe<oe.length;xe++)q(oe[xe],de);oe.length===2?$(F,b,y):F.projectionMatrix.copy(b.projectionMatrix),Z(D,F,de)};function Z(D,z,ee){ee===null?D.matrix.copy(z.matrixWorld):(D.matrix.copy(ee.matrixWorld),D.matrix.invert(),D.matrix.multiply(z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(z.projectionMatrix),D.projectionMatrixInverse.copy(z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=ac*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(D){return m[D]};let ce=null;function Me(D,z){if(f=z.getViewerPose(h||a),x=z,f!==null){let ee=f.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let de=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,de=!0);for(let L=0;L<ee.length;L++){let j=ee[L],se=null;if(p!==null)se=p.getViewport(j);else{let Q=u.getViewSubImage(d,j);se=Q.viewport,L===0&&(t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_))}let W=E[L];W===void 0&&(W=new Cn,W.layers.enable(L),W.viewport=new Ot,E[L]=W),W.matrix.fromArray(j.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(j.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(se.x,se.y,se.width,se.height),L===0&&(F.matrix.copy(W.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),de===!0&&F.cameras.push(W)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let L=u.getDepthInformation(ee[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(oe&&oe.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<ee.length;L++){let j=ee[L].camera;if(j){let se=m[j];se||(se=new Xo,m[j]=se);let W=u.getCameraImage(j);se.sourceTexture=W}}}}for(let ee=0;ee<A.length;ee++){let de=R[ee],oe=A[ee];de!==null&&oe!==void 0&&oe.update(de,z,h||a)}ce&&ce(D,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),x=null}let U=new kd;U.setAnimationLoop(Me),this.setAnimationLoop=function(D){ce=D},this.dispose=function(){}}},us=new Nn,sg=new ht;function og(r,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ru(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,S,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),f(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(o(g,m),x(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,us.copy(_),us.x*=-1,us.y*=-1,us.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),g.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(us)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ag(r,t,n,i){let s={},o={},a=[],c=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let _=S.program;i.uniformBlockBinding(M,_)}function h(M,S){let _=s[M.id];_===void 0&&(x(M),_=f(M),s[M.id]=_,M.addEventListener("dispose",g));let A=S.program;i.updateUBOMapping(M,A);let R=t.render.frame;o[M.id]!==R&&(d(M),o[M.id]=R)}function f(M){let S=u();M.__bindingPointIndex=S;let _=r.createBuffer(),A=M.__size,R=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,A,R),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<c;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],_=M.uniforms,A=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let R=0,I=_.length;R<I;R++){let T=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,y=T.length;b<y;b++){let E=T[b];if(p(E,R,b,A)===!0){let F=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],k=0;for(let G=0;G<O.length;G++){let J=O[G],le=v(J);typeof J=="number"||typeof J=="boolean"?(E.__data[0]=J,r.bufferSubData(r.UNIFORM_BUFFER,F+k,E.__data)):J.isMatrix3?(E.__data[0]=J.elements[0],E.__data[1]=J.elements[1],E.__data[2]=J.elements[2],E.__data[3]=0,E.__data[4]=J.elements[3],E.__data[5]=J.elements[4],E.__data[6]=J.elements[5],E.__data[7]=0,E.__data[8]=J.elements[6],E.__data[9]=J.elements[7],E.__data[10]=J.elements[8],E.__data[11]=0):(J.toArray(E.__data,k),k+=le.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,E.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(M,S,_,A){let R=M.value,I=S+"_"+_;if(A[I]===void 0)return typeof R=="number"||typeof R=="boolean"?A[I]=R:A[I]=R.clone(),!0;{let T=A[I];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return A[I]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function x(M){let S=M.uniforms,_=0,A=16;for(let I=0,T=S.length;I<T;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,E=b.length;y<E;y++){let F=b[y],O=Array.isArray(F.value)?F.value:[F.value];for(let k=0,G=O.length;k<G;k++){let J=O[k],le=v(J),ne=_%A,ye=ne%le.boundary,$=ne+ye;_+=ye,$!==0&&A-$<le.storage&&(_+=A-$),F.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=le.storage}}}let R=_%A;return R>0&&(_+=A-R),M.__size=_,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(let M in s)r.deleteBuffer(s[M]);a=[],s={},o={}}return{bind:l,update:h,dispose:m}}var Dl=class{constructor(t={}){let{canvas:n=cd(),context:i=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,M=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Mn;let R=0,I=0,T=null,b=-1,y=null,E=new Ot,F=new Ot,O=null,k=new ze(0),G=0,J=n.width,le=n.height,ne=1,ye=null,$=null,q=new Ot(0,0,J,le),Z=new Ot(0,0,J,le),ce=!1,Me=new Fr,U=!1,D=!1,z=new ht,ee=new V,de=new Ot,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Re(){return T===null?ne:1}let L=i;function j(P,te){return n.getContext(P,te)}try{let P={alpha:!0,depth:s,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",Ne,!1),n.addEventListener("webglcontextrestored",Ye,!1),n.addEventListener("webglcontextcreationerror",C,!1),L===null){let te="webgl2";if(L=j(te,P),L===null)throw j(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let se,W,Q,ge,me,be,Ze,it,N,w,K,ae,Se,ue,we,Pe,qe,Je,H,pe,Te,Ie,Ce,Qe;function X(){se=new T2(L),se.init(),Ie=new ng(L,se),W=new v2(L,se,t,Ie),Q=new eg(L,se),W.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),ge=new C2(L),me=new k3,be=new tg(L,se,Q,me,W,Ie,ge),Ze=new _2(_),it=new w2(_),N=new Up(L),Ce=new g2(L,N),w=new E2(L,N,ge,Ce),K=new P2(L,w,N,ge),H=new R2(L,W,be),Pe=new y2(me),ae=new G3(_,Ze,it,se,W,Ce,Pe),Se=new og(_,me),ue=new H3,we=new $3(se),Je=new m2(_,Ze,it,Q,K,p,l),qe=new j3(_,K,W),Qe=new ag(L,ge,W,Q),pe=new x2(L,se,ge),Te=new A2(L,se,ge),ge.programs=ae.programs,_.capabilities=W,_.extensions=se,_.properties=me,_.renderLists=ue,_.shadowMap=qe,_.state=Q,_.info=ge}X();let Ee=new bu(_,L);this.xr=Ee,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(P){P!==void 0&&(ne=P,this.setSize(J,le,!1))},this.getSize=function(P){return P.set(J,le)},this.setSize=function(P,te,he=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,le=te,n.width=Math.floor(P*ne),n.height=Math.floor(te*ne),he===!0&&(n.style.width=P+"px",n.style.height=te+"px"),this.setViewport(0,0,P,te)},this.getDrawingBufferSize=function(P){return P.set(J*ne,le*ne).floor()},this.setDrawingBufferSize=function(P,te,he){J=P,le=te,ne=he,n.width=Math.floor(P*he),n.height=Math.floor(te*he),this.setViewport(0,0,P,te)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,te,he,fe){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,te,he,fe),Q.viewport(E.copy(q).multiplyScalar(ne).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,te,he,fe){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,te,he,fe),Q.scissor(F.copy(Z).multiplyScalar(ne).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){Q.setScissorTest(ce=P)},this.setOpaqueSort=function(P){ye=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(P=!0,te=!0,he=!0){let fe=0;if(P){let ie=!1;if(T!==null){let Oe=T.texture.format;ie=Oe===Qc||Oe===jc||Oe===Kc}if(ie){let Oe=T.texture.type,$e=Oe===Fi||Oe===Hr||Oe===to||Oe===io||Oe===Zc||Oe===$c,nt=Je.getClearColor(),tt=Je.getClearAlpha(),lt=nt.r,ut=nt.g,ot=nt.b;$e?(x[0]=lt,x[1]=ut,x[2]=ot,x[3]=tt,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=lt,v[1]=ut,v[2]=ot,v[3]=tt,L.clearBufferiv(L.COLOR,0,v))}else fe|=L.COLOR_BUFFER_BIT}te&&(fe|=L.DEPTH_BUFFER_BIT),he&&(fe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Ne,!1),n.removeEventListener("webglcontextrestored",Ye,!1),n.removeEventListener("webglcontextcreationerror",C,!1),Je.dispose(),ue.dispose(),we.dispose(),me.dispose(),Ze.dispose(),it.dispose(),K.dispose(),Ce.dispose(),Qe.dispose(),ae.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Fe),Ee.removeEventListener("sessionend",He),Ke.stop()};function Ne(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=ge.autoReset,te=qe.enabled,he=qe.autoUpdate,fe=qe.needsUpdate,ie=qe.type;X(),ge.autoReset=P,qe.enabled=te,qe.autoUpdate=he,qe.needsUpdate=fe,qe.type=ie}function C(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function B(P){let te=P.target;te.removeEventListener("dispose",B),Y(te)}function Y(P){re(P),me.remove(P)}function re(P){let te=me.get(P).programs;te!==void 0&&(te.forEach(function(he){ae.releaseProgram(he)}),P.isShaderMaterial&&ae.releaseShaderCache(P))}this.renderBufferDirect=function(P,te,he,fe,ie,Oe){te===null&&(te=oe);let $e=ie.isMesh&&ie.matrixWorld.determinant()<0,nt=wt(P,te,he,fe,ie);Q.setMaterial(fe,$e);let tt=he.index,lt=1;if(fe.wireframe===!0){if(tt=w.getWireframeAttribute(he),tt===void 0)return;lt=2}let ut=he.drawRange,ot=he.attributes.position,Mt=ut.start*lt,Lt=(ut.start+ut.count)*lt;Oe!==null&&(Mt=Math.max(Mt,Oe.start*lt),Lt=Math.min(Lt,(Oe.start+Oe.count)*lt)),tt!==null?(Mt=Math.max(Mt,0),Lt=Math.min(Lt,tt.count)):ot!=null&&(Mt=Math.max(Mt,0),Lt=Math.min(Lt,ot.count));let jt=Lt-Mt;if(jt<0||jt===1/0)return;Ce.setup(ie,fe,nt,he,tt);let kt,Ft=pe;if(tt!==null&&(kt=N.get(tt),Ft=Te,Ft.setIndex(kt)),ie.isMesh)fe.wireframe===!0?(Q.setLineWidth(fe.wireframeLinewidth*Re()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(ie.isLine){let at=fe.linewidth;at===void 0&&(at=1),Q.setLineWidth(at*Re()),ie.isLineSegments?Ft.setMode(L.LINES):ie.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else ie.isPoints?Ft.setMode(L.POINTS):ie.isSprite&&Ft.setMode(L.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let at=ie._multiDrawStarts,Yt=ie._multiDrawCounts,Ct=ie._multiDrawCount,Jn=tt?N.get(tt).bytesPerElement:1,ws=me.get(fe).currentProgram.getUniforms();for(let Kn=0;Kn<Ct;Kn++)ws.setValue(L,"_gl_DrawID",Kn),Ft.render(at[Kn]/Jn,Yt[Kn])}else if(ie.isInstancedMesh)Ft.renderInstances(Mt,jt,ie.count);else if(he.isInstancedBufferGeometry){let at=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Yt=Math.min(he.instanceCount,at);Ft.renderInstances(Mt,jt,Yt)}else Ft.render(Mt,jt)};function De(P,te,he){P.transparent===!0&&P.side===yt&&P.forceSinglePass===!1?(P.side=hn,P.needsUpdate=!0,dn(P,te,he),P.side=hr,P.needsUpdate=!0,dn(P,te,he),P.side=yt):dn(P,te,he)}this.compile=function(P,te,he=null){he===null&&(he=P),m=we.get(he),m.init(te),S.push(m),he.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),P!==he&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(te.layers)&&(m.pushLight(ie),ie.castShadow&&m.pushShadow(ie))}),m.setupLights();let fe=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Oe=ie.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){let nt=Oe[$e];De(nt,he,ie),fe.add(nt)}else De(Oe,he,ie),fe.add(Oe)}),m=S.pop(),fe},this.compileAsync=function(P,te,he=null){let fe=this.compile(P,te,he);return new Promise(ie=>{function Oe(){if(fe.forEach(function($e){me.get($e).currentProgram.isReady()&&fe.delete($e)}),fe.size===0){ie(P);return}setTimeout(Oe,10)}se.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let ke=null;function Ae(P){ke&&ke(P)}function Fe(){Ke.stop()}function He(){Ke.start()}let Ke=new kd;Ke.setAnimationLoop(Ae),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(P){ke=P,Ee.setAnimationLoop(P),P===null?Ke.stop():Ke.start()},Ee.addEventListener("sessionstart",Fe),Ee.addEventListener("sessionend",He),this.render=function(P,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(te),te=Ee.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,te,T),m=we.get(P,S.length),m.init(te),S.push(m),z.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Me.setFromProjectionMatrix(z,Li,te.reversedDepth),D=this.localClippingEnabled,U=Pe.init(this.clippingPlanes,D),g=ue.get(P,M.length),g.init(),M.push(g),Ee.enabled===!0&&Ee.isPresenting===!0){let Oe=_.xr.getDepthSensingMesh();Oe!==null&&mt(Oe,te,-1/0,_.sortObjects)}mt(P,te,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ye,$),xe=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,xe&&Je.addToRenderList(g,P),this.info.render.frame++,U===!0&&Pe.beginShadows();let he=m.state.shadowsArray;qe.render(he,P,te),U===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let fe=g.opaque,ie=g.transmissive;if(m.setupLights(),te.isArrayCamera){let Oe=te.cameras;if(ie.length>0)for(let $e=0,nt=Oe.length;$e<nt;$e++){let tt=Oe[$e];Rt(fe,ie,P,tt)}xe&&Je.render(P);for(let $e=0,nt=Oe.length;$e<nt;$e++){let tt=Oe[$e];je(g,P,tt,tt.viewport)}}else ie.length>0&&Rt(fe,ie,P,te),xe&&Je.render(P),je(g,P,te);T!==null&&I===0&&(be.updateMultisampleRenderTarget(T),be.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(_,P,te),Ce.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],U===!0&&Pe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function mt(P,te,he,fe){if(P.visible===!1)return;if(P.layers.test(te.layers)){if(P.isGroup)he=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(te);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Me.intersectsSprite(P)){fe&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);let $e=K.update(P),nt=P.material;nt.visible&&g.push(P,$e,nt,he,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Me.intersectsObject(P))){let $e=K.update(P),nt=P.material;if(fe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),de.copy($e.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(nt)){let tt=$e.groups;for(let lt=0,ut=tt.length;lt<ut;lt++){let ot=tt[lt],Mt=nt[ot.materialIndex];Mt&&Mt.visible&&g.push(P,$e,Mt,he,de.z,ot)}}else nt.visible&&g.push(P,$e,nt,he,de.z,null)}}let Oe=P.children;for(let $e=0,nt=Oe.length;$e<nt;$e++)mt(Oe[$e],te,he,fe)}function je(P,te,he,fe){let ie=P.opaque,Oe=P.transmissive,$e=P.transparent;m.setupLightsView(he),U===!0&&Pe.setGlobalState(_.clippingPlanes,he),fe&&Q.viewport(E.copy(fe)),ie.length>0&&St(ie,te,he),Oe.length>0&&St(Oe,te,he),$e.length>0&&St($e,te,he),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Rt(P,te,he,fe){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[fe.id]===void 0&&(m.state.transmissionRenderTarget[fe.id]=new gi(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?no:Fi,minFilter:Vr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let Oe=m.state.transmissionRenderTarget[fe.id],$e=fe.viewport||E;Oe.setSize($e.z*_.transmissionResolutionScale,$e.w*_.transmissionResolutionScale);let nt=_.getRenderTarget(),tt=_.getActiveCubeFace(),lt=_.getActiveMipmapLevel();_.setRenderTarget(Oe),_.getClearColor(k),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),xe&&Je.render(he);let ut=_.toneMapping;_.toneMapping=xr;let ot=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),m.setupLightsView(fe),U===!0&&Pe.setGlobalState(_.clippingPlanes,fe),St(P,he,fe),be.updateMultisampleRenderTarget(Oe),be.updateRenderTargetMipmap(Oe),se.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Lt=0,jt=te.length;Lt<jt;Lt++){let kt=te[Lt],Ft=kt.object,at=kt.geometry,Yt=kt.material,Ct=kt.group;if(Yt.side===yt&&Ft.layers.test(fe.layers)){let Jn=Yt.side;Yt.side=hn,Yt.needsUpdate=!0,At(Ft,he,fe,at,Yt,Ct),Yt.side=Jn,Yt.needsUpdate=!0,Mt=!0}}Mt===!0&&(be.updateMultisampleRenderTarget(Oe),be.updateRenderTargetMipmap(Oe))}_.setRenderTarget(nt,tt,lt),_.setClearColor(k,G),ot!==void 0&&(fe.viewport=ot),_.toneMapping=ut}function St(P,te,he){let fe=te.isScene===!0?te.overrideMaterial:null;for(let ie=0,Oe=P.length;ie<Oe;ie++){let $e=P[ie],nt=$e.object,tt=$e.geometry,lt=$e.group,ut=$e.material;ut.allowOverride===!0&&fe!==null&&(ut=fe),nt.layers.test(he.layers)&&At(nt,te,he,tt,ut,lt)}}function At(P,te,he,fe,ie,Oe){P.onBeforeRender(_,te,he,fe,ie,Oe),P.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(_,te,he,fe,P,Oe),ie.transparent===!0&&ie.side===yt&&ie.forceSinglePass===!1?(ie.side=hn,ie.needsUpdate=!0,_.renderBufferDirect(he,te,fe,ie,P,Oe),ie.side=hr,ie.needsUpdate=!0,_.renderBufferDirect(he,te,fe,ie,P,Oe),ie.side=yt):_.renderBufferDirect(he,te,fe,ie,P,Oe),P.onAfterRender(_,te,he,fe,ie,Oe)}function dn(P,te,he){te.isScene!==!0&&(te=oe);let fe=me.get(P),ie=m.state.lights,Oe=m.state.shadowsArray,$e=ie.state.version,nt=ae.getParameters(P,ie.state,Oe,te,he),tt=ae.getProgramCacheKey(nt),lt=fe.programs;fe.environment=P.isMeshStandardMaterial?te.environment:null,fe.fog=te.fog,fe.envMap=(P.isMeshStandardMaterial?it:Ze).get(P.envMap||fe.environment),fe.envMapRotation=fe.environment!==null&&P.envMap===null?te.environmentRotation:P.envMapRotation,lt===void 0&&(P.addEventListener("dispose",B),lt=new Map,fe.programs=lt);let ut=lt.get(tt);if(ut!==void 0){if(fe.currentProgram===ut&&fe.lightsStateVersion===$e)return _t(P,nt),ut}else nt.uniforms=ae.getUniforms(P),P.onBeforeCompile(nt,_),ut=ae.acquireProgram(nt,tt),lt.set(tt,ut),fe.uniforms=nt.uniforms;let ot=fe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ot.clippingPlanes=Pe.uniform),_t(P,nt),fe.needsLights=$n(P),fe.lightsStateVersion=$e,fe.needsLights&&(ot.ambientLightColor.value=ie.state.ambient,ot.lightProbe.value=ie.state.probe,ot.directionalLights.value=ie.state.directional,ot.directionalLightShadows.value=ie.state.directionalShadow,ot.spotLights.value=ie.state.spot,ot.spotLightShadows.value=ie.state.spotShadow,ot.rectAreaLights.value=ie.state.rectArea,ot.ltc_1.value=ie.state.rectAreaLTC1,ot.ltc_2.value=ie.state.rectAreaLTC2,ot.pointLights.value=ie.state.point,ot.pointLightShadows.value=ie.state.pointShadow,ot.hemisphereLights.value=ie.state.hemi,ot.directionalShadowMap.value=ie.state.directionalShadowMap,ot.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ot.spotShadowMap.value=ie.state.spotShadowMap,ot.spotLightMatrix.value=ie.state.spotLightMatrix,ot.spotLightMap.value=ie.state.spotLightMap,ot.pointShadowMap.value=ie.state.pointShadowMap,ot.pointShadowMatrix.value=ie.state.pointShadowMatrix),fe.currentProgram=ut,fe.uniformsList=null,ut}function fi(P){if(P.uniformsList===null){let te=P.currentProgram.getUniforms();P.uniformsList=ao.seqWithValue(te.seq,P.uniforms)}return P.uniformsList}function _t(P,te){let he=me.get(P);he.outputColorSpace=te.outputColorSpace,he.batching=te.batching,he.batchingColor=te.batchingColor,he.instancing=te.instancing,he.instancingColor=te.instancingColor,he.instancingMorph=te.instancingMorph,he.skinning=te.skinning,he.morphTargets=te.morphTargets,he.morphNormals=te.morphNormals,he.morphColors=te.morphColors,he.morphTargetsCount=te.morphTargetsCount,he.numClippingPlanes=te.numClippingPlanes,he.numIntersection=te.numClipIntersection,he.vertexAlphas=te.vertexAlphas,he.vertexTangents=te.vertexTangents,he.toneMapping=te.toneMapping}function wt(P,te,he,fe,ie){te.isScene!==!0&&(te=oe),be.resetTextureUnits();let Oe=te.fog,$e=fe.isMeshStandardMaterial?te.environment:null,nt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:is,tt=(fe.isMeshStandardMaterial?it:Ze).get(fe.envMap||$e),lt=fe.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ut=!!he.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),ot=!!he.morphAttributes.position,Mt=!!he.morphAttributes.normal,Lt=!!he.morphAttributes.color,jt=xr;fe.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(jt=_.toneMapping);let kt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,Ft=kt!==void 0?kt.length:0,at=me.get(fe),Yt=m.state.lights;if(U===!0&&(D===!0||P!==y)){let Ln=P===y&&fe.id===b;Pe.setState(fe,P,Ln)}let Ct=!1;fe.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Yt.state.version||at.outputColorSpace!==nt||ie.isBatchedMesh&&at.batching===!1||!ie.isBatchedMesh&&at.batching===!0||ie.isBatchedMesh&&at.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&at.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&at.instancing===!1||!ie.isInstancedMesh&&at.instancing===!0||ie.isSkinnedMesh&&at.skinning===!1||!ie.isSkinnedMesh&&at.skinning===!0||ie.isInstancedMesh&&at.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&at.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&at.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&at.instancingMorph===!1&&ie.morphTexture!==null||at.envMap!==tt||fe.fog===!0&&at.fog!==Oe||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==Pe.numPlanes||at.numIntersection!==Pe.numIntersection)||at.vertexAlphas!==lt||at.vertexTangents!==ut||at.morphTargets!==ot||at.morphNormals!==Mt||at.morphColors!==Lt||at.toneMapping!==jt||at.morphTargetsCount!==Ft)&&(Ct=!0):(Ct=!0,at.__version=fe.version);let Jn=at.currentProgram;Ct===!0&&(Jn=dn(fe,te,ie));let ws=!1,Kn=!1,xo=!1,Zt=Jn.getUniforms(),di=at.uniforms;if(Q.useProgram(Jn.program)&&(ws=!0,Kn=!0,xo=!0),fe.id!==b&&(b=fe.id,Kn=!0),ws||y!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Zt.setValue(L,"projectionMatrix",P.projectionMatrix),Zt.setValue(L,"viewMatrix",P.matrixWorldInverse);let Gn=Zt.map.cameraPosition;Gn!==void 0&&Gn.setValue(L,ee.setFromMatrixPosition(P.matrixWorld)),W.logarithmicDepthBuffer&&Zt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&Zt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Kn=!0,xo=!0)}if(ie.isSkinnedMesh){Zt.setOptional(L,ie,"bindMatrix"),Zt.setOptional(L,ie,"bindMatrixInverse");let Ln=ie.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Zt.setValue(L,"boneTexture",Ln.boneTexture,be))}ie.isBatchedMesh&&(Zt.setOptional(L,ie,"batchingTexture"),Zt.setValue(L,"batchingTexture",ie._matricesTexture,be),Zt.setOptional(L,ie,"batchingIdTexture"),Zt.setValue(L,"batchingIdTexture",ie._indirectTexture,be),Zt.setOptional(L,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Zt.setValue(L,"batchingColorTexture",ie._colorsTexture,be));let pi=he.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&H.update(ie,he,Jn),(Kn||at.receiveShadow!==ie.receiveShadow)&&(at.receiveShadow=ie.receiveShadow,Zt.setValue(L,"receiveShadow",ie.receiveShadow)),fe.isMeshGouraudMaterial&&fe.envMap!==null&&(di.envMap.value=tt,di.flipEnvMap.value=tt.isCubeTexture&&tt.isRenderTargetTexture===!1?-1:1),fe.isMeshStandardMaterial&&fe.envMap===null&&te.environment!==null&&(di.envMapIntensity.value=te.environmentIntensity),Kn&&(Zt.setValue(L,"toneMappingExposure",_.toneMappingExposure),at.needsLights&&_n(di,xo),Oe&&fe.fog===!0&&Se.refreshFogUniforms(di,Oe),Se.refreshMaterialUniforms(di,fe,ne,le,m.state.transmissionRenderTarget[P.id]),ao.upload(L,fi(at),di,be)),fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(ao.upload(L,fi(at),di,be),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&Zt.setValue(L,"center",ie.center),Zt.setValue(L,"modelViewMatrix",ie.modelViewMatrix),Zt.setValue(L,"normalMatrix",ie.normalMatrix),Zt.setValue(L,"modelMatrix",ie.matrixWorld),fe.isShaderMaterial||fe.isRawShaderMaterial){let Ln=fe.uniformsGroups;for(let Gn=0,jl=Ln.length;Gn<jl;Gn++){let $r=Ln[Gn];Qe.update($r,Jn),Qe.bind($r,Jn)}}return Jn}function _n(P,te){P.ambientLightColor.needsUpdate=te,P.lightProbe.needsUpdate=te,P.directionalLights.needsUpdate=te,P.directionalLightShadows.needsUpdate=te,P.pointLights.needsUpdate=te,P.pointLightShadows.needsUpdate=te,P.spotLights.needsUpdate=te,P.spotLightShadows.needsUpdate=te,P.rectAreaLights.needsUpdate=te,P.hemisphereLights.needsUpdate=te}function $n(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,te,he){let fe=me.get(P);fe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),me.get(P.texture).__webglTexture=te,me.get(P.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:he,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,te){let he=me.get(P);he.__webglFramebuffer=te,he.__useDefaultFramebuffer=te===void 0};let Ss=L.createFramebuffer();this.setRenderTarget=function(P,te=0,he=0){T=P,R=te,I=he;let fe=!0,ie=null,Oe=!1,$e=!1;if(P){let tt=me.get(P);if(tt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),fe=!1;else if(tt.__webglFramebuffer===void 0)be.setupRenderTarget(P);else if(tt.__hasExternalTextures)be.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(tt.__boundDepthTexture!==ot){if(ot!==null&&me.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(P)}}let lt=P.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&($e=!0);let ut=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[te])?ie=ut[te][he]:ie=ut[te],Oe=!0):P.samples>0&&be.useMultisampledRTT(P)===!1?ie=me.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?ie=ut[he]:ie=ut,E.copy(P.viewport),F.copy(P.scissor),O=P.scissorTest}else E.copy(q).multiplyScalar(ne).floor(),F.copy(Z).multiplyScalar(ne).floor(),O=ce;if(he!==0&&(ie=Ss),Q.bindFramebuffer(L.FRAMEBUFFER,ie)&&fe&&Q.drawBuffers(P,ie),Q.viewport(E),Q.scissor(F),Q.setScissorTest(O),Oe){let tt=me.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+te,tt.__webglTexture,he)}else if($e){let tt=te;for(let lt=0;lt<P.textures.length;lt++){let ut=me.get(P.textures[lt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+lt,ut.__webglTexture,he,tt)}}else if(P!==null&&he!==0){let tt=me.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,tt.__webglTexture,he)}b=-1},this.readRenderTargetPixels=function(P,te,he,fe,ie,Oe,$e,nt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt){Q.bindFramebuffer(L.FRAMEBUFFER,tt);try{let lt=P.textures[nt],ut=lt.format,ot=lt.type;if(!W.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=P.width-fe&&he>=0&&he<=P.height-ie&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+nt),L.readPixels(te,he,fe,ie,Ie.convert(ut),Ie.convert(ot),Oe))}finally{let lt=T!==null?me.get(T).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(P,te,he,fe,ie,Oe,$e,nt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt)if(te>=0&&te<=P.width-fe&&he>=0&&he<=P.height-ie){Q.bindFramebuffer(L.FRAMEBUFFER,tt);let lt=P.textures[nt],ut=lt.format,ot=lt.type;if(!W.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.bufferData(L.PIXEL_PACK_BUFFER,Oe.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+nt),L.readPixels(te,he,fe,ie,Ie.convert(ut),Ie.convert(ot),0);let Lt=T!==null?me.get(T).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Lt);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ld(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Mt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Oe),L.deleteBuffer(Mt),L.deleteSync(jt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,te=null,he=0){let fe=Math.pow(2,-he),ie=Math.floor(P.image.width*fe),Oe=Math.floor(P.image.height*fe),$e=te!==null?te.x:0,nt=te!==null?te.y:0;be.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,he,0,0,$e,nt,ie,Oe),Q.unbindTexture()};let bs=L.createFramebuffer(),v0=L.createFramebuffer();this.copyTextureToTexture=function(P,te,he=null,fe=null,ie=0,Oe=null){Oe===null&&(ie!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Oe=ie,ie=0):Oe=0);let $e,nt,tt,lt,ut,ot,Mt,Lt,jt,kt=P.isCompressedTexture?P.mipmaps[Oe]:P.image;if(he!==null)$e=he.max.x-he.min.x,nt=he.max.y-he.min.y,tt=he.isBox3?he.max.z-he.min.z:1,lt=he.min.x,ut=he.min.y,ot=he.isBox3?he.min.z:0;else{let pi=Math.pow(2,-ie);$e=Math.floor(kt.width*pi),nt=Math.floor(kt.height*pi),P.isDataArrayTexture?tt=kt.depth:P.isData3DTexture?tt=Math.floor(kt.depth*pi):tt=1,lt=0,ut=0,ot=0}fe!==null?(Mt=fe.x,Lt=fe.y,jt=fe.z):(Mt=0,Lt=0,jt=0);let Ft=Ie.convert(te.format),at=Ie.convert(te.type),Yt;te.isData3DTexture?(be.setTexture3D(te,0),Yt=L.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(be.setTexture2DArray(te,0),Yt=L.TEXTURE_2D_ARRAY):(be.setTexture2D(te,0),Yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,te.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,te.unpackAlignment);let Ct=L.getParameter(L.UNPACK_ROW_LENGTH),Jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ws=L.getParameter(L.UNPACK_SKIP_PIXELS),Kn=L.getParameter(L.UNPACK_SKIP_ROWS),xo=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,kt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,kt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ot);let Zt=P.isDataArrayTexture||P.isData3DTexture,di=te.isDataArrayTexture||te.isData3DTexture;if(P.isDepthTexture){let pi=me.get(P),Ln=me.get(te),Gn=me.get(pi.__renderTarget),jl=me.get(Ln.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let $r=0;$r<tt;$r++)Zt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.get(P).__webglTexture,ie,ot+$r),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.get(te).__webglTexture,Oe,jt+$r)),L.blitFramebuffer(lt,ut,$e,nt,Mt,Lt,$e,nt,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||me.has(P)){let pi=me.get(P),Ln=me.get(te);Q.bindFramebuffer(L.READ_FRAMEBUFFER,bs),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,v0);for(let Gn=0;Gn<tt;Gn++)Zt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pi.__webglTexture,ie,ot+Gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pi.__webglTexture,ie),di?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ln.__webglTexture,Oe,jt+Gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ln.__webglTexture,Oe),ie!==0?L.blitFramebuffer(lt,ut,$e,nt,Mt,Lt,$e,nt,L.COLOR_BUFFER_BIT,L.NEAREST):di?L.copyTexSubImage3D(Yt,Oe,Mt,Lt,jt+Gn,lt,ut,$e,nt):L.copyTexSubImage2D(Yt,Oe,Mt,Lt,lt,ut,$e,nt);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else di?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Yt,Oe,Mt,Lt,jt,$e,nt,tt,Ft,at,kt.data):te.isCompressedArrayTexture?L.compressedTexSubImage3D(Yt,Oe,Mt,Lt,jt,$e,nt,tt,Ft,kt.data):L.texSubImage3D(Yt,Oe,Mt,Lt,jt,$e,nt,tt,Ft,at,kt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Oe,Mt,Lt,$e,nt,Ft,at,kt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Oe,Mt,Lt,kt.width,kt.height,Ft,kt.data):L.texSubImage2D(L.TEXTURE_2D,Oe,Mt,Lt,$e,nt,Ft,at,kt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ws),L.pixelStorei(L.UNPACK_SKIP_ROWS,Kn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xo),Oe===0&&te.generateMipmaps&&L.generateMipmap(Yt),Q.unbindTexture()},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&be.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?be.setTextureCube(P,0):P.isData3DTexture?be.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?be.setTexture2DArray(P,0):be.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){R=0,I=0,T=null,Q.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Tt._getUnpackColorSpace()}};var qt={};Vu(qt,{AV:()=>xn,GL_AV:()=>Tu,RODA:()=>ii,RUIDO:()=>zt,V:()=>wn,agua:()=>gs,arvore:()=>hg,aviao:()=>Hn,bosque:()=>yr,caixas:()=>oi,ceu:()=>ri,chao:()=>Wn,clamp:()=>Si,comAv:()=>$d,cortina:()=>fg,fachada:()=>si,fatias:()=>Bl,fumaca:()=>Ki,funde:()=>Fl,junta:()=>rn,luz:()=>Fn,luzGuia:()=>cg,mat:()=>ps,mergeGeometries:()=>Pt,mix:()=>Yd,mt:()=>In,palmeiras:()=>fa,pinta:()=>Ji,pista:()=>da,planta:()=>ug,poeSombra:()=>ms,pontos:()=>xs,predio:()=>Gi,quadras:()=>On,recebeSombra:()=>Eu,silhueta:()=>Zd,sm:()=>lo,sombra:()=>vs,sorte:()=>vr,tela:()=>It});function Pt(r,t=!1){let n=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),s=new Set(Object.keys(r[0].morphAttributes)),o={},a={},c=r[0].morphTargetsRelative,l=new dt,h=0;for(let f=0;f<r.length;++f){let u=r[f],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(n){let f=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+f);f+=r[d].attributes.position.count}l.setIndex(u)}for(let f in o){let u=qd(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);let x=qd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function qd(r){let t,n,i,s=-1,o=0;for(let h=0;h<r.length;++h){let f=r[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*n}let a=new t(o),c=new Nt(a,n,i),l=0;for(let h=0;h<r.length;++h){let f=r[h];if(f.isInterleavedBufferAttribute){let u=l/n;for(let d=0,p=f.count;d<p;d++)for(let x=0;x<n;x++){let v=f.getComponent(d,x);c.setComponent(d+u,x,v)}}else a.set(f.array,l);l+=f.count*n}return s!==void 0&&(c.gpuType=s),c}var wn=(...r)=>new V(...r),Si=(r,t=0,n=1)=>Math.min(n,Math.max(t,r)),lo=(r,t,n)=>(n=Si((n-r)/(t-r)),n*n*(3-2*n)),Yd=(r,t,n)=>r+(t-r)*n,vr=r=>()=>((r=Math.imul(r^r>>>15,2246822519)^Math.imul(r^r>>>13,3266489917))>>>0)/4294967296,ps=(r,t={})=>new ft({color:r,roughness:.7,metalness:0,...t}),It=(r,t,n)=>{let i=document.createElement("canvas");i.width=r,i.height=t,n(i.getContext("2d"),r,t);let s=new Ho(i);return s.colorSpace=Mn,s.anisotropy=8,s},zt=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let r="shadowmap_pars_fragment",t=gt[r],n=t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),i=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",n);n>0&&i>n&&(gt[r]=t.slice(0,n)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+t.slice(i))}function Ji(r,t,n){r=r.index?r.toNonIndexed():r,n&&r.applyMatrix4(n),r.deleteAttribute("uv"),r.computeVertexNormals();let i=new ze(t),s=r.attributes.position.count,o=new Float32Array(s*3);for(let a=0;a<s;a++)o.set([i.r,i.g,i.b],a*3);return r.setAttribute("color",new Nt(o,3)),r}var In=(r=0,t=0,n=0,i=0,s=0,o=0,a=1)=>new ht().compose(wn(r,t,n),new en().setFromEuler(new Nn(i,s,o)),Array.isArray(a)?wn(...a):wn(a,a,a)),rn=(r,t={})=>new Le(Pt(r),new ft({vertexColors:!0,roughness:.75,...t}));function Ul(r){let t=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=t.length,i=[],s=[];r.forEach(c=>t.forEach(([l,h])=>{let f=l*c.c,u=h*c.e;i.push(...c.v?[c.x+u,c.y,c.z-f]:[c.x,c.y+u,c.z-f])}));for(let c=0;c<r.length-1;c++)for(let l=0;l<n;l++){let h=c*n+l,f=c*n+(l+1)%n;s.push(h,f,h+n,f,f+n,h+n)}let o=(r.length-1)*n;for(let c=1;c<n-1;c++)s.push(o,o+c,o+c+1,0,c+1,c);let a=new dt;return a.setAttribute("position",new We(i,3)),a.setIndex(s),a.computeVertexNormals(),a}var Nl=()=>Nl.t??=It(64,64,r=>{let t=r.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffffffb0"),t.addColorStop(1,"#fff0"),r.fillStyle=t,r.fillRect(0,0,64,64)}),Fn=(r,t=.1)=>{let n=new on(new cn({map:Nl(),color:r,blending:gr,transparent:!0,depthWrite:!1}));return n.scale.setScalar(t),n};function Hn({ca:r="#205B5B",cb:t="#E2AE53",nome:n="SAES",q:i=1}={}){let s=new pt,o=56,a=2.1,c=.13,l=y=>{let E=Si(y/.13),F=Si((1-y)/.3);return c*Math.pow(Math.sin(Math.PI/2*E),.62)*(1-.93*Math.pow(1-F,1.7))},h=[];for(let y=0;y<=o;y++){let E=y/o;h.push(new _e(Math.max(8e-4,l(1-E)),-a/2+a*E))}let f=new bn(h,40);f.rotateX(Math.PI/2);let u=f.attributes.position;for(let y=0;y<u.count;y++){let E=(u.getZ(y)+a/2)/a;E<.3&&u.setY(y,u.getY(y)+Math.pow(1-E/.3,1.6)*.085)}f.computeVertexNormals();let d=It(1024*i,2560*i,(y,E,F)=>{y.scale(i,i),E/=i,F/=i,y.fillStyle="#f7f8f8",y.fillRect(0,0,E,F),y.fillStyle="#c9d2d4",y.fillRect(0,0,E*.09,F),y.fillRect(E*.91,0,E*.09,F);for(let O of[1,-1]){let k=G=>E*(O>0?G:1-G);y.fillStyle=r,y.beginPath(),y.moveTo(k(.15),F*.2),y.lineTo(k(.2),F*.12),y.lineTo(k(.205),F),y.lineTo(k(.1),F),y.fill(),y.fillStyle=t,y.fillRect(Math.min(k(.21),k(.223)),F*.13,E*.013,F),y.fillStyle="#1b2b33";for(let G=0;G<44;G++)G===13||G===30||(y.beginPath(),y.roundRect(k(.303)-11,F*(.17+G*.0148),22,17,7),y.fill());y.strokeStyle="#9aa8ab",y.lineWidth=3;for(let G of[.125,.36,.61,.83])y.strokeRect(Math.min(k(.24),k(.34)),F*G,E*.1,F*.022);y.save(),y.translate(k(.375),F*.235),y.rotate(O*Math.PI/2),y.fillStyle=r,y.font='700 118px "Exo 2","Trebuchet MS",sans-serif',y.textAlign=O>0?"left":"right",y.textBaseline="middle",y.fillText(n,0,0),y.restore()}y.fillStyle="#0f1d24";for(let[O,k]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])y.beginPath(),y.moveTo(E*O,F*.058),y.lineTo(E*k,F*.058),y.lineTo(E*(k+(k>.5?-.006:.006)*0),F*.082),y.lineTo(E*O,F*.082),y.fill()}),p=new Le(f,new ft({map:d,roughness:.28,metalness:.05}));s.add(p);let x=ps("#eef1f2",{roughness:.35,metalness:.1}),v=ps(r,{roughness:.35}),g=ps(t,{roughness:.35,metalness:.2}),m=ps("#20282c",{roughness:.6}),M=ps("#aeb9bd",{roughness:.3,metalness:.6}),S=(y,E,F=s)=>{let O=new Le(y,E);return F.add(O),O},_=[],A=[];for(let y of[1,-1]){let E=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*y,y:-.045,z:.13,c:.4,e:.05},{x:1.02*y,y:.03,z:-.27,c:.15,e:.02},{x:1.07*y,y:.045,z:-.31,c:.11,e:.014}];S(Ul(y>0?E:E.map(ce=>ce)),x).material.side=yt,S(Ul([{x:1.07*y,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*y,y:.17,z:-.4,c:.06,e:.01,v:1}]),g).material.side=yt,S(Ul([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*y,y:.13,z:-.95,c:.1,e:.012}]),x);let F=new pt;F.position.set(.34*y,-.045,-.25),F.rotation.y=.3*y;let O=S(new ve(.52,.012,.1),x,F);O.position.z=-.05,s.add(F),_.push(F);let k=new pt;k.position.set(.4*y,-.015,-.12),k.rotation.y=.32*y;let G=S(new ve(.3,.008,.07),M,k);G.position.z=-.035,s.add(k),A.push(k);let J=new pt;J.position.set(.36*y,-.135,.2),s.add(J);let le=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(ce=>new _e(...ce)),ne=new bn(le,28);ne.rotateX(Math.PI/2),S(ne,v,J).material.side=yt;let ye=S(new ln(.066,.009,10,28),M,J);ye.position.z=.147;let $=new pt;$.position.z=.12;for(let ce=0;ce<14;ce++){let Me=S(new ve(.012,.052,.004),M,$);Me.position.set(-Math.sin(ce*.4488)*.03,Math.cos(ce*.4488)*.03,0),Me.rotation.z=ce*.4488,Me.rotateY(.6)}S(new nn(.018,.04,12).rotateX(Math.PI/2),g,$);let q=S(new qi(.058,24),m,J);q.position.z=.105,J.add($),(s.userData.fans??=[]).push($),S(new ve(.012,.075,.26),x,J).position.set(0,.085,-.04)}for(let[y,E,F]of[[0,.3,v],[.3,.42,g]]){let O=k=>({x:0,y:.09+k,z:-.6-k*.72,c:.32-k*.36,e:.03-k*.03,v:1});S(Ul([O(y),O(E)]),F).material.side=yt}let R=new pt;s.add(R);let I=(y,E,F,O)=>{let k=S(new Be(O,O,.026,18).rotateZ(Math.PI/2),m,R);k.position.set(y,E,F),S(new Be(O*.5,O*.5,.028,12).rotateZ(Math.PI/2),M,R).position.copy(k.position)};for(let y of[1,-1]){S(new Be(.012,.012,.15,8),M,R).position.set(.17*y,-.145,-.1);for(let O of[-.022,.022])for(let k of[-.055,-.145])I(.17*y+O,-.212,k,.032);S(new ve(.05,.012,.1),M,R).position.set(.17*y,-.212,-.1)}S(new Be(.009,.009,.13,8),M,R).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let T=[Fn("#ff4038",.12),Fn("#35e07a",.12),Fn("#fff",.2),Fn("#ff3b30",.13),Fn("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((y,E)=>{T[E].position.set(...y),s.add(T[E])}),s.traverse(y=>{y.isMesh&&(y.castShadow=!0)}),s.userData.estado=(y,{gear:E=0,flap:F=0,spoil:O=0,farol:k=0}={})=>{R.visible=E>.02,R.scale.set(1,Math.max(.02,E),1),R.position.y=(1-E)*-.05,_.forEach(G=>G.rotation.x=-F*.55),A.forEach(G=>G.rotation.x=O*.95),s.userData.fans.forEach(G=>G.rotation.z=y*23),T[2].visible=y*1.1%1<.09,T[3].visible=(y+.4)*1.1%1<.1,T[4].visible=k>.1};let b=new pt;return b.add(s),b.userData=s.userData,b}var ii=.244;function ri(r,t,n,i,s){let o=new Jt({side:hn,depthWrite:!1,uniforms:{a:{value:new ze(r)},b:{value:new ze(t)},c:{value:new ze(n)},s:{value:i},k:{value:new ze(s)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:zt+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Le(new ct(900,40,24),o);return a.frustumCulled=!1,a.renderOrder=5,a}var xn={p:{value:new Ot(0,99,-99,0)},r:{value:new Ot(0,99,-99,0)},s:{value:null},l:{value:wn(0,1,0)},e:{value:3.3},h:{value:-9}},Zd=()=>xn.s.value??=It(256,256,(r,t)=>{r.fillStyle="#000",r.fillRect(0,0,t,t),r.filter="blur(1.6px)",r.fillStyle="#fff",r.translate(128,128),r.beginPath(),r.ellipse(0,0,8.5,98,0,0,7),r.fill();for(let n of[1,-1])r.beginPath(),r.moveTo(0,-26),r.lineTo(n*100,22),r.lineTo(n*102,34),r.lineTo(n*26,24),r.lineTo(0,30),r.fill(),r.beginPath(),r.moveTo(0,76),r.lineTo(n*37,92),r.lineTo(n*37,99),r.lineTo(0,96),r.fill(),r.beginPath(),r.ellipse(n*34,-12,6.5,14,0,0,7),r.fill()}),Tu=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE,avH;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
/* sobre copas e telhados baixos, projeta no ch\xE3o pelo olhar da c\xE2mera: o contorno do avi\xE3o n\xE3o se quebra */
vec3 avQ(vec3 w){vec3 d=w-cameraPosition;return avH<-1.||w.y>4.5||d.y>-.001?w:cameraPosition+d*((avH-cameraPosition.y)/d.y);}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,$d=r=>{r.uniforms.avP=xn.p,r.uniforms.avR=xn.r,r.uniforms.avS=xn.s,r.uniforms.avL=xn.l,r.uniforms.avE=xn.e,r.uniforms.avH=xn.h},Eu=r=>{let t=new Set;r.traverse(n=>{if(n.isMesh)for(let i of[].concat(n.material)){if(!i.isMeshStandardMaterial||t.has(i))continue;t.add(i);let s=i.onBeforeCompile,o=i.customProgramCacheKey(),a=Object.hasOwn(i,"customProgramCacheKey");i.onBeforeCompile=function(c,l){if(s?.call(i,c,l),c.fragmentShader.includes("avP"))return;$d(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let h=!c.fragmentShader.includes("#include <aomap_fragment>");c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+Tu),h||(c.fragmentShader=c.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.75*sombraAv(avQ(avW));reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;}
#include <aomap_fragment>`)),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=1.-"+(h?".70":".56")+`*sombraAv(avQ(avW));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>(a?o:s?.toString()||"")+"_av"}})},cg=(r,t,n,i=0,s=0)=>{r.updateMatrixWorld();let o=t.clone().project(r),a=wn(Si(o.x+(r.aspect>.8?Yd(-.22,.24,lo(.35,-.25,o.y)):0),-.6,.6),Si(Math.min(n,o.y-.26),-.84,0),.5).unproject(r).sub(r.position),c=a.y<-1e-4?(i-r.position.y)/a.y:1e4,l=Math.hypot(a.x,a.z),h=Si(l*c,s,60)/l;return wn(t.x-r.position.x-a.x*h,t.y-i,t.z-r.position.z-a.z*h).divideScalar(t.y-i)},ms=(r,t,n,i=3.3,s=-9)=>{Zd(),xn.h.value=s,xn.e.value=i,xn.p.value.set(r.x,r.y,r.z,t),xn.l.value.copy(n)};function gs(r,t,n,i,s,o){let a=new Jt({uniforms:{t:{value:0},f:{value:new ze(r)},r:{value:new ze(t)},s:{value:n},k:{value:new ze(i)},n:{value:new ze(s)},l:{value:o},avP:xn.p,avR:xn.r,avS:xn.s,avL:xn.l,avE:xn.e,avH:xn.h},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:zt+Tu+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Le(new Et(1800,1800).rotateX(-Math.PI/2),a)}function Wn(r,t,n,i,s=0){let o=new Kt(new dr(r.map(h=>new _e(h[0],-h[1]))).getPoints(r.length*7)),a=new gn(o,{depth:t,bevelEnabled:!0,bevelSize:1.1,bevelThickness:t*.6,bevelSegments:2,curveSegments:4});a.rotateX(-Math.PI/2),a.translate(0,s-t*1.6,0);let c=ps(n,{roughness:1});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),h.uniforms.ld={value:new ze(i)},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+zt).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(s-t*.42).toFixed(3)+","+(s-t*.03).toFixed(3)+",wq.y));")},c.customProgramCacheKey=()=>"chao"+t+"_"+s;let l=new Le(a,c);return l.receiveShadow=!0,l}function Jd(){return Jd.t??=It(2048,512,r=>{let t=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],n=vr(21);t.forEach(([i,s,o],a)=>{let c=a*256;r.save(),r.beginPath(),r.rect(c,0,256,512),r.clip(),r.fillStyle=s,r.fillRect(c,0,256,120),r.fillStyle="#0003",r.fillRect(c,104,256,16),r.fillStyle=o,r.font="700 62px Georgia,serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,c+128,56,224);let l=r.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),r.fillStyle=a===6?"#1b2a3a":a===2?"#d9d3c8":l,r.fillRect(c,120,256,392),r.fillStyle="#fff4cf";for(let f=0;f<5;f++)r.beginPath(),r.arc(c+28+f*50,146,8,0,7),r.fill(),r.fillRect(c+27+f*50,120,2,22);let h=(f,u,d,p)=>{r.fillStyle=p,r.beginPath(),r.roundRect(f-d*.13,u-d*.8,d*.26,d*.8,d*.1),r.fill(),r.fillStyle="#8a5c42",r.beginPath(),r.arc(f,u-d*.9,d*.1,0,7),r.fill()};if(a===1||a===6||a===7||a===3)for(let f=0;f<3;f++){let u=236+f*82;r.fillStyle=a===6?"#0c141c":"#5a3c22",r.fillRect(c+10,u,236,8);for(let d=0;d<14;d++){let p=22+n()*34,x=11+n()*4;if(a===6){if(d%3)continue;r.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][d/3&3],r.fillRect(c+14+d*16.6,u-46,42,34),r.fillStyle="#fff6",r.fillRect(c+18+d*16.6,u-42,16,8)}else a===7?(r.fillStyle=["#d99a4e","#b9742c","#eec27f"][d%3],r.beginPath(),r.ellipse(c+22+d*16.4,u-9,10,9,0,0,7),r.fill()):(r.fillStyle=`hsl(${n()*360|0} ${a===3?70:42}% ${36+n()*26}%)`,r.fillRect(c+14+d*16.4,u-p,x,p))}}if(a===2)for(let f=0;f<4;f++){let u=c+40+f*58;r.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][f],r.beginPath(),r.moveTo(u-20,300),r.lineTo(u+20,300),r.lineTo(u+15,372),r.lineTo(u+25,440),r.lineTo(u-25,440),r.lineTo(u-15,372),r.fill(),r.fillStyle="#b9b2a6",r.fillRect(u-4,276,8,26),r.beginPath(),r.arc(u,266,13,0,7),r.fill(),r.fillRect(u-3,440,6,46)}if(a===4)for(let f=0;f<70;f++)r.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][f%5],r.beginPath(),r.arc(c+14+n()*228,330+n()*130,6+n()*9,0,7),r.fill(),f%4===0&&(r.fillStyle="#3f7a35",r.fillRect(c+14+n()*228,360+n()*100,5,40));if(a===0||a===5){for(let f=0;f<3;f++)r.fillStyle="#4a2f1c",r.fillRect(c+26+f*80,402,48,7),r.fillRect(c+47+f*80,408,6,74);for(let f=0;f<5;f++)h(c+30+f*49,470+f%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][f])}else for(let f=0;f<2;f++)h(c+70+f*110,500,170,["#2a2e35","#6b3c34"][f]);r.fillStyle="#0004",r.fillRect(c,488,256,24),r.restore()})})}function si(r={value:.3},{esc:t=1,sol:n=wn(-.7,.4,-.5),tinta:i="#ffc987",loja:s=0}={}){let o=new ft({roughness:.86,metalness:0});return o.onBeforeCompile=a=>{a.uniforms.uL=r,a.uniforms.uT={value:new ze(i)},a.uniforms.uS={value:n.clone().normalize()},a.uniforms.uE={value:t},a.uniforms.uJ={value:s},s&&(a.uniforms.uV={value:Jd()}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${s?"uniform sampler2D uV;":""}${zt}
 float cx(vec2 g,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,g)*(1.-smoothstep(b-w,b+w,g));return s.x*s.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 an=abs(fN);jan=ace=esp=0.;jit=vec2(0.);cAce=uT;
 if(an.y<.5&&fE.y>.7*uE){bool X=an.x>an.z;float W=X?fE.z:fE.x,L=(X?fP.z:fP.x)+W*.5,Y=fP.y+fE.y*.5;vec3 v=normalize(fV),tg=X?vec3(0,0,1):vec3(1,0,0);float vn=max(dot(v,fN),.1),sn=dot(fL,fN);vec2 vt=vec2(dot(v,tg),v.y)/vn;vt*=min(1.,1.35/max(length(vt),.01));vec2 st=vec2(dot(fL,tg),fL.y)/max(sn,.15);
  float gl=step(vColor.r+.012,vColor.b),gf=.30*uJ;bool tr=uJ>0.&&fB<.6&&Y<gf;
  vec2 cel=(gl>.5?vec2(.27,.50):fS<.35?vec2(.42,.52):fS<.7?vec2(.34,.50):vec2(.60,.54))*uE,mg0=gl>.5?vec2(.045,.0):fS<.35?vec2(.24,.20):fS<.7?vec2(.20,.13):vec2(.09,.24);
  if(tr){cel=vec2(.46,gf);mg0=vec2(.05,.10);Y=min(Y,gf*.999);}else if(uJ>0.&&fB<.6)Y-=gf;
  cel.x=W/max(1.,floor(W/cel.x+.5));cel.y=max(cel.y*.5,(fE.y-(uJ>0.&&fB<.6?gf:0.))/max(1.,floor((fE.y-(uJ>0.&&fB<.6?gf:0.))/cel.y+.5)));if(tr)cel.y=gf;
  vec2 p=vec2(L,Y)/cel,id=floor(p),g=fract(p),fw=fwidth(p)+1e-4,lo=mg0,hi=1.-mg0;if(gl>.5)lo.y=.24;if(tr){lo.y=.08;hi.y=.70;}
  float k=smoothstep(.40,1.,max(fw.x,fw.y)),r=h2(id+fS*91.),r2=h2(id*1.7+fS*37.+3.),dp=(gl>.5?.02:.085)*uE;if(tr)dp=.05;
  vec2 q=g-vt*dp/cel*(1.-k);float ab=cx(g,lo,hi,fw),vi=ab*cx(q,lo,hi,fw+.004),som=sn>0.?1.-cx(q+st*dp/cel,lo,hi,fw+.03):1.;
  vec2 u=(q-lo)/(hi-lo);vec3 base=diffuseColor.rgb;
  if(k>.97){float md=(hi.x-lo.x)*(hi.y-lo.y);vec3 vd=gl>.5?vColor*.68:vec3(.052,.085,.102);if(gl>.5)base=mix(vec3(.17,.20,.22),base,.35);diffuseColor.rgb=mix(base*.96,vd,md*.92)*(fB<1.?mix(.60,1.,smoothstep(-.3*uE,3.2*uE,fP.y+fE.y*.5)):1.);jan=md;ace=md*uL*.72;esp=jan*(gl>.5?1.:.55);}else{
  // parede: tijolo ou pedra, faixas de andar, manchas de chuva
  float fino=1.-smoothstep(.15,.6,max(fw.x,fw.y)*3.);vec2 tj=vec2(L,Y)/(vec2(.075,.028)*uE);tj.x+=.5*mod(floor(tj.y),2.);vec2 tw=fwidth(tj);float ju=max(1.-smoothstep(.0,.16+tw.y,min(fract(tj.y),1.-fract(tj.y))),1.-smoothstep(.0,.07+tw.x,min(fract(tj.x),1.-fract(tj.x))));ju*=1.-smoothstep(.2,.7,max(tw.x,tw.y));
  base*=mix(1.,.80+.30*h2(floor(tj)),(1.-smoothstep(.3,1.,tw.y))*(1.-gl))*(1.-.30*ju*(1.-gl));base*=.86+.24*n2(vec2(L*3.1/uE+fS*50.,Y*.42/uE))+.06*n2(vec2(L,Y)*14./uE);
  float faixa=step(.86,fract((id.y+.5)/8.+fS));base*=1.+.10*faixa*(1.-gl);float peit=smoothstep(lo.y-.11-fw.y,lo.y-.09,g.y)*(1.-smoothstep(lo.y-.02,lo.y+fw.y,g.y))*step(lo.x-.05,g.x)*step(g.x,hi.x+.05);base*=1.+.34*peit*(1.-gl)*(1.-k);
  float sob=smoothstep(lo.y-.26,lo.y-.10,g.y)*(1.-smoothstep(lo.y-.11,lo.y-.09,g.y));base*=1.-.22*sob*(1.-gl)*(1.-k);
  if(gl>.5)base=mix(vec3(.17,.20,.22),base,.35);
  // vidro com persiana, caixilho e interior
  vec3 vid=mix(vec3(.030,.055,.070),vec3(.075,.115,.135),r2);float per=step(.45,r)*step(1.-(r-.35)*1.05,u.y)*(1.-gl);vec3 pc=mix(vec3(.62,.57,.48),vec3(.74,.73,.70),r2)*(.86+.14*step(.5,fract(u.y*18.)));vid=mix(vid,pc*.62,per*(tr?0.:1.));
  float cai=max(1.-smoothstep(.02,.02+fw.x*1.6,abs(u.x-.5)),1.-smoothstep(.025,.025+fw.y*1.6,abs(u.y-.52)))*(1.-gl)*(tr?.0:1.);vid=mix(vid,base*.75,cai*.8*(1.-k));
  if(gl>.5)vid=mix(vColor*.55,vColor*.8,r2);
  float acl=step(1.-uL,fract(r*7.3+r2*3.1)),bri=(.45+.75*r2);cAce=mix(uT,mix(vec3(1.,.78,.50),vec3(.80,.90,1.),step(.80,r2)),.65);
  float med=(hi.x-lo.x)*(hi.y-lo.y);
  vec3 vao=base*(.40+.25*step(0.,sn)*(1.-som)); vec3 cor=mix(base,mix(vao,vid,vi/max(ab,.001)),ab);
  jan=mix(vi*(1.-cai*.8*(1.-k))*(1.-per*.65),med,k);ace=mix(vi*acl*bri*(1.-cai)*(.62+.5*u.y),med*uL*.72,k);
  cor=mix(cor,mix(base,vid,med*.92),k);cor*=1.-.45*som*vi*(1.-gl)*(1.-k);
${s?"if(tr){float sg=X?-sign(fN.x):sign(fN.z),lx=sg*L/.92+floor(fS*9.),lj=floor(lx),ix=floor(h2(vec2(lj,fS*3.))*7.99);vec2 dx=vec2(sg*dFdx(L)/7.36,dFdx(Y)/.42),dy=vec2(sg*dFdy(L)/7.36,dFdy(Y)/.42);float fl=clamp(sg*(q.x-g.x)*cel.x/.92+fract(lx),.004,.996);vec3 le=textureGrad(uV,vec2((ix+clamp(fract(lx),.004,.996))/8.,1.-(1.-clamp((g.y-hi.y-.02)/.22,0.,1.))*.234),dx,dy).rgb,inn=textureGrad(uV,vec2((ix+fl)/8.,clamp(u.y,.01,.99)*.75),dx,dy).rgb;le*=le;inn*=inn;float to=step(hi.y+.02,g.y)*step(g.y,.94);cor=mix(cor,le,to);cor=mix(cor,inn*.35,vi);cAce=mix(inn,le,to);ace=vi*(.55+uL)*.85+to*.22;jan=vi*.34;}":""}
  esp=jan*(gl>.5?1.:.55);jit=(vec2(r,r2)-.5)*(gl>.5?.030:.05)*jan*(1.-k*.6);
  float bx=fB<1.?smoothstep(-.3*uE,3.2*uE,fP.y+fE.y*.5):1.;cor*=mix(.60,1.,bx);diffuseColor.rgb=cor;}
 }else if(an.y>.5){float n=n2(fP.xz*5./uE);diffuseColor.rgb=mix(diffuseColor.rgb*.42,vec3(.17,.17,.17),.6)*(.75+.5*n);}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.07,jan);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=esp*.82;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 up=normalize((viewMatrix*vec4(0,1,0,0)).xyz),tv=normalize(cross(up,normal)+1e-5);normal=normalize(normal+tv*jit.x+up*jit.y);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},o.customProgramCacheKey=()=>"fachada"+(s?1:0),o}function oi(r,t){let n=new mn(new ve(1,1,1),t,r.length),i=new Bt,s=new ze;return r.forEach((o,a)=>{i.position.set(o.x,o.y+o.h/2,o.z),i.rotation.set(0,o.r||0,0),i.scale.set(o.w,o.h,o.d),i.updateMatrix(),n.setMatrixAt(a,i.matrix),n.setColorAt(a,s.set(o.c))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function Bl(r,t,n,i=s=>s.z){let s=new pt,o=new Map;return r.forEach(a=>{let c=Math.floor(i(a)/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}),[...o.keys()].sort((a,c)=>a-c).forEach(a=>{let c=n(o.get(a).sort((l,h)=>i(l)-i(h)));for(let l of[].concat(c))l.computeBoundingSphere?.(),l.frustumCulled=!0,s.add(l)}),s}var lg=new vi({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),On=(r,t,n=10,i=!0)=>Bl(r,n,s=>{let o=oi(s,t);if(!i)return o;let a=new mn(o.geometry,lg,s.length);return a.instanceMatrix=o.instanceMatrix,a.renderOrder=-1,[o,a]});function Gi(r,t,n,i,s,o,a,c,l,h=0,f=1,u=0){let d=u,p=o,x=a,v=Math.cos(h),g=Math.sin(h),m=(b,y)=>[i+b*v+y*g,s-b*g+y*v],M=(b,y,E,F,O,k,G)=>{let[J,le]=m(b,y);t.push({x:J,y:E,z:le,w:F,d:O,h:k,c:G,r:h})},S=new ze(l),_=S.b>S.r+.012,A=_?c>9*f&&n()>.6?2:1:c>9*f?3:c>5*f?2:1,R=_?"#59656a":"#"+S.clone().lerp(new ze("#e8e0d0"),.45).getHexString();for(let b=0;b<A;b++){let y=A===1?c:c*[.56,.28,.16][b]/(A===2?.84:1);r.push({x:i,y:d,z:s,w:p,d:x,h:y,c:l,r:h}),d+=y,_||(M(0,0,d-.1*f,p+.15*f,x+.15*f,.07*f,R),M(0,0,d-.03*f,p+.23*f,x+.23*f,.05*f,R));for(let E of[1,-1])M(E*(p/2-.03*f),0,d,.06*f,x,.16*f,R),M(0,E*(x/2-.03*f),d,p,.06*f,.16*f,R);b<A-1&&(p*=.78,x*=.78)}let I=t.length,T=n();M(p*.12,-x*.1,d,p*.4,x*.36,(.3+T*.35)*f,"#8d8a83");for(let b=0;b<3;b++)M((n()-.5)*p*.7,(n()-.5)*x*.7,d,(.16+n()*.2)*f,(.14+n()*.16)*f,(.1+n()*.14)*f,n()>.5?"#a7adac":"#767c7d");T>.6&&M(-p*.22,x*.2,d,p*.18,x*.18,.36*f,"#6d7a7c"),c>8*f&&T>.35&&(M(0,0,d,.05*f,.05*f,c*.15,"#c5cccd"),M(0,0,d,.12*f,.12*f,c*.05,"#aab2b3"));for(let b=I+1;b<t.length;b++)t[b].mi=1;return d}var Ki=()=>Ki.t??=It(128,128,r=>{let t=r.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#fffc"),t.addColorStop(.5,"#fff5"),t.addColorStop(1,"#fff0"),r.fillStyle=t,r.fillRect(0,0,128,128)});function Fl(r){r.updateMatrixWorld(!0);let t=r.matrixWorld.clone().invert(),n=new Map,i=[];r.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(t.clone().multiply(o.matrixWorld));for(let h of Object.keys(a.attributes))["position","normal","uv","color"].includes(h)||a.deleteAttribute(h);let c=o.material,l=c.map?c.uuid:[c.color?.getHex(),c.roughness,c.metalness,c.side,c.vertexColors,c.emissive?.getHex(),!!a.attributes.uv].join();n.has(l)||n.set(l,{m:c,l:[]}),n.get(l).l.push(a)}else o.isSprite&&i.push(o)});let s=new pt;for(let{m:o,l:a}of n.values()){let c=new Le(Pt(a),o);c.castShadow=c.receiveShadow=!0,s.add(c)}for(let o of i){let a=new on(o.material);o.getWorldPosition(a.position).applyMatrix4(t),a.scale.copy(o.scale),s.add(a)}return s.position.copy(r.position),s.quaternion.copy(r.quaternion),s.scale.copy(r.scale),s}function fa(r){let t=It(256,64,(l,h,f)=>{let u=vr(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,f/2),l.lineTo(h-6,f/2),l.stroke();for(let d=0;d<60;d++){let p=d/60,x=(f/2-2)*Math.sin(Math.PI*Math.min(1,.12+p*.92))**.6,v=150+u()*90|0;l.strokeStyle=`rgb(${v},${v},${v})`,l.lineWidth=2.6;for(let g of[1,-1])l.beginPath(),l.moveTo(p*h,f/2),l.quadraticCurveTo(p*h+9,f/2+g*x*.5,p*h+20,f/2+g*x),l.stroke()}}),n=[],i=[],s=[],o=vr(5);for(let l=0;l<24;l++){let h=l*2.399,f=.95-1.55*(l/24)+o()*.12,u=[];for(let d=0;d<=5;d++){let p=d/5,x=1.12*p;u.push(wn(x*Math.cos(f*(1-p*.6)),x*Math.sin(f)*.75-.7*p*p*p,0))}for(let d=0;d<5;d++)for(let p of[1,-1]){let x=u[d],v=u[d+1],g=.115,m=(_,A,R)=>{let I=wn(_.x,_.y-Math.abs(R)*.42,R*g).applyAxisAngle(wn(0,1,0),h);n.push(I.x+.02,I.y+2.02,I.z);let T=wn(-.25,1,R*.5).applyAxisAngle(wn(0,1,0),h).normalize();i.push(T.x,T.y,T.z),s.push(A,.5+R*.5)},M=d/5,S=(d+1)/5;m(x,M,0),m(v,S,0),m(v,S,p),m(x,M,0),m(v,S,p),m(x,M,p)}}let a=new dt;a.setAttribute("position",new We(n,3)),a.setAttribute("normal",new We(i,3)),a.setAttribute("uv",new We(s,2));let c=[];for(let l=0;l<9;l++){let h=l*.225,f=.058-.0022*l+.012*(l===0);c.push(Ji(new Be(f*.9,f*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",In(.02*Math.sin(h),h+.112,0)))}for(let l=0;l<6;l++)c.push(Ji(new ct(.05,6,5),"#7a5a2c",In(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return Bl(r,24,l=>[[a,new ft({map:t,alphaTest:.4,side:yt,roughness:.8,color:"#a6c574"})],[Pt(c),new ft({vertexColors:!0,roughness:.95})]].map(([h,f])=>{let u=new mn(h,f,l.length),d=new Bt;return l.forEach(([p,x,v,g],m)=>{d.position.set(p,x,v),d.rotation.set(.04*Math.sin(m*3),m*2.4,.05*Math.cos(m*5)),d.scale.setScalar(g),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}),u.castShadow=!0,u}),l=>l[2])}function hg(){return Pt([Ji(new Be(.05,.08,.6,6),"#6b5238",In(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([r,t,n,i],s)=>Ji(new zr(i,1),["#3d6b35","#4b7c3c","#457438","#568744"][s],In(r,t,n,s,s*2,0,[1,.86,1])))])}function ug(r,t){let n=new mn(r,new ft({vertexColors:!0,roughness:.95,side:yt}),t.length),i=new Bt;return t.forEach(([s,o,a,c],l)=>{i.position.set(s,o,a),i.rotation.y=l*2.4,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(l,i.matrix)}),n.castShadow=!0,n.frustumCulled=!1,n}function da(r,t,n){let i=new pt,s=new ft({roughness:.8});s.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${zt}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(r/2).toFixed(1)}-abs(wq.y),W=${(t/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},s.customProgramCacheKey=()=>"pista"+r+"_"+t;let o=new Le(new Et(t,r).rotateX(-Math.PI/2),s);o.receiveShadow=!0,i.add(o),n.forEach((u,d)=>{let p=It(256,512,(v,g,m)=>{v.fillStyle="#d6d4cc",v.font="700 300px Arial,sans-serif",v.textAlign="center",v.save(),v.translate(g/2,m*.82),v.scale(.72,1.75),v.fillText(u,0,0),v.restore();let M=vr(d+4);v.globalCompositeOperation="destination-out";for(let S=0;S<900;S++)v.fillStyle=`rgba(0,0,0,${M()*.35})`,v.fillRect(M()*g,M()*m,2+M()*5,4+M()*26)}),x=new Le(new Et(1.9,3.6).rotateX(-Math.PI/2),new ft({map:p,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));x.position.set(0,.004,(d?1:-1)*(r/2-8.4)),x.rotation.y=d?0:Math.PI,x.receiveShadow=!0,i.add(x)});let a=[],c=[],l=new ze,h=[];for(let u=-r/2;u<=r/2;u+=3.4)for(let d of[1,-1]){let p=d*(t/2+.16);h.push(Ji(new Be(.018,.026,.07,8),"#d8a024",In(p,.035,u))),a.push(p,.085,u),l.set(u>r*.36?"#ffb347":"#ffe9bf"),c.push(l.r,l.g,l.b)}for(let u=0;u<9;u++)for(let[d,p]of[[-r/2-.3,"#3dff8f"],[r/2+.3,"#ff4438"]])a.push((u-4)*t/8,.07,d),l.set(p),c.push(l.r,l.g,l.b);i.add(rn(h));let f=new dt;return f.setAttribute("position",new We(a,3)),f.setAttribute("color",new We(c,3)),i.add(new Or(f,new fr({size:.17,map:Nl(),vertexColors:!0,transparent:!0,blending:gr,depthWrite:!1}))),i}var xs=(r,t)=>{let n=new dt;n.setAttribute("position",new We(new Float32Array(r*3),3)),n.setAttribute("color",new We(new Float32Array(r*3),3));let i=new Or(n,new fr({size:t,map:Nl(),vertexColors:!0,transparent:!0,blending:gr,depthWrite:!1}));return i.frustumCulled=!1,i};function fg(){let r=new Jt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new ze("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:zt+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),t=new tn;return t.add(new Le(new Et(2,2),r)),t.children[0].frustumCulled=!1,{s:t,m:r}}function vs(r,t,n,i,s=2048){let o=new Yi(t,n);o.castShadow=!0,o.shadow.mapSize.set(s,s);let a=o.shadow.camera;return a.left=a.bottom=-34,a.right=a.top=34,a.near=1,a.far=160,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,o.userData.dir=i.clone(),o.userData.segue=c=>{o.target.position.copy(c),o.position.copy(c).addScaledVector(o.userData.dir,80),o.target.updateMatrixWorld()},o}function yr({cores:r=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:t=164,fatia:n=8}={}){let i=It(256,256,(v,g)=>{let m=vr(77);for(let M=0;M<95;M++){let S=Math.sqrt(m())*104,_=m()*6.3,A=135+m()*85|0;v.save(),v.translate(128+Math.cos(_)*S,128+Math.sin(_)*S),v.rotate(m()*6.3),v.fillStyle=`rgb(${A},${A},${A})`,v.beginPath(),v.moveTo(-23,0),v.quadraticCurveTo(0,-19,24,0),v.quadraticCurveTo(0,19,-23,0),v.fill(),v.restore()}}),s=[],o=[],a=[],c=[],l=vr(19),h=[];for(let v=0;v<9;v++){let g=v*2.4,m=v?.24+.09*(v%3):0;h.push([Math.cos(g)*m,.68+v%4*.13,Math.sin(g)*m,.21+.06*(v*7%4)/3])}for(let v=0;v<117;v++){let g=h[v%9],m=l()*2-1,M=l()*6.3,S=Math.sqrt(1-m*m),_=wn(S*Math.cos(M),m*.8,S*Math.sin(M)).normalize(),A=wn(g[0],g[1],g[2]).addScaledVector(_,g[3]*(.72+l()*.35)),R=wn(l()-.5,l()-.5,l()-.5).normalize(),I=R.clone().cross(_).normalize(),T=_.clone().cross(I).addScaledVector(_,(l()-.5)*1.2).normalize(),b=.135+l()*.05,y=Si(.55+(A.y-.55)*.75,.45,1),E=A.clone().sub(wn(0,.72,0)).normalize().lerp(_,.45).normalize();for(let[F,O]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let k=A.clone().addScaledVector(I,F*b).addScaledVector(T,O*b);s.push(k.x,k.y,k.z),o.push(E.x,E.y,E.z),a.push((F+1)/2,(O+1)/2),c.push(y,y,y)}}let f=new dt;f.setAttribute("position",new We(s,3)),f.setAttribute("normal",new We(o,3)),f.setAttribute("uv",new We(a,2)),f.setAttribute("color",new We(c,3));let u=new dt;{let v=s.length/3,g=[];for(let m=0;m<v;m+=18)for(let M=0;M<6;M++)g.push(m+M);for(let[m,M,S]of[["position",s,3],["normal",o,3],["uv",a,2],["color",c,3]]){let _=[];for(let A=0;A<g.length;A+=6){let R=[0,1,2].map(I=>(M[g[A]*S+I]+M[g[A+2]*S+I])/2);for(let I=0;I<6;I++)for(let T=0;T<S;T++){let b=M[g[A+I]*S+T];_.push(m==="position"?R[T]+(b-R[T])*1.4:b)}}u.setAttribute(m,new We(_,S))}}let d=Pt(h.map((v,g)=>Ji(new zr(v[3]*.56,1),"#5f5f5f",In(v[0],v[1],v[2],g,g*2)))),p=Pt([Ji(new Be(.02,.042,.62,7),"#54412f",In(0,.31,0)),Ji(new Be(.01,.02,.36,5),"#54412f",In(.09,.6,0,0,0,-.6)),Ji(new Be(.01,.02,.36,5),"#54412f",In(-.08,.62,.04,.3,0,.6))]),x=[1,2,0].map(v=>{let g=new ft({vertexColors:!0,roughness:.95,...v===1?{map:i,alphaTest:.42,side:yt}:{}});return v===1&&(g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),g});return v=>Bl(v,n,g=>{let m=[],M=new Bt,S=new ze;return[[f,1],[d,2],[p,0]].forEach(([_,A],R)=>{if(A===2&&Math.abs(g[0][2]-148)<10)return;let I=new mn(A===1&&g[0][2]>t?u:_,x[R],g.length);g.forEach((T,b)=>{M.position.set(T[0],T[1],T[2]),M.rotation.y=b*2.4,M.scale.set(T[3],T[3]*(.9+b%5*.07),T[3]),M.updateMatrix(),I.setMatrixAt(b,M.matrix),A&&I.setColorAt(b,S.set(r[T[4]??(b*7+(b>>3))%7]).multiplyScalar(.75+b%4*.1))}),I.castShadow=I.receiveShadow=!0,m.push(I)}),m},g=>g[2])}var{V:dg,mt:Dn,pinta:pg,mat:Ol,mix:Tx}=qt,Au=(r,t)=>{let n=atob(r),i=new Uint8Array(n.length);for(let s=0;s<n.length;s++)i[s]=n.charCodeAt(s);return new t(i.buffer)},uo=zt+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function mg(){let r=new ft({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return r.defines={PATINA:1},r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+uo+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},r}var gg=r=>{r=r.index?r.toNonIndexed():r,r.deleteAttribute("uv");let t=r.attributes.position.count,n=new Float32Array(t).fill(.92);return r.setAttribute("oc",new Nt(n,1)),r};function ho(r,t=[.62,.34],n=1){let i=Ol(r,{roughness:.95});return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+uo).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${t[0]},${t[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},i.customProgramCacheKey=()=>"pedra"+t,i}function zl(){let r=new pt,t=window.ESTATUA,n=mg(),i=new pt;i.position.y=8.05,r.add(i);let s=(g,m,M=i)=>{let S=new Le(g,m);return S.castShadow=S.receiveShadow=!0,M.add(S),S};{let g=Au(t.p,Int16Array),m=Au(t.n,Int8Array),M=g.length/3,S=new Float32Array(M*3),_=new Float32Array(M*3),A=new Float32Array(M);for(let I=0;I<M;I++){for(let T=0;T<3;T++)S[I*3+T]=g[I*3+T]/4e3,_[I*3+T]=m[I*4+T]/127;A[I]=m[I*4+3]/127}let R=new dt;R.setAttribute("position",new Nt(S,3)),R.setAttribute("normal",new Nt(_,3)),R.setAttribute("oc",new Nt(A,1)),R.setIndex(new Nt(Au(t.i,Uint16Array),1)),s(R,n)}let o=[],a=(g,m)=>{g=gg(g),m&&g.applyMatrix4(m),o.push(g)};{let g=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(M=>new _e(...M)),m=Dn(0,5.155,-.035,-.13);a(new bn(g,56,-2,4),m);for(let M=0;M<7;M++){let S=(M-3)*.4,_=new nn(.036,.7,4,1);_.scale(1,1,.55),_.translate(0,.35,0),a(_,m.clone().multiply(Dn(Math.sin(S*1.1)*.27,.09+Math.cos(S)*.03,.03+.21*Math.cos(S*1.1),.38*Math.cos(S),0,-S*1.02)))}}{let g=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(T=>new _e(...T)),m=new bn(g,40),M=m.attributes.position;for(let T=0;T<M.count;T++){let b=M.getY(T);if(b>-.28&&b<.09){let y=Math.atan2(M.getZ(T),M.getX(T)),E=1+.1*Math.cos(y*12);M.setX(T,M.getX(T)*E),M.setZ(T,M.getZ(T)*E)}}m.computeVertexNormals();let S=Dn(-.872,5.8,.125,.07,0,.05);a(m,S),a(new ln(.2,.0075,6,40).rotateX(Math.PI/2),S.clone().multiply(Dn(0,.43,0)));for(let T=0;T<26;T++)a(new Be(.0045,.0045,.09,5),S.clone().multiply(Dn(Math.cos(T*.2417)*.2,.385,Math.sin(T*.2417)*.2)));let _=new ct(1,44,40),A=_.attributes.position;for(let T=0;T<A.count;T++){let b=dg().fromBufferAttribute(A,T),y=(b.y+1)/2,E=Math.atan2(b.z,b.x),F=Math.sin(Math.PI*Math.pow(y,.62))*.145*(1+.2*Math.sin(E*5+y*7)*(.3+y)),O=.05*y*y;A.setXYZ(T,Math.cos(E+y*1.1)*F+O,y*.52*(1+.1*Math.sin(E*3+1)*y),Math.sin(E+y*1.1)*F)}_.computeVertexNormals(),_.applyMatrix4(S.clone().multiply(Dn(0,.5,0)));let R=s(_,new ft({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),I=Fn("#ffb54a",1.25);I.material.opacity=.5,I.position.set(-.88,6.52,.15),i.add(I),r.userData.chama=I}{let g=It(420,640,(_,A,R)=>{_.fillStyle="#808080",_.fillRect(0,0,A,R),_.strokeStyle="#5a5a5a",_.lineWidth=10,_.strokeRect(22,22,A-44,R-44),_.fillStyle="#3c3c3c",_.textAlign="center",_.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((I,T)=>_.fillText(I,A/2,170+T*116))});g.colorSpace=_i;let m=new ft({color:"#7fb09d",roughness:.75,metalness:.15,map:g.clone(),bumpMap:g,bumpScale:-3});m.map.colorSpace=_i,m.color.multiplyScalar(1.75);let M=Ol("#79ab99",{roughness:.8}),S=s(new ve(.56,.86,.085),[M,M,M,M,m,M]);S.position.set(.6,3.52,.7),S.rotation.set(-.24,.3,-.1)}let c=s(Pt(o.map(g=>{for(let m of Object.keys(g.attributes))["position","normal","oc"].includes(m)||g.deleteAttribute(m);return g})),n),l=ho("#cdbb9d",[.52,.27]),h=ho("#ddceb2",[1.1,.5]),f=Ol("#3b332a",{roughness:1}),u=(g,m,M,S=l,_=g)=>{let A=new ve(g,m,_);return A.translate(0,M+m/2,0),s(A,S,r)};{let g=new Be(2.29068,2.828,3,4,6);g.rotateY(Math.PI/4);let m=g.toNonIndexed();m.computeVertexNormals(),m.translate(0,1.5+1.5,0),s(m,l,r)}u(4.5,.34,1.2,h),u(4.1,.22,1.54,h),u(3.55,.2,4.5,h),u(3.2,.28,4.7,h),u(2.62,1.75,4.98),u(3.35,.16,6.73,h),u(3.55,.2,6.89,h),u(2.7,.42,7.09,h),u(2.15,.34,7.51,h),u(1.95,.2,7.85,h);let d=[],p=[],x=[];for(let g=0;g<4;g++){let m=new ht().makeRotationY(g*Math.PI/2),M=(S,_,A)=>{let R=pg(S,A,m.clone().multiply(_));p.push(R)};for(let S=0;S<4;S++)M(new Be(.115,.135,1.62,14),Dn(-1.02+S*.68,5.86,1.42),"#d9caae");for(let S=0;S<4;S++)M(new ve(.34,.1,.34),Dn(-1.02+S*.68,6.69,1.42),"#e2d4ba"),M(new ve(.36,.1,.36),Dn(-1.02+S*.68,5.03,1.42),"#e2d4ba");for(let S=0;S<3;S++)M(new ve(.4,1.4,.08),Dn(-.68+S*.68,5.8,1.29),"#2b2620");M(new ve(.62,1.15,.14),Dn(0,3.4,1.8,-.13),"#2b2620"),M(new Be(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),Dn(0,3.97,1.725,-.13),"#2b2620");for(let S of[-1,1])M(new ve(.14,1.3,.2),Dn(S*.4,3.42,1.82,-.13),"#e0d2b8");for(let S=0;S<9;S++)M(new Be(.075,.075,.05,12).rotateX(Math.PI/2),Dn(-1.28+S*.32,4.6,1.79),"#b9a888");for(let S=0;S<15;S++)M(new Be(.03,.045,.3,8),Dn(-1.6+S*.2285,7.24,1.66),"#d9caae");M(new ve(3.5,.07,.14),Dn(0,7.42,1.66),"#e4d7be")}let v=rn(p,{roughness:.92});v.castShadow=v.receiveShadow=!0,r.add(v);{let g=(M,S)=>{let _=[];for(let A=0;A<22;A++){let R=A%2?M:S,I=A/22*6.2832;_.push(new _e(Math.cos(I)*R,Math.sin(I)*R))}return new Kt(_)},m=(M,S,_,A,R)=>{let I=new gn(g(M,S),{depth:_,bevelEnabled:!1});I.rotateX(-Math.PI/2),I.translate(0,A,0);let T=I.index?I.toNonIndexed():I;return T.computeVertexNormals(),s(T,R,r)};m(4.35,5.9,.95,0,ho("#a89679",[.7,.24])),m(4.45,6.02,.12,.95,h),m(4.05,5.5,.05,1.03,Ol("#6f8a4e",{roughness:1})),u(5.4,.2,1.02,h)}return r}var{V:vn,mix:pa,mat:ai,mt:Qt,pinta:Ht,sorte:xg}=qt,Cu=(r,t,n="",i="")=>(r.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+zt+n).replace("#include <color_fragment>",t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+i)},r.customProgramCacheKey=()=>t+i,r),ma=(r,t,n,i,s,o=.02)=>{let a=new Le(new Et(r,t).rotateX(-Math.PI/2),s);return a.position.set(n,o,i),a.receiveShadow=!0,a};function ki(r,t,n=.034){let i=new kn(r.map(l=>vn(l[0],0,l[1])),!1,"catmullrom",.35),s=r.length*14,o=[],a=[];for(let l=0;l<=s;l++){let h=i.getPoint(l/s),f=i.getTangent(l/s);if(o.push(h.x-f.z*t,n,h.z+f.x*t,h.x+f.z*t,n,h.z-f.x*t),l<s){let u=l*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let c=new dt;return c.setAttribute("position",new We(o,3)),c.setIndex(a),c}function Gl(r,t,n,i){let s=da(150,4.4,i?.num||["22","04"]);s.position.set(0,.03,49),r.add(s);let o=Cu(ai("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");r.add(ma(6,156.5,0,48.6,o,.021));let a=Cu(ai("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");r.add(ma(2.5,122,7.4,52,a,.022));for(let l of[10,40,72])r.add(ma(5.4,2.5,4.4,l,a,.0225));let c=Cu(ai("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");r.add(ma(6.6,50,11.7,37,c,.024));{let l=[],h=[],f=[];l.push(ki([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),ki([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),ki([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),ki([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let d of[-1,1])l.push(ki([[7.4+d*1.12,-8],[7.4+d*1.12,50],[7.4+d*1.12,112]],.016));let u=[20,28,36,44,52];for(let d of u)l.push(ki([[7.4,d-3],[7.8,d-1],[9.4,d],[12.4,d]],.022));for(let d of[2.85,2.95,3.12,3.22])for(let p of[10,40,72])l.push(ki([[d,p-1.2],[d,p],[d,p+1.2]],.018));for(let d of[24,32,40,48])for(let p=0;p<9;p++)f.push(ki([[9.3+p*.5,d],[9.5+p*.5,d],[9.6+p*.5,d]],.014));h.push(ki([[13.55,13],[13.55,37],[13.55,61]],.014),ki([[13.95,13],[13.95,37],[13.95,61]],.014));for(let d=13;d<61;d+=.7)h.push(ki([[13.75,d],[13.75,d+.15],[13.75,d+.3]],.009));for(let[d,p]of[[l,"#d9a21b"],[h,"#e9e8e2"],[f,"#b8352a"]]){let x=Pt(d);x.computeVertexNormals();let v=new Le(x,ai(p,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:yt}));v.receiveShadow=!0,r.add(v)}}{let x=[],v=[],g=[],m=(U,D)=>{let z=(U-13.55)/4.6;return i?1.42+.34*Math.sin(z*1.9+.5)+.05*Math.cos((D-13)/48*Math.PI*32):1.34+.42*Math.sin(z*2.5+.25)+.17*Math.cos((D-13)/48*Math.PI*16)*(1-z*.55)};for(let U=0;U<=96;U++)for(let D=0;D<=14;D++){let z=pa(12.4,61.6,U/96),ee=pa(13.45,18.2,D/14);x.push(ee,m(ee,z),z),v.push(U/96*24,D/14)}for(let U=0;U<96;U++)for(let D=0;D<14;D++){let z=U*15+D;g.push(z,z+14+1,z+1,z+1,z+14+1,z+14+2)}let M=new dt;M.setAttribute("position",new We(x,3)),M.setAttribute("uv",new We(v,2)),M.setIndex(g),M.computeVertexNormals();let S=It(256,512,(U,D,z)=>{U.fillStyle="#eef0ee",U.fillRect(0,0,D,z),U.fillStyle="#d3d8d8";for(let ee=0;ee<8;ee++)U.fillRect(ee*32,0,2,z);U.fillStyle="#8fa9b3",U.fillRect(100,z*.1,56,z*.62),U.fillStyle="#e8ecec";for(let ee=0;ee<12;ee++)U.fillRect(100,z*(.1+ee*.055),56,3);U.fillStyle="#E2AE53",U.fillRect(0,0,D,12)});S.wrapS=Nr;let _=new Le(M,new ft({map:S,roughness:.38,metalness:.25,side:yt}));_.castShadow=_.receiveShadow=!0,r.add(_);let A=M.clone();A.translate(0,.055,0);let R=new Le(A,_.material);R.castShadow=!0,r.add(R);let I=U=>It(4096,256,(D,z,ee)=>{let de=xg(12);D.fillStyle=U?"#000":"#26343a",D.fillRect(0,0,z,ee);let oe=D.createLinearGradient(0,0,0,ee);U?(oe.addColorStop(0,"#5a3c1c"),oe.addColorStop(.4,"#8a5f30"),oe.addColorStop(1,"#4a3018")):(oe.addColorStop(0,"#4b555a"),oe.addColorStop(1,"#39424a")),D.fillStyle=oe,D.fillRect(0,0,z,ee);for(let xe=0;xe<64;xe++){let Re=xe*64;D.fillStyle=U?"#ffdca0":"#fff";for(let L=0;L<4;L++)D.fillRect(Re+10+L*2,14+L*15,44-L*6,3);D.fillStyle=U?"#3a2814":"#c9c4b8",D.fillRect(Re+28,60,7,ee)}for(let xe=0;xe<26;xe++){let Re=de()*z,L=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][xe%4];D.fillStyle=L,D.fillRect(Re,96,90,20),D.fillStyle=U?"#ffe9c4":"#fff",D.fillRect(Re+8,102,60,7),D.fillStyle=U?"#1a4a6a":"#0d2836",D.fillRect(Re+110,92,44,28),D.fillStyle="#7fd0ff";for(let j=0;j<4;j++)D.fillRect(Re+114,96+j*6,20+de()*14,2)}for(let xe=0;xe<420;xe++){let Re=de()*z,L=30+de()*9,j=ee-14-de()*26;D.fillStyle=U?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][xe%5],D.beginPath(),D.roundRect(Re,j-L,9,L,4),D.fill(),D.beginPath(),D.arc(Re+4.5,j-L-4,4,0,7),D.fill()}D.fillStyle=U?"#2a1c0e":"#5b5f60",D.fillRect(0,ee-13,z,13)}),T=new ft({map:I(0),emissiveMap:I(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),b=[],y=[],E=[];for(let U=0;U<=96;U++){let D=pa(13,61,U/96),z=m(14.3,D);if(b.push(14.3,0,D,14.3+-.22,z,D),y.push(U/96,0,U/96,1),U<96){let ee=U*2;E.push(ee,ee+2,ee+1,ee+1,ee+2,ee+3)}}let F=new dt;if(F.setAttribute("position",new We(b,3)),F.setAttribute("uv",new We(y,2)),F.setIndex(E),F.computeVertexNormals(),F.attributes.normal.getX(0)>0){for(let D=0;D<E.length;D+=3){let z=E[D];E[D]=E[D+1],E[D+1]=z}F.setIndex(E),F.computeVertexNormals()}let O=new Le(F,T);O.receiveShadow=!0,r.add(O),n.push(U=>T.emissiveIntensity=.55+U*1.5);let k=[],G=(U,D,z,ee,de,oe,xe,Re=0,L=0)=>k.push(Ht(new ve(U,D,z),ee,Qt(de,oe,xe,L,0,Re)));for(let U=0;U<=96;U++){let D=pa(13,61,U/96),z=m(14.3,D);G(.03,z,.018,"#e6eaea",14.3-.115,z/2,D,.11+.05)}for(let U of[.3,.62,.94])G(.02,.018,48,"#dfe4e4",14.3-U*.155,U,74/2);for(let U=0;U<=16;U++){let D=pa(13.4,60.6,U/16),z=m(13.75,D);k.push(Ht(new Be(.035,.045,.75,10),"#f2f3f1",Qt(13.98,.375,D)));for(let ee of[1,-1]){let de=vn(13.98,.73,D),oe=vn(13.72,z,D+ee*.75),xe=oe.clone().sub(de);k.push(Ht(new Be(.018,.03,xe.length(),8),"#f2f3f1",new ht().compose(de.add(oe).multiplyScalar(.5),new en().setFromUnitVectors(vn(0,1,0),xe.normalize()),vn(1,1,1))))}}G(3.4,1,.06,"#dfe3e1",16,.5,13),G(3.4,1,.06,"#dfe3e1",16,.5,61),G(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),G(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let J=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((U,D)=>{let ee=(j,se,W,Q,ge)=>{let me=se.clone().sub(j),be=new ht().makeRotationFromEuler(new Nn(0,-Math.atan2(me.z,me.x),0)).setPosition(j.add(se).multiplyScalar(.5));k.push(Ht(new ve(me.length(),Q,W),ge,be))};k.push(Ht(new Be(.24,.24,.32,18),"#d9dedd",Qt(13.85,.34,U-1.6)),Ht(new Be(.06,.06,.3,10),"#8b9395",Qt(13.85,.12,U-1.6)),Ht(new Be(.27,.27,.03,18),"#205B5B",Qt(13.85,.34+.17,U-1.6))),G(.5,.2,.2,"#cfd5d4",14.05,.34,U-1.6);let de=vn(13.85,.34,U-1.6),oe=vn(12.95,.34,U-.98),xe=vn(12.12,.34-.01,U-.4);ee(de.clone(),oe.clone(),.21,.2,"#e9ecea"),ee(oe.clone().lerp(de,.1),xe.clone(),.17,.165,"#cdd4d4"),ee(de.clone().add(vn(0,.03,0)),oe.clone().add(vn(0,.03,0)),.214,.055,"#2b3d45"),ee(oe.clone().add(vn(0,.03,0)),xe.clone().add(vn(0,.03,0)),.174,.045,"#2b3d45"),ee(oe.clone().add(vn(0,.103,0)),xe.clone().add(vn(0,.085,0)),.12,.012,"#205B5B");for(let j=0;j<4;j++)G(.05,.2,.2,j%2?"#3a4042":"#565d60",12.08,.34,U-.36+j*.045);G(.03,.32,.03,"#99a1a3",12.55,.17,U-.7),G(.03,.32,.03,"#99a1a3",12.45,.17,U-.62),G(.14,.03,.05,"#d79a16",12.5,.06,U-.66);for(let j of[-.06,.06])k.push(Ht(new Be(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",Qt(12.5+j,.036,U-.66)));let Re=(j,se,W=.022)=>{for(let Q of[1,-1])k.push(Ht(new Be(W,W,.016,10).rotateX(Math.PI/2),"#121416",Qt(j,W,se+Q*.05)))};G(.2,.05,.12,"#e2a91c",12.72,.055,U),G(.07,.05,.1,"#22292c",12.74,.1,U),Re(12.66,U),Re(12.78,U),G(.24,.01,.01,"#c0392b",12.52,.06,U);for(let j=0;j<4;j++){let se=11.95-j*.19,W=U+.62;G(.15,.012,.1,"#5d6467",se,.045,W),Re(se-.045,W,.016),Re(se+.045,W,.016),G(.005,.1,.1,"#c9cfd0",se+.07,.1,W);for(let Q=0;Q<4;Q++)G(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(Q+j)%4],se-.035+Q%2*.06,.068+(Q>1?.033:0),W-.02+Q%2*.03)}if(G(.13,.05,.09,"#e8ecea",12.16,.055,U+.62),G(.05,.05,.085,"#205B5B",12.15,.095,U+.62),Re(12.12,U+.62,.018),Re(12.2,U+.62,.018),G(.34,.018,.07,"#3a4144",11.62,.13,U+.3,0,.35),G(.22,.04,.08,"#e2a91c",11.62,.045,U+.42),Re(11.56,U+.42,.018),Re(11.68,U+.42,.018),D%2){G(.16,.15,.36,"#f2f3f0",11.25,.27,U-.62),G(.163,.03,.37,"#205B5B",11.25,.25,U-.62),G(.15,.03,.4,"#4a5154",11.25,.06,U-.62),G(.13,.09,.09,"#e8ecea",11.25,.11,U-.86);for(let j of[1,-1])G(.012,.2,.012,"#7d8588",11.25+j*.05,.14,U-.6+j*.05,0,.6)}else k.push(Ht(new Be(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",Qt(10.75,.135,U+.95))),G(.12,.03,.62,"#c0392b",10.75,.055,U+.9),G(.12,.1,.11,"#c0392b",10.75,.1,U+.62);for(let j=0;j<6;j++)k.push(Ht(new nn(.016,.045,8),"#ff6a1a",Qt([10,10,10.9,10.9,12.55,12.9][j],.045,U+[1.12,-1.12,.42,-.42,.25,-.25][j])));for(let j=0;j<5;j++){let se=11.4+t()*1.3,W=U+(t()-.5)*1.7;k.push(Ht(new Be(.011,.013,.05,6),j%2?"#ff7a1a":"#d7e021",Qt(se,.066,W)),Ht(new Be(.009,.009,.045,6),"#1f2a38",Qt(se,.022,W)),Ht(new ct(.0095,7,6),"#e8e4da",Qt(se,.102,W)))}let L=Hn({ca:J[D][0],cb:J[D][1],nome:J[D][2],q:.5});L.position.set(11.3,ii,U),L.rotation.y=Math.PI/2,L.userData.estado(.3+D*.17,{gear:1}),r.add(Fl(L))});let le=It(2048,i?352:160,(U,D,z)=>{U.clearRect(0,0,D,z),U.fillStyle="#fff",U.textAlign="center",U.textBaseline="middle",i?(U.fillStyle="#133838",U.beginPath(),U.roundRect(6,6,D-12,z-12,46),U.fill(),U.fillStyle="#E2AE53",U.fillRect(60,z-44,D-120,10),U.fillStyle="#fff",U.font='700 138px "Exo 2",Arial,sans-serif',U.fillText(i.nome,D/2,z*.3,D-120),U.font='600 104px "Exo 2",Arial,sans-serif',U.fillText(i.sub,D/2,z*.66,D-120)):(U.font='700 128px "Exo 2",Arial,sans-serif',U.fillText("WELCOME TO NEW YORK",D/2,z/2))}),ne=new ft({map:le,emissiveMap:le,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:yt,roughness:.5}),ye=new Le(new Et(i?10.6:10.5,i?1.82:.82),ne);ye.position.set(13.75,i?2.72:2.24,33),ye.rotation.y=-Math.PI/2,r.add(ye),G(.03,.03,10.6,"#8b9395",13.79,1.84,33),G(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let U=0;U<15;U++)G(.02,.62,.02,"#8b9395",13.8,1.86,27.8+U*.745);n.push(U=>ne.emissiveIntensity=.25+U*1.1);for(let U=0;U<11;U++){let D=15+U*4.3;G(.5,.22,.8,"#b5bcbd",16.6,1.72,D),G(.3,.16,.4,"#8f989a",16.6,1.86,D+.1)}for(let U of[16,24,32,40,48,56]){k.push(Ht(new Be(.022,.045,3,10),"#aab2b4",Qt(13.2,1.5,U))),G(.06,.05,.55,"#7e878a",13.2,3,U);for(let z=0;z<5;z++)G(.05,.07,.075,"#fff3d2",13.15,2.98,U-.2+z*.1,.5);let D=Fn("#ffe8bd",.9);D.position.set(13.1,2.98,U),r.add(D),n.push(z=>D.material.opacity=.15+z*.8)}let $=(U,D,z={})=>{let ee=new Le(new bn(U.map(de=>new _e(...de)),28),ai(D,{roughness:.6,...z}));return ee.position.set(16.2,0,66),ee.castShadow=ee.receiveShadow=!0,r.add(ee),ee};$([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),$([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:yt,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),$([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),$([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let U=0;U<14;U++){let D=U*.4488,z=vn(16.2+Math.cos(D)*.81,5.98,66+Math.sin(D)*.81),ee=vn(16.2+Math.cos(D)*1.05,6.62,66+Math.sin(D)*1.05),de=ee.clone().sub(z);k.push(Ht(new Be(.012,.012,de.length(),5),"#e8ebea",new ht().compose(z.clone().add(ee).multiplyScalar(.5),new en().setFromUnitVectors(vn(0,1,0),de.normalize()),vn(1,1,1))),Ht(new Be(.006,.006,.12,5),"#c9cfd0",Qt(16.2+Math.cos(D)*1,5.98,66+Math.sin(D)*1)))}k.push(Ht(new ln(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",Qt(16.2,6.04,66)),Ht(new Be(1,.86,.05,28),"#d9d8d1",Qt(16.2,5.95,66)),Ht(new ct(.24,18,14),"#f6f6f3",Qt(16.5,7.12,65.8)),Ht(new Be(.012,.02,1.5,6),"#d5dada",Qt(15.9,7.6,66.2)),Ht(new Be(.008,.012,1,6),"#c0392b",Qt(16.1,7.4,66.5)));for(let U=0;U<9;U++)G(.02,.16,.1,"#22343c",15.83-0,1.4+U*.38,66);{let D=new Kt;D.moveTo(-2.6,0),D.lineTo(-2.6,.9),D.quadraticCurveTo(0,2.5,2.6,.9),D.lineTo(2.6,0);let z=new pr;z.moveTo(-2.1,0),z.lineTo(-2.1,.85),z.quadraticCurveTo(0,1.75,2.1,.85),z.lineTo(2.1,0);let ee=new Le(new gn(D,{depth:3.2,bevelEnabled:!1,curveSegments:20}),ai("#d8dedd",{roughness:.5,metalness:.3}));ee.rotation.y=-Math.PI/2,ee.position.set(17.2,.02,78),ee.scale.z=1,ee.castShadow=!0,r.add(ee);let de=new Le(new ss(new Kt(z.getPoints(20))),ai("#161c1f"));de.rotation.y=-Math.PI/2,de.position.set(13.985,.03,78),r.add(de);let oe=new Le(new Et(4.6,.1),ai("#205B5B"));oe.rotation.y=-Math.PI/2,oe.position.set(13.98,.98,78),r.add(oe);let xe=Hn({q:.5});xe.scale.setScalar(.9),xe.position.set(12.9,ii*.9,78+.1),xe.rotation.y=-Math.PI/2,xe.userData.estado(.7,{gear:1}),r.add(Fl(xe)),r.add(ma(6,6.4,11.6,78,c,.0235))}let q=(U,D,z,ee,de,oe)=>{let xe=It(256,96,(j,se,W)=>{j.fillStyle=D,j.fillRect(0,0,se,W),j.fillStyle=z,j.font="700 76px Arial",j.textAlign="center",j.textBaseline="middle",j.fillText(U,se/2,W/2+5,se-20)}),Re=new ft({map:xe,emissiveMap:xe,emissive:"#fff",emissiveIntensity:.45}),L=new Le(new ve(oe,.2,.04),[ai("#222"),ai("#222"),ai("#222"),ai("#222"),Re,Re]);L.position.set(ee,.17,de),L.rotation.y=-Math.PI/2-.35,L.castShadow=!0,r.add(L);for(let j of[1,-1])G(.02,.08,.02,"#777",ee,.04,de+j*oe*.3)};q("A","#15181a","#ffd23a",3.4,12,.26),q(i?.placa||"22-04","#b3221c","#fff",3.4,8.1,.5),q("A 2","#15181a","#ffd23a",3.4,42.2,.4),q(i?.placa||"22-04","#b3221c","#fff",3.4,37.9,.5),q("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let U=0;U<4;U++){G(.24,.13,.18,"#e07a1f",-3.5-U*.5,.12,-8),G(.02,.08,.02,"#777",-3.5-U*.5,.04,-8);let D=Fn(U<2?"#fff":"#ff4438",.55);D.position.set(-3.5-U*.5,.14,-8.12),r.add(D)}{k.push(Ht(new Be(.015,.02,.95,8),"#d9dddd",Qt(4.9,.475,21)));for(let U=0;U<5;U++)k.push(Ht(new Be(.095-U*.013,.108-U*.013,.17,14,1,!0).rotateZ(Math.PI/2),U%2?"#f7f5ef":"#ff6a1a",Qt(4.9-.12-U*.168,.93-U*.018,21,0,0,.1)))}for(let U=0;U<13;U++)G(.03,.26,.03,U%2?"#e9e6df":"#c0392b",(U-6)*.24,.13,126.5),G(.12,.02,.25,"#c0392b",(U-6)*.24,.26,126.5);k.push(Ht(new Be(.03,.04,1.7,6),"#c0392b",Qt(-4.4,.85,20)));for(let U=0;U<4;U++)G(.05,.1,.35,"#f3f1ea",-4.4,.7+U*.28,20);G(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let Z=rn(k,{roughness:.55,metalness:.08});Z.castShadow=Z.receiveShadow=!0,r.add(Z);let ce=xs(120,.16),Me=ce.geometry.attributes;for(let U=0;U<120;U++){let D=U%2?1:-1;Me.position.setXYZ(U,7.4+D*1.3,.07,-7+(U>>1)*2),Me.color.setXYZ(U,.12,.3,1)}r.add(ce)}}function Kd(r,t,n){let i=new dr([...r,r[0]].map(l=>new _e(...l))),s=620,o=new mn(new zr(.5,0),ai("#fff",{roughness:1,flatShading:!0}),s),a=new Bt,c=new ze;for(let l=0;l<s;l++){let h=i.getPoint(l/s),f=.45+n()*.75;a.position.set(h.x+(n()-.5)*1.2,t+(n()-.5)*.3,h.y+(n()-.5)*1.2),a.rotation.set(n()*6,n()*6,n()*6),a.scale.set(f,f*.7,f*.9),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.set(["#8b8175","#6f675e","#a0968a","#5d5750"][l%4]))}return o.receiveShadow=!0,o.frustumCulled=!1,o}var{V:ga,mat:xa,mt:_r,pinta:Mr}=qt;function kl(r){let t=new pt,n=[],i=[],s=0,o="#d6cab4",a=[];for(let[f,u,d]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){n.push({x:0,y:s,z:0,w:f,d:u,h:d,c:o});for(let p of[1,-1]){let x=Math.round(f/.62),v=Math.round(u/.62);for(let g=0;g<=x;g++)i.push({x:-f/2+f*g/x,y:s,z:p*(u/2+.03),w:.12,d:.1,h:d+.1,c:"#e6dcc8"});for(let g=0;g<=v;g++)i.push({x:p*(f/2+.03),y:s,z:-u/2+u*g/v,w:.1,d:.12,h:d+.1,c:"#e6dcc8"})}s+=d,i.push({x:0,y:s-.05,z:0,w:f+.2,d:u+.2,h:.16,c:"#e6ddcb"})}for(let[f,u,d]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])i.push({x:0,y:s,z:0,w:f,d:f*.88,h:u,c:d}),s+=u;let c=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(f=>new _e(...f)),l=new Le(new bn(c,16),xa("#c3cbcd",{metalness:.75,roughness:.32}));l.position.y=s,l.castShadow=!0,t.add(l);for(let f=0;f<4;f++)i.push({x:Math.cos(f*1.571)*.62,y:s,z:Math.sin(f*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let h=Fn("#ffd9a0",2.2);return h.material.opacity=.45,h.position.y=s+1.4,t.add(h),t.add(oi(n,r),oi(i,xa("#fff",{roughness:.75}))),{G:t,h:s+7.7}}function Vl(r){let t=new pt,n=[],i=[],s=0;for(let[h,f,u]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){n.push({x:0,y:s,z:0,w:h,d:f,h:u,c:"#d4d2ca"}),s+=u,i.push({x:0,y:s-.05,z:0,w:h+.16,d:f+.16,h:.14,c:"#ece8dd"});for(let d of[1,-1])for(let p of[1,-1])i.push({x:d*h/2,y:s-u,z:p*f/2,w:.34,d:.34,h:u+.1,c:"#e9e6dc"})}let o=new ft({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),a=[],c=[];for(let h of[1,-1])for(let f of[1,-1])a.push(Mr(new nn(.12,.7,6),"#e8eced",_r(h*2.05,s-.1,f*1.95,f*1.1,0,-h*1.1)));for(let h=0;h<6;h++){let f=3.45*Math.pow(.735,h),u=s+[0,1.05,2,2.82,3.52,4.1][h],d=f*.62;for(let p=0;p<2;p++){let x=new Kt;x.moveTo(-f/2,0),x.lineTo(-f/2,d*.35),x.absellipse(0,d*.35,f/2,d*1.25,Math.PI,0,!0),x.lineTo(f/2,0);let v=new gn(x,{depth:f*.94,bevelEnabled:!1,curveSegments:16});v.translate(0,0,-f*.47),a.push(Mr(v,h%2?"#cfd6d8":"#f2f5f5",_r(0,u,0,0,p*Math.PI/2)))}for(let p=0;p<4;p++)for(let x=0;x<5;x++){let v=(x-2)*.52;c.push(Mr(new nn(f*.052,f*.19,3).scale(1,1,.3),"#ffe2a6",new ht().makeRotationY(p*Math.PI/2).multiply(_r(Math.sin(v)*f*.36,u+d*.35+Math.cos(v)*d*.92,f*.475,0,0,-v))))}}a.push(Mr(new Be(.03,.32,4.2,8),"#f4f6f6",_r(0,s+6.6,0)));let l=new Le(Pt(a),o);return l.castShadow=!0,t.add(l,new Le(Pt(c),new ft({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),t.add(oi(n,r),oi(i,xa("#fff",{roughness:.7}))),{G:t,h:s+8.7}}function Hl(){let r=new pt,t=2.9,n=26,i=[],s=[],o=[],a=(...x)=>{let v=ga(...x[1]).sub(ga(...x[0])).cross(ga(...x[2]).sub(ga(...x[0]))).normalize();v.dot(ga(x[0][0]+x[1][0]+x[2][0],0,x[0][2]+x[1][2]+x[2][2]))<0&&(x.reverse(),v.negate()),x.forEach(g=>{i.push(...g),s.push(v.x,v.y,v.z)})},c=[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]],l=t*.72*1.414,h=[[0,n,-l],[l,n,0],[0,n,l],[-l,n,0]];for(let x=0;x<4;x++){let v=(x+1)%4;a(c[x],h[x],c[v]),a(c[v],h[x],h[v])}let f=new dt;f.setAttribute("position",new We(i,3)),f.setAttribute("normal",new We(s,3));let u=xa("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:yt});u.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+zt).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let d=new Le(f,u);d.castShadow=!0;let p=[{x:0,y:n,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:n+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:n+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return r.add(d,oi(p,xa("#fff",{metalness:.3,roughness:.4}))),{G:r,h:n+7.5}}var Wl=()=>{let r=[Mr(new Be(.33,.35,.62,14),"#7f5c40",_r(0,.86,0)),Mr(new nn(.4,.3,14),"#5a4636",_r(0,1.32,0)),Mr(new Be(.36,.36,.04,12),"#4b4f50",_r(0,.54,0))];for(let t of[.68,.86,1.04])r.push(Mr(new Be(.352,.356,.022,14),"#3f3a36",_r(0,t,0)));for(let t=0;t<4;t++)r.push(Mr(new ve(.04,.56,.04),"#4b4f50",_r(Math.cos(t*1.571+.785)*.27,.27,Math.sin(t*1.571+.785)*.27)));return Pt(r)};var{V:Ge,mt:Ue,pinta:vg,mat:jd,mix:Rx,clamp:Xl}=qt,Qd=(r,t,n)=>{let i=r.attributes.position.count,s=new Float32Array(i*2);for(let o=0;o<i;o++)s.set([t,n],o*2);return r.setAttribute("pt",new Nt(s,2)),r},bt=(r,t,n,i=0,s=0)=>Qd(vg(r,t,n),i,s),et=(r,t,n,i=0,s=0)=>{r=r.index?r.toNonIndexed():r,n&&r.applyMatrix4(n);for(let l of Object.keys(r.attributes))["position","normal"].includes(l)||r.deleteAttribute(l);let o=new ze(t),a=r.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return r.setAttribute("color",new Nt(c,3)),Qd(r,i,s)},Gt=(r,t,n,i,s=6,o=0,a=n)=>{let c=t.clone().sub(r);return et(new Be(a,n,c.length(),s),i,new ht().compose(r.clone().add(t).multiplyScalar(.5),new en().setFromUnitVectors(Ge(0,1,0),c.normalize()),Ge(1,1,1)),o)};function Xn(r,t=!0){let n=r[0].p.length,i=[],s=[];r.forEach(f=>f.p.forEach(([u,d])=>i.push(u,d,f.z)));for(let f=0;f<r.length-1;f++)for(let u=0;u<n;u++){let d=f*n+u,p=f*n+(u+1)%n;s.push(d,d+n,p,p,d+n,p+n)}if(t)for(let[f,u]of[[0,1],[(r.length-1)*n,0]])for(let d=1;d<n-1;d++)u?s.push(f,f+d,f+d+1):s.push(f,f+d+1,f+d);let o=new dt;o.setAttribute("position",new We(i,3)),o.setIndex(s),o.computeVertexNormals();let a=o.attributes.position,c=o.attributes.normal,l=0,h=Ge();for(let f=0;f<a.count;f++)h.add(Ge().fromBufferAttribute(a,f));h.divideScalar(a.count);for(let f=0;f<a.count;f++)l+=(a.getX(f)-h.x)*c.getX(f)+(a.getY(f)-h.y)*c.getY(f);if(l<0){let f=o.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}o.computeVertexNormals()}return o}var e0=(r,t,n,i=.012,s=.24)=>{let o=n-t;return[[-r*.86,t],[-r,t+o*.22],[-r*1.01,t+o*.62],[-r*.97,n-o*s*.55],[-r*.86,n],[-r*.4,n+i*.8],[0,n+i],[r*.4,n+i*.8],[r*.86,n],[r*.97,n-o*s*.55],[r*1.01,t+o*.62],[r,t+o*.22],[r*.86,t]]},ya=(r,t)=>bt(new qi(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Ue(0,.0035,0,0,0,0,[r*1.22,1,t*1.16]),1),ci="#ffffff",Qi="#0c1318",fo="#c3cbce",Sr="#121517";function ql(r){let t=[ya(.145,.32)],n=r==="suv",i=n?.06:.057,s=n?.066:.054,o=n?.108:.087,a=.14,c=(p,x,v,g=0,m=0)=>t.push(bt(p,x,v,g,m)),l=(p,x,v,g,m,M,S,_=0,A=0,R=0,I=0)=>c(new ve(p,x,v),g,Ue(m,M,S,R,I,0),_,A),h=[[-a,.8,.034,s-.014],[-a+.006,.93,.026,s-.004],[-a*.8,1,.02,s],[-.075,1,.018,s+.003],[0,1,.018,s+.003],[.062,1,.018,s+.001],[.095,1,.019,s-.005],[.12,.97,.022,s-.012],[.133,.9,.026,s-.02],[a,.74,.032,s-.028]];t.push(et(Xn(h.map(([p,x,v,g])=>({z:p,p:e0(i*x,v,g,.004)}))),ci));let f=n?[[-.132,.86,s,s+.004],[-.118,.83,s,o-.01],[-.104,.8,s,o-.002],[-.03,.8,s,o],[.024,.79,s,o-.005],[.046,.84,s,s+.022],[.068,.9,s,s+.003]]:[[-.112,.86,s,s+.003],[-.09,.82,s,s+.016],[-.062,.76,s,o-.004],[-.02,.76,s,o],[.02,.76,s,o-.004],[.046,.83,s,s+.018],[.074,.9,s,s+.002]];t.push(et(Xn(f.map(([p,x,v,g])=>{let m=i*x,M=m*(1-.16*Xl((g-s)/(o-s)));return{z:p,p:[[-m,v],[-(m+M)/2-.001,(v+g)/2],[-M,g-.003],[-M*.82,g],[0,g+.0015],[M*.82,g],[M,g-.003],[(m+M)/2+.001,(v+g)/2],[m,v]]}})),Qi));let u=n?[[-.112,o-.003],[-.1,o+.001],[-.03,o+.003],[.018,o+5e-4],[.028,o-.006]]:[[-.064,o-.004],[-.052,o+5e-4],[-.02,o+.003],[.012,o+.001],[.024,o-.005]],d=i*(n?.68:.645);t.push(et(Xn(u.map(([p,x])=>({z:p,p:[[-d,x-.004],[-d*.98,x],[-d*.6,x+.0022],[0,x+.003],[d*.6,x+.0022],[d*.98,x],[d,x-.004]]}))),ci));for(let p of[1,-1]){let x=(v,g,m)=>Ge(p*i*m,g,v);t.push(Gt(x(.07,s+.001,.9),x(.023,o-.004,.67),.0026,ci,5),Gt(x(n?-.126:-.106,s+.002,.86),x(n?-.11:-.062,o-.004,.67),.0034,ci,5),Gt(x(-.016,s+.001,.95),x(-.016,o-.003,.67),.0028,Qi,5)),n&&t.push(Gt(x(-.075,s+.001,.92),x(-.075,o-.003,.68),.003,ci,5),Gt(Ge(p*i*.62,o+.007,-.1),Ge(p*i*.62,o+.007,.012),.0018,fo,5));for(let v of[.058,-.016,-.078])l(.0012,s*.62,.0012,"#0a0b0c",p*i*1.012,s*.62,v,1);l(.0016,.0016,.16,"#0a0b0c",p*i*1.01,s-.002,-.01,1);for(let v of[-.004,-.066])l(.003,.0026,.012,fo,p*i*1.016,s-.01,v);l(.004,.006,.2,Sr,p*i*.97,.021,0,1),t.push(et(new ct(.0085,8,6),ci,Ue(p*(i+.01),s+.008,.046,0,0,0,[.9,.75,.6]))),l(.008,.002,.003,Sr,p*(i+.003),s+.005,.047,1),t.push(et(new ct(.01,8,6),"#fff4d8",Ue(p*i*.66,s-.021,.1335,0,p*.35,0,[1.15,.55,.5]),0,2.4),et(new ct(.011,8,6),"#ff2a18",Ue(p*i*.76,s-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),l(.016,.0022,.002,"#ffffff",p*i*.7,s-.0285,.1385,0,1.2),t.push(et(new Be(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Ue(p*i*.55,.026,-.14)));for(let v of[.088,-.086]){let m=p*(i-.004);t.push(et(new ln(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Ue(m,.0225,v),1),et(new Be(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Ue(m+p*.001,.0225,v),.4),et(new ln(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Ue(p*i*1,.0225+.001,v),1),et(new Be(.0045,.0045,.009,8).rotateZ(Math.PI/2),fo,Ue(m+p*.002,.0225,v)));for(let M=0;M<5;M++)l(.0045,.0225*1.18,.0036,fo,m+p*.0035,.0225,v,0,0,M*Math.PI/5);t.push(et(new Be(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Ue(p*(i-.016),.0225+.002,v),1))}}l(i*1.02,.011,.003,Sr,0,s-.026,.1395,.5);for(let p=0;p<3;p++)l(i*1,.0012,.0036,fo,0,s-.03+p*.0036,.1398);l(i*1.35,.01,.004,Sr,0,.029,.137,1),l(i*1.3,.01,.004,Sr,0,.03,-.139,1),l(.03,.011,.002,"#e8dfb8",0,.036,-.1412),l(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let p of[1,-1])t.push(Gt(Ge(p*.004,s+.0045,.071),Ge(p*.004+.026*(p>0?1:.7),s+.01,.063),8e-4,Sr,4,1));if(r==="taxi"){l(.04,.013,.016,"#fff3cf",0,o+.0105,-.018,0,.9),l(.044,.004,.02,Sr,0,o+.004,-.018,1);for(let p of[1,-1]){for(let x=0;x<20;x++)l(.001,.0048,.0048,x%2?"#0b0c0e":"#f7f4e8",p*i*1.017,s*.6+(x%2?.0024:-.0024),-.062+(x>>1)*.0096+(x%2,0),.5);c(new ve(.0012,.013,.034),"#0b0c0e",Ue(p*i*1.0165,s*.8,-.04),.5)}}return Pt(t)}function Yl(r){let t=[ya(.14,.31)],n=r==="suv",i=n?.064:.053,s=n?.108:.088,o=(a,c,l)=>t.push(bt(Xn(a.map(([h,f,u,d=1])=>({z:h,p:[[-c*d,f],[-c*d,u],[c*d,u],[c*d,f]]}))),l));o([[-.139,.026,i-.01,.95],[-.12,.02,i],[.06,.02,i],[.125,.022,i-.013],[.139,.03,i-.024,.85]],.057,ci),o(n?[[-.126,i,i+.004,.9],[-.108,i,s],[.022,i,s],[.062,i,i+.002,.95]]:[[-.108,i,i+.002,.9],[-.058,i,s],[.018,i,s],[.07,i,i+.002,.95]],.046,Qi),t.push(bt(new ve(.078,.004,n?.12:.074),ci,Ue(0,s+.001,n?-.044:-.02)));for(let a of[1,-1]){for(let c of[.088,-.086])t.push(bt(new Be(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Ue(a*.054,.022,c),1));t.push(bt(new ve(.022,.009,.004),"#fff2cf",Ue(a*.04,i-.019,.139),0,2.4),bt(new ve(.022,.009,.004),"#ff2a18",Ue(a*.043,i-.013,-.1405),0,1.5))}return r==="taxi"&&t.push(bt(new ve(.04,.013,.016),"#fff3cf",Ue(0,s+.01,-.018),0,.9)),Pt(t)}function _a(r){let t=(n,i,s,o,a,c,l=0)=>bt(new ve(n,i,s),o,Ue(0,a,c),0,l);return Pt(r==="onibus"?[t(.15,.155,.73,ci,.1,0),t(.153,.055,.66,Qi,.118,0)]:[t(.112,.038,.276,ci,.038,0),t(.094,.03,.15,Qi,.068,-.02),t(.08,.006,.085,ci,.086,-.022),t(.09,.008,.004,"#ff2a18",.045,-.139,1.2),t(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function t0(){let r=(t,n,i,s,o)=>bt(new ve(t,n,i),s,Ue(0,o,0));return Pt([r(.018,.05,.012,va,.025),r(.034,.042,.018,br,.07),r(.014,.018,.015,Wr,.1015)])}function Ru(r){let t=[ya(.18,.78)],n=(s,o,a,c,l,h,f,u=0,d=0)=>t.push(bt(new ve(s,o,a),c,Ue(l,h,f),u,d)),i=.075;if(r){t.push(et(Xn([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([s,o,a,c])=>({z:s,p:e0(i*o,a,c,.004,.1)}))),ci));for(let s of[1,-1]){n(.002,.062,.655,Qi,s*(i+.0012),.118,-.01);for(let o=0;o<9;o++)n(.0035,.064,.006,"#d9dee0",s*(i+.001),.118,-.33+o*.08);n(.0025,.02,.7,"#1f5fa8",s*(i+.0012),.066,0),n(.0028,.004,.7,"#f3f5f5",s*(i+.0014),.078,0),n(.003,.004,.7,"#0b0c0e",s*(i+8e-4),.148,0,1);for(let o of[.215,-.2])t.push(et(new ln(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Ue(s*(i-.006),.0265,o),1),et(new Be(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Ue(s*(i-.004),.0265,o)),et(new ln(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Ue(s*(i-0),.026,o),1));t.push(Gt(Ge(s*i,.15,.358),Ge(s*(i+.02),.128,.375),.0018,Sr,5,1)),n(.01,.022,.004,Sr,s*(i+.02),.12,.375,1)}for(let s of[.29,-.05])n(.003,.115,.056,"#0a1015",-(i+.002),.09,s),n(.0035,.115,.002,fo,-(i+.0025),.09,s);n(.126,.075,.004,Qi,0,.112,.3625),n(.11,.016,.005,"#170d04",0,.163,.361);for(let s=0;s<9;s++)n(.007,.009,.002,"#ffab33",-.042+s*.0105,.163,.3645,0,2);n(.09,.028,.24,"#dfe4e5",0,.19,-.08),n(.07,.018,.12,"#cdd4d6",0,.189,.18),n(.118,.05,.004,Qi,0,.125,-.3655),n(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{n(.15,.155,.73,ci,0,.1,0);for(let s of[1,-1]){n(.002,.062,.65,Qi,s*.0757,.118,0),n(.002,.018,.7,"#1f5fa8",s*.0757,.066,0);for(let o of[.215,-.2])t.push(bt(new Be(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Ue(s*.069,.026,o),1))}n(.126,.075,.004,Qi,0,.112,.3665),n(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let s of[1,-1])n(.022,.01,.005,"#fff2cf",s*.055,.05,.366,0,2.4),n(.016,.02,.005,"#ff2a18",s*.06,.06,-.368,0,1.5);return Pt(t)}var Wr="#c68f6c",va="#ffff00",br="#ffffff";function Pu(r,t=!0){let n=[],i=t?8:4,s=(a,c,l)=>new Be(a,c,l,i),o=(a,c,l,h=0)=>n.push(et(new ct(a,t?10:5,t?8:4),l,c,h));n.push(ya(.034,.034));for(let a of[1,-1])n.push(et(s(.0075,.0058,.028),va,Ue(a*.0078,.04,0),a),et(s(.0058,.0046,.026),va,Ue(a*.0078,.0165,0),a),bt(new ve(.0085,.006,.019),"#1a1512",Ue(a*.0078,.0035,.004),a)),n.push(et(s(.0052,.0044,.022),br,Ue(a*.0178,.0725,0,0,0,a*.13),-a*2),et(s(.0044,.0036,.022),br,Ue(a*.0197,.0525,.001,-.12,0,a*.05),-a*2)),o(.0043,Ue(a*.0203,.0405,.003),Wr,-a*2),t&&o(.0062,Ue(a*.016,.0835,0),br);return n.push(et(s(.0142,.012,.036),br,Ue(0,.066,0,0,0,0,[1,1,.66]))),o(.0142,Ue(0,.0835,0,0,0,0,[1,.42,.66]),br),n.push(et(s(.004,.0046,.01),Wr,Ue(0,.092,0))),o(.0086,Ue(0,.1025,.0012,0,0,0,[.88,1.15,1]),Wr),n.push(et(new ct(.0093,t?10:5,t?7:4,0,6.3,0,1.8),r?"#2a1a12":"#4a3524",Ue(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),r?(n.push(bt(new ve(.006,.016,.02),"#7a3b26",Ue(.0235,.047,.002)),et(s(.0142,.0195,.026),br,Ue(0,.04,0,0,0,0,[1,1,.74]))),t&&(o(.0072,Ue(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),n.push(Gt(Ge(.0235,.055,.002),Ge(.012,.086,0),9e-4,"#7a3b26",4)))):t&&n.push(bt(new ve(.018,.024,.009),"#2c3b34",Ue(0,.069,-.013))),Pt(n)}function Iu(r=!0){let t=[ya(.03,.12)],n="#b3262b",i=.0195,s=r?22:10;for(let c of[.0335,-.0335])if(t.push(et(new ln(i,.0017,5,s).rotateY(Math.PI/2),"#101214",Ue(0,i+.001,c))),r)for(let l=0;l<6;l++)t.push(bt(new ve(6e-4,i*2,6e-4),"#c9cfd1",Ue(0,i+.001,c,l*Math.PI/6)));let o=(c,l)=>Ge(0,c,l),a=(c,l,h=.0014)=>t.push(Gt(c,l,h,"#ffffff",5));a(o(.0205,-.0335),o(.0215,-.004)),a(o(.0205,-.0335),o(.046,-.013)),a(o(.0215,-.004),o(.05,-.0145)),a(o(.0215,-.004),o(.047,.0215)),a(o(.046,-.013),o(.049,.0205)),a(o(.0205,.0335),o(.055,.0195)),t.push(bt(new ve(.008,.003,.016),"#15181a",Ue(0,.0515,-.0155)),Gt(Ge(-.0135,.0575,.0185),Ge(.0135,.0575,.0185),.0013,"#15181a",5));for(let c of[1,-1])t.push(Gt(Ge(c*.006,.056,-.012),Ge(c*.0065,.04,.007),.0066,va,6,c,.0054),Gt(Ge(c*.0065,.04,.007),Ge(c*.0065,.019,-.001),.005,va,6,c,.004),bt(new ve(.007,.004,.015),"#f1f1ee",Ue(c*.0065,.0165,.002),c),Gt(Ge(c*.0135,.084,0),Ge(c*.013,.0595,.0165),.0048,br,6,0,.0036),et(new ct(.004,6,5),Wr,Ue(c*.013,.0585,.0178)));return t.push(Gt(Ge(0,.055,-.013),Ge(0,.086,-.001),.0118,br,8,0,.0135),et(new ct(.0084,9,7),Wr,Ue(0,.1005,.005,0,0,0,[.88,1.12,1])),et(new ct(.0098,9,6,0,6.3,0,1.6),n,Ue(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),Pt(t)}var ji=r=>{let t=[],{ca:n="#7b2f2b",cc:i="#2a3442",cab:s="#2f2018",pe:o=Wr,sent:a=0,saia:c=0,incl:l=0,joelho:h=0,bE:f=Ge(.03,.05,.02),bD:u=Ge(-.03,.05,.02),cabI:d=0}=r,p=a?.022:h?.03:.05,x=8,v=(S,_,A,R,I)=>t.push(Gt(S,_,A,R,x,0,I)),g=Ge(0,p,0),m=Ge(Math.sin(l)*.034,p+.034,0);for(let S of[1,-1]){let _=Ge(S*.0075,p,0);if(a){let A=Ge(S*.0085,p+.002,.026);v(_,A,.007,i,.0058),v(A,Ge(S*.0085,.004,.03),.0055,i,.0044),t.push(bt(new ve(.008,.005,.017),"#1a1512",Ue(S*.0085,.003,.034)))}else if(h){let A=S>0?Ge(.009,.028,.022):Ge(-.0085,.004,-.002);v(_,A,.007,i,.0056),v(A,S>0?Ge(.009,.003,.022):Ge(-.0085,.005,-.026),.0054,i,.0044)}else v(_,Ge(S*.0078,.026,.001),.0072,i,.0058),v(Ge(S*.0078,.026,.001),Ge(S*.0078,.005,0),.0056,i,.0045),t.push(bt(new ve(.0085,.006,.018),"#1a1512",Ue(S*.0078,.003,.004)))}v(g,m,.0122,n,.0142),t.push(et(new ct(.0142,9,7),n,Ue(m.x,m.y,m.z,0,0,0,[1,.42,.68]))),c&&t.push(et(new Be(.0125,.021,.032,x),n,Ue(0,p-.01,0)));for(let[S,_]of[[1,f],[-1,u]]){let A=m.clone().add(Ge(S*.0155,-.002,0)),R=A.clone().lerp(_,.5).add(Ge(S*.004,-.004,-.003));v(A,R,.0052,n,.0046),v(R,_,.0044,n,.0036),t.push(et(new ct(.0042,6,5),o,Ue(_.x,_.y,_.z)))}let M=m.clone().add(Ge(Math.sin(d+l)*.017,.0195,.001));return v(m,M,.0044,o),t.push(et(new ct(.0088,10,8),o,Ue(M.x,M.y,M.z,0,0,0,[.88,1.14,1])),et(new ct(.0095,10,7,0,6.3,0,1.85),s,Ue(M.x,M.y+.0018,M.z-.0014,-.3,0,-d,[.96,1.05,1.05]))),c&&t.push(et(new ct(.0085,8,6),s,Ue(M.x,M.y-.007,M.z-.0055,0,0,0,[1,1.6,.6]))),Pt(t)},Du={banco(){return[ji({sent:1,ca:"#2f4a6b",bE:Ge(.03,.052,-.004),bD:Ge(-.012,.03,.02),cabI:.18}).applyMatrix4(Ue(-.017,.022,0)),ji({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:Ge(.012,.03,.02),bD:Ge(-.018,.04,.016)}).applyMatrix4(Ue(.017,.022,0))]},abraco(){return[ji({ca:"#51603e",bE:Ge(.012,.066,.03),bD:Ge(-.012,.06,.03)}).applyMatrix4(Ue(0,0,-.013)),ji({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:Ge(.013,.084,.028),bD:Ge(-.013,.084,.028)}).applyMatrix4(Ue(0,0,.013,0,Math.PI,0,.94))]},pedido(){let r=(t,n,i)=>{let s=new Kt;return s.moveTo(0,-.022),s.bezierCurveTo(-.034,.004,-.02,.026,0,.01),s.bezierCurveTo(.02,.026,.034,.004,0,-.022),[et(new gn(s,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),i,Ue(t,n,-.004)),Gt(Ge(t,n-.022,0),Ge(.008,.058,.034),5e-4,"#eee",3)]};return[ji({joelho:1,ca:"#23282d",cc:"#23282d",bE:Ge(.006,.058,.032),bD:Ge(-.006,.054,.03)}).applyMatrix4(Ue(0,0,-.03)),ji({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:Ge(.008,.088,.018),bD:Ge(-.008,.088,.018)}).applyMatrix4(Ue(0,0,.03,0,Math.PI,0,.95)),...r(.03,.15,"#e0202c"),...r(-.012,.172,"#e85a70")]},piquenique(){let r=[];for(let t=0;t<7;t++)for(let n=0;n<6;n++)r.push(bt(new ve(.022,.002,.022),(t+n)%2?"#f4efe4":"#c22f2f",Ue((t-3)*.022,.003,(n-2.5)*.022)));return r.push(bt(new ve(.026,.016,.018),"#9c6b36",Ue(.045,.012,.02)),Gt(Ge(.034,.02,.02),Ge(.056,.02,.02),.001,"#7a5128",4),et(new ct(.005,8,6),"#d22b2b",Ue(.01,.009,.01)),et(new ct(.005,8,6),"#7fae3a",Ue(-.002,.009,.018)),et(new Be(.003,.004,.018,7),"#2f5a3a",Ue(.022,.012,-.012))),r.push(ji({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:Ge(.018,.032,.024),bD:Ge(-.018,.032,.024)}).applyMatrix4(Ue(-.045,-.014,-.01,0,.9,0)),ji({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:Ge(.014,.034,.024),bD:Ge(-.02,.028,.01)}).applyMatrix4(Ue(.02,-.014,-.045,0,-.3,0))),r},barco(){let r=[et(Xn([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([t,n,i])=>({z:t,p:[[-.04*n,.04],[-.034*n,i+.008],[0,i],[.034*n,i+.008],[.04*n,.04]]}))),"#8c5a30")];for(let t of[-.05,.035])r.push(bt(new ve(.066,.004,.018),"#b98a55",Ue(0,.03,t)));r.push(ji({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:Ge(.03,.046,.03),bD:Ge(-.03,.046,.03)}).applyMatrix4(Ue(0,.008,-.052)),ji({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:Ge(.012,.03,.018),bD:Ge(-.012,.03,.018)}).applyMatrix4(Ue(0,.008,.042,0,Math.PI,0)));for(let t of[1,-1])r.push(Gt(Ge(t*.03,.054,-.022),Ge(t*.11,.012,-.03),.0016,"#c99c62",5),bt(new ve(.022,.002,.01),"#c99c62",Ue(t*.112,.011,-.03)));return r}},po=r=>{let t=new Le(Pt(r.map(n=>{n=n.index?n.toNonIndexed():n;for(let i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n})),new ft({vertexColors:!0,roughness:.75}));return t.castShadow=t.receiveShadow=!0,t};function n0(){let r=new pt,t=[];for(let d=0;d<=40;d++){let p=d/40*Math.PI,x=Math.sin(p)*(1+.16*Math.cos(p))+0,v=-Math.cos(p)*.92+.16*Math.exp(-Math.pow(x/.34,2))*(p<1.57?1:-2.1);t.push(new _e(Math.max(0,x),v))}let n=new bn(t,48),i=n.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),x=i.getY(d),v=i.getZ(d),g=Math.atan2(v,p),m=1+.03*Math.cos(g*5)*(1-(x+1)/2*.7);i.setXYZ(d,p*m,x-.05*Math.cos(g*5)*Xl(-x),v*m)}n.computeVertexNormals();let s=new Qo({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});s.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+zt).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let o=new Le(n,s);o.scale.setScalar(.4),o.position.y=.6,o.castShadow=!0,r.add(o);let a=[],c=new kn([Ge(0,.86,0),Ge(.012,.96,0),Ge(.05,1.06,.01)]);a.push(et(new Vn(c,8,.017,7),"#4a3018"));let l=new Kt;l.moveTo(0,0),l.quadraticCurveTo(.1,.1,.26,.02),l.quadraticCurveTo(.13,-.09,0,0);let h=new gn(l,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});a.push(et(h,"#4d8b2c",Ue(.022,.98,0,-.35,-.2,.42)));for(let[d,p,x,v]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])a.push(et(new Be(d,d,p,40),v,Ue(0,x+p/2,0)));r.add(po(a));let f=It(1024,150,(d,p,x)=>{d.fillStyle="#4a4e50",d.fillRect(0,0,p,x),d.fillStyle="#f0c669",d.font='700 92px "Exo 2",Georgia,serif',d.textAlign="center",d.textBaseline="middle",d.fillText("THE BIG APPLE",p/2,x/2-8,p*.8),d.font='600 26px "Exo 2",Georgia,serif',d.fillText("NEW YORK CITY",p/2,x-22)}),u=new Le(new Be(.332,.332,.135,40,1,!0,-1.15,2.3),new ft({map:f,roughness:.45,metalness:.3}));return u.position.y=.17,r.add(u),r}function i0(r,t){let n=new pt,i=new pt;n.add(i);let s=[],o="#E2AE53",a="#205B5B",c="#f5f4ef",l=(T,b,y,E=0)=>({z:T,p:Array.from({length:12},(F,O)=>{let k=O/12*6.2832;return[Math.cos(k)*b,E+Math.sin(k)*y]})});s.push(et(Xn([l(.62,.05,.055),l(.58,.095,.1),l(.4,.115,.125),l(.24,.12,.13,.01),l(.05,.12,.15,.03),l(-.18,.105,.13,.025),l(-.55,.055,.075,.03),l(-.92,.018,.035,.045)]),c)),s.push(et(Xn([l(.18,.1,.02,.15),l(.1,.105,.09,.155),l(-.05,.105,.1,.155),l(-.2,.095,.05,.145),l(-.27,.07,.01,.12)]),"#16262e"));let h=(T,b,y,E,F)=>{let O=new ei(.5,1,4,14).rotateZ(Math.PI/2);O.scale(T/2,y,b),s.push(et(O,F,E))};h(2.35,.34,.04,Ue(0,.262,.02),o),h(.86,.2,.022,Ue(0,.065,-.86),o);{let T=new Kt;T.moveTo(0,0),T.lineTo(.26,0),T.lineTo(.02,.3),T.lineTo(-.1,.3),T.quadraticCurveTo(-.1,.1,-.06,0),s.push(et(new gn(T,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),a,Ue(.01,.07,-.9,0,-Math.PI/2)))}for(let T of[1,-1])s.push(Gt(Ge(T*.1,-.05,.08),Ge(T*.68,.245,.04),.01,c,6),Gt(Ge(T*.08,-.09,.1),Ge(T*.26,-.27,.12),.013,c,6),et(new ln(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Ue(T*.275,-.28,.12)),bt(new ve(.004,.035,.8),a,Ue(T*.114,0,.02,0,T*-.04))),s.push(bt(new ve(.42,.006,.05),a,Ue(T*.85,.283,.02)));s.push(Gt(Ge(0,-.07,.5),Ge(0,-.26,.52),.012,c,6),et(new ln(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Ue(0,-.27,.52)),et(new nn(.045,.11,14).rotateX(Math.PI/2),a,Ue(0,0,.675)));let f=po(s);f.material.roughness=.35,i.add(f);let u=new pt;u.position.z=.655;for(let T of[0,Math.PI]){let b=new Le(new ve(.045,.36,.012),jd("#23282a"));b.position.set(-Math.sin(T)*.18,Math.cos(T)*.18,0),b.rotation.z=T,b.rotateY(.5),u.add(b)}let d=new Le(new qi(.37,32),new vi({color:"#dfe6e8",transparent:!0,opacity:.2,side:yt,depthWrite:!1}));d.position.z=.67,i.add(u,d);let p=2,x=8.8,v=1.22,g=It(4096,568,(T,b,y)=>{T.fillStyle="#fdfcf7",T.fillRect(0,0,b,y),T.fillStyle=a,T.fillRect(0,0,b,26),T.fillRect(0,y-26,b,26),T.fillStyle=o,T.fillRect(0,26,b,9),T.fillRect(0,y-35,b,9),T.textBaseline="middle",T.textAlign="center",T.fillStyle=a,T.font='800 262px "Exo 2","Trebuchet MS",sans-serif',T.fillText(r,b/2,y*.345,b*.95),T.fillStyle="#b3701a",T.font='700 196px "Exo 2","Trebuchet MS",sans-serif',T.fillText(t,b/2,y*.725,b*.9)});g.anisotropy=16;let m=new Et(x,v,72,6),M=new Le(m,new ft({map:g,side:yt,roughness:.8,emissive:"#fff",emissiveMap:g,emissiveIntensity:.16}));M.rotation.y=Math.PI/2,M.position.z=-(.95+p+x/2),n.add(M);let S=new vi({color:"#39444a"}),_=(T,b)=>{let y=b.clone().sub(T),E=new Le(new Be(.006,.006,y.length(),4),S);E.position.copy(T).add(b).multiplyScalar(.5),E.quaternion.setFromUnitVectors(Ge(0,1,0),y.normalize()),n.add(E)};_(Ge(0,.03,-.92),Ge(0,0,-.95-p+.5)),_(Ge(0,0,-.95-p+.5),Ge(0,v/2,-.95-p)),_(Ge(0,0,-.95-p+.5),Ge(0,-v/2,-.95-p));let A=new Le(new Be(.018,.018,v+.12,8),jd("#8a9498"));A.position.z=-.95-p,n.add(A);let R=m.attributes.position,I=R.array.slice();return n.userData={av:i,passo(T){u.rotation.z=T*41,i.rotation.z=Math.sin(T*1.3)*.05,i.position.y=Math.sin(T*1.9)*.03;for(let b=0;b<R.count;b++){let y=(I[b*3]+x/2)/x,E=.25+.75*(1-y);R.setZ(b,Math.sin(y*13+T*4.6)*.085*(1.2-y)+Math.sin(y*27+T*7+I[b*3+1])*.022),R.setY(b,I[b*3+1]+Math.sin(y*8+T*3.1)*.05*(1.1-y)-.1*(1-y)*(1-y))}R.needsUpdate=!0,m.computeVertexNormals()}},n}function wr(r="#f6f7f5",t="#205B5B",n=1){let i=new pt,s=new pt,o=[],a=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],c=(x,v,g)=>[[-.19*x,g],[-.175*x,(v+g)/2+.02],[-.1*x,v+.03],[0,v],[.1*x,v+.03],[.175*x,(v+g)/2+.02],[.19*x,g]];o.push(et(Xn(a.map(([x,v,g])=>({z:x,p:c(v,g,.115+.05*Xl((x+.1)/.6))}))),r)),o.push(et(Xn(a.map(([x,v])=>{let g=.115+.05*Xl((x+.1)/.6),m=.194*v;return{z:x*1.004,p:[[-m,g-.03],[-m*1.02,g],[-m*.94,g+.006],[m*.94,g+.006],[m*1.02,g],[m,g-.03]]}})),t)),o.push(bt(new ve(.27,.03,.36),"#d9c7a5",Ue(0,.105,-.24))),o.push(et(Xn([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([x,v,g])=>({z:x,p:[[-.17*v,.12],[-.15*v,g],[0,g+.018],[.15*v,g],[.17*v,.12]]}))),r));let l=[];for(let x of[1,-1])o.push(Gt(Ge(x*.135,.14,.05),Ge(x*.105,.215,-.02),.004,"#cfd6d8",5));o.push(et(Xn([[-.03,.98,.215],[.055,1.18,.145]].map(([x,v,g])=>({z:x,p:[[-.105*v,g],[-.05*v,g+.004],[0,g+.006],[.05*v,g+.004],[.105*v,g],[.105*v,g-.006],[-.105*v,g-.006]]}))),"#16303a"));for(let x of[-.07,.07])o.push(bt(new ve(.085,.05,.08),"#f3efe6",Ue(x,.14,-.12)),bt(new ve(.085,.075,.02),"#b8322a",Ue(x,.18,-.165)));o.push(bt(new ve(.24,.05,.09),"#f3efe6",Ue(0,.14,-.36)),bt(new ve(.24,.07,.02),"#b8322a",Ue(0,.17,-.41)),et(new ei(.045,.05,4,10),"#23282b",Ue(0,.17,-.54)),bt(new ve(.035,.18,.05),"#23282b",Ue(0,.05,-.55))),o.push(Gt(Ge(.14,.12,-.46),Ge(.14,.34,-.48),.004,"#d9dee0",5));for(let x=0;x<5;x++)o.push(bt(new ve(.003,.012,.1),x%2?"#fff":"#B22234",Ue(.14,.285+x*.012,-.535)));o.push(bt(new ve(.0035,.032,.045),"#2f3266",Ue(.14,.319,-.508)));for(let[x,v,g,m]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])o.push(et(new ei(.03,.05,4,8),g,Ue(x,.205,v)),et(new ct(.021,9,7),Wr,Ue(x,.275,v)),et(new ct(.0225,9,6,0,6.3,0,1.7),m,Ue(x,.279,v-.004,-.3)));let h=po(o);h.material.roughness=.28,s.add(h),i.add(s);let f={t:{value:0},f:{value:1}},u=new Le(new Et(1,1,1,24).rotateX(-Math.PI/2),new Jt({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:zt+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let x=u.geometry,v=x.attributes.position;u.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}u.position.y=.02,i.add(u);let d=Ki(),p=[];for(let x=0;x<14;x++){let v=new on(new cn({map:d,color:"#f4fafb",transparent:!0,depthWrite:!1}));i.add(v),p.push(v)}return i.scale.setScalar(n),i.userData.passo=x=>{f.t.value=x,s.rotation.x=-.09+Math.sin(x*7.3)*.022,s.position.y=.03+Math.sin(x*7.3+.8)*.016,p.forEach((v,g)=>{let m=(x*2.1+g*.37)%1,M=g%2?1:-1;v.position.set(M*(.13+m*.34),.03+.24*m*(1-m)*2.4,.14-m*.75-g%3*.1),v.scale.setScalar(.07+m*.24),v.material.opacity=.62*(1-m)})},i}var{V:zn,sm:qn,mix:li,clamp:Ux,mat:Zl,sorte:_g,mt:Xr,pinta:er}=qt,Ma=4.4;function Lu(r){let t=It(1140,600,r||(h=>{for(let f=0;f<13;f++)h.fillStyle=f%2?"#fff":"#B22234",h.fillRect(0,f*600/13,1140,47);h.fillStyle="#2f3266",h.fillRect(0,0,456,323),h.fillStyle="#fff";for(let f=0;f<9;f++)for(let u=0;u<(f%2?5:6);u++){let d=38+(f%2?38:0)+u*76,p=32.3+f*32.3;h.beginPath();for(let x=0;x<10;x++){let v=-1.5708+x*.6283,g=x%2?6.5:16;h.lineTo(d+Math.cos(v)*g,p+Math.sin(v)*g)}h.fill()}})),n=new Et(5.4,2.84,36,10);n.translate(2.7,0,0);let i=new Le(n,new ft({map:t,side:yt,roughness:.85}));i.castShadow=!0;let s=new pt,o=new Le(new Be(.05,.08,10,10),Zl("#e8ecec",{metalness:.5,roughness:.3})),a=new Le(new ct(.13,12,10),Zl("#E2AE53",{metalness:.7,roughness:.25}));o.position.y=5,a.position.y=10.05,i.position.set(.06,8.4,0),s.add(o,a,i);let c=n.attributes.position,l=c.array.slice();return s.userData.vento=h=>{for(let f=0;f<c.count;f++){let u=l[f*3],d=u/5.4;c.setZ(f,Math.sin(u*1.9-h*5.2)*.34*d+Math.sin(u*3.7-h*7+l[f*3+1])*.09*d),c.setY(f,l[f*3+1]-d*d*.25+Math.sin(u*1.4-h*4)*.06*d)}c.needsUpdate=!0,n.computeVertexNormals()},s}function r0(r){let t=new tn,n=zn(-.72,.3,-.42).normalize(),i="#edc7a8";t.fog=new Bi(i,95,430);let s=["#2c62a8","#a8b6cc",i,n,"#ffcf8c"],o=ri(...s);t.add(o);let a=gs("#123f55","#a9b7c6",n,"#ffd9a0",i,300);a.position.y=-.9,t.add(a);{let $=new tn;$.add(ri("#2c62a8","#a8b6cc","#8a7466",n,"#ffd08a")),t.environment=new Mi(r).fromScene($,0,.1,2e3).texture,t.environmentIntensity=.75}t.add(new ni("#bcd3ee","#6b5a4a",.75));let c=vs(n,"#ffc98a",3.6,n);t.add(c,c.target);let l=_g(29);t.add(Wn([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),t.add(Wn([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),t.add(Wn([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let h=[];Gl(t,l,h),t.add(Kd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,l));{let $=xs(66,.5),q=$.geometry.attributes;for(let ce=0;ce<66;ce++){let Me=ce/6|0,U=ce%6;q.position.setXYZ(ce,(U-2.5)*.55,.15,-28-Me*3.4),q.color.setXYZ(ce,1,.95,.8)}t.add($);let Z=[];for(let ce=0;ce<11;ce++)Z.push({x:0,y:-.06,z:-28-ce*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-ce*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-ce*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});t.add(oi(Z,Zl("#fff")))}let f=zl();f.position.set(35,.05,-41),f.rotation.y=-2.2,f.scale.setScalar(.95),t.add(f);let u=[],d=[],p=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],x=$=>Math.exp(-(($+42)**2)/900)*17+Math.exp(-(($-62)**2)/2300)*19,v=[[78,58],[74,26],[73,-44]],g=($,q)=>$>58+Math.max(0,(q-60)*.09)+Math.max(0,-(q+70)*.25)&&$<118&&q>-98&&q<172;for(let $=-98;$<172;$+=5.1)for(let q=58;q<118;q+=5.6){if(!g(q,$)||v.some(Me=>Math.hypot(Me[0]-q,Me[1]-$)<5.2)||$>92&&$<128&&q>74&&q<90)continue;let Z=(q-58)/60,ce=(2.6+l()*3+x($)*(.28+l()*.85))*(1-.35*Z)*(q<63?.62:1);Gi(u,d,l,q+l()*.7,$+l()*.6,3.3+l()*1.1,3+l()*1.1,ce,p[l()*8|0])}let m={value:.2},M=si(m,{sol:n,loja:0});{let $=(q,Z,ce,Me)=>{q.G.position.set(Z,.3,ce),q.G.scale.setScalar(Me),t.add(q.G)};$(kl(M),78,58,1),$(Vl(M),74,26,1),$(Hl(),73,-44,1)}for(let $ of[On(u,M,30),On(d,Zl("#fff",{roughness:.8}),30,!1)])$.traverse(q=>q.castShadow=!1),t.add($);{let $=u.filter((ce,Me)=>ce.h<7&&Me%7===0).slice(0,46),q=new mn(Wl(),new ft({vertexColors:!0}),$.length),Z=new ht;$.forEach((ce,Me)=>q.setMatrixAt(Me,Z.makeTranslation(ce.x-.7,ce.y+ce.h,ce.z+.6))),q.frustumCulled=!1,t.add(q)}{let $="#a88e70",q=[],U=[44,20],D=new pt,z=oe=>{for(let xe of[-1.7,0,1.7])q.push(er(new ve(1.5,11,.8),$,Xr(oe,4.6,xe)));q.push(er(new ve(1.7,1.4,4.6),$,Xr(oe,10.6,0)),er(new ve(2,.4,5),"#c3ab8a",Xr(oe,11.4,0)),er(new ve(1.7,.7,4.6),$,Xr(oe,3.6,0)))};z(-13),z(13),q.push(er(new ve(72,.34,3.7),"#5c6063",Xr(0,3.4,0)));let ee=(oe,xe,Re,L,j,se)=>{let W=[];for(let Q=0;Q<=22;Q++){let ge=Q/22;W.push(zn(li(oe,Re,ge),li(xe,L,ge)-j*4*ge*(1-ge),se))}q.push(er(new Vn(new kn(W),22,.075,5),"#3d4446"));for(let Q=1;Q<22;Q++){let ge=W[Q];ge.y>3.7&&q.push(er(new ve(.035,ge.y-3.5,.035),"#4c5356",Xr(ge.x,(ge.y+3.5)/2,se)))}};for(let oe of[-1.7,1.7])ee(-13,11.4,13,11.4,7,oe),ee(-36,3.6,-13,11.4,1.6,oe),ee(13,11.4,36,3.6,1.6,oe);let de=rn(q);de.castShadow=!0,D.add(de),D.position.set(30,-.2,138),D.rotation.y=.12,t.add(D),t.userData.ponte=D}{let $=[];for(let q=0;q<120;q++)$.push([li(75,89,l()),.3,li(93,127,l()),1.1+l()*.9]);for(let q=0;q<60;q++)$.push([li(28,41,l()),.05,li(-47,-36,l()),.8+l()*.5]);for(let q=0;q<150;q++)$.push([56.6+l()*1.6+Math.max(0,(q/150*230-90-60)*.09),.3,-60+q/150*210,.8+l()*.5]);for(let q=0;q<50;q++)$.push([-10-l()*4,0,-10+q*2.4,.7+l()*.5]);t.add(yr({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})($.filter(q=>!(q[1]===.05&&Math.hypot(q[0]-35,q[2]+41)<6.6))))}let S=Lu();S.position.set(9.4,0,17),S.scale.setScalar(.82),S.rotation.y=2.75,t.add(S);let _=150,A=xs(_,.62),R=xs(26,1.5),I=u.filter($=>$.y+$.h>19).slice(0,26),T=[];for(let $=0;$<7;$++){let q=[er(new ve(1.2,.5,3.4),$%2?"#d9772f":"#e9ecea"),er(new ve(.95,.5,2.3),"#f7f5ee",Xr(0,.5,-.1)),er(new ve(.7,.3,1),"#205B5B",Xr(0,.9,.4))],Z=rn(q);Z.position.set(25+l()*24,-.6,-50+$*26),t.add(Z),T.push(Z)}t.add(A,R);let b=[[wr("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[wr("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[$]of b)$.traverse(q=>q.castShadow=!1),t.add($);let y=Hn();t.add(y);let E=[],F=zn(-.02,.5,-.8).normalize(),O=new ze("#ffd7a2"),k=new ze("#ffc98a"),G=new ze("#dccdbd"),J=new ze(i),le=It(128,128,$=>{let q=$.createRadialGradient(64,64,4,64,64,64);q.addColorStop(0,"#fffc"),q.addColorStop(.5,"#fff5"),q.addColorStop(1,"#fff0"),$.fillStyle=q,$.fillRect(0,0,128,128)});for(let $=0;$<26;$++){let q=new on(new cn({map:le,color:"#e9e2d8",transparent:!0,depthWrite:!1}));q.visible=!1,t.add(q),E.push({s:q,l:$%2?1:-1,a:l(),b:l(),d:$/26*.42})}let ne=34,ye=$=>{let q=Ma-$;if(q>0)return[zn(Math.sin(q*.9)*q*q*.16,ii+.03+3.1*(Math.sqrt(q*q+.5)-.7071),-ne*q),q];let Z=-q;return[zn(0,ii+.03,Z<2.6?ne*Z-5*Z*Z:ne*2.6-33.8+8*(Z-2.6)),q]};return{S:t,aviao:y,quadro($,q,Z,ce){{let W=qn(.2,2.6,$);c.userData.dir.copy(F).lerp(n,W).normalize(),c.color.copy(O).lerp(k,W),c.intensity=li(4,3.6,W)}b.forEach(([W,Q,ge,me,be])=>{W.position.set(Q+Math.sin($*.7+ge)*1.1,-.82,ge+me*$),W.rotation.y=be+Math.cos($*.7+ge)*.06,W.userData.passo(Z)});let[Me,U]=ye($);y.position.copy(Me);let D=U>0?li(.05,.115,qn(1.1,.12,U)):.115*(1-qn(.28,1.15,-U)),z=.115*qn(0,.25,-U)*0;y.rotation.set(-D,U>0?-Math.cos(U*.9)*U*.012:0,U>0?Math.sin(U*1.7)*.05*qn(.2,1.2,U):0),U<=0&&(y.position.y+=.1*Math.sin(D)-ii*(1-Math.cos(D))-.1*Math.sin(D)*0,y.position.y=ii*Math.cos(D)+.03-.1*Math.sin(D)),y.userData.estado(Z,{gear:1,flap:1,spoil:qn(.05,.3,-U),farol:1}),E.forEach(W=>{let Q=(-U-W.d)/1.15;if(W.s.visible=Q>0&&Q<1,W.s.visible){let ge=ne*W.d-5*W.d*W.d;W.s.position.set(.17*W.l+(W.a-.5)*.5*Q,.09+Q*.55*W.b,ge-.1+Q*(1.4+W.a*2)),W.s.scale.setScalar(.22+Q*1.25),W.s.material.opacity=.62*(1-Q)*(1-W.d*1.2)}});let ee=Me.clone().add(zn(-4.4,2.5,-9.6)),de=zn(-5.9,1.05,Me.z+3.1),oe=qn(Ma-1.55,Ma-.25,$),xe=qn(Ma+1.25,Ma+2.5,$);q.position.copy(ee).lerp(de,oe);let Re=Me.clone().add(zn(9,-1.6,15)).lerp(zn(Me.x+2.2,ce?2.45:1.5,Me.z-.4),oe);q.position.lerp(zn(-7.5,3.2,Me.z-5),xe),Re.lerp(ce?zn(Me.x+3.2,2.9,Me.z+2.4):zn(13,6.4,Me.z+9),xe),ce&&oe>0&&(q.position.x+=.7*oe);{let W=qn(5.7,7.7,$),Q=74*W*W;q.position.y+=Q,q.position.z-=10*W,Re.lerp(zn(Me.x+10*W,Math.max(.5,Re.y*(1-W)),Me.z+4+22*W),qn(0,.5,W))}q.up.set(0,1,0),q.lookAt(Re);{let W=c.userData.dir,Q=qn(1.3,3.6,y.position.y),ge=W.clone().divideScalar(W.y);ge.lerp(zn(.16,1,-2.2),Q),ms(y.position,y.rotation.y,ge,li(3.3,5,Q))}U<0&&U>-.4&&(q.position.y+=Math.sin(U*70)*.018*(1+U/.4));{let W=qn(.2,4.8,$);m.value=li(.06,.24,W),h.forEach(Q=>Q(W))}{let W=qn(-.7,2.7,$)*(1-qn(6.1,7.4,$));t.fog.near=li(10,95,W),t.fog.far=li(74,430,W),a.material.uniforms.l.value=li(62,300,W),t.fog.color.copy(G).lerp(J,W),o.material.uniforms.c.value.copy(t.fog.color),a.material.uniforms.n.value.copy(t.fog.color)}S.userData.vento(Z),a.material.uniforms.t.value=Z,o.position.copy(q.position),c.userData.segue(Me),T.forEach((W,Q)=>{W.position.z+=Q%2?.012:-.01});let L=A.geometry.attributes,j=t.userData.ponte;for(let W=0;W<_;W++){let Q=W%2?1:-1,ge=((W*.0731+Z*.028*Q)%1+1)%1;if(W<100){let me=-70+ge*230;L.position.setXYZ(W,55.6+(Q>0?.5:0)+Math.max(0,(me-60)*.09),.75,me)}else{let me=zn(-36+ge*72,3.85,Q*.8).applyMatrix4(j.matrixWorld);L.position.setXYZ(W,me.x,me.y,me.z)}Q>0?L.color.setXYZ(W,1,.24,.14):L.color.setXYZ(W,1,.9,.66)}L.position.needsUpdate=L.color.needsUpdate=!0;let se=R.geometry.attributes;I.forEach((W,Q)=>{let ge=(Z*.7+Q*.37)%1<.45?1:.05;se.position.setXYZ(Q,W.x,W.y+W.h+.5,W.z),se.color.setXYZ(Q,ge,ge*.16,ge*.1)}),se.position.needsUpdate=se.color.needsUpdate=!0}}}var Sa={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:ys,sm:Wt,mix:mo,clamp:Fu,mat:Uu}=qt,Yn=(r,t,n=1)=>{let i=r*Math.PI/180,s=t*Math.PI/180;return ys(Math.cos(i)*Math.sin(s),Math.sin(i),Math.cos(i)*Math.cos(s)).multiplyScalar(n)},$l=(r,t,n)=>{let i=r.angleTo(t);return i<1e-4?r.clone():r.clone().multiplyScalar(Math.sin((1-n)*i)/Math.sin(i)).addScaledVector(t,Math.sin(n*i)/Math.sin(i))},s0=(r,t,n)=>{class i extends Bn{getPoint(o){return o=Fu(o),$l(r,t,o).multiplyScalar(1.012+n*Math.pow(Math.sin(Math.PI*o),1.2))}}return new i};function Nu(r,t,n,i){let s=It(512,320,a=>{a.fillStyle=i,a.beginPath(),a.roundRect(12,12,488,232,70),a.fill(),a.beginPath(),a.moveTo(120,230),a.lineTo(96,308),a.lineTo(214,236),a.fill(),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='700 124px "Exo 2","Trebuchet MS",sans-serif',a.fillText(r,256,112),a.font="500 40px Poppins,sans-serif",a.fillText(t,256,198)}),o=new on(new cn({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.userData.k=[.24,.15],o}function Bu(r){let t=new pt,n=It(640,140,o=>{o.font='600 62px "Exo 2",sans-serif';let a=o.measureText(r).width+80;o.fillStyle="#133838e8",o.beginPath(),o.roundRect(320-a/2,16,a,100,50),o.fill(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.fillText(r,320,68)}),i=new on(new cn({map:n,transparent:!0,depthWrite:!1,toneMapped:!1})),s=new on(Fn("#ffc45c").material);return t.add(s,i),t.userData={s:i,p:s},t}var Mg=()=>{let r="#1b4d4d",t="#E2AE53",{pinta:n,mt:i}=qt;return rn([n(new Be(.42,.36,.32,24),r,i(0,-.2)),n(new ve(1.15,.07,1.15),r,i(0,0,0,0,.785)),n(new Be(.015,.015,.5,6),t,i(.62,-.25)),n(new nn(.07,.2,10),t,i(.62,-.55)),n(new ct(.05,10,8),t,i(0,.05)),n(new ve(.62,.015,.02),t,i(.31,.045))])},Sg=()=>{let r=[],{pinta:t,mt:n}=qt;for(let i of[1,-1]){let s=(o,a,c=0)=>n(0,0,0,0,0,.22*i).multiply(n(o*i,a,c));r.push(t(new ve(.62,.05,.85),"#E2AE53",s(.3,-.05)),t(new ve(.56,.09,.77),"#fbfaf5",s(.29,.01)));for(let o=0;o<5;o++)r.push(t(new ve(.38,.006,.03),"#5a8f88",s(.3,.06,-.27+o*.13)))}return rn(r)},bg=()=>{let{pinta:r,mt:t}=qt;return rn([r(new ve(1,.62,.36),"#f3f4f2"),r(new ve(1.01,.22,.37),"#205B5B",t(0,-.05)),r(new Be(.23,.25,.24,28),"#1b2a2e",t(0,0,.26,1.571)),r(new ln(.2,.035,8,28),"#E2AE53",t(0,0,.38)),r(new Be(.15,.15,.03,24),"#4d8ea6",t(0,0,.37,1.571)),r(new ve(.3,.14,.22),"#1b2a2e",t(0,.36))])},wg=()=>{let r=It(360,500,s=>{s.fillStyle="#143f52",s.fillRect(0,0,360,500),s.strokeStyle=s.fillStyle="#E2AE53",s.lineWidth=7,s.beginPath(),s.arc(180,235,78,0,7),s.stroke(),s.beginPath(),s.ellipse(180,235,33,78,0,0,7),s.stroke(),s.beginPath(),s.moveTo(102,235),s.lineTo(258,235),s.stroke(),s.textAlign="center",s.font="600 42px Poppins,sans-serif",s.fillText("PASSPORT",180,415)}),t=Uu("#fff",{map:r,roughness:.6}),n=Uu("#143f52"),i=Uu("#f3f0e6");return new Le(new ve(.72,1,.09),[n,i,i,i,t,t])};function o0(r,[t,n,i,s],o){let c=Math.round(1400*(s-i)/(n-t)*1.18),l=m=>(m-t)/(n-t)*1400,h=m=>(s-m)/(s-i)*c,f=It(1400,c,m=>{let M=()=>{m.beginPath();for(let S of r){for(let _=0;_<S.length;_+=2)_?m.lineTo(l(S[_]/100),h(S[_+1]/100)):m.moveTo(l(S[0]/100),h(S[1]/100));m.closePath()}};m.save(),M(),m.clip(),o(m,1400,c),m.restore(),M(),m.lineJoin="round",m.strokeStyle="#ffe2a0",m.lineWidth=7,m.stroke()}),u=44,d=30,p=[],x=[],v=[];for(let m=0;m<=d;m++)for(let M=0;M<=u;M++){let S=Yn(mo(i,s,m/d),mo(t,n,M/u),1.0035);if(p.push(S.x,S.y,S.z),x.push(M/u,m/d),M<u&&m<d){let _=m*(u+1)+M;v.push(_,_+1,_+u+1,_+1,_+u+2,_+u+1)}}let g=new dt;return g.setAttribute("position",new We(p,3)),g.setAttribute("uv",new We(x,2)),g.setIndex(v),g.computeVertexNormals(),new Le(g,new ft({map:f,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:f,emissiveIntensity:.32}))}var Tg=(r,t,n)=>{for(let o=0;o<13;o++)r.fillStyle=o%2?"#fff":"#B22234",r.fillRect(0,o*n/13,t,n/13+1);let i=t*.42,s=n*7/13;r.fillStyle="#2f3266",r.fillRect(0,0,i,s),r.fillStyle="#fff";for(let o=0;o<9;o++)for(let a=0;a<(o%2?5:6);a++){let c=i*(a*2+1+o%2)/12,l=s*(o+1)/10;r.beginPath();for(let h=0;h<10;h++){let f=-1.5708+h*.6283,u=h%2?6.5:16;r.lineTo(c+Math.cos(f)*u,l+Math.sin(f)*u)}r.fill()}},Ou=(r,t,n)=>{r.fillStyle="#0a9a48",r.fillRect(0,0,t,n),r.fillStyle="#ffdf22",r.beginPath(),r.moveTo(t*.5,n*.1),r.lineTo(t*.93,n*.48),r.lineTo(t*.5,n*.86),r.lineTo(t*.07,n*.48),r.fill(),r.fillStyle="#123a86",r.beginPath(),r.arc(t*.5,n*.48,n*.17,0,7),r.fill(),r.strokeStyle="#fff",r.lineWidth=n*.028,r.save(),r.clip(),r.beginPath(),r.arc(t*.42,n*.86,n*.4,-2.2,-.6),r.stroke(),r.restore()};function a0(r,t,n=!1){let i=new tn;i.background=new ze("#06151b"),i.add(new ni("#e8f3f6","#23404a",1.5));let s=new Yi("#fff3dc",2.6),o=ys(-.75,.42,.55).normalize();s.position.copy(o).multiplyScalar(5),i.add(s);{let U=[],D=[],z=vr(7);for(let de=0;de<1500;de++){let oe=ys(z()-.5,z()-.5,z()-.5).normalize().multiplyScalar(26+z()*8);U.push(oe.x,oe.y,oe.z);let xe=.25+z()**4*.75;D.push(xe,xe,xe*1.05)}let ee=new dt;ee.setAttribute("position",new We(U,3)),ee.setAttribute("color",new We(D,3)),i.add(new Or(ee,new fr({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let a=new Yi("#ffffff",1.7);i.add(a,a.target);let c=new ht,l=new pt;i.add(l);let h={d:{value:t.dia},w:{value:t.agua},n:{value:t.nuvens},s:{value:o},g:{value:0},pt:{value:0}},f=new Le(new ct(1,128,80),new Jt({uniforms:h,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:zt+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.y=-Math.PI/2,l.add(f);let u=new Le(new ct(1.011,96,60),new ft({color:"#fff",alphaMap:t.nuvens,transparent:!0,depthWrite:!1,roughness:1}));u.rotation.y=-Math.PI/2,l.add(u),l.add(new Le(new ct(1.14,64,40),new Jt({transparent:!0,side:hn,depthWrite:!1,blending:gr,uniforms:{s:{value:o}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let d=(U,D,z)=>{let ee=[];for(let xe of U)for(let Re=0;Re<xe.length-2;Re+=2){let L=Yn(xe[Re+1]/100,xe[Re]/100,z),j=Yn(xe[Re+3]/100,xe[Re+2]/100,z);ee.push(L.x,L.y,L.z,j.x,j.y,j.z)}let de=new dt;de.setAttribute("position",new We(ee,3));let oe=new ko(de,new Ks({color:D,transparent:!0,opacity:.4,depthWrite:!1}));return l.add(oe),oe},p=d(Sa.fr,"#fff3d6",1.0025),x=d(Sa.st,"#fff",1.0045),v=o0(Sa.us,[-125.5,-66,24,50],Tg),g=o0(Sa.br,[-74.5,-34,-34.2,5.6],Ou);l.add(v,g);let m=n?Yn(-22.9,-43.2):Yn(-23.4,-46.5),M=Yn(40.7,-73.9),S=s0(m,M,.13),_=280,A=new Vn(S,_,.0032,8),R=new Le(A,new vi({color:"#ffc65e",toneMapped:!1}));l.add(R);let I={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},T=[n?[-23.5,-46.6,"S\xE3o Paulo","BOS"]:[-22.9,-43.2,"Rio de Janeiro","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],b=.85,y=T.length*b,{pinta:E,mt:F}=qt,O=(U,D)=>{let z=[];for(let de of[1,-1])for(let oe of de>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])z.push(U[oe][0]*de,U[oe][1],U[oe][2]);let ee=new dt;return ee.setAttribute("position",new We(z,3)),ee.setAttribute("uv",new We(new Float32Array(z.length/3*2),2)),E(ee,D)},k=rn([E(new ei(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),O([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),O([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),E(new ve(.03,.42,.26),"#E2AE53",F(0,.28,-.93,-.5)),E(new Be(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",F(.36,-.12,.12)),E(new Be(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",F(-.36,-.12,.12))],{side:yt,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),G=T.map(([U,D,z,ee],de)=>{let oe=Yn(U,D),xe=Yn(...I[ee]),Re=oe.angleTo(xe),L=s0(oe,xe,.05+Re*.2),j=de%3===1?"#a9f0dc":de%3===2?"#ffffff":"#ffc65e",se=new Le(new Vn(L,80,.0042,6),new Jt({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new ze(j)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),W=new Le(k.geometry,k.material),Q=Bu(z);return Q.position.copy(oe).multiplyScalar(1.006),l.add(se,W,Q),{c:L,m:se,av:W,et:Q,dur:3.6+Re*2.6}});function J(U,D){G.forEach((z,ee)=>{let de=U-ee*b,oe=de<0?-1:de%y,xe=oe>=0&&oe<z.dur+1.6;if(z.m.visible=z.av.visible=z.et.visible=xe,!xe)return;let Re=Wt(0,1,oe/z.dur)*.5+Fu(oe/z.dur)*.5,L=z.c.getPoint(Re),j=z.c.getPoint(Math.min(1,Re+.01)).sub(z.c.getPoint(Math.max(0,Re-.01))).normalize(),se=L.clone().normalize(),W=se.clone().addScaledVector(j,-se.dot(j)).normalize(),Q=j.clone().cross(W);z.m.material.uniforms.h.value=Re,z.m.material.uniforms.o.value=1-Wt(z.dur,z.dur+1.6,oe),z.av.position.copy(L),c.makeBasis(Q.negate(),W,j),z.av.quaternion.setFromRotationMatrix(c),z.av.scale.setScalar(.058*Wt(0,.5,oe)*(1-Wt(z.dur-.25,z.dur+.15,oe))+1e-4);let ge=z.et.position.clone().normalize(),me=Wt(.12,.4,ge.dot(D.position.clone().normalize())),be=Wt(0,.35,oe)*(1-Wt(1.9,2.6,oe))*me,Ze=D.position.distanceTo(z.et.position);z.et.visible=be>.01,z.et.userData.s.scale.set(.215*Ze,.047*Ze,1),z.et.userData.s.position.copy(ge).multiplyScalar(.036*Ze),z.et.userData.s.material.opacity=be,z.et.userData.p.scale.setScalar(.06*Ze*be)})}let le=Bu(n?"Rio de Janeiro":"S\xE3o Paulo"),ne=Bu("Nova York");le.position.copy(m).multiplyScalar(1.006),ne.position.copy(M).multiplyScalar(1.006),l.add(le,ne);let ye=Hn();l.add(ye);let $=(U,D,z)=>{let ee=S.getPoint(U),de=S.getPoint(Math.min(1,U+.01)).sub(ee).normalize(),oe=ee.clone().normalize(),xe=de.clone().cross(oe).normalize();return ee.addScaledVector(xe,D).addScaledVector(oe,z)},q=()=>innerWidth/innerHeight<.8,Z=[[Nu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[wg(),.3,.17,.02,.1],[Nu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[Sg(),.48,-.17,.02,.1],[bg(),.57,.17,.01,.09],[Nu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[Mg(),.73,.16,.03,.1]].map(([U,D,z,ee,de])=>{l.add(U);let oe=xe=>U.position.copy($(D,z*xe,ee));return oe(1),{m:U,t:D,e:de,poe:oe,q:new en().setFromUnitVectors(ys(0,1,0),U.position.clone().normalize())}}),ce=U=>{let D=S.getPoint(U),z=S.getPoint(Math.min(1,U+.004)).sub(S.getPoint(Math.max(0,U-.004))).normalize(),ee=D.clone().normalize(),de=ee.clone().addScaledVector(z,-ee.dot(z)).normalize();return{p:D,f:z,r:ee,up:de,s:z.clone().cross(de).normalize()}},Me=Yn(39.5,-90,1);return{S:i,aviao:ye,tamanho(){Z.forEach(U=>U.poe(q()?.31:1))},quadro(U,D,z,ee=0,de=0,oe=0,xe=0){let Re=.05+.93*(Wt(0,5.7,U)*.45+Fu(U/5.7)*.55),{p:L,f:j,r:se,up:W,s:Q}=ce(Re);A.setDrawRange(0,Math.floor(_*Re)*48),ye.visible=ee<.02&&xe<.6,R.visible=xe<.75,ye.position.copy(L),c.makeBasis(Q.clone().negate(),W,j),ye.quaternion.setFromRotationMatrix(c),ye.rotateZ(Math.sin(U*1.2)*.12),ye.scale.setScalar(.055*(1-Wt(.15,.6,xe))*(q()?.85:1)),ye.userData.estado(z,{});for(let we of Z){let Pe=Wt(we.t-.17,we.t-.08,Re)*(1-Wt(we.t+.015,we.t+.07,Re))*(1-ee),qe=Math.max(1e-4,(q()?.5:1)*Pe);we.m.isSprite?we.m.scale.set(we.m.userData.k[0]*qe,we.m.userData.k[1]*qe,1):(we.m.scale.setScalar(we.e*qe),we.m.quaternion.copy(we.q),we.m.rotateY(z*.7+we.t*9),we.m.rotateX(.35)),we.m.visible=Pe>.001}let ge=L.clone().addScaledVector(j,-.44).addScaledVector(se,.29).addScaledVector(Q,-.08),me=q()?Yn(27,-82,2.15):Yn(24,-81,1.62),be=Wt(3.5,5.6,U),Ze=ge.lerp(me,be),it=innerWidth/innerHeight,N=-49-29*Math.cos((de-2)*2*Math.PI/(y*2)+.55)-oe*30,w=Yn(17+3*Math.sin(de*.12),N,it>1.1?4.05:it>.7?4.5:5.1),K=Wt(0,1,ee),ae=L.clone().addScaledVector(j,.1).addScaledVector(se,-.05).lerp($l(M,Me.clone().normalize(),q()?.12:.55),be),Se=se.clone().lerp(ys(0,1,0),Math.max(K,be)).normalize();if(K>0){let we=Ze.length();Ze=$l(Ze.clone().normalize(),w.clone().normalize(),K).multiplyScalar(mo(we,w.length(),K)),ae.lerp(ys(0,0,0),K)}if(xe>0){let we=Yn(39.6,-73.4),Pe=Math.exp(mo(Math.log(Ze.length()-1),Math.log(.085),xe));Ze=$l(Ze.clone().normalize(),we,Wt(0,.8,xe)).multiplyScalar(1+Pe),ae.lerp(Yn(41.6,-74.2),Wt(0,.8,xe)),Se.lerp(ys(0,1,0),xe).normalize()}Ze.length()<1.05&&Ze.setLength(1.05),a.position.copy(Ze),a.target.position.copy(ae),a.intensity=1.7*(1-K),D.up.copy(Se),D.position.copy(Ze),D.lookAt(ae);let ue=Ze.length()-1;J(de,D),R.material.opacity=(1-Wt(2.5,4.5,de))*(1-Wt(.1,.7,xe)),R.material.transparent=!0,g.material.opacity=.8*(1-Wt(1.1,2.6,U))*(1-ee),v.material.opacity=Math.max(.92*Wt(2.7,4.3,U)*(1-ee),.55*ee)*(1-Wt(.1,.75,xe)),x.material.opacity=.55*Math.max(Wt(3.2,4.6,U)*(1-ee),0),p.material.opacity=mo(.42,.2,ee),h.pt.value=1-Wt(.5,1.6,ue),h.g.value=u.material.opacity=mo(.3,.85,Wt(.25,2,ue)),u.rotation.y=-Math.PI/2+z*.004;for(let[we,Pe]of[[le,1-Wt(1.2,2.2,U)],[ne,Wt(3.4,4.4,U)]]){let qe=we===ne?Math.max(Pe*(1-ee),0):Pe*(1-ee),Je=D.position.distanceTo(we.position);we.visible=qe*(1-xe)>.01,we.userData.s.scale.set(.2*Je,.044*Je,1),we.userData.s.position.copy(we.position).normalize().multiplyScalar(.045*Je),we.userData.s.material.opacity=qe*(1-xe),we.userData.p.scale.setScalar((.055+.02*Math.sin(z*5))*Je)}return K}}}var{V:qr,sm:bi,mix:Yr,mat:Jl,sorte:Eg}=qt;function c0(r){let t=new tn,n=qr(-.55,.62,-.3).normalize(),i="#d3e0e8",s=new ze("#86aecb"),o=new ze("#06151b"),a=["#2f78bd","#93bfe0",i].map(b=>new ze(b));t.fog=new Bi(i,110,430);let c=ri("#2f78bd","#93bfe0",i,n,"#ffe9bd");t.add(c);{let b=new Mi(r),y=new tn;y.add(ri("#2f78bd","#93bfe0","#8a9a84",n,"#ffe9bd")),t.environment=b.fromScene(y,0,.1,2e3).texture,t.environmentIntensity=.6}t.add(new ni("#dcebf6","#66704e",.9));let l=vs(n,"#fff0d2",3.1,n);t.add(l,l.target);let h=Eg(11);{let b=Jl("#fff",{roughness:1});b.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+zt).replace("#include <color_fragment>",`{float f=length(fwidth(wq));vec3 g=mix(vec3(.13,.21,.055),vec3(.26,.32,.10),fbm(wq*.22));g*=.8+.35*n2(wq*4.)*(1.-smoothstep(.1,.5,f));
   vec2 r=vec2(wq.x*.94+wq.y*.34,-wq.x*.34+wq.y*.94);vec2 b=vec2(6.2,3.4),c=floor(r/b),u=fract(r/b)*b;float ru=1.-smoothstep(.30,.30+f,min(min(u.x,b.x-u.x),min(u.y,b.y-u.y)));vec2 l=floor(r/vec2(.62,.85));float h=h2(l),k=h2(c+7.);vec3 t=h<.42?vec3(.42,.20,.12):h<.62?vec3(.50,.47,.43):h<.80?vec3(.60,.58,.54):vec3(.30,.31,.32);t*=.7+.5*h2(l+3.);t=mix(t,vec3(.40,.33,.28),smoothstep(.25,.9,f));t=mix(t,vec3(.10,.17,.05),step(.86,k)*.9);t=mix(t,vec3(.20,.20,.205),ru);
   float d=max(abs(wq.x-2.)-23.,max(-70.-wq.y,wq.y-133.));diffuseColor.rgb=mix(g,t,smoothstep(-.4,.4,d));}`)},b.customProgramCacheKey=()=>"mancha";let y=new Le(new Et(1500,1500).rotateX(-Math.PI/2),b);y.receiveShadow=!0,t.add(y)}let f=[];Gl(t,h,f,{num:["28","10"],placa:"10-28",nome:"AEROPORTO INTERNACIONAL",sub:"DE S\xC3O PAULO, GUARULHOS"}),f.forEach(b=>b(.05));let u=Lu(b=>Ou(b,1140,600));u.position.set(9.6,0,31.8),u.scale.setScalar(.62),u.rotation.y=2.75,t.add(u);let d=()=>{let b=new ft({color:"#fff",roughness:1,envMapIntensity:.3});return b.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+uo).replace("#include <color_fragment>","{float b=n3(oP*.9),c=n3(oP*2.6);vec3 g=mix(vec3(.040,.085,.032),vec3(.095,.150,.058),b*.6+c*.4);g*=.6+.75*n3(oP*3.6);diffuseColor.rgb=g;}").replace("#include <normal_fragment_maps>","{float e=.12;vec3 p=oP*2.2;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*4.);}")},b.customProgramCacheKey=()=>"mata",b},p=d();{let y=new Et(520,120,150,30).rotateX(-Math.PI/2),E=y.attributes.position,F=(O,k)=>.62+.26*Math.sin(O*.013+k)+.16*Math.sin(O*.031+k*2.1)+.07*Math.sin(O*.083+k*3);for(let O=0;O<E.count;O++){let k=E.getX(O),G=E.getZ(O),J=1-Math.abs(G)/60;E.setY(O,Math.pow(Math.max(0,J),.8)*(6+21*F(k,1.3))+1.4*Math.sin(k*.31+G*.2)*J+1.1*Math.sin(G*.4-k*.17)*J-.6)}y.computeVertexNormals();for(let[O,k,G,J]of[[205,70,-Math.PI/2+.1,1],[300,120,-Math.PI/2-.05,1.55]]){let le=new Le(y,p);le.position.set(O,0,k),le.rotation.y=G,le.scale.set(1,J,1),t.add(le)}}{let b=[],y=[],E=["#efeae0","#e2d8c8","#d9dcdc","#cfc3b2","#f4f2ec","#c9ced0","#e6cfb4","#b9a99a"],F=["#a4512f","#b8643c","#8f4a30","#c7b9a6","#9aa0a2"],O=(G,J)=>{let le=.35+h()*.5,ne=.8+h()*.7,ye=.8+h()*.7;y.push({x:G,y:0,z:J,w:ne,d:ye,h:le,c:E[h()*8|0],r:.35},{x:G,y:le,z:J,w:ne+.12,d:ye+.12,h:.1,c:F[h()*5|0],r:.35})};for(let G=0;G<900;G++){let J=27+h()*46,le=-70+h()*330;O(J,le)}for(let G=0;G<1100;G++){let J=-95+h()*122,le=146+h()*170;O(J,le)}for(let G=0;G<330;G++){let J=h(),le=62+h()*78,ne=-90+J*330,ye=Math.exp(-((ne-30)**2)/2600)+.75*Math.exp(-((ne-135)**2)/1800);Gi(b,y,h,le,ne,2+h()*1.3,2+h()*1.3,3+h()*5+ye*h()*13,E[h()*8|0],.35)}for(let G=0;G<120;G++){let J=-90+h()*150,le=175+h()*130;Gi(b,y,h,J,le,1.8+h(),1.8+h(),2+h()*5,E[h()*8|0],.35)}let k={value:.05};for(let G of[On(b,si(k,{sol:n}),40),On(y.filter(J=>!J.mi),Jl("#fff",{roughness:.85}),40,!1)])G.traverse(J=>J.castShadow=!1),t.add(G)}let x=Jl("#4a4e51",{roughness:.95}),v=(b,y,E,F)=>{let O=new Le(new Et(E,F).rotateX(-Math.PI/2),x);O.position.set(b,.03,y),O.receiveShadow=!0,t.add(O)};v(23.2,40,1.5,420),v(24.9,40,1.5,420),v(0,139.2,420,1.5),v(0,140.9,420,1.5);let g=170,m=new mn(new ve(.24,.15,.5).translate(0,.11,0),Jl("#fff",{roughness:.35,metalness:.2}),g),M=new Bt,S=new ze,_=[];for(let b=0;b<g;b++)_.push([b%4,h(),4+h()*2.5]),m.setColorAt(b,S.set(["#f4f4f2","#22262a","#9aa1a5","#b3262b","#e9e6df","#2b4f86"][h()*6|0]));m.frustumCulled=!1,t.add(m);{let b=[];for(let E=0;E<150;E++)b.push([20.2+h()*1.6,0,-60+E*1.25+h(),.7+h()*.6]);for(let E=0;E<90;E++)b.push([-19-h()*3,0,-60+E*2.1+h(),.7+h()*.7]);for(let E=0;E<260;E++)b.push([27+h()*44,0,-70+h()*300,.7+h()*.6]);for(let E=0;E<200;E++)b.push([-80+h()*100,0,147+h()*130,.7+h()*.7]);let y=[];for(let E=0;E<16;E++)y.push([19.4,0,14+E*3,.6+h()*.2]);t.add(fa(y),yr({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:30})(b)),t.children.at(-1).traverse(E=>{E.isInstancedMesh&&!E.material.map&&(E.castShadow=!1)})}let A=[],R=Ki();for(let b=0;b<34;b++){let y=new on(new cn({map:R,color:b%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));y.visible=!1,y.position.set((h()-.5)*150,14+h()*34,105+h()*170),y.scale.set(16+h()*30,6+h()*10,1),y.userData.o=.35+h()*.4,t.add(y),A.push(y)}let I=Hn();t.add(I);let T=b=>{let y=11+4*b+8.6*b*b,E=b-1.75,F=E>0?6.2*(Math.sqrt(E*E+.12)-.346):0,O=Math.max(0,b-2.35);return qr(0,ii+.03+F+9*O*O*O+5*O*O,y)};return{S:t,aviao:I,quadro(b,y,E,F){let O=T(b);I.position.copy(O),I.rotation.set(-(bi(1.5,2.05,b)*.17+bi(1.9,2.8,b)*.07+bi(2.6,3.5,b)*.1),0,Math.sin(b*2)*.02*bi(1.9,2.4,b)),I.userData.estado(E,{gear:1-bi(2.35,3,b),flap:.5*(1-bi(2.6,3.4,b)),farol:1});let k=qr(-5.6,1.15,O.z+6.4-b*2.2),G=O.clone().add(qr(-7.2,2.2,-9.5)),J=bi(1.1,2.9,b),le=qr(Yr(O.x+1.2,O.x+5.5,J),Yr(1.45,O.y+2.6,J),Yr(O.z+.6,O.z+13,J)),ne=bi(2.55,3.75,b),ye=F?.85:1;F&&(k.set(-5.5,1.4,O.z+5-b*1.6),G.copy(O).add(qr(-5.6,2.4,-9.5)),le.set(Yr(0,O.x+1.4,J),Yr(1.9,O.y+1,J),Yr(O.z+.15,O.z+5,J))),y.position.copy(k).lerp(G,J).lerp(O.clone().add(qr(1.45,5.27,-8).divideScalar(ye)),ne),le.lerp(O.clone().add(qr(0,-.9,1.8).divideScalar(ye)),ne),y.up.set(0,1,0),y.lookAt(le);{let $=bi(2.7,4.3,b),q=bi(2.6,4.05,b),Z=c.material.uniforms;[Z.a,Z.b,Z.c].forEach((ce,Me)=>ce.value.copy(a[Me]).lerp(o,$*[1,.9,.6][Me])),t.fog.color.copy(a[2]).lerp(s,q),t.fog.near=Yr(110,22,q),t.fog.far=Yr(430,120,q),A.forEach(ce=>{let Me=ce.userData.o*bi(2.4,3.1,b)*bi(7,20,y.position.distanceTo(ce.position));ce.visible=Me>.01,ce.material.opacity=Me})}_.forEach(([$,q,Z],ce)=>{let Me=$%2?1:-1,U=((q*400+Me*Z*E*1.6)%400+400)%400-160;$<2?(M.position.set(Me>0?24.9:23.2,0,U),M.rotation.y=0):(M.position.set(U,0,Me>0?139.2:140.9),M.rotation.y=Math.PI/2),M.position[$<2?"x":"z"]+=ce%8<4?.32:-.32,M.updateMatrix(),m.setMatrixAt(ce,M.matrix)}),m.instanceMatrix.needsUpdate=!0,u.userData.vento(E),c.position.copy(y.position),l.userData.segue(O)}}}var{V:Tn,sm:wi,mix:Zn,clamp:qx,mat:tr,sorte:Ag}=qt;function l0(r){let t=new tn,n=Tn(-.55,.62,-.3).normalize(),i="#cfe3ea",s=new ze("#7fb2cf"),o=new ze("#06151b"),a=["#2f7fc4","#8cc4e6",i].map(Z=>new ze(Z));t.fog=new Bi(i,120,520);let c=ri("#2f7fc4","#8cc4e6",i,n,"#ffe9bd");t.add(c);let l=gs("#0b5a6e","#a5d3e6",n,"#fff1cf",i,330);l.position.y=-.9,t.add(l);let h=new Mi(r);{let Z=new tn;Z.add(ri("#2f7fc4","#8cc4e6","#7fa3a0",n,"#ffe9bd")),t.environment=h.fromScene(Z,0,.1,2e3).texture,t.environmentIntensity=.55}t.add(new ni("#d6edf8","#5a6b4a",.9));let f=vs(n,"#fff0d2",3.1,n);t.add(f,f.target);let u=Ag(11);t.add(Wn([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),t.add(Wn([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),t.add(Wn([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let d=da(170,4.4,["20","02"]);d.position.set(0,.03,15),t.add(d);let p=tr("#5b6165",{roughness:.95}),x=new Le(new Et(2.4,120).rotateX(-Math.PI/2),p);x.position.set(8,.02,5),x.receiveShadow=!0,t.add(x);let v=Z=>{let ce=new ft({color:"#fff",roughness:.95,envMapIntensity:.35});return ce.onBeforeCompile=Me=>{Me.uniforms.uH={value:Z},Me.vertexShader=Me.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),Me.fragmentShader=Me.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+uo+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},ce.customProgramCacheKey=()=>"rocha",ce},g=(Z,ce,Me,U,D,z,ee=1)=>{let de=new ct(1,72,44,0,7,0,Math.PI/2),oe=de.attributes.position,xe=[],Re=Tn(),L=new ze,j=new ze("#8f8a80"),se=new ze("#6e6a66"),W=new ze("#3f6e38"),Q=new ze("#5a8747");for(let me=0;me<oe.count;me++){Re.fromBufferAttribute(oe,me);let be=Math.atan2(Re.z,Re.x),Ze=Re.y,it=Math.hypot(Re.x,Re.z),N=.5*Math.sin(be*3+z)+.3*Math.sin(be*7+z*2+Ze*4)+.2*Math.sin(be*13-Ze*9+z),w=Math.pow(it,D)*(1+.07*N*(1-Ze*.6));oe.setXYZ(me,Math.cos(be)*w*Me*ee,(Ze+.02*Math.sin(be*5+Ze*14)*it)*U,Math.sin(be)*w*Me)}de.computeVertexNormals();let ge=new Le(de,v(U));return ge.receiveShadow=!0,ge.position.set(Z,0,ce),t.add(ge),ge};g(84,78,15,38,.72,1),g(64,66,11,15,.8,3,1.2),g(190,120,34,58,.95,2),g(160,40,30,30,1,5),g(220,20,42,44,1,7),g(150,160,30,34,.95,4),g(120,-120,36,26,1,8),t.add(Wn([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{g(150,215,34,66,1.55,9);let Z=[],ce="#e9e4d8";Z.push(et(Xn([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([D,z,ee])=>({z:D,p:Array.from({length:12},(de,oe)=>{let xe=oe/12*6.2832;return[Math.cos(xe)*z,Math.sin(xe)*ee]})}))).rotateX(-Math.PI/2),ce),et(new ct(.34,14,10),ce,In(0,6.15,.04,0,0,0,[.86,1.15,.95])),Gt(Tn(0,5,0),Tn(3.2,5.05,0),.42,ce,8,0,.17),Gt(Tn(0,5,0),Tn(-3.2,5.05,0),.42,ce,8,0,.17),et(new ct(.2,8,6),ce,In(3.35,5.05,0,0,0,0,[1.4,.8,.6])),et(new ct(.2,8,6),ce,In(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let D of[-1,1])Z.push(et(new nn(.5,2.2,8),ce,In(D*1,4.2,0,Math.PI,0,D*.42,[1,1,.45])));Z.push(et(new Be(1,1.3,1.4,8),"#cfc8b8",In(0,-.6,0)));let Me=Pt(Z),U=new Le(Me,new ft({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));U.position.set(150,67,215),U.rotation.y=Math.PI+.55,U.scale.setScalar(1.5),t.add(U)}let m=Tn(64,15.4,66),M=Tn(82,38.2,77),S=new kn([m,m.clone().lerp(M,.5).add(Tn(0,-1.7,0)),M]),_=tr("#30383b");t.add(new Le(new Vn(S,30,.05,5),_));let A=new pt;A.add(new Le(new ei(.42,.9,6,14).rotateZ(Math.PI/2),tr("#E2AE53",{roughness:.3})));let R=new Le(new ve(1.5,.3,.88),tr("#17323a",{roughness:.15,metalness:.5}));A.add(R),A.children.forEach(Z=>Z.position.y=-.9),A.scale.setScalar(1.25),t.add(A);for(let[Z,ce]of[[m,1.2],[M,1.3]]){let Me=new Le(new ve(2.4,ce,1.8),tr("#e9e6dc"));Me.position.copy(Z).add(Tn(0,-.3,0)),t.add(Me)}let I=[],T=[],b=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let Z=0;Z<230;Z++){let ce=u(),Me=Zn(-86,30,ce)+u()*3,U=44+Math.abs(Me+28)*.16+u()*52,D=2.2+u()*5.5*(1-(U-44)/90);U<48||Gi(I,T,u,U,Me,2.2+u()*1.4,2.2+u()*1.6,D,b[u()*6|0],u()*.2)}let y={value:.05};for(let Z of[On(I,si(y,{sol:n}),30),On(T.filter(ce=>!ce.mi),tr("#fff"),30,!1)])Z.traverse(ce=>ce.castShadow=!1),t.add(Z);let E=[],F=[];E.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),F.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map(Z=>({x:11.13,y:0,z:4+Z*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),t.add(oi(E,si({value:.1},{sol:n})),oi(F,tr("#fff")));let O=new Le(new Be(1,.75,.9,10),tr("#1d3a42",{roughness:.12,metalness:.6}));O.position.set(13,4.85,-38),t.add(O);let k=[],G=[];for(let Z=0;Z<26;Z++)k.push([10.8+u()*.6+Z%2*2.6,0,14+Z*2.6+u(),.8+u()*.35]);for(let Z=0;Z<34;Z++)k.push([-9.4-u()*4.5,0,-55+Z*4.6+u()*2,.8+u()*.4]);for(let Z=0;Z<60;Z++)k.push([37+Math.abs(-28-(-86+Z*1.9))*.09+u()*3,.2,-86+Z*1.9,1+u()*.5]);for(let Z=0;Z<260;Z++)G.push([Zn(62,104,u()),0,Zn(52,104,u()),1+u()*1.6]);for(let Z=0;Z<150;Z++)G.push([Zn(-14,-10,u()),0,Zn(-60,100,u()),.6+u()*.5]);t.add(fa(k),yr({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(G.filter(Z=>Z[0]<0||Math.hypot(Z[0]-84,Z[2]-78)>13).map(Z=>[Z[0],Z[1],Z[2],Z[3]*1.5]))),t.children.at(-1).traverse(Z=>{Z.isInstancedMesh&&Z.material.map||(Z.castShadow=!1)});let J=[];for(let Z=0;Z<11;Z++){let ce=new pt,Me=new Le(new ct(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),tr("#f7f7f4")),U=new Kt([new _e(0,0),new _e(1,0),new _e(0,2.7)]),D=new Le(new ss(U).rotateY(Math.PI/2),tr(Z%3?"#fff":"#E2AE53",{side:yt}));D.position.y=.2,ce.add(Me,D),ce.position.set(20+u()*28,-.75,-20+Z*13+u()*6),ce.rotation.y=u()*3,t.add(ce),J.push(ce)}let le=[],ne=Ki();for(let Z=0;Z<34;Z++){let ce=new on(new cn({map:ne,color:Z%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));ce.visible=!1,ce.position.set((u()-.5)*150,14+u()*34,60+u()*170),ce.scale.set(16+u()*30,6+u()*10,1),ce.userData.o=.35+u()*.4,t.add(ce),le.push(ce)}let ye=wr("#f6f7f5","#205B5B",1.5);ye.traverse(Z=>Z.castShadow=!1),t.add(ye);let $=Hn();t.add($);let q=Z=>{let ce=-34+4*Z+8.6*Z*Z,Me=Z-1.75,U=Me>0?6.2*(Math.sqrt(Me*Me+.12)-.346):0,D=Math.max(0,Z-2.35);return Tn(0,ii+.03+U+9*D*D*D+5*D*D,ce)};return{S:t,aviao:$,quadro(Z,ce,Me,U){let D=q(Z);$.position.copy(D),$.rotation.set(-(wi(1.5,2.05,Z)*.17+wi(1.9,2.8,Z)*.07+wi(2.6,3.5,Z)*.1),0,Math.sin(Z*2)*.02*wi(1.9,2.4,Z)),$.userData.estado(Me,{gear:1-wi(2.35,3,Z),flap:.5*(1-wi(2.6,3.4,Z)),farol:1});let z=Tn(-5.6,1.15,D.z+6.4-Z*2.2),ee=D.clone().add(Tn(-7.2,2.2,-9.5)),de=wi(1.1,2.9,Z);al=Tn(Zn(D.x+1.2,D.x+5.5,de),Zn(1.35,D.y+2.6,de),Zn(D.z+.6,D.z+13,de)),su=wi(2.55,3.75,Z),e=U?.85:1,U&&(z.set(-5.5,1.4,D.z+5-Z*1.6),ee.copy(D).add(Tn(-5.6,2.4,-9.5)),al.set(Zn(0,D.x+1.4,de),Zn(1.9,D.y+1,de),Zn(D.z+.15,D.z+5,de))),ce.position.copy(z).lerp(ee,de).lerp(D.clone().add(Tn(1.45,5.27,-8).divideScalar(e)),su),al.lerp(D.clone().add(Tn(0,-.9,1.8).divideScalar(e)),su),ce.up.set(0,1,0),ce.lookAt(al);{let xe=wi(2.7,4.3,Z),Re=wi(2.5,4,Z),L=c.material.uniforms;[L.a,L.b,L.c].forEach((j,se)=>j.value.copy(a[se]).lerp(o,xe*[1,.9,.6][se])),t.fog.color.copy(a[2]).lerp(s,Re),l.material.uniforms.n.value.copy(t.fog.color),t.fog.near=Zn(120,30,Re),t.fog.far=Zn(520,170,Re),l.material.uniforms.l.value=Zn(330,70,Re),le.forEach(j=>{let se=j.userData.o*wi(2.4,3.1,Z)*wi(7,20,ce.position.distanceTo(j.position));j.visible=se>.01,j.material.opacity=se})}let oe=.5-.5*Math.cos(Me*.35);S.getPoint(oe,A.position),J.forEach((xe,Re)=>{xe.position.z+=.004,xe.rotation.z=Math.sin(Me*1.1+Re)*.05}),l.material.uniforms.t.value=Me,c.position.copy(ce.position),ye.position.set(24+1.5*Math.sin(Me*.6),-.8,-8+15*Me),ye.rotation.y=.08*Math.cos(Me*.6),ye.userData.passo(Me),f.userData.segue(D),ms(D,0,n)}}}var{V:Ve,sm:Ms,mix:hi,clamp:ba,mat:go,sorte:Cg,mt:st,pinta:rt}=qt,u0=20.6,Ti=.55,_s=153.1,yn=68,Xt=141,Ei=212,Er=9,Ai=5.2,Rg=r=>yn+Math.round((r-yn)/Ai)*Ai;var f0=1.5,Tr=r=>f0*(1-Ms(54,67,r)),Jx=`float deck(float z){return ${f0.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,Pg="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",Gu=r=>-6+2.6*Math.sin(r*.16),ku=r=>8.6+2.2*Math.sin(r*.13+1),h0=(r,t)=>{let n=(r-1.6)/5.4,i=(t-172)/12;return Math.hypot(n,i)-1-.18*Math.sin(Math.atan2(i,n)*3+1)-.08*Math.sin(Math.atan2(i,n)*7)},{AV:Ig,GL_AV:d0,comAv:p0,silhueta:Kx}=qt;function zu(r,t,{tipo:n=0,mata:i={},perto:s=6,meio:o=17,longe:a=70,raio:c=.2}={}){let l={value:0},h=new ft({vertexColors:!0,roughness:.6,...i}),f=t.length,u=new ze,d=new pt;t.forEach(x=>{u.set(x.c),x.cr=[u.r,u.g,u.b],x.sa=Math.sin(x.a||0),x.ca=Math.cos(x.a||0),x.l??=1,x.f??=0,x.v??=0,x.s??=1,x.k??=0}),h.onBeforeCompile=x=>{p0(x),x.uniforms.uT=l,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${n?"1.":"pt.x"};
 ${n===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":n===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${n?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+d0).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${n?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},h.customProgramCacheKey=()=>"traf"+n;let p=r.map(x=>{let v=new ra;for(let A in x.attributes)v.setAttribute(A,x.attributes[A]);x.index&&v.setIndex(x.index);let g=A=>{let R=new Br(new Float32Array(f*4),4);return R.setUsage(tu),v.setAttribute(A,R),R},m=g("iA"),M=g("iB"),S=g("iK"),_=new Le(v,h);return _.frustumCulled=!1,_.receiveShadow=!0,d.add(_),{g:v,A:m,B:M,Q:S,o:_,n:0}});return d.userData.passo=(x,v,g,m)=>{l.value=x;for(let T of p)T.n=0;let M=v.position.x,S=v.position.y,_=v.position.z,A=a*a,R=s*s,I=o*o;for(let T=0;T<f;T++){let b=t[T];if(m<1&&T*.618034%1>m)continue;let y=(b.f+b.v*x)%b.l,E=b.x+b.sa*y,F=b.z+b.ca*y,O=b.y||0,k=b.a||0;if(b.tp===1)O=Tr(F);else if(b.tp>1){let U=b.tp===2?Gu:ku,D=U(F+.1)-U(F);E+=U(F),k=Math.atan2(D*b.ca,.1*b.ca)}let G=E-M,J=O-S,le=F-_,ne=G*G+J*J+le*le;if(ne>A)continue;let ye=!0;for(let U=0;U<5;U++){let D=g[U];if(D.normal.x*E+D.normal.y*(O+.05)+D.normal.z*F+D.constant<-c){ye=!1;break}}if(!ye)continue;let $=p[ne>I?p.length-1:ne>R?1:0],q=$.n++*4,Z=$.A.array,ce=$.B.array,Me=$.Q.array;Z[q]=E,Z[q+1]=O,Z[q+2]=F,Z[q+3]=k,ce[q]=b.f,ce[q+1]=b.v>.001?1:0,ce[q+2]=b.s,ce[q+3]=0,Me[q]=b.cr[0],Me[q+1]=b.cr[1],Me[q+2]=b.cr[2],Me[q+3]=b.k}for(let T of p)if(T.g.instanceCount=T.n,T.o.visible=T.n>0,T.n)for(let b of[T.A,T.B,T.Q])b.clearUpdateRanges(),b.addUpdateRange(0,T.n*4),b.needsUpdate=!0},d}function Dg(){let r=go("#fff",{roughness:.9});r.onBeforeCompile=n=>{p0(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${d0}${zt}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${Er/2},${Er}.)-${Er/2},v=mod(wq.y-${yn}.+${Ai/2},${Ai})-${Ai/2},f=max(fw.x,fw.y);bool cp=wq.y>${Xt}.&&wq.y<${Ei}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let t=new Le(new Et(96,176).rotateX(-Math.PI/2),r);return t.position.set(0,0,yn-1.4+88),t.receiveShadow=!0,t}function Lg(){let r=go("#fff",{roughness:1});r.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${zt}${Pg}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let t=new Le(new Et(34,Ei-Xt).rotateX(-Math.PI/2),r);return t.position.set(0,.012,(Xt+Ei)/2),t.receiveShadow=!0,t}function Ug(){let r=new pt,t=ho("#b59b7c",[.34,.17]),n=[],i=[],s=22,o=46,a=1.3,c=new Kt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(g=>new _e(...g)));for(let g of[-.66,.66]){let m=new pr,M=.5;m.moveTo(g-M,.95),m.lineTo(g+M,.95),m.lineTo(g+M,4.05),m.quadraticCurveTo(g+M*.95,4.75,g,5.25),m.quadraticCurveTo(g-M*.95,4.75,g-M,4.05),m.lineTo(g-M,.95),c.holes.push(m)}for(let g of[s,o]){let m=new gn(c,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),M=new Le(m,t);M.position.set(0,0,g-.475),M.castShadow=M.receiveShadow=!0,r.add(M);for(let[S,_,A,R]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let I=new Le(new ve(S,_,A),t);I.position.set(0,R+_/2,g),I.castShadow=I.receiveShadow=!0,r.add(I)}for(let S of[-1.55,0,1.55])for(let _ of[1,-1]){let A=new Le(new ve(.24,5.9,.18),t);A.position.set(S*.98,3.55,g+_*.53),A.castShadow=!0,r.add(A)}}let l=(g,m,M,S,_)=>{for(let A of[-a,a]){let R=[];for(let I=0;I<=30;I++){let T=I/30;R.push(Ve(A,hi(m,S,T)-_*4*T*(1-T),hi(g,M,T)))}i.push(rt(new Vn(new kn(R),40,.038,7),"#5d544c"));for(let I=1;I<60;I++){let T=hi(g,M,I/60),b=I/60,y=hi(m,S,b)-_*4*b*(1-b),E=Tr(T)+.05;y>E+.06&&i.push(rt(new ve(.009,y-E,.009),"#6a625a",st(A,(y+E)/2,T)))}}};l(s,6.7,o,6.7,4.75),l(7,1.55,s,6.7,.5),l(o,6.7,61,.9,.5);for(let g of[s,o])for(let m of[1,-1])for(let M of[-a,a])for(let S=1;S<10;S++){let _=Ve(M,6.6,g),A=Ve(M,Tr(g+m*S*.95)+.08,g+m*S*.95),R=A.clone().sub(_);i.push(rt(new Be(.006,.006,R.length(),4),"#6f675f",new ht().compose(_.add(A).multiplyScalar(.5),new en().setFromUnitVectors(Ve(0,1,0),R.normalize()),Ve(1,1,1))))}let h="#7d6a55";for(let g=6;g<67;g+=.62){let m=Tr(g),M=Tr(g+.62),S=Math.atan2(M-m,.62);for(let _ of[-a,a,-.05,.05]){let A=Math.abs(_)>1;n.push(rt(new ve(A?.03:.018,.02,.63),h,st(_,(m+M)/2+(A?.17:.07),g+.31,-S))),A&&n.push(rt(new ve(.03,.03,.63),h,st(_,(m+M)/2+.02,g+.31,-S)),rt(new ve(.014,.18,.018),h,st(_,m+.09,g)),rt(new ve(.01,.012,.64),h,st(_,(m+M)/2+.09,g+.31,-S+.25)))}n.push(rt(new ve(2.7,.07,.06),"#5c5046",st(0,m-.08,g)))}for(let g=9;g<62;g+=3.1)for(let m of[-1.24,1.24]){let M=Tr(g);n.push(rt(new Be(.007,.01,.5,6),"#2f3a3a",st(m,M+.25,g)),rt(new ct(.024,8,6),"#fff0c8",st(m,M+.52,g)))}for(let g=58;g<66;g+=2.4)n.push(rt(new ve(2.3,Tr(g),.3),"#9b8468",st(0,Tr(g)/2-.08,g)));let f=rn(n,{roughness:.7}),u=rn(i,{roughness:.5,metalness:.3});f.castShadow=u.castShadow=f.receiveShadow=!0,r.add(f,u);let d=new Et(2.62,62,1,124).rotateX(-Math.PI/2);d.translate(0,0,37);let p=d.attributes.position;for(let g=0;g<p.count;g++)p.setY(g,Tr(p.getZ(g))+0);d.computeVertexNormals();let x=go("#fff",{roughness:.85,side:yt});x.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+zt).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let v=new Le(d,x);return v.receiveShadow=!0,r.add(v),r}function m0(r,t,n){let i=t||n,s=new tn,o=Ve(-.02,.5,-.8).normalize(),a="#dfcdb8";s.fog=new Bi(a,60,300);let c=ri("#2e6db3","#9dbbd8",a,o,"#ffdca6");s.add(c);let l=gs("#15465a","#a3bccd",o,"#ffe2b0",a,230);l.position.set(0,-.9,60),s.add(l);{let C=new tn;C.add(ri("#2e6db3","#a9c2da","#75695c",o,"#ffdca6")),s.environment=new Mi(r).fromScene(C,0,.1,2e3).texture,s.environmentIntensity=.62}s.add(new ni("#d8e0ec","#7d6a55",.95));let h=new Yi("#ffd7a2",4),f=t?2048:4096;h.castShadow=!0,h.shadow.mapSize.set(f,f),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.target.position.set(0,0,95),h.position.copy(h.target.position).addScaledVector(o,160),s.add(h,h.target);{let C=h.shadow.camera,B=new ht().lookAt(h.position,h.target.position,Ve(0,1,0)).setPosition(h.position).invert(),Y=new xi;for(let re of[-20,22])for(let De of[0,15])for(let ke of[0,196])Y.expandByPoint(Ve(re,De,ke).applyMatrix4(B));C.left=Y.min.x,C.right=Y.max.x,C.bottom=Y.min.y,C.top=Y.max.y,C.near=1,C.far=340}let u=Cg(41),d=go("#fff",{roughness:.8});s.add(Wn([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let p=zl();p.position.set(-13,0,2),p.scale.setScalar(.6),p.rotation.y=Math.PI+.36,s.add(p),s.add(Wn([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let x=[],v=[],g=[],m=[],M=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],S=.45,_=()=>M[u()*10|0];for(let C=0;C<70;C++){let B=6+u()*50,Y=-12+u()*17;B<9&&Y>-2||Gi(x,v,u,B,Y,1.2+u(),1.2+u(),.8+u()*2.6,_(),0,S)}for(let C=0;C<(i?150:260);C++){let B=C%2?1:-1,Y=B*(74+u()*50),re=-40+u()*250;m.push({x:Y,y:-.4,z:re,w:3+u()*4,d:3+u()*5,h:1+u()*u()*9,c:_()})}for(let C of[1,-1])m.push({x:C*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});s.add(Wn([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),Dg());let A=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],R=[],I=(C,B,Y,re,De,ke)=>Gi(x,v,u,C,B,Y,re,De,ke,0,S);for(let C=-5;C<5;C++)for(let B=0;B<33;B++){let Y=C*Er+1.4,re=(C+1)*Er-1.4,De=yn+B*Ai+.48,ke=De+Ai-.96;if(ke>237||De>Ei+2&&(B+C)%7===3||ke>Xt&&De<Ei&&re<18&&Y>-18)continue;let Ae=De<Xt?1:.62,Fe=Math.exp(-((De-100)**2)/900);for(let He=0;He<2;He++){let Ke=Y;for(;Ke<re-.1;){let mt=Math.min(1.15+u()*1.5,re-Ke);re-Ke-mt<.8&&(mt=re-Ke);let je=Ke+mt/2,Rt=(ke-De)/2-.02,St=De+Rt/2+He*(Rt+.04);if(Ke+=mt,A.some(fi=>Math.abs(fi[0]-je)<fi[2]+mt/2-.15&&Math.abs(fi[1]-St)<fi[2]+Rt/2-.15))continue;let At=Math.min(je-Y,re-je)<1.6,dn=(1.3+u()*2.4+(u()<.36?u()*7*(.45+Fe):0)+(At?u()*2.6:0))*Ae;De>Xt&&(dn=1.5+u()*2.2+(u()<.12?u()*4:0)),De<yn+6&&Math.abs(je)<6&&(dn=Math.min(dn,4)),I(je,St,mt-.03,Rt,dn,_())}}}for(let[C,B,Y]of A){let re=Math.floor(C/Er)*Er+1.4,De=re+Er-2.8;for(let[ke,Ae]of[[re,C-Y],[C+Y,De]])if(Ae-ke>.6)for(let Fe of[1,-1])I((ke+Ae)/2,B+Fe*1.06,Ae-ke-.05,2.06,2.6+u()*2.4,_())}let T={value:.09},b=si(T,{esc:S,sol:o,loja:1});for(let C of[[5.9,143.5-4],[-7.2,Xt-3.6]])x.push({x:C[0],y:0,z:C[1],w:1,d:1,h:C[0]>0?19:15,c:C[0]>0?"#e4e0d6":"#8fabbb"});{let C=kl(si(T,{esc:.72,sol:o}));C.G.scale.setScalar(.56),C.G.position.set(4.95,0,91.4);let B=Vl(si(T,{esc:.72,sol:o}));B.G.scale.setScalar(.6),B.G.position.set(-13.9,0,107);let Y=Hl();Y.G.scale.setScalar(.5),Y.G.position.set(-4.75,0,75.8),s.add(C.G,B.G,Y.G)}let y=On(x,b),E=On(v.filter(C=>!C.mi),d,10,!1),F=On(v.filter(C=>C.mi),d,10,!1),O=On(m,si(T,{esc:.9,sol:o}),40);O.traverse(C=>C.castShadow=!1),s.add(y,E,F,O);{let C=x.filter((re,De)=>re.y+re.h<5.5&&re.y+re.h>1.2&&De%4===0).slice(0,90),B=new mn(Wl(),new ft({vertexColors:!0,roughness:.9}),C.length),Y=new ht;C.forEach((re,De)=>B.setMatrixAt(De,Y.compose(Ve(re.x-re.w*.25,re.y+re.h,re.z+re.d*.2),new en,Ve(.42,.42,.42)))),B.castShadow=!0,B.frustumCulled=!1,s.add(B)}s.add(Ug(),Lg());{let C=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let B=0;B<10;B++){let Y=C[B%6],re=B%2?1:-1,De=Rg(74+B*5.2)+2.6+(B%3-1)*.5,ke=It(512,320,(He,Ke,mt)=>{let je=He.createLinearGradient(0,0,Ke,mt);je.addColorStop(0,Y[2]),je.addColorStop(1,"#"+new ze(Y[2]).multiplyScalar(.55).getHexString()),He.fillStyle=je,He.fillRect(0,0,Ke,mt),He.strokeStyle=Y[3],He.lineWidth=8,He.strokeRect(14,14,Ke-28,mt-28),He.fillStyle=Y[3],He.textAlign="center",He.font='700 86px "Exo 2",Arial,sans-serif',He.fillText(Y[0],Ke/2,150,Ke-70),He.font='600 48px "Exo 2",Arial,sans-serif',He.fillText(Y[1],Ke/2,232,Ke-70)}),Ae=new Le(new Et(1.15,.72),new ft({color:"#111",emissive:"#fff",emissiveMap:ke,emissiveIntensity:.95,roughness:.4}));Ae.position.set(re*1.33,.95+B%3*.42,De),Ae.rotation.y=-re*(Math.PI/2+0)+(re>0?-.32:.32)*0,Ae.rotation.y=re>0?-Math.PI/2-.42:Math.PI/2+.42,s.add(Ae);let Fe=new Le(new ve(1.2,.77,.05),go("#22272a"));Fe.position.copy(Ae.position).add(Ve(Math.sin(Ae.rotation.y),0,Math.cos(Ae.rotation.y)).multiplyScalar(-.032)),Fe.rotation.y=Ae.rotation.y,Fe.castShadow=!0,s.add(Fe)}}{let C=[],B=[],Y="#2d4a3c";for(let Ae=0;Ae<15;Ae++){let Fe=yn+Ae*Ai;for(let He of[1,-1]){let Ke=He*1.03,mt=Fe-He*.4;C.push(rt(new Be(.01,.014,.42,8),"#3b4446",st(Ke,.21,mt)),rt(new Be(.006,.008,.5,6),"#3b4446",st(Ke-He*.25,.41,mt,0,0,Math.PI/2)));for(let je of[.18,.46])C.push(rt(new ve(.03,.078,.03),"#d79a16",st(Ke-He*je,.365,mt)),rt(new Be(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",st(Ke-He*je,.39,mt)),rt(new Be(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",st(Ke-He*je,.342,mt)));B.push(st(Ke-He*.02,.455,mt-.02,0,Math.PI)),C.push(rt(new Be(.01,.013,.045,8),"#b8322a",st(Ke,.022,Fe+1.2)),rt(new ct(.011,8,6),"#b8322a",st(Ke,.047,Fe+1.2)));for(let je=0;je<3;je++)C.push(rt(new ve(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][je],st(Ke,.03,Fe+3.3+je*.036)));C.push(rt(new Be(.016,.014,.05,10),"#2f3a36",st(Ke,.026,Fe-.44*He)))}for(let He of[1.4,3.8])for(let Ke of[1,-1])C.push(rt(new Be(.007,.011,.52,6),"#454d50",st(Ke*1,.26,Fe+He)),rt(new ve(.2,.008,.012),"#454d50",st(Ke*.92,.52,Fe+He)),rt(new ve(.055,.01,.022),"#fff0cf",st(Ke*.83,.515,Fe+He)));if(Ae%3===1){let He=Ae%2?1:-1,Ke=He*1.1,mt=Fe+2.2;C.push(rt(new ve(.07,.06,.13),"#d5dadb",st(Ke,.055,mt)),rt(new Be(.003,.003,.12,5),"#999",st(Ke,.13,mt)));for(let je=0;je<8;je++)C.push(rt(new nn(.095,.035,8,1,!0,je*.7854,.7854),je%2?"#e9e4d6":"#c9302a",st(Ke,.19,mt)))}if(Ae%4===2){let He=Ae%2?-1:1,Ke=He*1.12,mt=Fe+.95;for(let je of[-.05,.05])C.push(rt(new ve(.006,.055,.24),Y,st(Ke+je,.03,mt)));C.push(rt(new ve(.11,.055,.006),Y,st(Ke,.03,mt+.12)),rt(new Et(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",st(Ke,.004,mt)));for(let je of[-.05,.05])C.push(rt(new Be(.004,.004,.11,5),Y,st(Ke+je,.055,mt-.12)),rt(new ct(.013,8,6),"#4fd08a",st(Ke+je,.118,mt-.12)))}}let re=It(320,64,(Ae,Fe,He)=>{Ae.fillStyle="#14623d",Ae.fillRect(0,0,Fe,He),Ae.strokeStyle="#fff",Ae.lineWidth=3,Ae.strokeRect(5,5,Fe-10,He-10),Ae.fillStyle="#fff",Ae.font="700 42px Arial,sans-serif",Ae.textAlign="center",Ae.textBaseline="middle",Ae.fillText("Broadway",Fe/2,He/2+3)}),De=new mn(new ve(.16,.032,.004),new ft({map:re,roughness:.5}),B.length);B.forEach((Ae,Fe)=>De.setMatrixAt(Fe,Ae)),De.frustumCulled=!1,s.add(De);let ke=rn(C,{roughness:.6});ke.castShadow=!0,ke.receiveShadow=!0,ke.frustumCulled=!1,s.add(ke)}let k=yr({longeZ:i?150:164}),G=[];for(let C=0;C<14;C++)for(let B of[.85,1.75,2.65,3.45,4.25])for(let Y of[1,-1])u()<.62&&!(Y<0&&C>0&&C<4)&&G.push([Y*1.06,0,yn+C*Ai+B,.32+u()*.1]);for(let C=0;C<70;C++){let B=-44+C*1.28+u()*.5;Math.abs(B)>1.9&&G.push([B,0,64.7+u()*1.1,.45+u()*.35])}for(let C=0;C<9;C++)for(let B of[1,-1]){let Y=143.5+C*1.12+(B>0?.3:0);B>0&&Y>146.6&&Y<150.3||G.push([Ti+B*(.66+C%2*.1),.01,Y,1+u()*.18,[1,2,0,3,1,5][(C*2+(B>0))%6]])}let J=(C,B)=>h0(C,B)>.1&&!(Math.abs(C-Ti)<1.75&&B<156.8)&&!(Math.abs(C-.4)<1.15&&B>150&&B<163)&&Math.abs(C-Gu(B))>.5&&Math.abs(C-ku(B))>.5&&Math.abs(B-155-1.2*Math.sin(C*.35))>.42&&Math.abs(B-191-1.4*Math.sin(C*.3+2))>.42&&Math.hypot(C-1.2,B-154.5)>2.1&&!(Math.hypot((C+11)/3.4,(B-166)/6)<1)&&!(Math.hypot((C-12.6)/2.6,(B-160)/5)<1);for(let C=0,B=0;B<(t?520:n?720:1e3)&&C<6e3;C++){let Y=-15.8+u()*31.6,re=Xt+2.1+u()*(Ei-Xt-3.4);!J(Y,re)||Ng(Y*.35,re*.35)<.3||(G.push([Y,.01,re,.62+u()*.55]),B++)}for(let C=0;C<(i?130:210);C++){let B=-45+u()*90;G.push([B,.01,238.6+u()*(2+11*(1-(B/47)**2)),.8+u()*.8])}s.add(k(G));{let C=ho("#d9cfbb",[.3,.12]),B=new Kt,Y=2;B.moveTo(-Y,0),B.lineTo(-Y,.12),B.quadraticCurveTo(0,.86,Y,.12),B.lineTo(Y,0),B.lineTo(1.35,0),B.quadraticCurveTo(0,.92,-1.35,0);let re=new Le(new gn(B,{depth:.34,bevelEnabled:!1,curveSegments:24}),C);re.position.set(-3,0,168.6),re.rotation.y=.35,re.castShadow=re.receiveShadow=!0,s.add(re);let De=[];for(let je=0;je<=22;je++){let Rt=-Y+je*2*Y/22,St=.12+2*.25*(1-(Rt/Y)**2)*.74+0;for(let At of[.02,.32])De.push(rt(new Be(.008,.01,.09,6),"#e4dac6",st(Rt,St+.04,At)));if(je<22){let At=Rt+2*Y/22,dn=.12+.5*(1-(At/Y)**2)*.74;for(let fi of[.02,.32])De.push(rt(new ve(Math.hypot(At-Rt,dn-St)+.01,.016,.024),"#eee6d4",st((Rt+At)/2,(St+dn)/2+.09,fi,0,0,Math.atan2(dn-St,At-Rt))))}}let ke=rn(De);ke.position.copy(re.position),ke.rotation.copy(re.rotation),s.add(ke);let Ae=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(je=>new _e(...je)),Fe=new Le(new bn(Ae,32),C);Fe.position.set(1.2,.012,154.5),Fe.castShadow=!0,s.add(Fe);let He=new Le(new qi(.53,32).rotateX(-Math.PI/2),go("#4c8390",{roughness:.08,metalness:.3}));He.position.set(1.2,.066,154.5),s.add(He);let Ke=[];for(let je=Xt+3;je<Ei-3;je+=1.5)for(let[Rt,St]of[[Gu,1],[ku,-1]]){let At=Rt(je)+St*.27;h0(At,je)<.05||Ke.push(rt(new ve(.035,.006,.15),"#6b4a2e",st(At,.036,je)),rt(new ve(.006,.034,.15),"#6b4a2e",st(At+St*.018,.055,je)),rt(new ve(.03,.032,.008),"#2a2e2c",st(At,.018,je+.05)),rt(new ve(.03,.032,.008),"#2a2e2c",st(At,.018,je-.05)),rt(new Be(.005,.009,.24,6),"#1f2a27",st(At,.12,je+.5)),rt(new ct(.017,8,6),"#fff3cf",st(At,.255,je+.5)))}for(let je=143.6;je<152.6;je+=1.45)for(let Rt of[1,-1]){let St=Ti+Rt*.355,At=je===143.6?je:je-.1;Ke.push(rt(new ve(.035,.005,.17),"#6b4a2e",st(St,.034,At+1)),rt(new ve(.005,.032,.17),"#6b4a2e",st(St+Rt*.018,.053,At+1)),rt(new ve(.03,.032,.007),"#2a2e2c",st(St,.017,At+1.06)),rt(new ve(.03,.032,.007),"#2a2e2c",st(St,.017,At+.94)),rt(new Be(.005,.009,.26,7),"#1f2a27",st(St,.13,At+.4)),rt(new ct(.018,9,7),"#fff3cf",st(St,.275,At+.4)),rt(new Be(.02,.012,.012,8),"#1f2a27",st(St,.293,At+.4)))}for(let je=0;je<9;je++){let Rt=u()*6.3,St=.2+u()*.5,At=1.6+Math.cos(Rt)*5.4*St,dn=172+Math.sin(Rt)*12*St;Ke.push(rt(new ct(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][je%3],st(At,.045,dn,0,Rt,0,[.8,.55,2.1])),rt(new ei(.014,.03,3,6),["#c9402f","#2b5fa5"][je%2],st(At,.07,dn)))}let mt=rn(Ke);mt.castShadow=!0,mt.receiveShadow=!0,s.add(mt)}let le=[],ne=[],ye=[],$=[],q=[],Z=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],ce=(C,B)=>{let Y=u();Y<.36?ne.push({...C,c:"#f0ac12"}):Y<.7?ye.push({...C,c:Z[u()*10|0]}):Y<.955||B?$.push({...C,c:Z[u()*10|0]}):q.push({...C,c:"#eef0f1"})},Me=Xt-.6-6;for(let[C,B]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let Y=0;Y<Me-.8;Y+=.62+u()*1.1)ce({x:C,z:C<0?6:Xt-.6,a:C<0?0:Math.PI,tp:1,v:B,f:Y,l:Me},C===-.7);for(let C of[-3,-2,-1,1,2,3])for(let[B,Y]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let re=Math.abs(C)<2?Xt-yn:Ei-yn;for(let De=0;De<re;De+=1.1+u()*2.2)ce({x:C*Er+B,z:B<0?yn:yn+re,a:B<0?0:Math.PI,v:Y,f:De,l:re})}for(let C=0;C<15;C++)for(let B of[1,-1])for(let Y=0;Y<9;Y++)u()<.8-Y*.05&&ce({x:B*(1.42+Y*.4+u()*.04),z:yn+C*Ai-B*.15,a:-B*Math.PI/2},1);let U={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[C,B]of[[[ql("taxi"),Yl("taxi"),_a("taxi")],ne],[[ql("sedan"),Yl("sedan"),_a("sedan")],ye],[[ql("suv"),Yl("suv"),_a("suv")],$],[[Ru(1),Ru(0),_a("onibus")],q]])le.push(zu(C,B,{mata:U,perto:t?3.4:i?4.2:5.2,meio:i?14:18,longe:62,raio:.25}));{let C=[[],[]],B=[],Y=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],re=(Ae,Fe)=>C[Fe??u()*2|0].push({c:Y[u()*12|0],k:u(),s:.86+u()*.24,...Ae});for(let Ae=0;Ae<620;Ae++){let Fe=u()<.5?1:-1,He=u()<.5;re({x:Fe*(1.1+u()*.23),z:He?yn:Xt,a:He?0:Math.PI,v:.085+u()*.06,f:u()*(Xt-yn),l:Xt-yn})}for(let Ae=0;Ae<14;Ae++)for(let Fe of[1,-1]){for(let He=0;He<5;He++)re({x:Fe*(1+u()*.14),z:yn+Ae*Ai+(u()<.5?1:-1)*(.38+u()*.14),a:-Fe*Math.PI/2+(u()-.5)*.8});for(let He=0;He<2;He++)re({x:Fe*(1.12+u()*.2),z:yn+Ae*Ai+.7+u()*3.6,a:u()*6.3})}for(let Ae=0;Ae<110;Ae++){let Fe=u()<.5?1:-1,He=u()<.5;re({x:Fe*(1.02+u()*.2),z:He?6:66,a:He?0:Math.PI,tp:1,v:.09+u()*.05,f:u()*60,l:60})}let De=Ei-Xt-2;for(let Ae=0;Ae<230;Ae++){let Fe=u()<.5,He=u()<.5?2:3;re({x:(u()-.5)*.3,z:Fe?Xt+1:Ei-1,a:Fe?0:Math.PI,tp:He,v:.08+u()*.08,f:u()*De,l:De})}for(let Ae=0;Ae<44;Ae++){let Fe=u()<.5;re({x:Ti+(Fe?-1:1)*(.05+u()*.16),z:Fe?Xt+1.6:_s,a:Fe?0:Math.PI,v:.07+u()*.05,f:u()*(_s-Xt-1.6),l:_s-Xt-1.6})}for(let Ae=0;Ae<34;Ae++){let Fe=Ae<14,He=u()<.5,Ke=Fe?_s-Xt-1.6:De,mt={z:He?Xt+(Fe?1.6:1):Fe?_s:Ei-1,a:He?0:Math.PI,tp:Fe?0:Ae%2?2:3,v:.072,f:u()*Ke,l:Ke,s:.95},je=Fe?Ti+(He?-.14:.14):0;re({...mt,x:je-.021},0),re({...mt,x:je+.021,s:.88},1)}for(let Ae=0;Ae<44;Ae++){let Fe=u()*6.3,He=.78+u()*.9;re({x:1.2+Math.cos(Fe)*He,z:154.5+Math.sin(Fe)*He*.8,a:Fe+1.6})}for(let Ae=0;Ae<50;Ae++)re({x:-11+(u()-.5)*5,z:166+(u()-.5)*9,a:u()*6.3});let ke=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let Ae=0;Ae<58;Ae++){let Fe=Ae<16,He=u()<.5,Ke=Fe?_s-Xt-1.6:De;B.push({x:Fe?Ti+(He?-.055:.055):He?-.08:.08,z:He?Xt+(Fe?1.6:1):Fe?_s:Ei-1,a:He?0:Math.PI,tp:Fe?0:Ae%2?2:3,v:.55+u()*.3,f:u()*Ke,l:Ke,c:ke[Ae%7],k:u(),s:1})}C.forEach((Ae,Fe)=>le.push(zu([Pu(Fe,!0),Pu(Fe,!1),t0()],Ae,{tipo:1,mata:{roughness:.85},perto:t?2.4:i?2.8:3.6,meio:9,longe:i?24:30,raio:.12}))),le.push(zu([Iu(!0),Iu(!1)],B,{tipo:2,mata:{roughness:.5},perto:t?2.6:4,longe:34,raio:.12}))}le.forEach(C=>s.add(C));{let C=[],B=(re,De,ke,Ae,Fe=1)=>{for(let He of Du[re]())C.push(He.applyMatrix4(st(De,.013,ke,0,Ae,0,Fe)))};for(let[re,De]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])B("banco",Ti+De*.335,re,-De*Math.PI/2);B("abraco",Ti-.42,148.2,.7),B("abraco",Ti+.5,151.9,2.1),B("abraco",2.75,154.2,1.2),B("pedido",.02,153.25,1.25),B("piquenique",Ti-1.05,150.4,.5),B("piquenique",Ti+1.25,147.2,2.2),B("piquenique",-1.6,156.9,1.1),s.add(po(C));let Y=n0();Y.position.set(Ti+1.02,.012,149),Y.rotation.y=Math.PI+.26,Y.scale.setScalar(.86),s.add(Y)}let D=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([C,B,Y])=>{let re=po(Du.barco());return re.position.set(C,.012,B),re.rotation.y=Y,re.scale.setScalar(1.12),s.add(re),re}),z=document.documentElement.lang==="es",ee=i0("SAES PROFESSIONAL SERVICES",z?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");ee.traverse(C=>C.castShadow=!1),s.add(ee);let de=[[wr("#f6f7f5","#205B5B",1.7),(C,B)=>[B?-6.4+2.3*(C-1.6):-9+5.2*(C-1.6),17.6+1.2*Math.sin(C*.8)]],[wr("#16323c","#E2AE53",1.35),C=>[4.6+1.1*Math.sin(C*.55),9+7.4*(C-1.4)]],[wr("#b8322a","#f6f7f5",1.35),C=>[-5.2+1.2*Math.sin(C*.7+1),54-6.5*(C-1.5)]]];de.forEach(([C])=>{C.traverse(B=>B.castShadow=!1),s.add(C)});let oe=[],xe=Ki();for(let C=0;C<24;C++){let B=new on(new cn({map:xe,color:"#f1e6d6",transparent:!0,depthWrite:!1}));s.add(B),oe.push({s:B,x:[.88,-.86,.9][C%3],z:[80.6,92.4,103][C%3],f:C/24*3+u(),r:u()})}let Re=[];for(let C=0;C<6;C++){let B=C<2,Y=B?[rt(new ve(.9,.36,3.2),"#d9772f"),rt(new ve(.8,.3,2.8),"#e8842f",st(0,.33,0)),rt(new ve(.82,.09,2.6),"#1d2a30",st(0,.36,0)),rt(new ve(.5,.18,.5),"#f3efe6",st(0,.56,1)),rt(new Be(.09,.09,.4,8),"#2b2f31",st(0,.68,-.3))]:[rt(new ct(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",st(0,.1,0,0,0,0,[.8,.8,2.6])),rt(new Be(.008,.01,1.1,5),"#ddd",st(0,.6,.05)),rt(new Be(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",st(0,.62,-.16))],re=rn(Y,{side:yt});re.position.set(B?6+C*9:-9+C*5,-.76,[24,40,16,30,38,50][C]),re.rotation.y=B?1.35:.6*C,s.add(re),Re.push(re)}let L=Hn();L.traverse(C=>C.castShadow=!1),s.add(L);let j=Ve(-Math.sin(.36),0,-Math.cos(.36)),se=Ve(-13,7.93,2),W=[[0,Ve(-2.6,9.6,-18),Ve(-9.4,5.2,6)],[1,Ve(-3.6,8.8,-15),Ve(-10.4,5.4,5)],[1.7,Ve(-4.6,7.9,-10.6),Ve(-10.4,5.4,7)],[2.4,Ve(-4.4,6.9,-5),Ve(-6.6,5.8,14)],[3.2,Ve(-2,5.4,3.2),Ve(-.6,5.4,26)],[4.4,Ve(.35,3.5,12.4),Ve(.2,4.3,33)],[5.2,Ve(.64,2.48,23),Ve(.3,3.5,50)],[6,Ve(.58,2.5,37),Ve(.2,3.7,64)],[6.8,Ve(.62,2.3,49),Ve(.1,2.4,72)],[7.6,Ve(.15,1.25,63.5),Ve(0,1,84)],[8.5,Ve(-.8,.34,73),Ve(-.55,.5,88)],[9.5,Ve(-.905,.215,79.4),Ve(-.62,.42,92)],[10.2,Ve(-.58,.86,82),Ve(-.1,.25,90)],[10.9,Ve(-.25,2.9,87),Ve(0,-.2,93.6)],[11.6,Ve(-.1,4.9,97.5),Ve(.1,1.3,111)],[12.2,Ve(-.1,6.6,115),Ve(.3,3,143)],[13,Ve(.12,3.3,129.5),Ve(.6,.7,148)],[13.8,Ve(.4,.72,139.6),Ve(.95,.52,149)],[14.6,Ve(.5,.4,144.4),Ve(1,.4,152)],[15.5,Ve(.44,.33,149.3),Ve(.82,.3,155.5)],[16.3,Ve(-.05,.62,154),Ve(.7,.45,165)],[17,Ve(.1,1.5,160.5),Ve(.9,3.2,176)],[19.6,Ve(.5,9,190),Ve(6,12,214)]],Q=(C,B,Y)=>{let re=0;for(;re<C.length-2&&B>C[re+1][0];)re++;let[De,ke]=[C[re],C[re+1]],Ae=C[Math.max(0,re-1)],Fe=C[Math.min(C.length-1,re+2)],He=ke[0]-De[0],Ke=ba((B-De[0])/He),mt=ke[Y].clone().sub(Ae[Y]).multiplyScalar(re?He/(ke[0]-Ae[0]):He/(ke[0]-De[0])*.4),je=Fe[Y].clone().sub(De[Y]).multiplyScalar(He/(Fe[0]-De[0])),Rt=Ke*Ke,St=Rt*Ke;return De[Y].clone().multiplyScalar(2*St-3*Rt+1).addScaledVector(mt,St-2*Rt+Ke).addScaledVector(ke[Y],3*Rt-2*St).addScaledVector(je,St-Rt)},ge=C=>(C=ba(C),C*C*C*(C*(C*6-15)+10)),me=6.8,be=(C,B)=>C>=0?Q(W,C,B):W[0][B].clone().addScaledVector(W[1][B].clone().sub(W[0][B]),C),Ze=(C,B)=>{let Y=.62*(1-Ms(3.9,5.4,C));if(Y<.01)return be(C,B);let re=Ve(0,0,0),De=0;for(let ke=-6;ke<=6;ke++){let Ae=Math.exp(-ke*ke/9);re.addScaledVector(be(C+ke/6*Y,B),Ae),De+=Ae}return re.multiplyScalar(1/De)},it=[],N=[],w=[],K=[];{let C=null,B=0;for(let Y=0;Y<=1e3;Y++){let re=Y*.01-1,De=Ze(re,1);C&&(B+=De.distanceTo(C)),it.push(De),N.push(Ze(re,2)),w.push(B),K.push(re),C=De}}let ae=(C,B)=>{let Y=ba((B+1)*100,0,C.length-1.001),re=Y|0;return C[re].clone().lerp(C[re+1],Y-re)},Se=C=>{if(C<=w[0])return K[0];let B=0,Y=w.length-1;if(C>=w[Y])return K[Y];for(;Y-B>1;){let re=B+Y>>1;w[re]<=C?B=re:Y=re}return hi(K[B],K[Y],(C-w[B])/(w[Y]-w[B]))},ue=w[100],we=w[Math.round((me+1)*100)],Pe=(w[Math.round((me+1)*100)+4]-w[Math.round((me+1)*100)-4])/.08,qe=Math.max(3.2,2*(we-ue)/me-Pe),Je=C=>{if(C<=0)return ue+qe*C;let B=C/me,Y=B*B,re=Y*B;return ue*(2*re-3*Y+1)+qe*me*(re-2*Y+B)+we*(3*Y-2*re)+Pe*me*(re-Y)},H=C=>{let B=ae(it,Se(Je(C)+hi(8.2,4.6,ge((C-.6)/3.8))));return B.y-=hi(.95,.1,ge((C-.8)/2.8)),B},pe=[[7.6,Ve(-.75,30,12)],[9.6,Ve(-1.1,30,26)],[10.5,Ve(-1.1,30,37.5)],[10.95,Ve(-1.1,30,44)],[11.4,Ve(-1.1,30,53)],[12.8,Ve(-.9,23,70)],[14.6,Ve(-.8,15.2,92)],[15.9,Ve(.2,12.6,120)],[16.6,Ve(.8,12.2,141)],[17.1,Ve(1.1,12.3,157)],[17.9,Ve(1.4,12.8,183)],[18.7,Ve(1.4,13,210)],[19.6,Ve(1.4,12.9,238)],[20.6,Ve(1.4,11.6,271)],[21.6,Ve(1.4,8.6,305)]],Te=C=>C>=6.8?Q(pe,C,1):H(C),Ie=[],Ce=[];{let C=new Map;L.traverse(B=>{if(B.isSprite||B.isPoints){Ce.push(B);return}if(!B.isMesh)return;let Y=re=>{if(!C.has(re)){let De=re.clone();De.onBeforeCompile=re.onBeforeCompile,Object.hasOwn(re,"customProgramCacheKey")&&(De.customProgramCacheKey=re.customProgramCacheKey),De.transparent=!0,De.depthWrite=!0,C.set(re,De),Ie.push([De,re.opacity])}return C.get(re)};B.material=Array.isArray(B.material)?B.material.map(Y):Y(B.material)})}Eu(s);let Qe=new Fr,X=new ht,Ee=Pt,Ne=1,Ye={};return{S:s,aviao:L,luz:h,nivel(C){Ne=C},pos:Te,quadro(C,B,Y,re){let De=C<me?Se(Je(C)):C,ke=C<me?ae(it,De):Q(W,C,1),Ae=C<me?ae(N,De):Q(W,C,2),Fe=Te(C),He=Te(C+.05),Ke=He.clone().sub(Fe),mt=Te(C+.35).sub(Te(C+.3)),je=Ms(17.2,19.4,C),Rt=Math.atan2(Ke.x,Ke.z)-Math.atan2(mt.x,mt.z),St=Ms(16.5,18.9,C);if(ke.lerp(Fe.clone().add(Ve(-4.4,2.5,-9.6)),St),Ae.lerp(Fe.clone().add(Ve(9,-1.6,15)),St),C<me){let _t=.72*(1-ge((C-1.7)/3.6));if(_t>0){let _n=Ae.distanceTo(ke),$n=Ae.clone().sub(ke).normalize().lerp(Fe.clone().sub(ke).normalize(),_t).normalize();Ae.copy(ke).addScaledVector($n,_n)}let wt=1-ge((C+.5)/2.7);wt>0&&(ke.y+=46*wt*wt,ke.z-=16*wt*(1-wt)+5*wt,Ae.lerp(Ve(-7.5,0,16),wt*.7))}if(B.position.copy(ke),B.up.set(Math.sin(Y*.7)*.004*(1-St),1,0),B.lookAt(Ae),B.updateMatrixWorld(),L.position.copy(Fe),L.rotation.order="YXZ",L.rotation.set(hi(-Math.atan2(Ke.y,Math.hypot(Ke.x,Ke.z))*.7,-.05,je),hi(Math.atan2(Ke.x,Ke.z),0,je),hi(ba(Rt*(C<6.8?1.1:2.4),C<6.8?-.2:-.45,C<6.8?.2:.45),0,je)),C<me){let _t=H(C-.12),wt=H(C+.12).sub(_t),_n=$n=>{let Ss=H($n-.2),bs=H($n+.2);return Math.atan2(bs.x-Ss.x,bs.z-Ss.z)};L.rotation.set(-Math.atan2(wt.y,Math.hypot(wt.x,wt.z))*.75,Math.atan2(wt.x,wt.z),ba(-(_n(C+.3)-_n(C-.3))/.6*.55,-.32,.32))}L.userData.estado(Y,{farol:1,gear:je,flap:je});{let _t=Ms(12.5,13.5,C);ms(Fe,L.rotation.y,Ve(hi(.04,.16,_t),1,-hi(1.6,2.2,_t)),hi(3.3,5,_t),C>15?0:-9)}let At=Fe.x-o.x/o.y*Fe.y,dn=Fe.z-o.z/o.y*Fe.y;{let _t=C>6.8?1:1-ge((C-2.3)/1.35);L.visible=_t>.01,Ie.forEach(([_n,$n])=>{_n.opacity=$n*_t});let wt=C>6.8?1:1-Ms(1.5,2.3,C);Ce.forEach(_n=>{let $n=_n.userData.b||(_n.userData.b=_n.scale.clone());_n.scale.copy($n).multiplyScalar(Math.max(wt,.001)),wt<.01&&(_n.visible=!1)})}Ig.r.value.set(At,3.4,dn+5.5,L.rotation.y),Qe.setFromProjectionMatrix(X.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse));for(let _t of le)_t.userData.passo(Y,B,Qe.planes,Ne);l.material.uniforms.t.value=Y,c.position.copy(B.position),Re.forEach((_t,wt)=>_t.position.y=-.76+Math.sin(Y*1.3+wt)*.02),D.forEach((_t,wt)=>{_t.position.y=.014+Math.sin(Y*1.6+wt)*.003,_t.rotation.z=Math.sin(Y*1.2+wt*2)*.025}),F.visible=ke.y>1.5&&(C<1||C>7),ee.visible=C<5,ee.visible&&(re?ee.position.set(5.3+(C-3)*.9,10+Math.sin(C*1.1)*.08,27):ee.position.set(3.6+(C-2.75)*5.4,8.15+Math.sin(C*1.1)*.08,17),ee.rotation.y=Math.PI/2,ee.userData.passo(Y)),de.forEach(([_t,wt])=>{if(_t.visible=C<7.4,!_t.visible)return;let[_n,$n]=wt(C,re),[Ss,bs]=wt(C+.05,re);_t.position.set(_n,-.84,$n),_t.rotation.y=Math.atan2(Ss-_n,bs-$n),_t.userData.passo(Y)});let fi=C>6&&C<12.5;oe.forEach(_t=>{if(_t.s.visible=fi,!fi)return;let wt=(Y*.35+_t.f)%1;_t.s.position.set(_t.x+Math.sin(wt*3+_t.r*6)*.05,.02+wt*.75,_t.z+wt*.2),_t.s.scale.setScalar(.1+wt*.55),_t.s.material.opacity=.3*(1-wt)*Ms(0,.15,wt)})}}}function Ng(r,t){return .5+.5*Math.sin(r*1.7+Math.sin(t*1.3)*1.4)*Math.cos(t*1.1-Math.sin(r*.9))}var Zr=4.05,ui=9.75,Ri=ui+u0,wa=.75,an=Ri+7,Ci=an+2.5,Kl=an+5,Bg=[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[Ri+.9,3],[an-.65,-1]],Fg=()=>{let r=new Jt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:zt+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),t=new tn,n=new Le(new Et(2,2),r);return n.frustumCulled=!1,t.add(n),{s:t,m:r,x:null}},x0=(r,t)=>new Promise((n,i)=>{if(window[r])return n();let s=document.createElement("script");s.src=(window.BASE||"")+"js/"+t+".js?v=22",s.onload=n,s.onerror=i,document.head.append(s)}),g0=()=>x0("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(r=>new ta().loadAsync(window.TERRA[r])))).then(([r,t,n])=>{r.colorSpace=Mn;for(let i of[r,t,n])i.anisotropy=8,i.wrapS=Nr;return{dia:r,agua:t,nuvens:n}});function Og(r,{onCaption:t=()=>{},onEnd:n=()=>{},onCarga:i=()=>{},onPerda:s=()=>{},direto:o=!1,parado:a=!1,saida:c="sp"}={}){let l=new Dl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);l.setPixelRatio(h),l.toneMapping=Hc,l.toneMappingExposure=1,l.shadowMap.enabled=!0,l.shadowMap.type=Nc,l.autoClear=!1,r.appendChild(l.domElement);let f=Fg(),u=new Cn(38,1,.02,1500),d=null,p=null,x=null,v=null,g=!0,m=!1,M=0,S=0,_=0,A=-2,R=!1,I=0,T=[],b=0,y="",E=0,F=h,O=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((H=>{let pe=H.getExtension("WEBGL_debug_renderer_info");return pe?H.getParameter(pe.UNMASKED_RENDERER_WEBGL):""})(l.getContext())),k=null,G=0,J=0,le=0,ne=!0,ye=()=>{let H=r.clientWidth||innerWidth,pe=r.clientHeight||innerHeight;if(!k){u.clearViewOffset(),l.setScissorTest(!1);return}let{x:Te,y:Ie,w:Ce,h:Qe,k:X}=k,Ee=2*pe*.5*Math.tan(Math.asin(1/u.position.length()))/Math.tan(u.fov*Math.PI/360),Ne=Math.min(Ce,Qe)*.9/Ee,Ye=Math.pow(Ne,X);u.setViewOffset(H*Ye,pe*Ye,H*Ye/2-Te-Ce/2,pe*Ye/2-Ie-Qe/2,H,pe),l.setScissorTest(!0),l.setScissor(Math.max(0,Te-2),Math.max(0,pe-Ie-Qe-2),Ce+4,Qe+4)},$=()=>{let H=r.clientWidth||innerWidth,pe=r.clientHeight||innerHeight;l.setSize(H,pe),u.aspect=H/pe,u.fov=54,u.updateProjectionMatrix(),p?.tamanho(),g&&p&&a&&z(Ci+6,Ci+6)},q=(H,pe)=>{let Te=u.near!==H||u.far!==pe;u.near=H,u.far=pe,Te&&u.updateProjectionMatrix()},Z=(H,pe=1)=>{let Te=u.aspect,Ie=Te>=.8?38:H==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/Te)*114.6)-54)*pe;Math.abs(Ie-u.fov)>.001&&(u.fov=Ie,u.updateProjectionMatrix())},ce={A(H,pe,Te){return q(.2,1400),Z("A",1-lo(2.4,3.3,H)),l.toneMappingExposure=.95,d.quadro(Math.min(H,Zr+.7),u,pe,Te),d},G(H,pe){q(.01,60),Z("G"),l.toneMappingExposure=1.05;let Te=H<an-1?lo(ui-1.15,ui+.55,H):1-lo(an-.55,an+1.5,H);return p.quadro(H<an-1?Si(H-Zr,0,5.7):5.7,u,pe,H<an?0:Si((H-an)/(Ci-an)),Math.max(0,H-an-.7),G,Te),p},M(H,pe,Te){return q(.03,1200),Z("M"),l.toneMappingExposure=.92,v.quadro(H-ui,u,pe,Te),v},N(H,pe,Te){return q(.2,1400),Z("N"),l.toneMappingExposure=.92,x.quadro(H-Ri,u,pe,Te),x}},Me=[[Zr,.55,"A","G",1],[ui,.5,"G","M",0],[Ri,wa,"M","N",1],[an,.5,"N","G",0]],U=H=>({A:d,G:p,M:v,N:x})[H];function D([H,pe,Te,Ie,Ce],Qe,X,Ee){let Ne=l.getDrawingBufferSize(new _e),Ye=Si((Qe-H+pe)/(2*pe));(!f.x||f.x.image.width!==Ne.x||f.x.image.height!==Ne.y)&&(f.x?.dispose(),f.x=new Vo(Ne.x,Ne.y),f.m.uniforms.q.value=f.x);let C=ce[Te](Qe,X,Ee);Ce&&(C.aviao.visible=!1),l.render(C.S,u),Ce&&(C.aviao.visible=!0),l.copyFramebufferToTexture(f.x),l.clear();let B=ce[Ie](Qe,X,Ee);if(l.render(B.S,u),f.m.uniforms.k.value=Ye,f.m.uniforms.a.value=u.aspect,l.render(f.s,u),Ce){let Y=l.shadowMap.autoUpdate,re=B.S.background;B.S.background=null,l.shadowMap.autoUpdate=!1,l.clearDepth(),u.layers.set(1),l.render(B.S,u),u.layers.set(0),l.shadowMap.autoUpdate=Y,B.S.background=re}}function z(H,pe){let Te=u.aspect<.8;H<an+.5&&(u.clearViewOffset(),l.setScissorTest(!1)),l.clear();let Ie=Me.find(X=>Math.abs(H-X[0])<X[1]&&U(X[2])&&U(X[3]));if(Ie)return D(Ie,H,pe,Te);let Ce=H<Zr||!p?"A":H>=ui&&H<Ri&&v?"M":H>=Ri&&H<an&&x?"N":"G";if(!U(Ce))return;let Qe=ce[Ce](H,pe,Te);Ce==="G"&&H>=an+.5&&ye(),l.render(Qe.S,u)}let ee=H=>H<Zr||!p?"A":H>=ui&&H<Ri+wa?"M":H>=Ri+wa&&H<an?"N":"G";function de(H,pe){{let Ie=ee(H);Ie!==y&&(y=Ie,!m&&we[Ie]!==h&&(h=we[Ie],T=[],b=0,l.setPixelRatio(h),$()))}let Te=-1;for(let[Ie,Ce]of Bg)H>=Ie&&(Te=Ce);Te!==A&&(A=Te,t(Te)),z(H,pe),H>=(J||Kl)&&!R&&(R=!0,n(),setTimeout(()=>{m||(oe(d),oe(x),oe(v),d=x=v=null)},2500))}let oe=H=>H?.S.traverse(pe=>{pe.geometry?.dispose(),[].concat(pe.material||[]).forEach(Te=>{Te.map?.dispose(),Te.dispose()})});function xe(H){if(!g)return;if(M=requestAnimationFrame(xe),document.hidden){I=0;return}if(m)return;if(I||(S=H-_*1e3),I){let Te=H-I;if(Te>80&&(S+=Te-80),E=Te>130?E+Math.min(Te,400):Math.max(0,E-Te*2),E>3500&&_<Kl-1.6&&!R&&!window.__semMedida&&(E=-1e9,Je.skip()),Te<700&&(T.push(Te),b+=Te,T.length>8&&b>1400)){let Ie=T.sort((Qe,X)=>Qe-X)[T.length*.6|0];T=[],b=0;let Ce=Math.min(1,F)*.66;Ie>27&&h>Ce?(we[y]=h=Math.max(Ce,h*(Ie>45?.74:.86)),l.setPixelRatio(h),$()):Ie>40&&y==="M"&&v?.nivel(.5)}}if(I=H,_=(H-S)/1e3,(!ne||R)&&_<an){if(!me)return;S=H-(Ci+.7)*1e3,_=Ci+.7}let pe=_>=Zr-.55&&_<ui&&!me?Zr-.55:_>=ui-.5&&_<Ri&&!Ze?ui-.5:_>=Ri-wa&&_<an&&!be?Ri-wa:0;pe&&(S=H-pe*1e3,_=pe,le+=.012),_>=Zr+.9&&me&&!ge&&_<ui&&ae().catch(ue),Ze&&!Q&&_>=ui+.9&&_<an&&Se().catch(ue),de(_,_+le)}let Re=new gi(64,64),L=()=>new Promise(H=>requestAnimationFrame(()=>setTimeout(H,0))),j=async(H,pe)=>{if(H.S.traverse(Ie=>{Ie.isLight&&Ie.layers.enable(1)}),H.aviao?.traverse(Ie=>Ie.layers.enable(1)),await l.compileAsync(H.S,u),!g)return;await L();let Te=k;k=null,l.setScissorTest(!1),u.clearViewOffset();for(let Ie of pe)Ie(),l.setRenderTarget(Re),l.render(H.S,u),l.setRenderTarget(null),await L();k=Te},se=null,W=null,Q=null,ge=null,me=!1,be=!1,Ze=!1,it=!1,N=null,w=new Promise(H=>N=H),K=()=>W??=(async()=>{if(se=se||await g0(),!g)return;let H=a0(l,se,c==="rio");for(let pe in se)l.initTexture(se[pe]);await j(H,[()=>{q(.01,60),H.quadro(2,u,0)}]),g&&(p=H,p.tamanho(),me=!0)})(),ae=()=>ge??=(async()=>{if(await Promise.all([K(),x0("ESTATUA","estatua")]),await L(),!g)return;let H=m0(l,innerWidth<700,O),pe=Te=>()=>{q(.03,1200),H.quadro(Te,u,0)};await j(H,[pe(1),pe(4),pe(9.5),pe(14.6),pe(17.5)]),g&&(v=H,Ze=!0)})(),Se=()=>Q??=(async()=>{if(await ae(),await L(),!g)return;let H=r0(l),pe=Te=>()=>{q(.2,1400),H.quadro(Te,u,0,!1)};await j(H,[pe(1),pe(4)]),g&&(x=H,be=!0)})(),ue=H=>{console.warn("abertura",H),R||(R=!0,n())};l.domElement.addEventListener("webglcontextlost",H=>{if(H.preventDefault(),!g)return;g=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let pe=R;R=!0,s(pe)});let we=O?{A:Math.min(F,.85),G:Math.min(F,1.15),M:Math.min(F,.72),N:Math.min(F,.85)}:{A:F,G:F,M:F,N:F};async function Pe(){if(window.__semMedida||a)return;let H=l.getContext(),pe=new Uint8Array(4),Te=Ee=>{h=Ee,l.setPixelRatio(Ee),$()},Ie=Ee=>{Ee(),H.readPixels(0,0,1,1,H.RGBA,H.UNSIGNED_BYTE,pe);let Ne=performance.now();return Ee(),Ee(),H.readPixels(0,0,1,1,H.RGBA,H.UNSIGNED_BYTE,pe),(performance.now()-Ne)/2},Ce=async(Ee,Ne,Ye)=>{let C=F*.5,B=F*.85;Te(C);let Y=Ie(Ne);if(await L(),Y>70)return we[Ee]=Ye,Y;Te(B);let re=Ie(Ne);await L();let De=Math.max(.01,(re-Y)/(B*B-C*C)),ke=Math.max(0,Y-De*C*C);return we[Ee]=Math.min(F,Math.max(Ye,Math.sqrt(Math.max(0,13.5-ke)/De))),ke},Qe=Math.min(1,F)*.7,X=await Ce("M",()=>z(ui+15,1),Qe);X>11&&v&&v.nivel(X>20?.45:.7),await Ce("N",()=>z(Ri+3.6,1),Qe),we.A=Math.min(F,Math.max(we.N*.95,Qe)),we.G=Math.min(F,Math.max(we.N*1.25,Qe)),Te(we.A)}let qe=(async()=>{let H=g0();if(H.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),o)se=await H,await K();else{let pe=performance.now(),Te=innerWidth<700?14e3:13e3;i(.06);let Ie=c==="rio"?l0(l):c0(l);if(await j(Ie,[()=>{q(.2,1400),Ie.quadro(1,u,0)},()=>Ie.quadro(3,u,0)]),!g)return;d=Ie,i(.25);let Ce=(async()=>{for(let[Qe,X]of[[K,.42],[ae,.8],[Se,.95]]){if(!g||!ne)return;await Qe(),i(X)}g&&ne&&!it&&($(),await Pe()),i(1)})();Ce.catch(ue),await Promise.race([Ce,w,new Promise(Qe=>setTimeout(Qe,Math.max(0,Te-performance.now()+pe)))]),ne||await K()}g&&($(),it=!0,_=o?Ci+.7:0,I=0,S=performance.now()-(o?(Ci+.7)*1e3:0),a?z(Ci+6,Ci+6):M=requestAnimationFrame(xe))})();qe.catch(ue),addEventListener("resize",$);let Je={FIM:Kl,pronto:qe,tudo:()=>qe.then(Se),nitido(){let H=we.G;h<H&&(h=H,T=[],l.setPixelRatio(h),$())},skip(){if(!it||!p){ne=!1,N(),R||(R=!0,n());return}if(_<Kl-.6){let H=_<an?Ci-1.5:_;_=H,S=performance.now()-H*1e3,J=H+1.5}},janela(H){k=H,a&&p&&z(Ci+6,Ci+6)},gira(H){G=H},get cedo(){return!p},get _d(){return{R:l,A:d,G:p,N:x,M:v,cam:u}},seek(H){m=!0,_=H,de(H,H)},dispose(){g=!1,cancelAnimationFrame(M),removeEventListener("resize",$),[d,p,x,v].forEach(oe),l.dispose(),l.forceContextLoss(),l.domElement.remove()}};return Je}return b0(zg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
