var Abertura=(()=>{var kl=Object.defineProperty;var y0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var M0=Object.prototype.hasOwnProperty;var Bu=(s,t)=>{for(var n in t)kl(s,n,{get:t[n],enumerable:!0})},S0=(s,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of _0(t))!M0.call(s,r)&&r!==n&&kl(s,r,{get:()=>t[r],enumerable:!(i=y0(t,r))||i.enumerable});return s};var b0=s=>S0(kl({},"__esModule",{value:!0}),s);var Gg={};Bu(Gg,{start:()=>zg});var xf=0,Ch=1,vf=2;var Rh=1,Sc=2,Bi=3,ji=0,jt=1,ut=2,is=0,Ws=1,ss=2,Ph=3,Ih=4,yf=5,Ss=100,_f=101,Mf=102,Sf=103,bf=104,wf=200,Tf=201,Ef=202,Af=203,Ha=204,Wa=205,Cf=206,Rf=207,Pf=208,If=209,Df=210,Lf=211,Uf=212,Nf=213,Bf=214,bc=0,wc=1,Tc=2,Xs=3,Ec=4,Ac=5,Cc=6,Rc=7,Dh=0,Ff=1,Of=2,rs=0,zf=1,Gf=2,kf=3,Pc=4,Vf=5,Hf=6,Wf=7;var Lh=300,Js=301,Ks=302,Ic=303,Dc=304,Xo=306,bs=1e3,Ms=1001,Xa=1002,vn=1003,Xf=1004;var qo=1005;var Mi=1006,Lc=1007;var Ps=1008;var wi=1009,Uh=1010,Nh=1011,kr=1012,Uc=1013,Is=1014,Ti=1015,Vr=1016,Nc=1017,Bc=1018,Hr=1020,Bh=35902,Fh=35899,Oh=1021,zh=1022,ri=1023,Pr=1026,Wr=1027,Fc=1028,Oc=1029,Gh=1030,zc=1031;var Gc=1033,Yo=33776,Zo=33777,$o=33778,Jo=33779,kc=35840,Vc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,$c=37809,Jc=37810,Kc=37811,jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,cl=37821,ll=36492,hl=36494,ul=36495,fl=36283,dl=36284,pl=36285,ml=36286;var xo=2300,qa=2301,ka=2302,xh=2400,vh=2401,yh=2402;var qf=3200,Yf=3201;var kh=0,Zf=1,oi="",ln="srgb",qs="srgb-linear",vo="linear",Mt="srgb";var Hs=7680;var _h=519,$f=512,Jf=513,Kf=514,Vh=515,jf=516,Qf=517,ed=518,td=519,Ya=35044,Hh=35048;var Wh="300 es",_i=2e3,yo=2001;var Qi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Za=180/Math.PI;function Ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ht(s,t,n){return Math.max(t,Math.min(n,s))}function w0(s,t){return(s%t+t)%t}function Hl(s,t,n){return(1-n)*s+n*t}function Ii(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ee=class s{constructor(t=0,n=0){s.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*r+t.x,this.y=o*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,o,a,c){let l=i[r+0],h=i[r+1],f=i[r+2],u=i[r+3],d=o[a+0],p=o[a+1],x=o[a+2],v=o[a+3];if(c===0){t[n+0]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u;return}if(c===1){t[n+0]=d,t[n+1]=p,t[n+2]=x,t[n+3]=v;return}if(u!==v||l!==d||h!==p||f!==x){let g=1-c,m=l*d+h*p+f*x+u*v,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let A=Math.sqrt(S),R=Math.atan2(A,m*M);g=Math.sin(g*R)/A,c=Math.sin(c*R)/A}let _=c*M;if(l=l*g+d*_,h=h*g+p*_,f=f*g+x*_,u=u*g+v*_,g===1-c){let A=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=A,h*=A,f*=A,u*=A}}t[n]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,o,a){let c=i[r],l=i[r+1],h=i[r+2],f=i[r+3],u=o[a],d=o[a+1],p=o[a+2],x=o[a+3];return t[n]=c*x+f*u+l*p-h*d,t[n+1]=l*x+f*d+h*u-c*p,t[n+2]=h*x+f*p+c*d-l*u,t[n+3]=f*x-c*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,o=t._z,a=t._order,c=Math.cos,l=Math.sin,h=c(i/2),f=c(r/2),u=c(o/2),d=l(i/2),p=l(r/2),x=l(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"YXZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"ZXY":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"ZYX":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"YZX":this._x=d*f*u+h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u-d*p*x;break;case"XZY":this._x=d*f*u-h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],o=n[8],a=n[1],c=n[5],l=n[9],h=n[2],f=n[6],u=n[10],d=i+c+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(i>c&&i>u){let p=2*Math.sqrt(1+i-c-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(c>u){let p=2*Math.sqrt(1+c-i-u);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-c);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,o=t._z,a=t._w,c=n._x,l=n._y,h=n._z,f=n._w;return this._x=i*f+a*c+r*h-o*l,this._y=r*f+a*l+o*c-i*h,this._z=o*f+a*h+i*l-r*c,this._w=a*f-i*c-r*l-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+r*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;let l=1-c*c;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,c),u=Math.sin((1-n)*f)/h,d=Math.sin(n*f)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class s{constructor(t=0,n=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fu.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,o=t.x,a=t.y,c=t.z,l=t.w,h=2*(a*r-c*i),f=2*(c*n-o*r),u=2*(o*i-a*n);return this.x=n+l*h+a*u-c*f,this.y=i+l*f+c*h-o*u,this.z=r+l*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,o=t.z,a=n.x,c=n.y,l=n.z;return this.x=r*l-o*c,this.y=o*a-i*l,this.z=i*c-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new X,Fu=new Ht,lt=class s{constructor(t,n,i,r,o,a,c,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,h)}set(t,n,i,r,o,a,c,l,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],p=i[5],x=i[8],v=r[0],g=r[3],m=r[6],M=r[1],S=r[4],_=r[7],A=r[2],R=r[5],I=r[8];return o[0]=a*v+c*M+l*A,o[3]=a*g+c*S+l*R,o[6]=a*m+c*_+l*I,o[1]=h*v+f*M+u*A,o[4]=h*g+f*S+u*R,o[7]=h*m+f*_+u*I,o[2]=d*v+p*M+x*A,o[5]=d*g+p*S+x*R,o[8]=d*m+p*_+x*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8];return n*a*f-n*c*h-i*o*f+i*c*l+r*o*h-r*a*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=f*a-c*h,d=c*l-f*o,p=h*o-a*l,x=n*u+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(r*h-f*i)*v,t[2]=(c*i-r*a)*v,t[3]=d*v,t[4]=(f*n-r*l)*v,t[5]=(r*o-c*n)*v,t[6]=p*v,t[7]=(i*l-h*n)*v,t[8]=(a*n-i*o)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,o,a,c){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*a+h*c)+a+t,-r*h,r*l,-r*(-h*a+l*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Xl.makeScale(t,n)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,n){return this.premultiply(Xl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new lt;function Xh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nd(){let s=Ir("canvas");return s.style.display="block",s}var Ou={};function Dr(s){s in Ou||(Ou[s]=!0,console.warn(s))}function id(s,t,n){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var zu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let s={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Mt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===oi?vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qs]:{primaries:t,whitePoint:i,transfer:vo,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Mt,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var xt=T0();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,$a=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=Ir("canvas")),ur.width=t.width,ur.height=t.height;let r=ur.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ir("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ki(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ki(n[i]/255)*255):n[i]=Ki(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?o.push(ql(r[a].image)):o.push(ql(r[a]))}else o=ql(r);i.url=o}return n||(t.images[this.uuid]=i),i}};function ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$a.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A0=0,Yl=new X,hn=class s extends Qi{constructor(t=s.DEFAULT_IMAGE,n=s.DEFAULT_MAPPING,i=Ms,r=Ms,o=Mi,a=Ps,c=ri,l=wi,h=s.DEFAULT_ANISOTROPY,f=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ji(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Lh;hn.DEFAULT_ANISOTROPY=1;var Ct=class s{constructor(t=0,n=0,i=0,r=1){s.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,o,l=t.elements,h=l[0],f=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(h+1)/2,_=(p+1)/2,A=(m+1)/2,R=(f+d)/4,I=(u+v)/4,w=(x+g)/4;return S>_&&S>A?S<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(S),r=R/i,o=I/i):_>A?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=R/r,o=w/r):A<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(A),i=I/o,r=w/o),this.set(i,r,o,n),this}let M=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-v)/M,this.z=(d-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this.w=ht(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this.w=ht(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Qi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ct(0,0,t,n),this.scissorTest=!1,this.viewport=new Ct(0,0,t,n);let r={width:t,height:n,depth:i.depth},o=new hn(r);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Lr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Ja{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},_o=class extends hn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends hn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(xi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(xi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=xi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(o,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),da.subVectors(this.max,io),fr.subVectors(t.a,io),dr.subVectors(t.b,io),pr.subVectors(t.c,io),ms.subVectors(dr,fr),gs.subVectors(pr,dr),zs.subVectors(fr,pr);let n=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!Zl(n,fr,dr,pr,da)||(n=[1,0,0,0,1,0,0,0,1],!Zl(n,fr,dr,pr,da))?!1:(pa.crossVectors(ms,gs),n=[pa.x,pa.y,pa.z],Zl(n,fr,dr,pr,da))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new X,new X,new X,new X,new X,new X,new X,new X],xi=new X,fa=new ii,fr=new X,dr=new X,pr=new X,ms=new X,gs=new X,zs=new X,io=new X,da=new X,pa=new X,Gs=new X;function Zl(s,t,n,i,r){for(let o=0,a=s.length-3;o<=a;o+=3){Gs.fromArray(s,o);let c=r.x*Math.abs(Gs.x)+r.y*Math.abs(Gs.y)+r.z*Math.abs(Gs.z),l=t.dot(Gs),h=n.dot(Gs),f=i.dot(Gs);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>c)return!1}return!0}var C0=new ii,so=new X,$l=new X,Li=class{constructor(t=new X,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):C0.setFromPoints(t).getCenter(i);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add($l)),this.expandByPoint(so.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new X,Jl=new X,ma=new X,xs=new X,Kl=new X,ga=new X,jl=new X,Ur=class{constructor(t=new X,n=new X(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Xi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,n),Xi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Jl.copy(t).add(n).multiplyScalar(.5),ma.copy(n).sub(t).normalize(),xs.copy(this.origin).sub(Jl);let o=t.distanceTo(n)*.5,a=-this.direction.dot(ma),c=xs.dot(this.direction),l=-xs.dot(ma),h=xs.lengthSq(),f=Math.abs(1-a*a),u,d,p,x;if(f>0)if(u=a*l-c,d=a*c-l,x=o*f,u>=0)if(d>=-x)if(d<=x){let v=1/f;u*=v,d*=v,p=u*(u+a*d+2*c)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d<=-x?(u=Math.max(0,-(-a*o+c)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h):d<=x?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+h):(u=Math.max(0,-(a*o+c)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jl).addScaledVector(ma,d),p}intersectSphere(t,n){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,o,a,c,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,r=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,r=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),u>=0?(c=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||c>r)||((c>i||i!==i)&&(i=c),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,n,i,r,o){Kl.subVectors(n,t),ga.subVectors(i,t),jl.crossVectors(Kl,ga);let a=this.direction.dot(jl),c;if(a>0){if(r)return null;c=1}else if(a<0)c=-1,a=-a;else return null;xs.subVectors(this.origin,t);let l=c*this.direction.dot(ga.crossVectors(xs,ga));if(l<0)return null;let h=c*this.direction.dot(Kl.cross(xs));if(h<0||l+h>a)return null;let f=-c*xs.dot(jl);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class s{constructor(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g)}set(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=o,m[5]=a,m[9]=c,m[13]=l,m[2]=h,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/mr.setFromMatrixColumn(t,0).length(),o=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=-l*u,n[8]=h,n[1]=p+x*h,n[5]=d-v*h,n[9]=-c*l,n[2]=v-d*h,n[6]=x+p*h,n[10]=a*l}else if(t.order==="YXZ"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d+v*c,n[4]=x*c-p,n[8]=a*h,n[1]=a*u,n[5]=a*f,n[9]=-c,n[2]=p*c-x,n[6]=v+d*c,n[10]=a*l}else if(t.order==="ZXY"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d-v*c,n[4]=-a*u,n[8]=x+p*c,n[1]=p+x*c,n[5]=a*f,n[9]=v-d*c,n[2]=-a*h,n[6]=c,n[10]=a*l}else if(t.order==="ZYX"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=x*h-p,n[8]=d*h+v,n[1]=l*u,n[5]=v*h+d,n[9]=p*h-x,n[2]=-h,n[6]=c*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=v-d*u,n[8]=x*u+p,n[1]=u,n[5]=a*f,n[9]=-c*f,n[2]=-h*f,n[6]=p*u+x,n[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=-u,n[8]=h*f,n[1]=d*u+v,n[5]=a*f,n[9]=p*u-x,n[2]=x*u-p,n[6]=c*f,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,P0)}lookAt(t,n,i){let r=this.elements;return Gn.subVectors(t,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),vs.crossVectors(i,Gn),vs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),vs.crossVectors(i,Gn)),vs.normalize(),xa.crossVectors(Gn,vs),r[0]=vs.x,r[4]=xa.x,r[8]=Gn.x,r[1]=vs.y,r[5]=xa.y,r[9]=Gn.y,r[2]=vs.z,r[6]=xa.z,r[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],M=i[3],S=i[7],_=i[11],A=i[15],R=r[0],I=r[4],w=r[8],b=r[12],y=r[1],E=r[5],F=r[9],G=r[13],H=r[2],V=r[6],K=r[10],pe=r[14],oe=r[3],Te=r[7],J=r[11],Z=r[15];return o[0]=a*R+c*y+l*H+h*oe,o[4]=a*I+c*E+l*V+h*Te,o[8]=a*w+c*F+l*K+h*J,o[12]=a*b+c*G+l*pe+h*Z,o[1]=f*R+u*y+d*H+p*oe,o[5]=f*I+u*E+d*V+p*Te,o[9]=f*w+u*F+d*K+p*J,o[13]=f*b+u*G+d*pe+p*Z,o[2]=x*R+v*y+g*H+m*oe,o[6]=x*I+v*E+g*V+m*Te,o[10]=x*w+v*F+g*K+m*J,o[14]=x*b+v*G+g*pe+m*Z,o[3]=M*R+S*y+_*H+A*oe,o[7]=M*I+S*E+_*V+A*Te,o[11]=M*w+S*F+_*K+A*J,o[15]=M*b+S*G+_*pe+A*Z,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],o=t[12],a=t[1],c=t[5],l=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15];return x*(+o*l*u-r*h*u-o*c*d+i*h*d+r*c*p-i*l*p)+v*(+n*l*p-n*h*d+o*a*d-r*a*p+r*h*f-o*l*f)+g*(+n*h*u-n*c*p-o*a*u+i*a*p+o*c*f-i*h*f)+m*(-r*c*f-n*l*u+n*c*d+r*a*u-i*a*d+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],M=u*g*h-v*d*h+v*l*p-c*g*p-u*l*m+c*d*m,S=x*d*h-f*g*h-x*l*p+a*g*p+f*l*m-a*d*m,_=f*v*h-x*u*h+x*c*p-a*v*p-f*c*m+a*u*m,A=x*u*l-f*v*l-x*c*d+a*v*d+f*c*g-a*u*g,R=n*M+i*S+r*_+o*A;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=M*I,t[1]=(v*d*o-u*g*o-v*r*p+i*g*p+u*r*m-i*d*m)*I,t[2]=(c*g*o-v*l*o+v*r*h-i*g*h-c*r*m+i*l*m)*I,t[3]=(u*l*o-c*d*o-u*r*h+i*d*h+c*r*p-i*l*p)*I,t[4]=S*I,t[5]=(f*g*o-x*d*o+x*r*p-n*g*p-f*r*m+n*d*m)*I,t[6]=(x*l*o-a*g*o-x*r*h+n*g*h+a*r*m-n*l*m)*I,t[7]=(a*d*o-f*l*o+f*r*h-n*d*h-a*r*p+n*l*p)*I,t[8]=_*I,t[9]=(x*u*o-f*v*o-x*i*p+n*v*p+f*i*m-n*u*m)*I,t[10]=(a*v*o-x*c*o+x*i*h-n*v*h-a*i*m+n*c*m)*I,t[11]=(f*c*o-a*u*o-f*i*h+n*u*h+a*i*p-n*c*p)*I,t[12]=A*I,t[13]=(f*v*r-x*u*r+x*i*d-n*v*d-f*i*g+n*u*g)*I,t[14]=(x*c*r-a*v*r-x*i*l+n*v*l+a*i*g-n*c*g)*I,t[15]=(a*u*r-f*c*r+f*i*l-n*u*l-a*i*d+n*c*d)*I,this}scale(t){let n=this.elements,i=t.x,r=t.y,o=t.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),o=1-i,a=t.x,c=t.y,l=t.z,h=o*a,f=o*c;return this.set(h*a+i,h*c-r*l,h*l+r*c,0,h*c+r*l,f*c+i,f*l-r*a,0,h*l-r*c,f*l+r*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,o,a){return this.set(1,i,o,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,o=n._x,a=n._y,c=n._z,l=n._w,h=o+o,f=a+a,u=c+c,d=o*h,p=o*f,x=o*u,v=a*f,g=a*u,m=c*u,M=l*h,S=l*f,_=l*u,A=i.x,R=i.y,I=i.z;return r[0]=(1-(v+m))*A,r[1]=(p+_)*A,r[2]=(x-S)*A,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(d+m))*R,r[6]=(g+M)*R,r[7]=0,r[8]=(x+S)*I,r[9]=(g-M)*I,r[10]=(1-(d+v))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,o=mr.set(r[0],r[1],r[2]).length(),a=mr.set(r[4],r[5],r[6]).length(),c=mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],vi.copy(this);let h=1/o,f=1/a,u=1/c;return vi.elements[0]*=h,vi.elements[1]*=h,vi.elements[2]*=h,vi.elements[4]*=f,vi.elements[5]*=f,vi.elements[6]*=f,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,n.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,r,o,a,c=_i,l=!1){let h=this.elements,f=2*o/(n-t),u=2*o/(i-r),d=(n+t)/(n-t),p=(i+r)/(i-r),x,v;if(l)x=o/(a-o),v=a*o/(a-o);else if(c===_i)x=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(c===yo)x=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,r,o,a,c=_i,l=!1){let h=this.elements,f=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),p=-(i+r)/(i-r),x,v;if(l)x=1/(a-o),v=a/(a-o);else if(c===_i)x=-2/(a-o),v=-(a+o)/(a-o);else if(c===yo)x=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},mr=new X,vi=new it,R0=new X(0,0,0),P0=new X(1,1,1),vs=new X,xa=new X,Gn=new X,ku=new it,Vu=new Ht,wn=class s{constructor(t=0,n=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,o=r[0],a=r[4],c=r[8],l=r[1],h=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ku,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Hu=new X,gr=new Ht,qi=new it,va=new X,ro=new X,D0=new X,L0=new Ht,Wu=new X(1,0,0),Xu=new X(0,1,0),qu=new X(0,0,1),Yu={type:"added"},U0={type:"removed"},xr={type:"childadded",child:null},Ql={type:"childremoved",child:null},Tt=class s extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new X,n=new wn,i=new Ht,r=new X(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new lt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,n){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?va.copy(t):va.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ro,va,this.up):qi.lookAt(va,ro,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(qi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(U0),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(o(t.materials,this.material[l]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(o(t.animations,l))}}if(n){let c=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(c){let l=[];for(let h in c){let f=c[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new X(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new X,Yi=new X,eh=new X,Zi=new X,vr=new X,yr=new X,Zu=new X,th=new X,nh=new X,ih=new X,sh=new Ct,rh=new Ct,oh=new Ct,$i=class s{constructor(t=new X,n=new X,i=new X){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),yi.subVectors(t,n),r.cross(yi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,n,i,r,o){yi.subVectors(r,n),Yi.subVectors(i,n),eh.subVectors(t,n);let a=yi.dot(yi),c=yi.dot(Yi),l=yi.dot(eh),h=Yi.dot(Yi),f=Yi.dot(eh),u=a*h-c*c;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*l-c*f)*d,x=(a*f-c*l)*d;return o.set(1-p-x,x,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,n,i,r,o,a,c,l){return this.getBarycoord(t,n,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(c,Zi.z),l)}static getInterpolatedAttribute(t,n,i,r,o,a){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(sh,o.x),a.addScaledVector(rh,o.y),a.addScaledVector(oh,o.z),a}static isFrontFacing(t,n,i,r){return yi.subVectors(i,n),Yi.subVectors(t,n),yi.cross(Yi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),yi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return s.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,o){return s.getInterpolation(t,this.a,this.b,this.c,n,i,r,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,o=this.c,a,c;vr.subVectors(r,i),yr.subVectors(o,i),th.subVectors(t,i);let l=vr.dot(th),h=yr.dot(th);if(l<=0&&h<=0)return n.copy(i);nh.subVectors(t,r);let f=vr.dot(nh),u=yr.dot(nh);if(f>=0&&u<=f)return n.copy(r);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(vr,a);ih.subVectors(t,o);let p=vr.dot(ih),x=yr.dot(ih);if(x>=0&&p<=x)return n.copy(o);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return c=h/(h-x),n.copy(i).addScaledVector(yr,c);let g=f*x-p*u;if(g<=0&&u-f>=0&&p-x>=0)return Zu.subVectors(o,r),c=(u-f)/(u-f+(p-x)),n.copy(r).addScaledVector(Zu,c);let m=1/(g+v+d);return a=v*m,c=d*m,n.copy(i).addScaledVector(vr,a).addScaledVector(yr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ah(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}var ze=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=xt.workingColorSpace){return this.r=t,this.g=n,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=xt.workingColorSpace){if(t=w0(t,1),n=ht(n,0,1),i=ht(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=ah(a,o,t+1/3),this.g=ah(a,o,t),this.b=ah(a,o,t-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(t,n=ln){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ln){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return xt.workingToColorSpace(gn.copy(this),t),Math.round(ht(gn.r*255,0,255))*65536+Math.round(ht(gn.g*255,0,255))*256+Math.round(ht(gn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=xt.workingColorSpace){xt.workingToColorSpace(gn.copy(this),n);let i=gn.r,r=gn.g,o=gn.b,a=Math.max(i,r,o),c=Math.min(i,r,o),l,h,f=(c+a)/2;if(c===a)l=0,h=0;else{let u=a-c;switch(h=f<=.5?u/(a+c):u/(2-a-c),a){case i:l=(r-o)/u+(r<o?6:0);break;case r:l=(o-i)/u+2;break;case o:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,n=xt.workingColorSpace){return xt.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=ln){xt.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,r=gn.b;return t!==ln?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+n,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ys),t.getHSL(ya);let i=Hl(ys.h,ya.h,n),r=Hl(ys.s,ya.s,n),o=Hl(ys.l,ya.l,n);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ze;ze.NAMES=sd;var N0=0,Si=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ws,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Wa,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}if(n){let o=r(t.textures),a=r(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},si=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Yt=new X,_a=new Ee,B0=0,wt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Ya,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_a.fromBufferAttribute(this,n),_a.applyMatrix3(t),this.setXY(n,_a.x,_a.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ii(n,this.array)),n}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ii(n,this.array)),n}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ii(n,this.array)),n}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ii(n,this.array)),n}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ya&&(t.usage=this.usage),t}};var So=class extends wt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var bo=class extends wt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ve=class extends wt{constructor(t,n,i){super(new Float32Array(t),n,i)}},F0=0,ti=new it,ch=new Tt,_r=new X,kn=new ii,oo=new ii,nn=new X,ot=class s extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?bo:So)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new lt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,n,i){return ti.makeTranslation(t,n,i),this.applyMatrix4(ti),this}scale(t,n,i){return ti.makeScale(t,n,i),this.applyMatrix4(ti),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let o=t[r];n.setXYZ(r,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let o=n[i];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];oo.setFromBufferAttribute(c),this.morphTargetsRelative?(nn.addVectors(kn.min,oo.min),kn.expandByPoint(nn),nn.addVectors(kn.max,oo.max),kn.expandByPoint(nn)):(kn.expandByPoint(oo.min),kn.expandByPoint(oo.max))}kn.getCenter(i);let r=0;for(let o=0,a=t.count;o<a;o++)nn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(nn));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],l=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)nn.fromBufferAttribute(c,h),l&&(_r.fromBufferAttribute(t,h),nn.add(_r)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let w=0;w<i.count;w++)c[w]=new X,l[w]=new X;let h=new X,f=new X,u=new X,d=new Ee,p=new Ee,x=new Ee,v=new X,g=new X;function m(w,b,y){h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(o,w),p.fromBufferAttribute(o,b),x.fromBufferAttribute(o,y),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(E),c[w].add(v),c[b].add(v),c[y].add(v),l[w].add(g),l[b].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,b=M.length;w<b;++w){let y=M[w],E=y.start,F=y.count;for(let G=E,H=E+F;G<H;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new X,_=new X,A=new X,R=new X;function I(w){A.fromBufferAttribute(r,w),R.copy(A);let b=c[w];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(R,b);let E=_.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,E)}for(let w=0,b=M.length;w<b;++w){let y=M[w],E=y.start,F=y.count;for(let G=E,H=E+F;G<H;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,f=new X,u=new X;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),c.add(f),l.add(f),h.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)nn.fromBufferAttribute(t,n),nn.normalize(),t.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function t(c,l){let h=c.array,f=c.itemSize,u=c.normalized,d=new h.constructor(l.length*f),p=0,x=0;for(let v=0,g=l.length;v<g;v++){c.isInterleavedBufferAttribute?p=l[v]*c.data.stride+c.offset:p=l[v]*f;for(let m=0;m<f;m++)d[x++]=h[p++]}return new wt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new s,i=this.index.array,r=this.attributes;for(let c in r){let l=r[c],h=t(l,i);n.setAttribute(c,h)}let o=this.morphAttributes;for(let c in o){let l=[],h=o[c];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,i);l.push(p)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let r={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(r[l]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(n))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(n));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new it,ks=new Ur,Ma=new Li,Ju=new X,Sa=new X,ba=new X,wa=new X,lh=new X,Ta=new X,Ku=new X,Ea=new X,Le=class extends Tt{constructor(t=new ot,n=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Ta.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let f=c[l],u=o[l];f!==0&&(lh.fromBufferAttribute(u,t),a?Ta.addScaledVector(lh,f):Ta.addScaledVector(lh.sub(n),f))}n.add(Ta)}return n}raycast(t,n){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(o),ks.copy(t.ray).recast(t.near),!(Ma.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ma,Ju)===null||ks.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(o).invert(),ks.copy(t.ray).applyMatrix4($u),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ks)))}_computeIntersections(t,n,i){let r,o=this.geometry,a=this.material,c=o.index,l=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let R=c.getX(_),I=c.getX(_+1),w=c.getX(_+2);r=Aa(this,m,t,i,h,f,u,R,I,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=c.getX(g),S=c.getX(g+1),_=c.getX(g+2);r=Aa(this,a,t,i,h,f,u,M,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let R=_,I=_+1,w=_+2;r=Aa(this,m,t,i,h,f,u,R,I,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=g,S=g+1,_=g+2;r=Aa(this,a,t,i,h,f,u,M,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function O0(s,t,n,i,r,o,a,c){let l;if(t.side===jt?l=i.intersectTriangle(a,o,r,!0,c):l=i.intersectTriangle(r,o,a,t.side===ji,c),l===null)return null;Ea.copy(c),Ea.applyMatrix4(s.matrixWorld);let h=n.ray.origin.distanceTo(Ea);return h<n.near||h>n.far?null:{distance:h,point:Ea.clone(),object:s}}function Aa(s,t,n,i,r,o,a,c,l,h){s.getVertexPosition(c,Sa),s.getVertexPosition(l,ba),s.getVertexPosition(h,wa);let f=O0(s,t,n,i,Sa,ba,wa,Ku);if(f){let u=new X;$i.getBarycoord(Ku,Sa,ba,wa,u),r&&(f.uv=$i.getInterpolatedAttribute(r,c,l,h,u,new Ee)),o&&(f.uv1=$i.getInterpolatedAttribute(o,c,l,h,u,new Ee)),a&&(f.normal=$i.getInterpolatedAttribute(a,c,l,h,u,new X),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:c,b:l,c:h,normal:new X,materialIndex:0};$i.getNormal(Sa,ba,wa,d.normal),f.face=d,f.barycoord=u}return f}var we=class s extends ot{constructor(t=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let c=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let l=[],h=[],f=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,r,a,2),x("x","z","y",1,-1,t,i,-n,r,a,3),x("x","y","z",1,-1,t,n,i,r,o,4),x("x","y","z",-1,-1,t,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(u,2));function x(v,g,m,M,S,_,A,R,I,w,b){let y=_/I,E=A/w,F=_/2,G=A/2,H=R/2,V=I+1,K=w+1,pe=0,oe=0,Te=new X;for(let J=0;J<K;J++){let Z=J*E-G;for(let $=0;$<V;$++){let fe=$*y-F;Te[v]=fe*M,Te[g]=Z*S,Te[m]=H,h.push(Te.x,Te.y,Te.z),Te[v]=0,Te[g]=0,Te[m]=R>0?1:-1,f.push(Te.x,Te.y,Te.z),u.push($/I),u.push(1-J/w),pe+=1}}for(let J=0;J<w;J++)for(let Z=0;Z<I;Z++){let $=d+Z+V*J,fe=d+Z+V*(J+1),Ae=d+(Z+1)+V*(J+1),U=d+(Z+1)+V*J;l.push($,fe,U),l.push(fe,Ae,U),oe+=6}c.addGroup(p,oe,b),p+=oe,d+=pe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(s){let t={};for(let n in s){t[n]={};for(let i in s[n]){let r=s[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function yn(s){let t={};for(let n=0;n<s.length;n++){let i=js(s[n]);for(let r in i)t[r]=i[r]}return t}function z0(s){let t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function qh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xt.workingColorSpace}var rd={clone:js,merge:yn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},wo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new X,ju=new Ee,Qu=new Ee,xn=class extends wo{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,n){return this.getViewBounds(t,ju,Qu),n.subVectors(Qu,ju)}setViewOffset(t,n,i,r,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/l,n-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Mr=-90,Sr=1,ja=class extends Tt{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xn(Mr,Sr,t,n);r.layers=this.layers,this.add(r);let o=new xn(Mr,Sr,t,n);o.layers=this.layers,this.add(o);let a=new xn(Mr,Sr,t,n);a.layers=this.layers,this.add(a);let c=new xn(Mr,Sr,t,n);c.layers=this.layers,this.add(c);let l=new xn(Mr,Sr,t,n);l.layers=this.layers,this.add(l);let h=new xn(Mr,Sr,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,c,l]=n;for(let h of n)this.remove(h);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,l,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,o),t.setRenderTarget(i,1,r),t.render(n,a),t.setRenderTarget(i,2,r),t.render(n,c),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(n,f),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},To=class extends hn{constructor(t=[],n=Js,i,r,o,a,c,l,h,f){super(t,n,i,r,o,a,c,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends ni{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new To(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new we(5,5,5),o=new Dt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:is});o.uniforms.tEquirect.value=n;let a=new Le(r,o),c=n.minFilter;return n.minFilter===Ps&&(n.minFilter=Mi),new ja(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(o)}},at=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,o=null,a=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var bi=class s{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=n,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wt=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Eo=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new X,Br=class s{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyMatrix4(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyNormalMatrix(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.transformDirection(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Ii(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Ii(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Ii(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Ii(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return new wt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jt=class extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,ao=new X,wr=new X,Tr=new X,Er=new Ee,co=new Ee,od=new it,Ca=new X,lo=new X,Ra=new X,ef=new Ee,hh=new Ee,tf=new Ee,Zt=class extends Tt{constructor(t=new Jt){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new ot;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(n,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Br(i,3,0,!1)),br.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=br,this.material=t,this.center=new Ee(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Tr.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let a=this.center;Pa(Ca.set(-.5,-.5,0),Tr,a,wr,r,o),Pa(lo.set(.5,-.5,0),Tr,a,wr,r,o),Pa(Ra.set(.5,.5,0),Tr,a,wr,r,o),ef.set(0,0),hh.set(1,0),tf.set(1,1);let c=t.ray.intersectTriangle(Ca,lo,Ra,!1,ao);if(c===null&&(Pa(lo.set(-.5,.5,0),Tr,a,wr,r,o),hh.set(0,1),c=t.ray.intersectTriangle(Ca,Ra,lo,!1,ao),c===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||n.push({distance:l,point:ao.clone(),uv:$i.getInterpolation(ao,Ca,lo,Ra,ef,hh,tf,new Ee),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pa(s,t,n,i,r,o){Er.subVectors(s,n).addScalar(.5).multiply(i),r!==void 0?(co.x=o*Er.x-r*Er.y,co.y=r*Er.x+o*Er.y):co.copy(Er),s.copy(t),s.x+=co.x,s.y+=co.y,s.applyMatrix4(od)}var ec=class extends hn{constructor(t=null,n=1,i=1,r,o,a,c,l,h=vn,f=vn,u,d){super(null,a,c,l,h,f,r,o,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends wt{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new it,nf=new it,Ia=[],sf=new ii,H0=new it,ho=new Le,uo=new Li,sn=class extends Le{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,H0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ar),sf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ar),uo.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(uo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=r[a+c]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ar),nf.multiplyMatrices(i,Ar),ho.matrixWorld=nf,ho.raycast(t,Ia);for(let a=0,c=Ia.length;a<c;a++){let l=Ia[a];l.instanceId=o,l.object=this,n.push(l)}Ia.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,Fc,Ti));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let c=this.geometry.morphTargetsRelative?1:1-a,l=r*t;o[l]=c,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uh=new X,W0=new X,X0=new lt,Pi=class{constructor(t=new X(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=uh.subVectors(i,n).cross(W0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(uh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||X0.getNormalMatrix(t),r=this.coplanarPoint(uh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Li,q0=new Ee(.5,.5),Da=new X,Ts=class{constructor(t=new Pi,n=new Pi,i=new Pi,r=new Pi,o=new Pi,a=new Pi){this.planes=[t,n,i,r,o,a]}set(t,n,i,r,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(r),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=_i,i=!1){let r=this.planes,o=t.elements,a=o[0],c=o[1],l=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],x=o[8],v=o[9],g=o[10],m=o[11],M=o[12],S=o[13],_=o[14],A=o[15];if(r[0].setComponents(h-a,p-f,m-x,A-M).normalize(),r[1].setComponents(h+a,p+f,m+x,A+M).normalize(),r[2].setComponents(h+c,p+u,m+v,A+S).normalize(),r[3].setComponents(h-c,p-u,m-v,A-S).normalize(),i)r[4].setComponents(l,d,g,_).normalize(),r[5].setComponents(h-l,p-d,m-g,A-_).normalize();else if(r[4].setComponents(h-l,p-d,m-g,A-_).normalize(),n===_i)r[5].setComponents(h+l,p+d,m+g,A+_).normalize();else if(n===yo)r[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let n=q0.distanceTo(t.center);return Vs.radius=.7071067811865476+n,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Da.x=r.normal.x>0?t.max.x:t.min.x,Da.y=r.normal.y>0?t.max.y:t.min.y,Da.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new X,nc=new X,rf=new it,fo=new Ur,La=new Li,fh=new X,of=new X,ic=class extends Tt{constructor(t=new ot,n=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)tc.fromBufferAttribute(n,r-1),nc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=tc.distanceTo(nc);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),La.radius+=o,t.ray.intersectsSphere(La)===!1)return;rf.copy(r).invert(),fo.copy(t.ray).applyMatrix4(rf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=f.getX(v),M=f.getX(v+1),S=Ua(this,t,fo,l,m,M,v);S&&n.push(S)}if(this.isLineLoop){let v=f.getX(x-1),g=f.getX(p),m=Ua(this,t,fo,l,v,g,x-1);m&&n.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=Ua(this,t,fo,l,v,v+1,v);m&&n.push(m)}if(this.isLineLoop){let v=Ua(this,t,fo,l,x-1,p,x-1);v&&n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Ua(s,t,n,i,r,o,a){let c=s.geometry.attributes.position;if(tc.fromBufferAttribute(c,r),nc.fromBufferAttribute(c,o),n.distanceSqToSegment(tc,nc,fh,of)>i)return;fh.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(fh);if(!(h<t.near||h>t.far))return{distance:h,point:of.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var af=new X,cf=new X,Ao=class extends ic{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)af.fromBufferAttribute(n,r),cf.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+af.distanceTo(cf);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new it,Mh=new Ur,Na=new Li,Ba=new X,Es=class extends Tt{constructor(t=new ot,n=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Na.radius+=o,t.ray.intersectsSphere(Na)===!1)return;lf.copy(r).invert(),Mh.copy(t.ray).applyMatrix4(lf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,v=p;x<v;x++){let g=h.getX(x);Ba.fromBufferAttribute(u,g),hf(Ba,g,l,r,t,n,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,v=p;x<v;x++)Ba.fromBufferAttribute(u,x),hf(Ba,x,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function hf(s,t,n,i,r,o,a){let c=Mh.distanceSqToPoint(s);if(c<n){let l=new X;Mh.closestPointToPoint(s,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;o.push({distance:h,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Co=class extends hn{constructor(t,n){super({width:t,height:n}),this.isFramebufferTexture=!0,this.magFilter=vn,this.minFilter=vn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ro=class extends hn{constructor(t,n,i,r,o,a,c,l,h){super(t,n,i,r,o,a,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends hn{constructor(t,n,i=Is,r,o,a,c=vn,l=vn,h,f=Pr,u=1){if(f!==Pr&&f!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,o,a,c,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Io=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class s extends ot{constructor(t=1,n=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:r,heightSegments:o},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let a=[],c=[],l=[],h=[],f=n/2,u=Math.PI/2*t,d=n,p=2*u+d,x=i*2+o,v=r+1,g=new X,m=new X;for(let M=0;M<=x;M++){let S=0,_=0,A=0,R=0;if(M<=i){let b=M/i,y=b*Math.PI/2;_=-f-t*Math.cos(y),A=t*Math.sin(y),R=-t*Math.cos(y),S=b*u}else if(M<=i+o){let b=(M-i)/o;_=-f+b*n,A=t,R=0,S=u+b*d}else{let b=(M-i-o)/i,y=b*Math.PI/2;_=f+t*Math.sin(y),A=t*Math.cos(y),R=t*Math.sin(y),S=u+d+b*u}let I=Math.max(0,Math.min(1,S/p)),w=0;M===0?w=.5/r:M===x&&(w=-.5/r);for(let b=0;b<=r;b++){let y=b/r,E=y*Math.PI*2,F=Math.sin(E),G=Math.cos(E);m.x=-A*G,m.y=_,m.z=A*F,c.push(m.x,m.y,m.z),g.set(-A*G,R,A*F),g.normalize(),l.push(g.x,g.y,g.z),h.push(y+w,I)}if(M>0){let b=(M-1)*v;for(let y=0;y<r;y++){let E=b+y,F=b+y+1,G=M*v+y,H=M*v+y+1;a.push(E,F,G),a.push(F,H,G)}}}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ui=class s extends ot{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let o=[],a=[],c=[],l=[],h=new X,f=new Ee;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let p=i+u/n*r;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=n;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Be=class s extends ot{constructor(t=1,n=1,i=1,r=32,o=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:l};let h=this;r=Math.floor(r),o=Math.floor(o);let f=[],u=[],d=[],p=[],x=0,v=[],g=i/2,m=0;M(),a===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function M(){let _=new X,A=new X,R=0,I=(n-t)/i;for(let w=0;w<=o;w++){let b=[],y=w/o,E=y*(n-t)+t;for(let F=0;F<=r;F++){let G=F/r,H=G*l+c,V=Math.sin(H),K=Math.cos(H);A.x=E*V,A.y=-y*i+g,A.z=E*K,u.push(A.x,A.y,A.z),_.set(V,I,K).normalize(),d.push(_.x,_.y,_.z),p.push(G,1-y),b.push(x++)}v.push(b)}for(let w=0;w<r;w++)for(let b=0;b<o;b++){let y=v[b][w],E=v[b+1][w],F=v[b+1][w+1],G=v[b][w+1];(t>0||b!==0)&&(f.push(y,E,G),R+=3),(n>0||b!==o-1)&&(f.push(E,F,G),R+=3)}h.addGroup(m,R,0),m+=R}function S(_){let A=x,R=new Ee,I=new X,w=0,b=_===!0?t:n,y=_===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),x++;let E=x;for(let F=0;F<=r;F++){let H=F/r*l+c,V=Math.cos(H),K=Math.sin(H);I.x=b*K,I.y=g*y,I.z=b*V,u.push(I.x,I.y,I.z),d.push(0,y,0),R.x=V*.5+.5,R.y=K*.5*y+.5,p.push(R.x,R.y),x++}for(let F=0;F<r;F++){let G=A+F,H=E+F;_===!0?f.push(H,H+1,G):f.push(H+1,H,G),w+=3}h.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xt=class s extends Be{constructor(t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,r,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sc=class s extends ot{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let o=[],a=[];c(r),h(i),f(),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(o.slice(),3)),this.setAttribute("uv",new Ve(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let S=new X,_=new X,A=new X;for(let R=0;R<n.length;R+=3)p(n[R+0],S),p(n[R+1],_),p(n[R+2],A),l(S,_,A,M)}function l(M,S,_,A){let R=A+1,I=[];for(let w=0;w<=R;w++){I[w]=[];let b=M.clone().lerp(_,w/R),y=S.clone().lerp(_,w/R),E=R-w;for(let F=0;F<=E;F++)F===0&&w===R?I[w][F]=b:I[w][F]=b.clone().lerp(y,F/E)}for(let w=0;w<R;w++)for(let b=0;b<2*(R-w)-1;b++){let y=Math.floor(b/2);b%2===0?(d(I[w][y+1]),d(I[w+1][y]),d(I[w][y])):(d(I[w][y+1]),d(I[w+1][y+1]),d(I[w+1][y]))}}function h(M){let S=new X;for(let _=0;_<o.length;_+=3)S.x=o[_+0],S.y=o[_+1],S.z=o[_+2],S.normalize().multiplyScalar(M),o[_+0]=S.x,o[_+1]=S.y,o[_+2]=S.z}function f(){let M=new X;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];let _=g(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;a.push(_,1-A)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],_=a[M+2],A=a[M+4],R=Math.max(S,_,A),I=Math.min(S,_,A);R>.9&&I<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function p(M,S){let _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function x(){let M=new X,S=new X,_=new X,A=new X,R=new Ee,I=new Ee,w=new Ee;for(let b=0,y=0;b<o.length;b+=9,y+=6){M.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),R.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),A.copy(M).add(S).add(_).divideScalar(3);let E=g(A);v(R,y+0,M,E),v(I,y+2,S,E),v(w,y+4,_,E)}}function v(M,S,_,A){A<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(r),n.push(o),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),r=0,o=i.length,a;n?a=n:a=t*i[o-1];let c=0,l=o-1,h;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),h=i[r]-a,h<0)c=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(o-1);let f=i[r],d=i[r+1]-f,p=(a-f)/d;return(r+p)/(o-1)}getTangent(t,n){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),c=this.getPoint(o),l=n||(a.isVector2?new Ee:new X);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new X,r=[],o=[],a=[],c=new X,l=new it;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new X)}o[0]=new X,a[0]=new X;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],c),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(c,x))}a[p].crossVectors(r[p],o[p])}if(n===!0){let p=Math.acos(ht(o[0].dot(o[t]),-1,1));p/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),a[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Or=class extends Tn{constructor(t=0,n=0,i=1,r=1,o=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,n=new Ee){let i=n,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Or{constructor(t,n,i,r,o,a){super(t,n,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let s=0,t=0,n=0,i=0;function r(o,a,c,l){s=o,t=c,n=-3*o+3*a-2*c-l,i=2*o-2*a+c+l}return{initCatmullRom:function(o,a,c,l,h){r(a,c,h*(c-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,c,l,h,f,u){let d=(a-o)/h-(c-o)/(h+f)+(c-a)/f,p=(c-a)/f-(l-a)/(f+u)+(l-c)/u;d*=f,p*=f,r(a,c,d,p)},calc:function(o){let a=o*o,c=a*o;return s+t*o+n*a+i*c}}}var Fa=new X,dh=new Yh,ph=new Yh,mh=new Yh,Pn=class extends Tn{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new X){let i=n,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let h,f;this.closed||c>0?h=r[(c-1)%o]:(Fa.subVectors(r[0],r[1]).add(r[0]),h=Fa);let u=r[c%o],d=r[(c+1)%o];if(this.closed||c+2<o?f=r[(c+2)%o]:(Fa.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),dh.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,x,v,g),ph.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,x,v,g),mh.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,x,v,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),ph.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),mh.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return i.set(dh.calc(l),ph.calc(l),mh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uf(s,t,n,i,r){let o=(i-t)*.5,a=(r-n)*.5,c=s*s,l=s*c;return(2*n-2*i+o+a)*l+(-3*n+3*i-2*o-a)*c+o*s+n}function Y0(s,t){let n=1-s;return n*n*t}function Z0(s,t){return 2*(1-s)*s*t}function $0(s,t){return s*s*t}function mo(s,t,n,i){return Y0(s,t)+Z0(s,n)+$0(s,i)}function J0(s,t){let n=1-s;return n*n*n*t}function K0(s,t){let n=1-s;return 3*n*n*s*t}function j0(s,t){return 3*(1-s)*s*s*t}function Q0(s,t){return s*s*s*t}function go(s,t,n,i,r){return J0(s,t)+K0(s,n)+j0(s,i)+Q0(s,r)}var Do=class extends Tn{constructor(t=new Ee,n=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new Ee){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(go(t,r.x,o.x,a.x,c.x),go(t,r.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends Tn{constructor(t=new X,n=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new X){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(go(t,r.x,o.x,a.x,c.x),go(t,r.y,o.y,a.y,c.y),go(t,r.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Tn{constructor(t=new Ee,n=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Ee){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Ee){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Tn{constructor(t=new X,n=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new X){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new X){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Tn{constructor(t=new Ee,n=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Ee){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(mo(t,r.x,o.x,a.x),mo(t,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Tn{constructor(t=new X,n=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new X){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(mo(t,r.x,o.x,a.x),mo(t,r.y,o.y,a.y),mo(t,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Ee){let i=n,r=this.points,o=(r.length-1)*t,a=Math.floor(o),c=o-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(uf(c,l.x,h.x,f.x,u.x),uf(c,l.y,h.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new Ee().fromArray(r))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Pn,CubicBezierCurve:Do,CubicBezierCurve3:oc,EllipseCurve:Or,LineCurve:Lo,LineCurve3:ac,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:No,SplineCurve:ts}),lc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let a=r[o]-i,c=this.curves[o],l=c.getLength(),h=l===0?0:1-a/l;return c.getPointAt(h,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(new cc[r.type]().fromJSON(r))}return this}},ns=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new Ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Lo(this.currentPoint.clone(),new Ee(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){let o=new Uo(this.currentPoint.clone(),new Ee(t,n),new Ee(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,o,a){let c=new Do(this.currentPoint.clone(),new Ee(t,n),new Ee(i,r),new Ee(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new ts(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,n+l,i,r,o,a),this}absarc(t,n,i,r,o,a){return this.absellipse(t,n,i,i,r,o,a),this}ellipse(t,n,i,r,o,a,c,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,n+f,i,r,o,a,c,l),this}absellipse(t,n,i,r,o,a,c,l){let h=new Or(t,n,i,r,o,a,c,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gt=class extends ns{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(new ns().fromJSON(r))}return this}};function ep(s,t,n=2){let i=t&&t.length,r=i?t[0]*n:s.length,o=ad(s,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,h;if(i&&(o=rp(s,t,o,n)),s.length>80*n){c=1/0,l=1/0;let f=-1/0,u=-1/0;for(let d=n;d<r;d+=n){let p=s[d],x=s[d+1];p<c&&(c=p),x<l&&(l=x),p>f&&(f=p),x>u&&(u=x)}h=Math.max(f-c,u-l),h=h!==0?32767/h:0}return Bo(o,a,n,c,l,h,0),a}function ad(s,t,n,i,r){let o;if(r===gp(s,t,n,i)>0)for(let a=t;a<n;a+=i)o=ff(a/i|0,s[a],s[a+1],o);else for(let a=n-i;a>=t;a-=i)o=ff(a/i|0,s[a],s[a+1],o);return o&&zr(o,o.next)&&(Oo(o),o=o.next),o}function Ys(s,t){if(!s)return s;t||(t=s);let n=s,i;do if(i=!1,!n.steiner&&(zr(n,n.next)||zt(n.prev,n,n.next)===0)){if(Oo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Bo(s,t,n,i,r,o,a){if(!s)return;!a&&o&&hp(s,i,r,o);let c=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(o?np(s,i,r,o):tp(s)){t.push(l.i,s.i,h.i),Oo(s),s=h.next,c=h.next;continue}if(s=h,s===c){a?a===1?(s=ip(Ys(s),t),Bo(s,t,n,i,r,o,2)):a===2&&sp(s,t,n,i,r,o):Bo(Ys(s),t,n,i,r,o,1);break}}}function tp(s){let t=s.prev,n=s,i=s.next;if(zt(t,n,i)>=0)return!1;let r=t.x,o=n.x,a=i.x,c=t.y,l=n.y,h=i.y,f=Math.min(r,o,a),u=Math.min(c,l,h),d=Math.max(r,o,a),p=Math.max(c,l,h),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=d&&x.y>=u&&x.y<=p&&po(r,c,o,l,a,h,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function np(s,t,n,i){let r=s.prev,o=s,a=s.next;if(zt(r,o,a)>=0)return!1;let c=r.x,l=o.x,h=a.x,f=r.y,u=o.y,d=a.y,p=Math.min(c,l,h),x=Math.min(f,u,d),v=Math.max(c,l,h),g=Math.max(f,u,d),m=Sh(p,x,t,n,i),M=Sh(v,g,t,n,i),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=m&&_&&_.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&po(c,f,l,u,h,d,S.x,S.y)&&zt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&po(c,f,l,u,h,d,_.x,_.y)&&zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&po(c,f,l,u,h,d,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&po(c,f,l,u,h,d,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ip(s,t){let n=s;do{let i=n.prev,r=n.next.next;!zr(i,r)&&ld(i,n,n.next,r)&&Fo(i,r)&&Fo(r,i)&&(t.push(i.i,n.i,r.i),Oo(n),Oo(n.next),n=s=r),n=n.next}while(n!==s);return Ys(n)}function sp(s,t,n,i,r,o){let a=s;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&dp(a,c)){let l=hd(a,c);a=Ys(a,a.next),l=Ys(l,l.next),Bo(a,t,n,i,r,o,0),Bo(l,t,n,i,r,o,0);return}c=c.next}a=a.next}while(a!==s)}function rp(s,t,n,i){let r=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,l=o<a-1?t[o+1]*i:s.length,h=ad(s,c,l,i,!1);h===h.next&&(h.steiner=!0),r.push(fp(h))}r.sort(op);for(let o=0;o<r.length;o++)n=ap(r[o],n);return n}function op(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function ap(s,t){let n=cp(s,t);if(!n)return t;let i=hd(n,s);return Ys(i,i.next),Ys(n,n.next)}function cp(s,t){let n=t,i=s.x,r=s.y,o=-1/0,a;if(zr(s,n))return n;do{if(zr(s,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>o&&(o=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,l=a.x,h=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&cd(r<h?i:o,r,l,h,r<h?o:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);Fo(n,s)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&lp(a,n)))&&(a=n,f=u)}n=n.next}while(n!==c);return a}function lp(s,t){return zt(s.prev,s,t.prev)<0&&zt(t.next,s,s.next)<0}function hp(s,t,n,i){let r=s;do r.z===0&&(r.z=Sh(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,up(r)}function up(s){let t,n=1;do{let i=s,r;s=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let h=0;h<n&&(c++,a=a.nextZ,!!a);h++);let l=n;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,c--):(r=a,a=a.nextZ,l--),o?o.nextZ=r:s=r,r.prevZ=o,o=r;i=a}o.nextZ=null,n*=2}while(t>1);return s}function Sh(s,t,n,i,r){return s=(s-n)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function fp(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function cd(s,t,n,i,r,o,a,c){return(r-a)*(t-c)>=(s-a)*(o-c)&&(s-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(o-c)>=(r-a)*(i-c)}function po(s,t,n,i,r,o,a,c){return!(s===a&&t===c)&&cd(s,t,n,i,r,o,a,c)}function dp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!pp(s,t)&&(Fo(s,t)&&Fo(t,s)&&mp(s,t)&&(zt(s.prev,s,t.prev)||zt(s,t.prev,t))||zr(s,t)&&zt(s.prev,s,s.next)>0&&zt(t.prev,t,t.next)>0)}function zt(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function zr(s,t){return s.x===t.x&&s.y===t.y}function ld(s,t,n,i){let r=za(zt(s,t,n)),o=za(zt(s,t,i)),a=za(zt(n,i,s)),c=za(zt(n,i,t));return!!(r!==o&&a!==c||r===0&&Oa(s,n,t)||o===0&&Oa(s,i,t)||a===0&&Oa(n,s,i)||c===0&&Oa(n,t,i))}function Oa(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function za(s){return s>0?1:s<0?-1:0}function pp(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&ld(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function Fo(s,t){return zt(s.prev,s,s.next)<0?zt(s,t,s.next)>=0&&zt(s,s.prev,t)>=0:zt(s,t,s.prev)<0||zt(s,s.next,t)<0}function mp(s,t){let n=s,i=!1,r=(s.x+t.x)/2,o=(s.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&r<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==s);return i}function hd(s,t){let n=bh(s.i,s.x,s.y),i=bh(t.i,t.x,t.y),r=s.next,o=t.prev;return s.next=t,t.prev=s,n.next=r,r.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function ff(s,t,n,i){let r=bh(s,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Oo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bh(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(s,t,n,i){let r=0;for(let o=t,a=n-i;o<n;o+=i)r+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return r}var wh=class{static triangulate(t,n,i=2){return ep(t,n,i)}},Di=class s{static area(t){let n=t.length,i=0;for(let r=n-1,o=0;o<n;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,n){let i=[],r=[],o=[];df(t),pf(i,t);let a=t.length;n.forEach(df);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,pf(i,n[l]);let c=wh.triangulate(i,r);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}};function df(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pf(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}var rn=class s extends ot{constructor(t=new Gt([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let c=0,l=t.length;c<l;c++){let h=t[c];a(h)}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2)),this.computeVertexNormals();function a(c){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:p-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:xp,S,_=!1,A,R,I,w;m&&(S=m.getSpacedPoints(f),_=!0,d=!1,A=m.computeFrenetFrames(f,!1),R=new X,I=new X,w=new X),d||(g=0,p=0,x=0,v=0);let b=c.extractPoints(h),y=b.shape,E=b.holes;if(!Di.isClockWise(y)){y=y.reverse();for(let Q=0,le=E.length;Q<le;Q++){let q=E[Q];Di.isClockWise(q)&&(E[Q]=q.reverse())}}function G(Q){let q=10000000000000001e-36,j=Q[0];for(let Me=1;Me<=Q.length;Me++){let _e=Me%Q.length,Ie=Q[_e],We=Ie.x-j.x,$e=Ie.y-j.y,N=We*We+$e*$e,T=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(j.x),Math.abs(j.y)),te=q*T*T;if(N<=te){Q.splice(_e,1),Me--;continue}j=Ie}}G(y),E.forEach(G);let H=E.length,V=y;for(let Q=0;Q<H;Q++){let le=E[Q];y=y.concat(le)}function K(Q,le,q){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(le,q)}let pe=y.length;function oe(Q,le,q){let j,Me,_e,Ie=Q.x-le.x,We=Q.y-le.y,$e=q.x-Q.x,N=q.y-Q.y,T=Ie*Ie+We*We,te=Ie*N-We*$e;if(Math.abs(te)>Number.EPSILON){let de=Math.sqrt(T),Re=Math.sqrt($e*$e+N*N),C=le.x-We/de,z=le.y+Ie/de,Y=q.x-N/Re,se=q.y+$e/Re,xe=((Y-C)*N-(se-z)*$e)/(Ie*N-We*$e);j=C+Ie*xe-Q.x,Me=z+We*xe-Q.y;let O=j*j+Me*Me;if(O<=2)return new Ee(j,Me);_e=Math.sqrt(O/2)}else{let de=!1;Ie>Number.EPSILON?$e>Number.EPSILON&&(de=!0):Ie<-Number.EPSILON?$e<-Number.EPSILON&&(de=!0):Math.sign(We)===Math.sign(N)&&(de=!0),de?(j=-We,Me=Ie,_e=Math.sqrt(T)):(j=Ie,Me=We,_e=Math.sqrt(T/2))}return new Ee(j/_e,Me/_e)}let Te=[];for(let Q=0,le=V.length,q=le-1,j=Q+1;Q<le;Q++,q++,j++)q===le&&(q=0),j===le&&(j=0),Te[Q]=oe(V[Q],V[q],V[j]);let J=[],Z,$=Te.concat();for(let Q=0,le=H;Q<le;Q++){let q=E[Q];Z=[];for(let j=0,Me=q.length,_e=Me-1,Ie=j+1;j<Me;j++,_e++,Ie++)_e===Me&&(_e=0),Ie===Me&&(Ie=0),Z[j]=oe(q[j],q[_e],q[Ie]);J.push(Z),$=$.concat(Z)}let fe;if(g===0)fe=Di.triangulateShape(V,E);else{let Q=[],le=[];for(let q=0;q<g;q++){let j=q/g,Me=p*Math.cos(j*Math.PI/2),_e=x*Math.sin(j*Math.PI/2)+v;for(let Ie=0,We=V.length;Ie<We;Ie++){let $e=K(V[Ie],Te[Ie],_e);ye($e.x,$e.y,-Me),j===0&&Q.push($e)}for(let Ie=0,We=H;Ie<We;Ie++){let $e=E[Ie];Z=J[Ie];let N=[];for(let T=0,te=$e.length;T<te;T++){let de=K($e[T],Z[T],_e);ye(de.x,de.y,-Me),j===0&&N.push(de)}j===0&&le.push(N)}}fe=Di.triangulateShape(Q,le)}let Ae=fe.length,U=x+v;for(let Q=0;Q<pe;Q++){let le=d?K(y[Q],$[Q],U):y[Q];_?(I.copy(A.normals[0]).multiplyScalar(le.x),R.copy(A.binormals[0]).multiplyScalar(le.y),w.copy(S[0]).add(I).add(R),ye(w.x,w.y,w.z)):ye(le.x,le.y,0)}for(let Q=1;Q<=f;Q++)for(let le=0;le<pe;le++){let q=d?K(y[le],$[le],U):y[le];_?(I.copy(A.normals[Q]).multiplyScalar(q.x),R.copy(A.binormals[Q]).multiplyScalar(q.y),w.copy(S[Q]).add(I).add(R),ye(w.x,w.y,w.z)):ye(q.x,q.y,u/f*Q)}for(let Q=g-1;Q>=0;Q--){let le=Q/g,q=p*Math.cos(le*Math.PI/2),j=x*Math.sin(le*Math.PI/2)+v;for(let Me=0,_e=V.length;Me<_e;Me++){let Ie=K(V[Me],Te[Me],j);ye(Ie.x,Ie.y,u+q)}for(let Me=0,_e=E.length;Me<_e;Me++){let Ie=E[Me];Z=J[Me];for(let We=0,$e=Ie.length;We<$e;We++){let N=K(Ie[We],Z[We],j);_?ye(N.x,N.y+S[f-1].y,S[f-1].x+q):ye(N.x,N.y,u+q)}}}D(),k();function D(){let Q=r.length/3;if(d){let le=0,q=pe*le;for(let j=0;j<Ae;j++){let Me=fe[j];ue(Me[2]+q,Me[1]+q,Me[0]+q)}le=f+g*2,q=pe*le;for(let j=0;j<Ae;j++){let Me=fe[j];ue(Me[0]+q,Me[1]+q,Me[2]+q)}}else{for(let le=0;le<Ae;le++){let q=fe[le];ue(q[2],q[1],q[0])}for(let le=0;le<Ae;le++){let q=fe[le];ue(q[0]+pe*f,q[1]+pe*f,q[2]+pe*f)}}i.addGroup(Q,r.length/3-Q,0)}function k(){let Q=r.length/3,le=0;ee(V,le),le+=V.length;for(let q=0,j=E.length;q<j;q++){let Me=E[q];ee(Me,le),le+=Me.length}i.addGroup(Q,r.length/3-Q,1)}function ee(Q,le){let q=Q.length;for(;--q>=0;){let j=q,Me=q-1;Me<0&&(Me=Q.length-1);for(let _e=0,Ie=f+g*2;_e<Ie;_e++){let We=pe*_e,$e=pe*(_e+1),N=le+j+We,T=le+Me+We,te=le+Me+$e,de=le+j+$e;Se(N,T,te,de)}}}function ye(Q,le,q){l.push(Q),l.push(le),l.push(q)}function ue(Q,le,q){Ue(Q),Ue(le),Ue(q);let j=r.length/3,Me=M.generateTopUV(i,r,j-3,j-2,j-1);L(Me[0]),L(Me[1]),L(Me[2])}function Se(Q,le,q,j){Ue(Q),Ue(le),Ue(j),Ue(le),Ue(q),Ue(j);let Me=r.length/3,_e=M.generateSideWallUV(i,r,Me-6,Me-3,Me-2,Me-1);L(_e[0]),L(_e[1]),L(_e[3]),L(_e[1]),L(_e[2]),L(_e[3])}function Ue(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function L(Q){o.push(Q.x),o.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return vp(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new cc[r.type]().fromJSON(r)),new s(i,t.options)}},xp={generateTopUV:function(s,t,n,i,r){let o=t[n*3],a=t[n*3+1],c=t[i*3],l=t[i*3+1],h=t[r*3],f=t[r*3+1];return[new Ee(o,a),new Ee(c,l),new Ee(h,f)]},generateSideWallUV:function(s,t,n,i,r,o){let a=t[n*3],c=t[n*3+1],l=t[n*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],v=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(c-f)<Math.abs(a-h)?[new Ee(a,1-l),new Ee(h,1-u),new Ee(d,1-x),new Ee(v,1-m)]:[new Ee(c,1-l),new Ee(f,1-u),new Ee(p,1-x),new Ee(g,1-m)]}};function vp(s,t,n){if(n.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){let o=s[i];n.shapes.push(o.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var As=class s extends sc{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new s(t.radius,t.detail)}},un=class s extends ot{constructor(t=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ht(r,0,Math.PI*2);let o=[],a=[],c=[],l=[],h=[],f=1/n,u=new X,d=new Ee,p=new X,x=new X,v=new X,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let M=0;M<=n;M++){let S=i+M*f*r,_=Math.sin(S),A=Math.cos(S);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*A,a.push(u.x,u.y,u.z),d.x=M/n,d.y=R/(t.length-1),c.push(d.x,d.y);let I=l[3*R+0]*_,w=l[3*R+1],b=l[3*R+0]*A;h.push(I,w,b)}}for(let M=0;M<n;M++)for(let S=0;S<t.length-1;S++){let _=S+M*t.length,A=_,R=_+t.length,I=_+t.length+1,w=_+1;o.push(A,R,w),o.push(I,w,R)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2)),this.setAttribute("normal",new Ve(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var mt=class s extends ot{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let o=t/2,a=n/2,c=Math.floor(i),l=Math.floor(r),h=c+1,f=l+1,u=t/c,d=n/l,p=[],x=[],v=[],g=[];for(let m=0;m<f;m++){let M=m*d-a;for(let S=0;S<h;S++){let _=S*u-o;x.push(_,-M,0),v.push(0,0,1),g.push(S/c),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<c;M++){let S=M+h*m,_=M+h*(m+1),A=M+1+h*(m+1),R=M+1+h*m;p.push(S,_,R),p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class s extends ot{constructor(t=new Gt([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],r=[],o=[],a=[],c=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(c,l,f),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2));function h(f){let u=r.length/3,d=f.extractPoints(n),p=d.shape,x=d.holes;Di.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let M=x[g];Di.isClockWise(M)===!0&&(x[g]=M.reverse())}let v=Di.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let M=x[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];r.push(M.x,M.y,0),o.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){let M=v[g],S=M[0]+u,_=M[1]+u,A=M[2]+u;i.push(S,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return yp(n,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}return new s(i,t.curveSegments)}};function yp(s,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}var tt=class s extends ot{constructor(t=1,n=32,i=16,r=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+c,Math.PI),h=0,f=[],u=new X,d=new X,p=[],x=[],v=[],g=[];for(let m=0;m<=i;m++){let M=[],S=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let A=0;A<=n;A++){let R=A/n;u.x=-t*Math.cos(r+R*o)*Math.sin(a+S*c),u.y=t*Math.cos(a+S*c),u.z=t*Math.sin(r+R*o)*Math.sin(a+S*c),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(R+_,1-S),M.push(h++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let S=f[m][M+1],_=f[m][M],A=f[m+1][M],R=f[m+1][M+1];(m!==0||a>0)&&p.push(S,_,R),(m!==i-1||l<Math.PI)&&p.push(_,A,R)}this.setIndex(p),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kt=class s extends ot{constructor(t=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);let a=[],c=[],l=[],h=[],f=new X,u=new X,d=new X;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let v=x/r*o,g=p/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(v),u.y=(t+n*Math.cos(g))*Math.sin(v),u.z=n*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(x/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let v=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,m=(r+1)*(p-1)+x,M=(r+1)*p+x;a.push(v,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class s extends ot{constructor(t=new No(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),n=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:r,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new X,l=new X,h=new Ee,f=new X,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function v(){for(let S=0;S<n;S++)g(S);g(o===!1?n:0),M(),m()}function g(S){f=t.getPointAt(S/n,f);let _=a.normals[S],A=a.binormals[S];for(let R=0;R<=r;R++){let I=R/r*Math.PI*2,w=Math.sin(I),b=-Math.cos(I);l.x=b*_.x+w*A.x,l.y=b*_.y+w*A.y,l.z=b*_.z+w*A.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=f.x+i*l.x,c.y=f.y+i*l.y,c.z=f.z+i*l.z,u.push(c.x,c.y,c.z)}}function m(){for(let S=1;S<=n;S++)for(let _=1;_<=r;_++){let A=(r+1)*(S-1)+(_-1),R=(r+1)*S+(_-1),I=(r+1)*S+_,w=(r+1)*(S-1)+_;x.push(A,R,w),x.push(R,I,w)}}function M(){for(let S=0;S<=n;S++)for(let _=0;_<=r;_++)h.x=S/n,h.y=_/r,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var rt=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hc=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ga(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var $s=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<r)){for(let c=i+2;;){if(r===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=r,r=n[++i],t<r)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];t<c&&(i=2,o=c);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(r=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends $s{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,n,i){let r=this.parameterPositions,o=t-2,a=t+1,c=r[o],l=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case vh:o=t,c=2*n-i;break;case yh:o=r.length-2,c=n+r[o]-r[o+1];break;default:o=t,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*i-n;break;case yh:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=n}let h=(i-n)*.5,f=this.valueSize;this._weightPrev=h/(n-c),this._weightNext=h/(l-i),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-n)/(r-n),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,S=(-1-p)*g+(1.5+p)*v+.5*x,_=p*g-p*v;for(let A=0;A!==c;++A)o[A]=m*a[f+A]+M*a[h+A]+S*a[l+A]+_*a[u+A];return o}},dc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=(i-n)/(r-n),u=1-f;for(let d=0;d!==c;++d)o[d]=a[h+d]*u+a[l+d]*f;return o}},pc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(n,this.TimeBufferType),this.values=Ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case xo:n=this.InterpolantFactoryMethodDiscrete;break;case qa:n=this.InterpolantFactoryMethodLinear;break;case ka:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(r!==void 0&&_p(r))for(let c=0,l=r.length;c!==l;++c){let h=r[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ka,o=t.length-1,a=1;for(let c=1;c<o;++c){let l=!1,h=t[c],f=t[c+1];if(h!==f&&(c!==1||h!==t[0]))if(r)l=!0;else{let u=c*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let v=n[u+x];if(v!==n[d+x]||v!==n[p+x]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let u=c*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=qa;var Cs=class extends Hn{constructor(t,n,i){super(t,n,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=xo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};mc.prototype.ValueTypeName="color";var gc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};gc.prototype.ValueTypeName="number";var xc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(i-n)/(r-n),h=t*c;for(let f=h+c;h!==f;h+=4)Ht.slerpFlat(o,0,a,h-c,a,h,l);return o}},Go=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Hn{constructor(t,n,i){super(t,n,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=xo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};vc.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},yc=class{constructor(t,n,i){let r=this,o=!1,a=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,c),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,c),a===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ud=new yc,Gr=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,o){i.load(t,r,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,_c=class extends Gr{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let u=Cr.get(a);u===void 0&&(u=[],Cr.set(a,u)),u.push({onLoad:n,onError:r})}return a}let c=Ir("img");function l(){f(),n&&n(this);let u=Cr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Cr.delete(this),o.manager.itemEnd(t)}function h(u){f(),r&&r(u),Va.remove(`image:${t}`);let d=Cr.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Cr.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}};var ko=class extends Gr{constructor(t){super(t)}load(t,n,i,r){let o=new hn,a=new _c(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,n!==void 0&&n(o)},i,r),o}},Vo=class extends Tt{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Wn=class extends Vo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},gh=new it,mf=new X,gf=new X,Th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;mf.setFromMatrixPosition(t.matrixWorld),n.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(gf),n.updateMatrixWorld(),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ho=class extends wo{constructor(t=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,a=i+t,c=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,c-=f*this.view.offsetY,l=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Eh=class extends Th{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Vo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wo=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mc=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zh="\\[\\]\\.:\\/",Mp=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",Sp="[^"+Zh.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",$h),wp=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Ap=new RegExp("^"+bp+wp+Tp+Ep+"$"),Cp=["material","materials","bones","map"],Ah=class{constructor(t,n,i){let r=i||It.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},It=class s{constructor(t,n,i){this.path=n,this.parsedPath=i||s.parseTrackName(n),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,n,i):new s(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let n=Ap.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Cp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let l=i(c.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,o=n.propertyIndex;if(t||(t=s.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Ah;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vg=new Float32Array(1);function Jh(s,t,n,i){let r=Rp(i);switch(n){case Oh:return s*t;case Fc:return s*t/r.components*r.byteLength;case Oc:return s*t/r.components*r.byteLength;case Gh:return s*t*2/r.components*r.byteLength;case zc:return s*t*2/r.components*r.byteLength;case zh:return s*t*3/r.components*r.byteLength;case ri:return s*t*4/r.components*r.byteLength;case Gc:return s*t*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(s,16)*Math.max(t,8)/4;case kc:case Hc:return Math.max(s,8)*Math.max(t,8)/2;case Xc:case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ll:case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Rp(s){switch(s){case wi:case Uh:return{byteLength:1,components:1};case kr:case Nh:case Vr:return{byteLength:2,components:1};case Nc:case Bc:return{byteLength:2,components:4};case Is:case Uc:case Ti:return{byteLength:4,components:1};case Bh:case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nd(){let s=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){s=o}}}function Up(s){let t=new WeakMap;function n(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(s.bindBuffer(h,c),u.length===0)s.bufferSubData(h,0,f);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];s.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,n(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Np=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#define PI 3.141592653589793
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
} // validated`,r1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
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
}`,s2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,ct={alphahash_fragment:Np,alphahash_pars_fragment:Bp,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:Gp,aomap_fragment:kp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:s1,cube_uv_reflection_fragment:r1,defaultnormal_vertex:o1,displacementmap_pars_vertex:a1,displacementmap_vertex:c1,emissivemap_fragment:l1,emissivemap_pars_fragment:h1,colorspace_fragment:u1,colorspace_pars_fragment:f1,envmap_fragment:d1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:A1,envmap_vertex:x1,fog_vertex:v1,fog_pars_vertex:y1,fog_fragment:_1,fog_pars_fragment:M1,gradientmap_pars_fragment:S1,lightmap_pars_fragment:b1,lights_lambert_fragment:w1,lights_lambert_pars_fragment:T1,lights_pars_begin:E1,lights_toon_fragment:C1,lights_toon_pars_fragment:R1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:D1,lights_physical_pars_fragment:L1,lights_fragment_begin:U1,lights_fragment_maps:N1,lights_fragment_end:B1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:G1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:Y1,morphcolor_vertex:Z1,morphnormal_vertex:$1,morphtarget_pars_vertex:J1,morphtarget_vertex:K1,normal_fragment_begin:j1,normal_fragment_maps:Q1,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:cm,packing:lm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:fm,dithering_pars_fragment:dm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:_m,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Am,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Um,background_frag:Nm,backgroundCube_vert:Bm,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:zm,depth_vert:Gm,depth_frag:km,distanceRGBA_vert:Vm,distanceRGBA_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:s2,meshphysical_frag:r2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:c2,points_frag:l2,shadow_vert:h2,shadow_frag:u2,sprite_vert:f2,sprite_frag:d2},He={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Fi={basic:{uniforms:yn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:yn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ze(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:yn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:yn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:yn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ze(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:yn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:yn([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:yn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:yn([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:yn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:yn([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:yn([He.common,He.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:yn([He.lights,He.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Fi.physical={uniforms:yn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var gl={r:0,b:0,g:0},Qs=new wn,p2=new it;function m2(s,t,n,i,r,o,a){let c=new ze(0),l=o===!0?0:1,h,f,u=null,d=0,p=null;function x(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?n:t).get(_)),_}function v(S){let _=!1,A=x(S);A===null?m(c,l):A&&A.isColor&&(m(A,1),_=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,_){let A=x(_);A&&(A.isCubeTexture||A.mapping===Xo)?(f===void 0&&(f=new Le(new we(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:js(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(Qs)),f.material.toneMapped=xt.getTransfer(A.colorSpace)!==Mt,(u!==A||d!==A.version||p!==s.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=s.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Le(new mt(2,2),new Dt({name:"BackgroundMaterial",uniforms:js(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=xt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,_){S.getRGB(gl,qh(s)),i.buffers.color.setClear(gl.r,gl.g,gl.b,_,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(S,_=1){c.set(S),l=_,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(c,l)},render:v,addToRenderList:g,dispose:M}}function g2(s,t){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=d(null),o=r,a=!1;function c(y,E,F,G,H){let V=!1,K=u(G,F,E);o!==K&&(o=K,h(o.object)),V=p(y,G,F,H),V&&x(y,G,F,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,E,F,G),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function f(y){return s.deleteVertexArray(y)}function u(y,E,F){let G=F.wireframe===!0,H=i[y.id];H===void 0&&(H={},i[y.id]=H);let V=H[E.id];V===void 0&&(V={},H[E.id]=V);let K=V[G];return K===void 0&&(K=d(l()),V[G]=K),K}function d(y){let E=[],F=[],G=[];for(let H=0;H<n;H++)E[H]=0,F[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:G,object:y,attributes:{},index:null}}function p(y,E,F,G){let H=o.attributes,V=E.attributes,K=0,pe=F.getAttributes();for(let oe in pe)if(pe[oe].location>=0){let J=H[oe],Z=V[oe];if(Z===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),J===void 0||J.attribute!==Z||Z&&J.data!==Z.data)return!0;K++}return o.attributesNum!==K||o.index!==G}function x(y,E,F,G){let H={},V=E.attributes,K=0,pe=F.getAttributes();for(let oe in pe)if(pe[oe].location>=0){let J=V[oe];J===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(J=y.instanceColor));let Z={};Z.attribute=J,J&&J.data&&(Z.data=J.data),H[oe]=Z,K++}o.attributes=H,o.attributesNum=K,o.index=G}function v(){let y=o.newAttributes;for(let E=0,F=y.length;E<F;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let F=o.newAttributes,G=o.enabledAttributes,H=o.attributeDivisors;F[y]=1,G[y]===0&&(s.enableVertexAttribArray(y),G[y]=1),H[y]!==E&&(s.vertexAttribDivisor(y,E),H[y]=E)}function M(){let y=o.newAttributes,E=o.enabledAttributes;for(let F=0,G=E.length;F<G;F++)E[F]!==y[F]&&(s.disableVertexAttribArray(F),E[F]=0)}function S(y,E,F,G,H,V,K){K===!0?s.vertexAttribIPointer(y,E,F,H,V):s.vertexAttribPointer(y,E,F,G,H,V)}function _(y,E,F,G){v();let H=G.attributes,V=F.getAttributes(),K=E.defaultAttributeValues;for(let pe in V){let oe=V[pe];if(oe.location>=0){let Te=H[pe];if(Te===void 0&&(pe==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),pe==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor)),Te!==void 0){let J=Te.normalized,Z=Te.itemSize,$=t.get(Te);if($===void 0)continue;let fe=$.buffer,Ae=$.type,U=$.bytesPerElement,D=Ae===s.INT||Ae===s.UNSIGNED_INT||Te.gpuType===Uc;if(Te.isInterleavedBufferAttribute){let k=Te.data,ee=k.stride,ye=Te.offset;if(k.isInstancedInterleavedBuffer){for(let ue=0;ue<oe.locationSize;ue++)m(oe.location+ue,k.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ue=0;ue<oe.locationSize;ue++)g(oe.location+ue);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let ue=0;ue<oe.locationSize;ue++)S(oe.location+ue,Z/oe.locationSize,Ae,J,ee*U,(ye+Z/oe.locationSize*ue)*U,D)}else{if(Te.isInstancedBufferAttribute){for(let k=0;k<oe.locationSize;k++)m(oe.location+k,Te.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let k=0;k<oe.locationSize;k++)g(oe.location+k);s.bindBuffer(s.ARRAY_BUFFER,fe);for(let k=0;k<oe.locationSize;k++)S(oe.location+k,Z/oe.locationSize,Ae,J,Z*U,Z/oe.locationSize*k*U,D)}}else if(K!==void 0){let J=K[pe];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(oe.location,J);break;case 3:s.vertexAttrib3fv(oe.location,J);break;case 4:s.vertexAttrib4fv(oe.location,J);break;default:s.vertexAttrib1fv(oe.location,J)}}}}M()}function A(){w();for(let y in i){let E=i[y];for(let F in E){let G=E[F];for(let H in G)f(G[H].object),delete G[H];delete E[F]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let E=i[y.id];for(let F in E){let G=E[F];for(let H in G)f(G[H].object),delete G[H];delete E[F]}delete i[y.id]}function I(y){for(let E in i){let F=i[E];if(F[y.id]===void 0)continue;let G=F[y.id];for(let H in G)f(G[H].object),delete G[H];delete F[y.id]}}function w(){b(),a=!0,o!==r&&(o=r,h(o.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:w,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function x2(s,t,n){let i;function r(h){i=h}function o(h,f){s.drawArrays(i,h,f),n.update(f,i,1)}function a(h,f,u){u!==0&&(s.drawArraysInstanced(i,h,f,u),n.update(f,i,u))}function c(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];n.update(p,i,1)}function l(h,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,f,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=f[v]*d[v];n.update(x,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function v2(s,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==ri&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){let w=I===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==wi&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ti&&!w)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:R}}function y2(s){let t=this,n=null,i=0,r=!1,o=!1,a=new Pi,c=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!r||x===null||x.length===0||o&&!g)o?f(null):h();else{let M=o?0:i,S=M*4,_=m.clippingState||null;l.value=_,_=f(x,d,S,p);for(let A=0;A!==S;++A)_[A]=n[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,p,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(M,c),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function _2(s){let t=new WeakMap;function n(a,c){return c===Ic?a.mapping=Js:c===Dc&&(a.mapping=Ks),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===Ic||c===Dc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Qa(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",r),n(h.texture,a.mapping)}else return null}}return a}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var qr=4,fd=[.125,.215,.35,.446,.526,.582],nr=20,Kh=new Ho,dd=new ze,jh=null,Qh=0,eu=0,tu=!1,tr=(1+Math.sqrt(5))/2,Xr=1/tr,pd=[new X(-tr,Xr,0),new X(tr,Xr,0),new X(-Xr,0,tr),new X(Xr,0,tr),new X(0,tr,-Xr),new X(0,tr,Xr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],M2=new X,ai=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){let{size:a=256,position:c=M2}=o;jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,c),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jh,Qh,eu),this._renderer.xr.enabled=tu,t.scissorTest=!1,xl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Vr,format:ri,colorSpace:qs,depthBuffer:!1},r=md(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(o)),this._blurMaterial=b2(o,t,n)}return r}_compileMaterial(t){let n=new Le(this._lodPlanes[0],t);this._renderer.compile(n,Kh)}_sceneToCubeUV(t,n,i,r,o){let l=new xn(90,1,n,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(dd),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new si({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new Le(new we,v),m=!1,M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(dd),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[S],o.y,o.z)):_===1?(l.up.set(0,0,h[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[S],o.z)):(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[S]));let A=this._cubeSize;xl(r,_*A,S>2?A:0,A,A),u.setRenderTarget(r),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===Js||t.mapping===Ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let o=r?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let l=this._cubeSize;xl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Kh)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=pd[(r-o-1)%pd.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,r,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,c){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Le(this._lodPlanes[r],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*nr-1),v=o/x,g=isFinite(o)?1+Math.floor(f*v):nr;g>nr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let m=[],M=0;for(let I=0;I<nr;++I){let w=I/v,b=Math.exp(-w*w/2);m.push(b),I===0?M+=b:I<g&&(M+=2*b)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let _=this._sizeLods[r],A=3*_*(r>S-qr?r-S+qr:0),R=4*(this._cubeSize-_);xl(n,A,R,3*_,2*_),l.setRenderTarget(n),l.render(u,Kh)}};function S2(s){let t=[],n=[],i=[],r=s,o=s-qr+1+fd.length;for(let a=0;a<o;a++){let c=Math.pow(2,r);n.push(c);let l=1/c;a>s-qr?l=fd[a-s+qr-1]:a===0&&(l=0),i.push(l);let h=1/(c-2),f=-h,u=1+h,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,v=3,g=2,m=1,M=new Float32Array(v*x*p),S=new Float32Array(g*x*p),_=new Float32Array(m*x*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,w=R>2?0:-1,b=[I,w,0,I+2/3,w,0,I+2/3,w+1,0,I,w,0,I+2/3,w+1,0,I,w+1,0];M.set(b,v*x*R),S.set(d,g*x*R);let y=[R,R,R,R,R,R];_.set(y,m*x*R)}let A=new ot;A.setAttribute("position",new wt(M,v)),A.setAttribute("uv",new wt(S,g)),A.setAttribute("faceIndex",new wt(_,m)),t.push(A),r>qr&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function md(s,t,n){let i=new ni(s,t,n);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(s,t,n,i,r){s.viewport.set(t,n,i,r),s.scissor.set(t,n,i,r)}function b2(s,t,n){let i=new Float32Array(nr),r=new X(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function gd(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function xd(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:is,depthTest:!1,depthWrite:!1})}function fu(){return`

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
	`}function w2(s){let t=new WeakMap,n=null;function i(c){if(c&&c.isTexture){let l=c.mapping,h=l===Ic||l===Dc,f=l===Js||l===Ks;if(h||f){let u=t.get(c),d=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new ai(s)),u=h?n.fromEquirectangular(c,u):n.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let p=c.image;return h&&p&&p.height>0||f&&p&&r(p)?(n===null&&(n=new ai(s)),u=h?n.fromEquirectangular(c):n.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function r(c){let l=0,h=6;for(let f=0;f<h;f++)c[f]!==void 0&&l++;return l===h}function o(c){let l=c.target;l.removeEventListener("dispose",o);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function T2(s){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E2(s,t,n,i){let r={},o=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let p=o.get(d);p&&(t.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function c(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,_=M.length;S<_;S+=3){let A=M[S+0],R=M[S+1],I=M[S+2];d.push(A,R,R,I,I,A)}}else if(x!==void 0){let M=x.array;v=x.version;for(let S=0,_=M.length/3-1;S<_;S+=3){let A=S+0,R=S+1,I=S+2;d.push(A,R,R,I,I,A)}}else return;let g=new(Xh(d)?bo:So)(d,1);g.version=v;let m=o.get(u);m&&t.remove(m),o.set(u,g)}function f(u){let d=o.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return o.get(u)}return{get:c,update:l,getWireframeAttribute:f}}function A2(s,t,n){let i;function r(d){i=d}let o,a;function c(d){o=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(i,p,o,d*a),n.update(p,i,1)}function h(d,p,x){x!==0&&(s.drawElementsInstanced(i,p,o,d*a,x),n.update(p,i,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];n.update(g,i,1)}function u(d,p,x,v){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/a,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,v,0,x);let m=0;for(let M=0;M<x;M++)m+=p[M]*v[M];n.update(m,i,1)}}this.setMode=r,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function C2(s){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(n.calls++,a){case s.TRIANGLES:n.triangles+=c*(o/3);break;case s.LINES:n.lines+=c*(o/2);break;case s.LINE_STRIP:n.lines+=c*(o-1);break;case s.LINE_LOOP:n.lines+=c*o;break;case s.POINTS:n.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function R2(s,t,n){let i=new WeakMap,r=new Ct;function o(a,c,l){let h=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(c);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(c),c.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let _=c.attributes.position.count*S,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*A*4*u),I=new _o(R,_,A,u);I.type=Ti,I.needsUpdate=!0;let w=S*4;for(let y=0;y<u;y++){let E=g[y],F=m[y],G=M[y],H=_*A*4*y;for(let V=0;V<E.count;V++){let K=V*w;p===!0&&(r.fromBufferAttribute(E,V),R[H+K+0]=r.x,R[H+K+1]=r.y,R[H+K+2]=r.z,R[H+K+3]=0),x===!0&&(r.fromBufferAttribute(F,V),R[H+K+4]=r.x,R[H+K+5]=r.y,R[H+K+6]=r.z,R[H+K+7]=0),v===!0&&(r.fromBufferAttribute(G,V),R[H+K+8]=r.x,R[H+K+9]=r.y,R[H+K+10]=r.z,R[H+K+11]=G.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new Ee(_,A)},i.set(c,d),c.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let x=c.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function P2(s,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(n.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var Bd=new hn,vd=new Po(1,1),Fd=new _o,Od=new Ka,zd=new To,yd=[],_d=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function Zr(s,t,n){let i=s[0];if(i<=0||i>0)return s;let r=t*n,o=yd[r];if(o===void 0&&(o=new Float32Array(r),yd[r]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=n,s[a].toArray(o,c)}return o}function Qt(s,t){if(s.length!==t.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==t[n])return!1;return!0}function en(s,t){for(let n=0,i=t.length;n<i;n++)s[n]=t[n]}function _l(s,t){let n=_d[t];n===void 0&&(n=new Int32Array(t),_d[t]=n);for(let i=0;i!==t;++i)n[i]=s.allocateTextureUnit();return n}function I2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function D2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2fv(this.addr,t),en(n,t)}}function L2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qt(n,t))return;s.uniform3fv(this.addr,t),en(n,t)}}function U2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4fv(this.addr,t),en(n,t)}}function N2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;bd.set(i),s.uniformMatrix2fv(this.addr,!1,bd),en(n,i)}}function B2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Sd.set(i),s.uniformMatrix3fv(this.addr,!1,Sd),en(n,i)}}function F2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Md.set(i),s.uniformMatrix4fv(this.addr,!1,Md),en(n,i)}}function O2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function z2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2iv(this.addr,t),en(n,t)}}function G2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qt(n,t))return;s.uniform3iv(this.addr,t),en(n,t)}}function k2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4iv(this.addr,t),en(n,t)}}function V2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function H2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2uiv(this.addr,t),en(n,t)}}function W2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qt(n,t))return;s.uniform3uiv(this.addr,t),en(n,t)}}function X2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4uiv(this.addr,t),en(n,t)}}function q2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?(vd.compareFunction=Vh,o=vd):o=Bd,n.setTexture2D(t||o,r)}function Y2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Od,r)}function Z2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||zd,r)}function $2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Fd,r)}function J2(s){switch(s){case 5126:return I2;case 35664:return D2;case 35665:return L2;case 35666:return U2;case 35674:return N2;case 35675:return B2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return z2;case 35668:case 35672:return G2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return H2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return $2}}function K2(s,t){s.uniform1fv(this.addr,t)}function j2(s,t){let n=Zr(t,this.size,2);s.uniform2fv(this.addr,n)}function Q2(s,t){let n=Zr(t,this.size,3);s.uniform3fv(this.addr,n)}function e3(s,t){let n=Zr(t,this.size,4);s.uniform4fv(this.addr,n)}function t3(s,t){let n=Zr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function n3(s,t){let n=Zr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function i3(s,t){let n=Zr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function s3(s,t){s.uniform1iv(this.addr,t)}function r3(s,t){s.uniform2iv(this.addr,t)}function o3(s,t){s.uniform3iv(this.addr,t)}function a3(s,t){s.uniform4iv(this.addr,t)}function c3(s,t){s.uniform1uiv(this.addr,t)}function l3(s,t){s.uniform2uiv(this.addr,t)}function h3(s,t){s.uniform3uiv(this.addr,t)}function u3(s,t){s.uniform4uiv(this.addr,t)}function f3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||Bd,o[a])}function d3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||Od,o[a])}function p3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||zd,o[a])}function m3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||Fd,o[a])}function g3(s){switch(s){case 5126:return K2;case 35664:return j2;case 35665:return Q2;case 35666:return e3;case 35674:return t3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return s3;case 35667:case 35671:return r3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return c3;case 36294:return l3;case 36295:return h3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}var iu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J2(n.type)}},ru=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=g3(n.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let c=r[o];c.setValue(t,n[c.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function wd(s,t){s.seq.push(t),s.map[t.id]=t}function x3(s,t,n){let i=s.name,r=i.length;for(nu.lastIndex=0;;){let o=nu.exec(i),a=nu.lastIndex,c=o[1],l=o[2]==="]",h=o[3];if(l&&(c=c|0),h===void 0||h==="["&&a+2===r){wd(n,h===void 0?new iu(c,s,t):new ru(c,s,t));break}else{let u=n.map[c];u===void 0&&(u=new ou(c),wd(n,u)),n=u}}}var Yr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);x3(o,a,this)}}setValue(t,n,i,r){let o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){let c=n[o],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in n&&i.push(a)}return i}};function Td(s,t,n){let i=s.createShader(t);return s.shaderSource(i,n),s.compileShader(i),i}var v3=37297,y3=0;function _3(s,t){let n=s.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var Ed=new lt;function M3(s){xt._getMatrix(Ed,xt.workingColorSpace,s);let t=`mat3( ${Ed.elements.map(n=>n.toFixed(4))} )`;switch(xt.getTransfer(s)){case vo:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ad(s,t,n){let i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+_3(s.getShaderSource(t),c)}else return o}function S3(s,t){let n=M3(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function b3(s,t){let n;switch(t){case zf:n="Linear";break;case Gf:n="Reinhard";break;case kf:n="Cineon";break;case Pc:n="ACESFilmic";break;case Hf:n="AgX";break;case Wf:n="Neutral";break;case Vf:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vl=new X;function w3(){xt.getLuminanceCoefficients(vl);let s=vl.x.toFixed(4),t=vl.y.toFixed(4),n=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function E3(s){let t=[];for(let n in s){let i=s[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function A3(s,t){let n={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=s.getActiveAttrib(t,r),a=o.name,c=1;o.type===s.FLOAT_MAT2&&(c=2),o.type===s.FLOAT_MAT3&&(c=3),o.type===s.FLOAT_MAT4&&(c=4),n[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:c}}return n}function Ko(s){return s!==""}function Cd(s,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C3=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(s){return s.replace(C3,P3)}var R3=new Map;function P3(s,t){let n=ct[t];if(n===void 0){let i=R3.get(t);if(i!==void 0)n=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return au(n)}var I3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(s){return s.replace(I3,D3)}function D3(s,t,n,i){let r="";for(let o=parseInt(t);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Id(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function L3(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function U3(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N3(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function B3(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ff:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function F3(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function O3(s,t,n,i){let r=s.getContext(),o=n.defines,a=n.vertexShader,c=n.fragmentShader,l=L3(n),h=U3(n),f=N3(n),u=B3(n),d=F3(n),p=T3(n),x=E3(o),v=r.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Id(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[Id(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==rs?"#define TONE_MAPPING":"",n.toneMapping!==rs?ct.tonemapping_pars_fragment:"",n.toneMapping!==rs?b3("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,S3("linearToOutputTexel",n.outputColorSpace),w3(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ko).join(`
`)),a=au(a),a=Cd(a,n),a=Rd(a,n),c=au(c),c=Cd(c,n),c=Rd(c,n),a=Pd(a),c=Pd(c),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+g+a,_=M+m+c,A=Td(r,r.VERTEX_SHADER,S),R=Td(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,R),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function I(E){if(s.debug.checkShaderErrors){let F=r.getProgramInfoLog(v)||"",G=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(R)||"",V=F.trim(),K=G.trim(),pe=H.trim(),oe=!0,Te=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,v,A,R);else{let J=Ad(r,A,"vertex"),Z=Ad(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+J+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(K===""||pe==="")&&(Te=!1);Te&&(E.diagnostics={runnable:oe,programLog:V,vertexShader:{log:K,prefix:g},fragmentShader:{log:pe,prefix:m}})}r.deleteShader(A),r.deleteShader(R),w=new Yr(r,v),b=A3(r,v)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,v3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=R,this}var z3=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new lu(t),n.set(t,i)),i}},lu=class{constructor(t){this.id=z3++,this.code=t,this.usedTimes=0}};function G3(s,t,n,i,r,o,a){let c=new Mo,l=new cu,h=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,y,E,F,G){let H=F.fog,V=G.geometry,K=b.isMeshStandardMaterial?F.environment:null,pe=(b.isMeshStandardMaterial?n:t).get(b.envMap||K),oe=pe&&pe.mapping===Xo?pe.image.height:null,Te=x[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=J!==void 0?J.length:0,$=0;V.morphAttributes.position!==void 0&&($=1),V.morphAttributes.normal!==void 0&&($=2),V.morphAttributes.color!==void 0&&($=3);let fe,Ae,U,D;if(Te){let pt=Fi[Te];fe=pt.vertexShader,Ae=pt.fragmentShader}else fe=b.vertexShader,Ae=b.fragmentShader,l.update(b),U=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);let k=s.getRenderTarget(),ee=s.state.buffers.depth.getReversed(),ye=G.isInstancedMesh===!0,ue=G.isBatchedMesh===!0,Se=!!b.map,Ue=!!b.matcap,L=!!pe,Q=!!b.aoMap,le=!!b.lightMap,q=!!b.bumpMap,j=!!b.normalMap,Me=!!b.displacementMap,_e=!!b.emissiveMap,Ie=!!b.metalnessMap,We=!!b.roughnessMap,$e=b.anisotropy>0,N=b.clearcoat>0,T=b.dispersion>0,te=b.iridescence>0,de=b.sheen>0,Re=b.transmission>0,C=$e&&!!b.anisotropyMap,z=N&&!!b.clearcoatMap,Y=N&&!!b.clearcoatNormalMap,se=N&&!!b.clearcoatRoughnessMap,xe=te&&!!b.iridescenceMap,O=te&&!!b.iridescenceThicknessMap,W=de&&!!b.sheenColorMap,ie=de&&!!b.sheenRoughnessMap,ne=!!b.specularMap,he=!!b.specularColorMap,Pe=!!b.specularIntensityMap,B=Re&&!!b.transmissionMap,ve=Re&&!!b.thicknessMap,be=!!b.gradientMap,De=!!b.alphaMap,Ce=b.alphaTest>0,ce=!!b.alphaHash,Oe=!!b.extensions,Ye=rs;b.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ye=s.toneMapping);let ft={shaderID:Te,shaderType:b.type,shaderName:b.name,vertexShader:fe,fragmentShader:Ae,defines:b.defines,customVertexShaderID:U,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ue,batchingColor:ue&&G._colorsTexture!==null,instancing:ye,instancingColor:ye&&G.instanceColor!==null,instancingMorph:ye&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:qs,alphaToCoverage:!!b.alphaToCoverage,map:Se,matcap:Ue,envMap:L,envMapMode:L&&pe.mapping,envMapCubeUVHeight:oe,aoMap:Q,lightMap:le,bumpMap:q,normalMap:j,displacementMap:d&&Me,emissiveMap:_e,normalMapObjectSpace:j&&b.normalMapType===Zf,normalMapTangentSpace:j&&b.normalMapType===kh,metalnessMap:Ie,roughnessMap:We,anisotropy:$e,anisotropyMap:C,clearcoat:N,clearcoatMap:z,clearcoatNormalMap:Y,clearcoatRoughnessMap:se,dispersion:T,iridescence:te,iridescenceMap:xe,iridescenceThicknessMap:O,sheen:de,sheenColorMap:W,sheenRoughnessMap:ie,specularMap:ne,specularColorMap:he,specularIntensityMap:Pe,transmission:Re,transmissionMap:B,thicknessMap:ve,gradientMap:be,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:De,alphaTest:Ce,alphaHash:ce,combine:b.combine,mapUv:Se&&v(b.map.channel),aoMapUv:Q&&v(b.aoMap.channel),lightMapUv:le&&v(b.lightMap.channel),bumpMapUv:q&&v(b.bumpMap.channel),normalMapUv:j&&v(b.normalMap.channel),displacementMapUv:Me&&v(b.displacementMap.channel),emissiveMapUv:_e&&v(b.emissiveMap.channel),metalnessMapUv:Ie&&v(b.metalnessMap.channel),roughnessMapUv:We&&v(b.roughnessMap.channel),anisotropyMapUv:C&&v(b.anisotropyMap.channel),clearcoatMapUv:z&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Y&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:O&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:W&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&v(b.sheenRoughnessMap.channel),specularMapUv:ne&&v(b.specularMap.channel),specularColorMapUv:he&&v(b.specularColorMap.channel),specularIntensityMapUv:Pe&&v(b.specularIntensityMap.channel),transmissionMapUv:B&&v(b.transmissionMap.channel),thicknessMapUv:ve&&v(b.thicknessMap.channel),alphaMapUv:De&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||$e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!V.attributes.uv&&(Se||De),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:G.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:$,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Se&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:_e&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ut,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=h.has(1),ft.vertexUv2s=h.has(2),ft.vertexUv3s=h.has(3),h.clear(),ft}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){c.disableAll(),y.supportsVertexTextures&&c.enable(0),y.instancing&&c.enable(1),y.instancingColor&&c.enable(2),y.instancingMorph&&c.enable(3),y.matcap&&c.enable(4),y.envMap&&c.enable(5),y.normalMapObjectSpace&&c.enable(6),y.normalMapTangentSpace&&c.enable(7),y.clearcoat&&c.enable(8),y.iridescence&&c.enable(9),y.alphaTest&&c.enable(10),y.vertexColors&&c.enable(11),y.vertexAlphas&&c.enable(12),y.vertexUv1s&&c.enable(13),y.vertexUv2s&&c.enable(14),y.vertexUv3s&&c.enable(15),y.vertexTangents&&c.enable(16),y.anisotropy&&c.enable(17),y.alphaHash&&c.enable(18),y.batching&&c.enable(19),y.dispersion&&c.enable(20),y.batchingColor&&c.enable(21),y.gradientMap&&c.enable(22),b.push(c.mask),c.disableAll(),y.fog&&c.enable(0),y.useFog&&c.enable(1),y.flatShading&&c.enable(2),y.logarithmicDepthBuffer&&c.enable(3),y.reversedDepthBuffer&&c.enable(4),y.skinning&&c.enable(5),y.morphTargets&&c.enable(6),y.morphNormals&&c.enable(7),y.morphColors&&c.enable(8),y.premultipliedAlpha&&c.enable(9),y.shadowMapEnabled&&c.enable(10),y.doubleSided&&c.enable(11),y.flipSided&&c.enable(12),y.useDepthPacking&&c.enable(13),y.dithering&&c.enable(14),y.transmission&&c.enable(15),y.sheen&&c.enable(16),y.opaque&&c.enable(17),y.pointsUvs&&c.enable(18),y.decodeVideoTexture&&c.enable(19),y.decodeVideoTextureEmissive&&c.enable(20),y.alphaToCoverage&&c.enable(21),b.push(c.mask)}function _(b){let y=x[b.type],E;if(y){let F=Fi[y];E=rd.clone(F.uniforms)}else E=b.uniforms;return E}function A(b,y){let E;for(let F=0,G=f.length;F<G;F++){let H=f[F];if(H.cacheKey===y){E=H,++E.usedTimes;break}}return E===void 0&&(E=new O3(s,y,b,o),f.push(E)),E}function R(b){if(--b.usedTimes===0){let y=f.indexOf(b);f[y]=f[f.length-1],f.pop(),b.destroy()}}function I(b){l.remove(b)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:w}}function k3(){let s=new WeakMap;function t(a){return s.has(a)}function n(a){let c=s.get(a);return c===void 0&&(c={},s.set(a,c)),c}function i(a){s.delete(a)}function r(a,c,l){s.get(a)[c]=l}function o(){s=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function V3(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Dd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ld(){let s=[],t=0,n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(u,d,p,x,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function c(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):n.push(m)}function l(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):n.unshift(m)}function h(u,d){n.length>1&&n.sort(u||V3),i.length>1&&i.sort(d||Dd),r.length>1&&r.sort(d||Dd)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:f,sort:h}}function H3(){let s=new WeakMap;function t(i,r){let o=s.get(i),a;return o===void 0?(a=new Ld,s.set(i,[a])):r>=o.length?(a=new Ld,o.push(a)):a=o[r],a}function n(){s=new WeakMap}return{get:t,dispose:n}}function W3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new X,color:new ze};break;case"SpotLight":n={position:new X,direction:new X,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new ze,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":n={color:new ze,position:new X,halfWidth:new X,halfHeight:new X};break}return s[t.id]=n,n}}}function X3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}var q3=0;function Y3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Z3(s){let t=new W3,n=X3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new X);let r=new X,o=new it,a=new it;function c(h){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,v=0,g=0,m=0,M=0,S=0,_=0,A=0,R=0,I=0;h.sort(Y3);for(let b=0,y=h.length;b<y;b++){let E=h[b],F=E.color,G=E.intensity,H=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=F.r*G,u+=F.g*G,d+=F.b*G;else if(E.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(E.sh.coefficients[K],G);I++}else if(E.isDirectionalLight){let K=t.get(E);if(K.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let pe=E.shadow,oe=n.get(E);oe.shadowIntensity=pe.intensity,oe.shadowBias=pe.bias,oe.shadowNormalBias=pe.normalBias,oe.shadowRadius=pe.radius,oe.shadowMapSize=pe.mapSize,i.directionalShadow[p]=oe,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=E.shadow.matrix,M++}i.directional[p]=K,p++}else if(E.isSpotLight){let K=t.get(E);K.position.setFromMatrixPosition(E.matrixWorld),K.color.copy(F).multiplyScalar(G),K.distance=H,K.coneCos=Math.cos(E.angle),K.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),K.decay=E.decay,i.spot[v]=K;let pe=E.shadow;if(E.map&&(i.spotLightMap[A]=E.map,A++,pe.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[v]=pe.matrix,E.castShadow){let oe=n.get(E);oe.shadowIntensity=pe.intensity,oe.shadowBias=pe.bias,oe.shadowNormalBias=pe.normalBias,oe.shadowRadius=pe.radius,oe.shadowMapSize=pe.mapSize,i.spotShadow[v]=oe,i.spotShadowMap[v]=V,_++}v++}else if(E.isRectAreaLight){let K=t.get(E);K.color.copy(F).multiplyScalar(G),K.halfWidth.set(E.width*.5,0,0),K.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=K,g++}else if(E.isPointLight){let K=t.get(E);if(K.color.copy(E.color).multiplyScalar(E.intensity),K.distance=E.distance,K.decay=E.decay,E.castShadow){let pe=E.shadow,oe=n.get(E);oe.shadowIntensity=pe.intensity,oe.shadowBias=pe.bias,oe.shadowNormalBias=pe.normalBias,oe.shadowRadius=pe.radius,oe.shadowMapSize=pe.mapSize,oe.shadowCameraNear=pe.camera.near,oe.shadowCameraFar=pe.camera.far,i.pointShadow[x]=oe,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=E.shadow.matrix,S++}i.point[x]=K,x++}else if(E.isHemisphereLight){let K=t.get(E);K.skyColor.copy(E.color).multiplyScalar(G),K.groundColor.copy(E.groundColor).multiplyScalar(G),i.hemi[m]=K,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==p||w.pointLength!==x||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+A-R,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,w.directionalLength=p,w.pointLength=x,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=I,i.version=q3++)}function l(h,f){let u=0,d=0,p=0,x=0,v=0,g=f.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:c,setupView:l,state:i}}function Ud(s){let t=new Z3(s),n=[],i=[];function r(f){h.camera=f,n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(){t.setup(n)}function l(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $3(s){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Ud(s),t.set(r,[c])):o>=a.length?(c=new Ud(s),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var J3=`void main() {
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
}`;function j3(s,t,n){let i=new Ts,r=new Ee,o=new Ee,a=new Ct,c=new hc({depthPacking:Yf}),l=new uc,h={},f=n.maxTextureSize,u={[ji]:jt,[jt]:ji,[ut]:ut},d=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:J3,fragmentShader:K3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ot;x.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(R,I,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),F=s.state;F.setBlending(is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=m!==Bi&&this.type===Bi,H=m===Bi&&this.type!==Bi;for(let V=0,K=R.length;V<K;V++){let pe=R[V],oe=pe.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);let Te=oe.getFrameExtents();if(r.multiply(Te),o.copy(oe.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/Te.x),r.x=o.x*Te.x,oe.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/Te.y),r.y=o.y*Te.y,oe.mapSize.y=o.y)),oe.map===null||G===!0||H===!0){let Z=this.type!==Bi?{minFilter:vn,magFilter:vn}:{};oe.map!==null&&oe.map.dispose(),oe.map=new ni(r.x,r.y,Z),oe.map.texture.name=pe.name+".shadowMap",oe.camera.updateProjectionMatrix()}s.setRenderTarget(oe.map),s.clear();let J=oe.getViewportCount();for(let Z=0;Z<J;Z++){let $=oe.getViewport(Z);a.set(o.x*$.x,o.y*$.y,o.x*$.z,o.y*$.w),F.viewport(a),oe.updateMatrices(pe,Z),i=oe.getFrustum(),_(I,w,oe.camera,pe,this.type)}oe.isPointLightShadow!==!0&&this.type===Bi&&M(oe,w),oe.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,y,E)};function M(R,I){let w=t.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(I,null,w,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(I,null,w,p,v,null)}function S(R,I,w,b){let y=null,E=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)y=E;else if(y=w.isPointLight===!0?l:c,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=y.uuid,G=I.uuid,H=h[F];H===void 0&&(H={},h[F]=H);let V=H[G];V===void 0&&(V=y.clone(),H[G]=V,I.addEventListener("dispose",A)),y=V}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Bi?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=s.properties.get(y);F.light=w}return y}function _(R,I,w,b,y){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Bi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let G=t.update(R),H=R.material;if(Array.isArray(H)){let V=G.groups;for(let K=0,pe=V.length;K<pe;K++){let oe=V[K],Te=H[oe.materialIndex];if(Te&&Te.visible){let J=S(R,Te,b,y);R.onBeforeShadow(s,R,I,w,G,J,oe),s.renderBufferDirect(w,null,G,J,R,oe),R.onAfterShadow(s,R,I,w,G,J,oe)}}}else if(H.visible){let V=S(R,H,b,y);R.onBeforeShadow(s,R,I,w,G,V,null),s.renderBufferDirect(w,null,G,V,R,null),R.onAfterShadow(s,R,I,w,G,V,null)}}let F=R.children;for(let G=0,H=F.length;G<H;G++)_(F[G],I,w,b,y)}function A(R){R.target.removeEventListener("dispose",A);for(let w in h){let b=h[w],y=R.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Q3={[bc]:wc,[Tc]:Cc,[Ec]:Rc,[Xs]:Ac,[wc]:bc,[Cc]:Tc,[Rc]:Ec,[Ac]:Xs};function eg(s,t){function n(){let B=!1,ve=new Ct,be=null,De=new Ct(0,0,0,0);return{setMask:function(Ce){be!==Ce&&!B&&(s.colorMask(Ce,Ce,Ce,Ce),be=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,ce,Oe,Ye,ft){ft===!0&&(Ce*=Ye,ce*=Ye,Oe*=Ye),ve.set(Ce,ce,Oe,Ye),De.equals(ve)===!1&&(s.clearColor(Ce,ce,Oe,Ye),De.copy(ve))},reset:function(){B=!1,be=null,De.set(-1,0,0,0)}}}function i(){let B=!1,ve=!1,be=null,De=null,Ce=null;return{setReversed:function(ce){if(ve!==ce){let Oe=t.get("EXT_clip_control");ce?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ve=ce;let Ye=Ce;Ce=null,this.setClear(Ye)}},getReversed:function(){return ve},setTest:function(ce){ce?k(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(ce){be!==ce&&!B&&(s.depthMask(ce),be=ce)},setFunc:function(ce){if(ve&&(ce=Q3[ce]),De!==ce){switch(ce){case bc:s.depthFunc(s.NEVER);break;case wc:s.depthFunc(s.ALWAYS);break;case Tc:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case Ec:s.depthFunc(s.EQUAL);break;case Ac:s.depthFunc(s.GEQUAL);break;case Cc:s.depthFunc(s.GREATER);break;case Rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=ce}},setLocked:function(ce){B=ce},setClear:function(ce){Ce!==ce&&(ve&&(ce=1-ce),s.clearDepth(ce),Ce=ce)},reset:function(){B=!1,be=null,De=null,Ce=null,ve=!1}}}function r(){let B=!1,ve=null,be=null,De=null,Ce=null,ce=null,Oe=null,Ye=null,ft=null;return{setTest:function(pt){B||(pt?k(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(pt){ve!==pt&&!B&&(s.stencilMask(pt),ve=pt)},setFunc:function(pt,gi,Ri){(be!==pt||De!==gi||Ce!==Ri)&&(s.stencilFunc(pt,gi,Ri),be=pt,De=gi,Ce=Ri)},setOp:function(pt,gi,Ri){(ce!==pt||Oe!==gi||Ye!==Ri)&&(s.stencilOp(pt,gi,Ri),ce=pt,Oe=gi,Ye=Ri)},setLocked:function(pt){B=pt},setClear:function(pt){ft!==pt&&(s.clearStencil(pt),ft=pt)},reset:function(){B=!1,ve=null,be=null,De=null,Ce=null,ce=null,Oe=null,Ye=null,ft=null}}}let o=new n,a=new i,c=new r,l=new WeakMap,h=new WeakMap,f={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,R=null,I=new ze(0,0,0),w=0,b=!1,y=null,E=null,F=null,G=null,H=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,pe=0,oe=s.getParameter(s.VERSION);oe.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(oe)[1]),K=pe>=1):oe.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),K=pe>=2);let Te=null,J={},Z=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),fe=new Ct().fromArray(Z),Ae=new Ct().fromArray($);function U(B,ve,be,De){let Ce=new Uint8Array(4),ce=s.createTexture();s.bindTexture(B,ce),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<be;Oe++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(ve+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return ce}let D={};D[s.TEXTURE_2D]=U(s.TEXTURE_2D,s.TEXTURE_2D,1),D[s.TEXTURE_CUBE_MAP]=U(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[s.TEXTURE_2D_ARRAY]=U(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),D[s.TEXTURE_3D]=U(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),k(s.DEPTH_TEST),a.setFunc(Xs),q(!1),j(Ch),k(s.CULL_FACE),Q(is);function k(B){f[B]!==!0&&(s.enable(B),f[B]=!0)}function ee(B){f[B]!==!1&&(s.disable(B),f[B]=!1)}function ye(B,ve){return u[B]!==ve?(s.bindFramebuffer(B,ve),u[B]=ve,B===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ve),B===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function ue(B,ve){let be=p,De=!1;if(B){be=d.get(ve),be===void 0&&(be=[],d.set(ve,be));let Ce=B.textures;if(be.length!==Ce.length||be[0]!==s.COLOR_ATTACHMENT0){for(let ce=0,Oe=Ce.length;ce<Oe;ce++)be[ce]=s.COLOR_ATTACHMENT0+ce;be.length=Ce.length,De=!0}}else be[0]!==s.BACK&&(be[0]=s.BACK,De=!0);De&&s.drawBuffers(be)}function Se(B){return x!==B?(s.useProgram(B),x=B,!0):!1}let Ue={[Ss]:s.FUNC_ADD,[_f]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};Ue[Sf]=s.MIN,Ue[bf]=s.MAX;let L={[wf]:s.ZERO,[Tf]:s.ONE,[Ef]:s.SRC_COLOR,[Ha]:s.SRC_ALPHA,[Df]:s.SRC_ALPHA_SATURATE,[Pf]:s.DST_COLOR,[Cf]:s.DST_ALPHA,[Af]:s.ONE_MINUS_SRC_COLOR,[Wa]:s.ONE_MINUS_SRC_ALPHA,[If]:s.ONE_MINUS_DST_COLOR,[Rf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[Uf]:s.ONE_MINUS_CONSTANT_COLOR,[Nf]:s.CONSTANT_ALPHA,[Bf]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(B,ve,be,De,Ce,ce,Oe,Ye,ft,pt){if(B===is){v===!0&&(ee(s.BLEND),v=!1);return}if(v===!1&&(k(s.BLEND),v=!0),B!==yf){if(B!==g||pt!==b){if((m!==Ss||_!==Ss)&&(s.blendEquation(s.FUNC_ADD),m=Ss,_=Ss),pt)switch(B){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.ONE,s.ONE);break;case Ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,S=null,A=null,R=null,I.set(0,0,0),w=0,g=B,b=pt}return}Ce=Ce||ve,ce=ce||be,Oe=Oe||De,(ve!==m||Ce!==_)&&(s.blendEquationSeparate(Ue[ve],Ue[Ce]),m=ve,_=Ce),(be!==M||De!==S||ce!==A||Oe!==R)&&(s.blendFuncSeparate(L[be],L[De],L[ce],L[Oe]),M=be,S=De,A=ce,R=Oe),(Ye.equals(I)===!1||ft!==w)&&(s.blendColor(Ye.r,Ye.g,Ye.b,ft),I.copy(Ye),w=ft),g=B,b=!1}function le(B,ve){B.side===ut?ee(s.CULL_FACE):k(s.CULL_FACE);let be=B.side===jt;ve&&(be=!be),q(be),B.blending===Ws&&B.transparent===!1?Q(is):Q(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),o.setMask(B.colorWrite);let De=B.stencilWrite;c.setTest(De),De&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),_e(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?k(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function q(B){y!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),y=B)}function j(B){B!==xf?(k(s.CULL_FACE),B!==E&&(B===Ch?s.cullFace(s.BACK):B===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),E=B}function Me(B){B!==F&&(K&&s.lineWidth(B),F=B)}function _e(B,ve,be){B?(k(s.POLYGON_OFFSET_FILL),(G!==ve||H!==be)&&(s.polygonOffset(ve,be),G=ve,H=be)):ee(s.POLYGON_OFFSET_FILL)}function Ie(B){B?k(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function We(B){B===void 0&&(B=s.TEXTURE0+V-1),Te!==B&&(s.activeTexture(B),Te=B)}function $e(B,ve,be){be===void 0&&(Te===null?be=s.TEXTURE0+V-1:be=Te);let De=J[be];De===void 0&&(De={type:void 0,texture:void 0},J[be]=De),(De.type!==B||De.texture!==ve)&&(Te!==be&&(s.activeTexture(be),Te=be),s.bindTexture(B,ve||D[B]),De.type=B,De.texture=ve)}function N(){let B=J[Te];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Re(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function C(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function z(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function O(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(B){fe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function ie(B){Ae.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Ae.copy(B))}function ne(B,ve){let be=h.get(ve);be===void 0&&(be=new WeakMap,h.set(ve,be));let De=be.get(B);De===void 0&&(De=s.getUniformBlockIndex(ve,B.name),be.set(B,De))}function he(B,ve){let De=h.get(ve).get(B);l.get(ve)!==De&&(s.uniformBlockBinding(ve,De,B.__bindingPointIndex),l.set(ve,De))}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Te=null,J={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,R=null,I=new ze(0,0,0),w=0,b=!1,y=null,E=null,F=null,G=null,H=null,fe.set(0,0,s.canvas.width,s.canvas.height),Ae.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:k,disable:ee,bindFramebuffer:ye,drawBuffers:ue,useProgram:Se,setBlending:Q,setMaterial:le,setFlipSided:q,setCullFace:j,setLineWidth:Me,setPolygonOffset:_e,setScissorTest:Ie,activeTexture:We,bindTexture:$e,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:te,texImage2D:xe,texImage3D:O,updateUBOMapping:ne,uniformBlockBinding:he,texStorage2D:Y,texStorage3D:se,texSubImage2D:de,texSubImage3D:Re,compressedTexSubImage2D:C,compressedTexSubImage3D:z,scissor:W,viewport:ie,reset:Pe}}function tg(s,t,n,i,r,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ee,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return p?new OffscreenCanvas(N,T):Ir("canvas")}function v(N,T,te){let de=1,Re=$e(N);if((Re.width>te||Re.height>te)&&(de=te/Math.max(Re.width,Re.height)),de<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let C=Math.floor(de*Re.width),z=Math.floor(de*Re.height);u===void 0&&(u=x(C,z));let Y=T?x(C,z):u;return Y.width=C,Y.height=z,Y.getContext("2d").drawImage(N,0,0,C,z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+C+"x"+z+")."),Y}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){s.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(N,T,te,de,Re=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let C=T;if(T===s.RED&&(te===s.FLOAT&&(C=s.R32F),te===s.HALF_FLOAT&&(C=s.R16F),te===s.UNSIGNED_BYTE&&(C=s.R8)),T===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(C=s.R8UI),te===s.UNSIGNED_SHORT&&(C=s.R16UI),te===s.UNSIGNED_INT&&(C=s.R32UI),te===s.BYTE&&(C=s.R8I),te===s.SHORT&&(C=s.R16I),te===s.INT&&(C=s.R32I)),T===s.RG&&(te===s.FLOAT&&(C=s.RG32F),te===s.HALF_FLOAT&&(C=s.RG16F),te===s.UNSIGNED_BYTE&&(C=s.RG8)),T===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(C=s.RG8UI),te===s.UNSIGNED_SHORT&&(C=s.RG16UI),te===s.UNSIGNED_INT&&(C=s.RG32UI),te===s.BYTE&&(C=s.RG8I),te===s.SHORT&&(C=s.RG16I),te===s.INT&&(C=s.RG32I)),T===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(C=s.RGB8UI),te===s.UNSIGNED_SHORT&&(C=s.RGB16UI),te===s.UNSIGNED_INT&&(C=s.RGB32UI),te===s.BYTE&&(C=s.RGB8I),te===s.SHORT&&(C=s.RGB16I),te===s.INT&&(C=s.RGB32I)),T===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(C=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(C=s.RGBA16UI),te===s.UNSIGNED_INT&&(C=s.RGBA32UI),te===s.BYTE&&(C=s.RGBA8I),te===s.SHORT&&(C=s.RGBA16I),te===s.INT&&(C=s.RGBA32I)),T===s.RGB&&(te===s.UNSIGNED_INT_5_9_9_9_REV&&(C=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(C=s.R11F_G11F_B10F)),T===s.RGBA){let z=Re?vo:xt.getTransfer(de);te===s.FLOAT&&(C=s.RGBA32F),te===s.HALF_FLOAT&&(C=s.RGBA16F),te===s.UNSIGNED_BYTE&&(C=z===Mt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(C=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(C=s.RGB5_A1)}return(C===s.R16F||C===s.R32F||C===s.RG16F||C===s.RG32F||C===s.RGBA16F||C===s.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function _(N,T){let te;return N?T===null||T===Is||T===Hr?te=s.DEPTH24_STENCIL8:T===Ti?te=s.DEPTH32F_STENCIL8:T===kr&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Is||T===Hr?te=s.DEPTH_COMPONENT24:T===Ti?te=s.DEPTH_COMPONENT32F:T===kr&&(te=s.DEPTH_COMPONENT16),te}function A(N,T){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==vn&&N.minFilter!==Mi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function R(N){let T=N.target;T.removeEventListener("dispose",R),w(T),T.isVideoTexture&&f.delete(T)}function I(N){let T=N.target;T.removeEventListener("dispose",I),y(T)}function w(N){let T=i.get(N);if(T.__webglInit===void 0)return;let te=N.source,de=d.get(te);if(de){let Re=de[T.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&b(N),Object.keys(de).length===0&&d.delete(te)}i.remove(N)}function b(N){let T=i.get(N);s.deleteTexture(T.__webglTexture);let te=N.source,de=d.get(te);delete de[T.__cacheKey],a.memory.textures--}function y(N){let T=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Re=0;Re<T.__webglFramebuffer[de].length;Re++)s.deleteFramebuffer(T.__webglFramebuffer[de][Re]);else s.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)s.deleteFramebuffer(T.__webglFramebuffer[de]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=N.textures;for(let de=0,Re=te.length;de<Re;de++){let C=i.get(te[de]);C.__webglTexture&&(s.deleteTexture(C.__webglTexture),a.memory.textures--),i.remove(te[de])}i.remove(N)}let E=0;function F(){E=0}function G(){let N=E;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),E+=1,N}function H(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function V(N,T){let te=i.get(N);if(N.isVideoTexture&&Ie(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&te.__version!==N.version){let de=N.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(te,N,T);return}}else N.isExternalTexture&&(te.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+T)}function K(N,T){let te=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){D(te,N,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+T)}function pe(N,T){let te=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&te.__version!==N.version){D(te,N,T);return}n.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+T)}function oe(N,T){let te=i.get(N);if(N.version>0&&te.__version!==N.version){k(te,N,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+T)}let Te={[bs]:s.REPEAT,[Ms]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},J={[vn]:s.NEAREST,[Xf]:s.NEAREST_MIPMAP_NEAREST,[qo]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[Lc]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},Z={[$f]:s.NEVER,[td]:s.ALWAYS,[Jf]:s.LESS,[Vh]:s.LEQUAL,[Kf]:s.EQUAL,[ed]:s.GEQUAL,[jf]:s.GREATER,[Qf]:s.NOTEQUAL};function $(N,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Mi||T.magFilter===Lc||T.magFilter===qo||T.magFilter===Ps||T.minFilter===Mi||T.minFilter===Lc||T.minFilter===qo||T.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,Te[T.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Te[T.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Te[T.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,J[T.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==qo&&T.minFilter!==Ps||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let te=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function fe(N,T){let te=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",R));let de=T.source,Re=d.get(de);Re===void 0&&(Re={},d.set(de,Re));let C=H(T);if(C!==N.__cacheKey){Re[C]===void 0&&(Re[C]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,te=!0),Re[C].usedTimes++;let z=Re[N.__cacheKey];z!==void 0&&(Re[N.__cacheKey].usedTimes--,z.usedTimes===0&&b(T)),N.__cacheKey=C,N.__webglTexture=Re[C].texture}return te}function Ae(N,T,te){return Math.floor(Math.floor(N/te)/T)}function U(N,T,te,de){let C=N.updateRanges;if(C.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,te,de,T.data);else{C.sort((O,W)=>O.start-W.start);let z=0;for(let O=1;O<C.length;O++){let W=C[z],ie=C[O],ne=W.start+W.count,he=Ae(ie.start,T.width,4),Pe=Ae(W.start,T.width,4);ie.start<=ne+1&&he===Pe&&Ae(ie.start+ie.count-1,T.width,4)===he?W.count=Math.max(W.count,ie.start+ie.count-W.start):(++z,C[z]=ie)}C.length=z+1;let Y=s.getParameter(s.UNPACK_ROW_LENGTH),se=s.getParameter(s.UNPACK_SKIP_PIXELS),xe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let O=0,W=C.length;O<W;O++){let ie=C[O],ne=Math.floor(ie.start/4),he=Math.ceil(ie.count/4),Pe=ne%T.width,B=Math.floor(ne/T.width),ve=he,be=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pe),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),n.texSubImage2D(s.TEXTURE_2D,0,Pe,B,ve,be,te,de,T.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Y),s.pixelStorei(s.UNPACK_SKIP_PIXELS,se),s.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function D(N,T,te){let de=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=s.TEXTURE_3D);let Re=fe(N,T),C=T.source;n.bindTexture(de,N.__webglTexture,s.TEXTURE0+te);let z=i.get(C);if(C.version!==z.__version||Re===!0){n.activeTexture(s.TEXTURE0+te);let Y=xt.getPrimaries(xt.workingColorSpace),se=T.colorSpace===oi?null:xt.getPrimaries(T.colorSpace),xe=T.colorSpace===oi||Y===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let O=v(T.image,!1,r.maxTextureSize);O=We(T,O);let W=o.convert(T.format,T.colorSpace),ie=o.convert(T.type),ne=S(T.internalFormat,W,ie,T.colorSpace,T.isVideoTexture);$(de,T);let he,Pe=T.mipmaps,B=T.isVideoTexture!==!0,ve=z.__version===void 0||Re===!0,be=C.dataReady,De=A(T,O);if(T.isDepthTexture)ne=_(T.format===Wr,T.type),ve&&(B?n.texStorage2D(s.TEXTURE_2D,1,ne,O.width,O.height):n.texImage2D(s.TEXTURE_2D,0,ne,O.width,O.height,0,W,ie,null));else if(T.isDataTexture)if(Pe.length>0){B&&ve&&n.texStorage2D(s.TEXTURE_2D,De,ne,Pe[0].width,Pe[0].height);for(let Ce=0,ce=Pe.length;Ce<ce;Ce++)he=Pe[Ce],B?be&&n.texSubImage2D(s.TEXTURE_2D,Ce,0,0,he.width,he.height,W,ie,he.data):n.texImage2D(s.TEXTURE_2D,Ce,ne,he.width,he.height,0,W,ie,he.data);T.generateMipmaps=!1}else B?(ve&&n.texStorage2D(s.TEXTURE_2D,De,ne,O.width,O.height),be&&U(T,O,W,ie)):n.texImage2D(s.TEXTURE_2D,0,ne,O.width,O.height,0,W,ie,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&ve&&n.texStorage3D(s.TEXTURE_2D_ARRAY,De,ne,Pe[0].width,Pe[0].height,O.depth);for(let Ce=0,ce=Pe.length;Ce<ce;Ce++)if(he=Pe[Ce],T.format!==ri)if(W!==null)if(B){if(be)if(T.layerUpdates.size>0){let Oe=Jh(he.width,he.height,T.format,T.type);for(let Ye of T.layerUpdates){let ft=he.data.subarray(Ye*Oe/he.data.BYTES_PER_ELEMENT,(Ye+1)*Oe/he.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,Ye,he.width,he.height,1,W,ft)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,he.width,he.height,O.depth,W,he.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ce,ne,he.width,he.height,O.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?be&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,Ce,0,0,0,he.width,he.height,O.depth,W,ie,he.data):n.texImage3D(s.TEXTURE_2D_ARRAY,Ce,ne,he.width,he.height,O.depth,0,W,ie,he.data)}else{B&&ve&&n.texStorage2D(s.TEXTURE_2D,De,ne,Pe[0].width,Pe[0].height);for(let Ce=0,ce=Pe.length;Ce<ce;Ce++)he=Pe[Ce],T.format!==ri?W!==null?B?be&&n.compressedTexSubImage2D(s.TEXTURE_2D,Ce,0,0,he.width,he.height,W,he.data):n.compressedTexImage2D(s.TEXTURE_2D,Ce,ne,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?be&&n.texSubImage2D(s.TEXTURE_2D,Ce,0,0,he.width,he.height,W,ie,he.data):n.texImage2D(s.TEXTURE_2D,Ce,ne,he.width,he.height,0,W,ie,he.data)}else if(T.isDataArrayTexture)if(B){if(ve&&n.texStorage3D(s.TEXTURE_2D_ARRAY,De,ne,O.width,O.height,O.depth),be)if(T.layerUpdates.size>0){let Ce=Jh(O.width,O.height,T.format,T.type);for(let ce of T.layerUpdates){let Oe=O.data.subarray(ce*Ce/O.data.BYTES_PER_ELEMENT,(ce+1)*Ce/O.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,O.width,O.height,1,W,ie,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,W,ie,O.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,ne,O.width,O.height,O.depth,0,W,ie,O.data);else if(T.isData3DTexture)B?(ve&&n.texStorage3D(s.TEXTURE_3D,De,ne,O.width,O.height,O.depth),be&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,W,ie,O.data)):n.texImage3D(s.TEXTURE_3D,0,ne,O.width,O.height,O.depth,0,W,ie,O.data);else if(T.isFramebufferTexture){if(ve)if(B)n.texStorage2D(s.TEXTURE_2D,De,ne,O.width,O.height);else{let Ce=O.width,ce=O.height;for(let Oe=0;Oe<De;Oe++)n.texImage2D(s.TEXTURE_2D,Oe,ne,Ce,ce,0,W,ie,null),Ce>>=1,ce>>=1}}else if(Pe.length>0){if(B&&ve){let Ce=$e(Pe[0]);n.texStorage2D(s.TEXTURE_2D,De,ne,Ce.width,Ce.height)}for(let Ce=0,ce=Pe.length;Ce<ce;Ce++)he=Pe[Ce],B?be&&n.texSubImage2D(s.TEXTURE_2D,Ce,0,0,W,ie,he):n.texImage2D(s.TEXTURE_2D,Ce,ne,W,ie,he);T.generateMipmaps=!1}else if(B){if(ve){let Ce=$e(O);n.texStorage2D(s.TEXTURE_2D,De,ne,Ce.width,Ce.height)}be&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,W,ie,O)}else n.texImage2D(s.TEXTURE_2D,0,ne,W,ie,O);g(T)&&m(de),z.__version=C.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function k(N,T,te){if(T.image.length!==6)return;let de=fe(N,T),Re=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+te);let C=i.get(Re);if(Re.version!==C.__version||de===!0){n.activeTexture(s.TEXTURE0+te);let z=xt.getPrimaries(xt.workingColorSpace),Y=T.colorSpace===oi?null:xt.getPrimaries(T.colorSpace),se=T.colorSpace===oi||z===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let xe=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,W=[];for(let ce=0;ce<6;ce++)!xe&&!O?W[ce]=v(T.image[ce],!0,r.maxCubemapSize):W[ce]=O?T.image[ce].image:T.image[ce],W[ce]=We(T,W[ce]);let ie=W[0],ne=o.convert(T.format,T.colorSpace),he=o.convert(T.type),Pe=S(T.internalFormat,ne,he,T.colorSpace),B=T.isVideoTexture!==!0,ve=C.__version===void 0||de===!0,be=Re.dataReady,De=A(T,ie);$(s.TEXTURE_CUBE_MAP,T);let Ce;if(xe){B&&ve&&n.texStorage2D(s.TEXTURE_CUBE_MAP,De,Pe,ie.width,ie.height);for(let ce=0;ce<6;ce++){Ce=W[ce].mipmaps;for(let Oe=0;Oe<Ce.length;Oe++){let Ye=Ce[Oe];T.format!==ri?ne!==null?B?be&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Ye.width,Ye.height,ne,Ye.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Pe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?be&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,0,0,Ye.width,Ye.height,ne,he,Ye.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe,Pe,Ye.width,Ye.height,0,ne,he,Ye.data)}}}else{if(Ce=T.mipmaps,B&&ve){Ce.length>0&&De++;let ce=$e(W[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,De,Pe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(O){B?be&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,W[ce].width,W[ce].height,ne,he,W[ce].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,W[ce].width,W[ce].height,0,ne,he,W[ce].data);for(let Oe=0;Oe<Ce.length;Oe++){let ft=Ce[Oe].image[ce].image;B?be&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,ft.width,ft.height,ne,he,ft.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Pe,ft.width,ft.height,0,ne,he,ft.data)}}else{B?be&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ne,he,W[ce]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,ne,he,W[ce]);for(let Oe=0;Oe<Ce.length;Oe++){let Ye=Ce[Oe];B?be&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,0,0,ne,he,Ye.image[ce]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Oe+1,Pe,ne,he,Ye.image[ce])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),C.__version=Re.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ee(N,T,te,de,Re,C){let z=o.convert(te.format,te.colorSpace),Y=o.convert(te.type),se=S(te.internalFormat,z,Y,te.colorSpace),xe=i.get(T),O=i.get(te);if(O.__renderTarget=T,!xe.__hasExternalTextures){let W=Math.max(1,T.width>>C),ie=Math.max(1,T.height>>C);Re===s.TEXTURE_3D||Re===s.TEXTURE_2D_ARRAY?n.texImage3D(Re,C,se,W,ie,T.depth,0,z,Y,null):n.texImage2D(Re,C,se,W,ie,0,z,Y,null)}n.bindFramebuffer(s.FRAMEBUFFER,N),_e(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,Re,O.__webglTexture,0,Me(T)):(Re===s.TEXTURE_2D||Re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,Re,O.__webglTexture,C),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(N,T,te){if(s.bindRenderbuffer(s.RENDERBUFFER,N),T.depthBuffer){let de=T.depthTexture,Re=de&&de.isDepthTexture?de.type:null,C=_(T.stencilBuffer,Re),z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=Me(T);_e(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Y,C,T.width,T.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,C,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,C,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,N)}else{let de=T.textures;for(let Re=0;Re<de.length;Re++){let C=de[Re],z=o.convert(C.format,C.colorSpace),Y=o.convert(C.type),se=S(C.internalFormat,z,Y,C.colorSpace),xe=Me(T);te&&_e(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,se,T.width,T.height):_e(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe,se,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,se,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ue(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=i.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let Re=de.__webglTexture,C=Me(T);if(T.depthTexture.format===Pr)_e(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0,C):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0);else if(T.depthTexture.format===Wr)_e(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0,C):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function Se(N){let T=i.get(N),te=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let de=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let Re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",Re)};de.addEventListener("dispose",Re),T.__depthDisposeCallback=Re}T.__boundDepthTexture=de}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let de=N.texture.mipmaps;de&&de.length>0?ue(T.__webglFramebuffer[0],N):ue(T.__webglFramebuffer,N)}else if(te){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=s.createRenderbuffer(),ye(T.__webglDepthbuffer[de],N,!1);else{let Re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,C)}}else{let de=N.texture.mipmaps;if(de&&de.length>0?n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ye(T.__webglDepthbuffer,N,!1);else{let Re=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,C)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(N,T,te){let de=i.get(N);T!==void 0&&ee(de.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Se(N)}function L(N){let T=N.texture,te=i.get(N),de=i.get(T);N.addEventListener("dispose",I);let Re=N.textures,C=N.isWebGLCubeRenderTarget===!0,z=Re.length>1;if(z||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=T.version,a.memory.textures++),C){te.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer[Y]=[];for(let se=0;se<T.mipmaps.length;se++)te.__webglFramebuffer[Y][se]=s.createFramebuffer()}else te.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){te.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)te.__webglFramebuffer[Y]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(z)for(let Y=0,se=Re.length;Y<se;Y++){let xe=i.get(Re[Y]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&_e(N)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Y=0;Y<Re.length;Y++){let se=Re[Y];te.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Y]);let xe=o.convert(se.format,se.colorSpace),O=o.convert(se.type),W=S(se.internalFormat,xe,O,se.colorSpace,N.isXRRenderTarget===!0),ie=Me(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,ie,W,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,te.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(te.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(C){n.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),$(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ee(te.__webglFramebuffer[Y][se],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,se);else ee(te.__webglFramebuffer[Y],N,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);g(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(z){for(let Y=0,se=Re.length;Y<se;Y++){let xe=Re[Y],O=i.get(xe),W=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(W,O.__webglTexture),$(W,xe),ee(te.__webglFramebuffer,N,xe,s.COLOR_ATTACHMENT0+Y,W,0),g(xe)&&m(W)}n.unbindTexture()}else{let Y=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Y,de.__webglTexture),$(Y,T),T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)ee(te.__webglFramebuffer[se],N,T,s.COLOR_ATTACHMENT0,Y,se);else ee(te.__webglFramebuffer,N,T,s.COLOR_ATTACHMENT0,Y,0);g(T)&&m(Y),n.unbindTexture()}N.depthBuffer&&Se(N)}function Q(N){let T=N.textures;for(let te=0,de=T.length;te<de;te++){let Re=T[te];if(g(Re)){let C=M(N),z=i.get(Re).__webglTexture;n.bindTexture(C,z),m(C),n.unbindTexture()}}}let le=[],q=[];function j(N){if(N.samples>0){if(_e(N)===!1){let T=N.textures,te=N.width,de=N.height,Re=s.COLOR_BUFFER_BIT,C=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,z=i.get(N),Y=T.length>1;if(Y)for(let xe=0;xe<T.length;xe++)n.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let se=N.texture.mipmaps;se&&se.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Re|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Re|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let O=i.get(T[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,O,0)}s.blitFramebuffer(0,0,te,de,0,0,te,de,Re,s.NEAREST),l===!0&&(le.length=0,q.length=0,le.push(s.COLOR_ATTACHMENT0+xe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(le.push(C),q.push(C),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let xe=0;xe<T.length;xe++){n.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,z.__webglColorRenderbuffer[xe]);let O=i.get(T[xe]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,O,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let T=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Me(N){return Math.min(r.maxSamples,N.samples)}function _e(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(N){let T=a.render.frame;f.get(N)!==T&&(f.set(N,T),N.update())}function We(N,T){let te=N.colorSpace,de=N.format,Re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||te!==qs&&te!==oi&&(xt.getTransfer(te)===Mt?(de!==ri||Re!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),T}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=K,this.setTexture3D=pe,this.setTextureCube=oe,this.rebindTextures=Ue,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=_e}function ng(s,t){function n(i,r=oi){let o,a=xt.getTransfer(r);if(i===wi)return s.UNSIGNED_BYTE;if(i===Nc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return s.BYTE;if(i===Nh)return s.SHORT;if(i===kr)return s.UNSIGNED_SHORT;if(i===Uc)return s.INT;if(i===Is)return s.UNSIGNED_INT;if(i===Ti)return s.FLOAT;if(i===Vr)return s.HALF_FLOAT;if(i===Oh)return s.ALPHA;if(i===zh)return s.RGB;if(i===ri)return s.RGBA;if(i===Pr)return s.DEPTH_COMPONENT;if(i===Wr)return s.DEPTH_STENCIL;if(i===Fc)return s.RED;if(i===Oc)return s.RED_INTEGER;if(i===Gh)return s.RG;if(i===zc)return s.RG_INTEGER;if(i===Gc)return s.RGBA_INTEGER;if(i===Yo||i===Zo||i===$o||i===Jo)if(a===Mt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Vc||i===Hc||i===Wc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===qc||i===Yc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Xc||i===qc)return a===Mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===cl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Zc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===hl||i===ul)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ll)return a===Mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===fl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}var ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Dt({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Le(new mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Qi{constructor(t,n){super();let i=this,r=null,o=1,a=null,c="local-floor",l=1,h=null,f=null,u=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new hu,m={},M=n.getContextAttributes(),S=null,_=null,A=[],R=[],I=new Ee,w=null,b=new xn;b.viewport=new Ct;let y=new xn;y.viewport=new Ct;let E=[b,y],F=new Mc,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let k=A[D];return k===void 0&&(k=new Nr,A[D]=k),k.getTargetRaySpace()},this.getControllerGrip=function(D){let k=A[D];return k===void 0&&(k=new Nr,A[D]=k),k.getGripSpace()},this.getHand=function(D){let k=A[D];return k===void 0&&(k=new Nr,A[D]=k),k.getHandSpace()};function V(D){let k=R.indexOf(D.inputSource);if(k===-1)return;let ee=A[k];ee!==void 0&&(ee.update(D.inputSource,D.frame,h||a),ee.dispatchEvent({type:D.type,data:D.inputSource}))}function K(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",pe);for(let D=0;D<A.length;D++){let k=R[D];k!==null&&(R[D]=null,A[D].disconnect(k))}G=null,H=null,g.reset();for(let D in m)delete m[D];t.setRenderTarget(S),p=null,d=null,u=null,r=null,_=null,U.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(D){h=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",K),r.addEventListener("inputsourceschange",pe),M.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ye=null,ue=null;M.depth&&(ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ee=M.stencil?Wr:Pr,ye=M.stencil?Hr:Is);let Se={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(Se),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ni(d.textureWidth,d.textureHeight,{format:ri,type:wi,depthTexture:new Po(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,ee),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:ri,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(c),U.setContext(r),U.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pe(D){for(let k=0;k<D.removed.length;k++){let ee=D.removed[k],ye=R.indexOf(ee);ye>=0&&(R[ye]=null,A[ye].disconnect(ee))}for(let k=0;k<D.added.length;k++){let ee=D.added[k],ye=R.indexOf(ee);if(ye===-1){for(let Se=0;Se<A.length;Se++)if(Se>=R.length){R.push(ee),ye=Se;break}else if(R[Se]===null){R[Se]=ee,ye=Se;break}if(ye===-1)break}let ue=A[ye];ue&&ue.connect(ee)}}let oe=new X,Te=new X;function J(D,k,ee){oe.setFromMatrixPosition(k.matrixWorld),Te.setFromMatrixPosition(ee.matrixWorld);let ye=oe.distanceTo(Te),ue=k.projectionMatrix.elements,Se=ee.projectionMatrix.elements,Ue=ue[14]/(ue[10]-1),L=ue[14]/(ue[10]+1),Q=(ue[9]+1)/ue[5],le=(ue[9]-1)/ue[5],q=(ue[8]-1)/ue[0],j=(Se[8]+1)/Se[0],Me=Ue*q,_e=Ue*j,Ie=ye/(-q+j),We=Ie*-q;if(k.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(We),D.translateZ(Ie),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),ue[10]===-1)D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let $e=Ue+Ie,N=L+Ie,T=Me-We,te=_e+(ye-We),de=Q*L/N*$e,Re=le*L/N*$e;D.projectionMatrix.makePerspective(T,te,de,Re,$e,N),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function Z(D,k){k===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(k.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;let k=D.near,ee=D.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),F.near=y.near=b.near=k,F.far=y.far=b.far=ee,(G!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,H=F.far),F.layers.mask=D.layers.mask|6,b.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;let ye=D.parent,ue=F.cameras;Z(F,ye);for(let Se=0;Se<ue.length;Se++)Z(ue[Se],ye);ue.length===2?J(F,b,y):F.projectionMatrix.copy(b.projectionMatrix),$(D,F,ye)};function $(D,k,ee){ee===null?D.matrix.copy(k.matrixWorld):(D.matrix.copy(ee.matrixWorld),D.matrix.invert(),D.matrix.multiply(k.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(k.projectionMatrix),D.projectionMatrixInverse.copy(k.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Za*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(D){return m[D]};let fe=null;function Ae(D,k){if(f=k.getViewerPose(h||a),x=k,f!==null){let ee=f.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ye=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,ye=!0);for(let L=0;L<ee.length;L++){let Q=ee[L],le=null;if(p!==null)le=p.getViewport(Q);else{let j=u.getViewSubImage(d,Q);le=j.viewport,L===0&&(t.setRenderTargetTextures(_,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(_))}let q=E[L];q===void 0&&(q=new xn,q.layers.enable(L),q.viewport=new Ct,E[L]=q),q.matrix.fromArray(Q.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Q.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(le.x,le.y,le.width,le.height),L===0&&(F.matrix.copy(q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ye===!0&&F.cameras.push(q)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let L=u.getDepthInformation(ee[0]);L&&L.isValid&&L.texture&&g.init(L,r.renderState)}if(ue&&ue.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<ee.length;L++){let Q=ee[L].camera;if(Q){let le=m[Q];le||(le=new Io,m[Q]=le);let q=u.getCameraImage(Q);le.sourceTexture=q}}}}for(let ee=0;ee<A.length;ee++){let ye=R[ee],ue=A[ee];ye!==null&&ue!==void 0&&ue.update(ye,k,h||a)}fe&&fe(D,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),x=null}let U=new Nd;U.setAnimationLoop(Ae),this.setAnimationLoop=function(D){fe=D},this.dispose=function(){}}},er=new wn,rg=new it;function og(s,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,qh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,S,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),f(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(o(g,m),x(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(er)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ag(s,t,n,i){let r={},o={},a=[],c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let _=S.program;i.uniformBlockBinding(M,_)}function h(M,S){let _=r[M.id];_===void 0&&(x(M),_=f(M),r[M.id]=_,M.addEventListener("dispose",g));let A=S.program;i.updateUBOMapping(M,A);let R=t.render.frame;o[M.id]!==R&&(d(M),o[M.id]=R)}function f(M){let S=u();M.__bindingPointIndex=S;let _=s.createBuffer(),A=M.__size,R=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<c;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=r[M.id],_=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let R=0,I=_.length;R<I;R++){let w=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,y=w.length;b<y;b++){let E=w[b];if(p(E,R,b,A)===!0){let F=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],H=0;for(let V=0;V<G.length;V++){let K=G[V],pe=v(K);typeof K=="number"||typeof K=="boolean"?(E.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,F+H,E.__data)):K.isMatrix3?(E.__data[0]=K.elements[0],E.__data[1]=K.elements[1],E.__data[2]=K.elements[2],E.__data[3]=0,E.__data[4]=K.elements[3],E.__data[5]=K.elements[4],E.__data[6]=K.elements[5],E.__data[7]=0,E.__data[8]=K.elements[6],E.__data[9]=K.elements[7],E.__data[10]=K.elements[8],E.__data[11]=0):(K.toArray(E.__data,H),H+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,S,_,A){let R=M.value,I=S+"_"+_;if(A[I]===void 0)return typeof R=="number"||typeof R=="boolean"?A[I]=R:A[I]=R.clone(),!0;{let w=A[I];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return A[I]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function x(M){let S=M.uniforms,_=0,A=16;for(let I=0,w=S.length;I<w;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,E=b.length;y<E;y++){let F=b[y],G=Array.isArray(F.value)?F.value:[F.value];for(let H=0,V=G.length;H<V;H++){let K=G[H],pe=v(K),oe=_%A,Te=oe%pe.boundary,J=oe+Te;_+=Te,J!==0&&A-J<pe.storage&&(_+=A-J),F.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=pe.storage}}}let R=_%A;return R>0&&(_+=A-R),M.__size=_,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(r[S.id]),delete r[S.id],delete o[S.id]}function m(){for(let M in r)s.deleteBuffer(r[M]);a=[],r={},o={}}return{bind:l,update:h,dispose:m}}var yl=class{constructor(t={}){let{canvas:n=nd(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,M=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=ln;let R=0,I=0,w=null,b=-1,y=null,E=new Ct,F=new Ct,G=null,H=new ze(0),V=0,K=n.width,pe=n.height,oe=1,Te=null,J=null,Z=new Ct(0,0,K,pe),$=new Ct(0,0,K,pe),fe=!1,Ae=new Ts,U=!1,D=!1,k=new it,ee=new X,ye=new Ct,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ue(){return w===null?oe:1}let L=i;function Q(P,re){return n.getContext(P,re)}try{let P={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",be,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",Ce,!1),L===null){let re="webgl2";if(L=Q(re,P),L===null)throw Q(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let le,q,j,Me,_e,Ie,We,$e,N,T,te,de,Re,C,z,Y,se,xe,O,W,ie,ne,he,Pe;function B(){le=new T2(L),le.init(),ne=new ng(L,le),q=new v2(L,le,t,ne),j=new eg(L,le),q.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),Me=new C2(L),_e=new k3,Ie=new tg(L,le,j,_e,q,ne,Me),We=new _2(_),$e=new w2(_),N=new Up(L),he=new g2(L,N),T=new E2(L,N,Me,he),te=new P2(L,T,N,Me),O=new R2(L,q,Ie),Y=new y2(_e),de=new G3(_,We,$e,le,q,he,Y),Re=new og(_,_e),C=new H3,z=new $3(le),xe=new m2(_,We,$e,j,te,p,l),se=new j3(_,te,q),Pe=new ag(L,Me,q,j),W=new x2(L,le,Me),ie=new A2(L,le,Me),Me.programs=de.programs,_.capabilities=q,_.extensions=le,_.properties=_e,_.renderLists=C,_.shadowMap=se,_.state=j,_.info=Me}B();let ve=new uu(_,L);this.xr=ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(P){P!==void 0&&(oe=P,this.setSize(K,pe,!1))},this.getSize=function(P){return P.set(K,pe)},this.setSize=function(P,re,me=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=P,pe=re,n.width=Math.floor(P*oe),n.height=Math.floor(re*oe),me===!0&&(n.style.width=P+"px",n.style.height=re+"px"),this.setViewport(0,0,P,re)},this.getDrawingBufferSize=function(P){return P.set(K*oe,pe*oe).floor()},this.setDrawingBufferSize=function(P,re,me){K=P,pe=re,oe=me,n.width=Math.floor(P*me),n.height=Math.floor(re*me),this.setViewport(0,0,P,re)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,re,me,ge){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,re,me,ge),j.viewport(E.copy(Z).multiplyScalar(oe).round())},this.getScissor=function(P){return P.copy($)},this.setScissor=function(P,re,me,ge){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,re,me,ge),j.scissor(F.copy($).multiplyScalar(oe).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){j.setScissorTest(fe=P)},this.setOpaqueSort=function(P){Te=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(P=!0,re=!0,me=!0){let ge=0;if(P){let ae=!1;if(w!==null){let Fe=w.texture.format;ae=Fe===Gc||Fe===zc||Fe===Oc}if(ae){let Fe=w.texture.type,Xe=Fe===wi||Fe===Is||Fe===kr||Fe===Hr||Fe===Nc||Fe===Bc,Je=xe.getClearColor(),Ze=xe.getClearAlpha(),nt=Je.r,st=Je.g,Qe=Je.b;Xe?(x[0]=nt,x[1]=st,x[2]=Qe,x[3]=Ze,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=nt,v[1]=st,v[2]=Qe,v[3]=Ze,L.clearBufferiv(L.COLOR,0,v))}else ge|=L.COLOR_BUFFER_BIT}re&&(ge|=L.DEPTH_BUFFER_BIT),me&&(ge|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",Ce,!1),xe.dispose(),C.dispose(),z.dispose(),_e.dispose(),We.dispose(),$e.dispose(),te.dispose(),he.dispose(),Pe.dispose(),de.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Ri),ve.removeEventListener("sessionend",Pu),Fs.stop()};function be(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=Me.autoReset,re=se.enabled,me=se.autoUpdate,ge=se.needsUpdate,ae=se.type;B(),Me.autoReset=P,se.enabled=re,se.autoUpdate=me,se.needsUpdate=ge,se.type=ae}function Ce(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ce(P){let re=P.target;re.removeEventListener("dispose",ce),Oe(re)}function Oe(P){Ye(P),_e.remove(P)}function Ye(P){let re=_e.get(P).programs;re!==void 0&&(re.forEach(function(me){de.releaseProgram(me)}),P.isShaderMaterial&&de.releaseShaderCache(P))}this.renderBufferDirect=function(P,re,me,ge,ae,Fe){re===null&&(re=ue);let Xe=ae.isMesh&&ae.matrixWorld.determinant()<0,Je=d0(P,re,me,ge,ae);j.setMaterial(ge,Xe);let Ze=me.index,nt=1;if(ge.wireframe===!0){if(Ze=T.getWireframeAttribute(me),Ze===void 0)return;nt=2}let st=me.drawRange,Qe=me.attributes.position,dt=st.start*nt,St=(st.start+st.count)*nt;Fe!==null&&(dt=Math.max(dt,Fe.start*nt),St=Math.min(St,(Fe.start+Fe.count)*nt)),Ze!==null?(dt=Math.max(dt,0),St=Math.min(St,Ze.count)):Qe!=null&&(dt=Math.max(dt,0),St=Math.min(St,Qe.count));let kt=St-dt;if(kt<0||kt===1/0)return;he.setup(ae,ge,Je,me,Ze);let Pt,Et=W;if(Ze!==null&&(Pt=N.get(Ze),Et=ie,Et.setIndex(Pt)),ae.isMesh)ge.wireframe===!0?(j.setLineWidth(ge.wireframeLinewidth*Ue()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(ae.isLine){let et=ge.linewidth;et===void 0&&(et=1),j.setLineWidth(et*Ue()),ae.isLineSegments?Et.setMode(L.LINES):ae.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else ae.isPoints?Et.setMode(L.POINTS):ae.isSprite&&Et.setMode(L.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Et.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let et=ae._multiDrawStarts,Ft=ae._multiDrawCounts,vt=ae._multiDrawCount,On=Ze?N.get(Ze).bytesPerElement:1,hr=_e.get(ge).currentProgram.getUniforms();for(let zn=0;zn<vt;zn++)hr.setValue(L,"_gl_DrawID",zn),Et.render(et[zn]/On,Ft[zn])}else if(ae.isInstancedMesh)Et.renderInstances(dt,kt,ae.count);else if(me.isInstancedBufferGeometry){let et=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ft=Math.min(me.instanceCount,et);Et.renderInstances(dt,kt,Ft)}else Et.render(dt,kt)};function ft(P,re,me){P.transparent===!0&&P.side===ut&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,ua(P,re,me),P.side=ji,P.needsUpdate=!0,ua(P,re,me),P.side=ut):ua(P,re,me)}this.compile=function(P,re,me=null){me===null&&(me=P),m=z.get(me),m.init(re),S.push(m),me.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),P!==me&&P.traverseVisible(function(ae){ae.isLight&&ae.layers.test(re.layers)&&(m.pushLight(ae),ae.castShadow&&m.pushShadow(ae))}),m.setupLights();let ge=new Set;return P.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Fe=ae.material;if(Fe)if(Array.isArray(Fe))for(let Xe=0;Xe<Fe.length;Xe++){let Je=Fe[Xe];ft(Je,me,ae),ge.add(Je)}else ft(Fe,me,ae),ge.add(Fe)}),m=S.pop(),ge},this.compileAsync=function(P,re,me=null){let ge=this.compile(P,re,me);return new Promise(ae=>{function Fe(){if(ge.forEach(function(Xe){_e.get(Xe).currentProgram.isReady()&&ge.delete(Xe)}),ge.size===0){ae(P);return}setTimeout(Fe,10)}le.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let pt=null;function gi(P){pt&&pt(P)}function Ri(){Fs.stop()}function Pu(){Fs.start()}let Fs=new Nd;Fs.setAnimationLoop(gi),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(P){pt=P,ve.setAnimationLoop(P),P===null?Fs.stop():Fs.start()},ve.addEventListener("sessionstart",Ri),ve.addEventListener("sessionend",Pu),this.render=function(P,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(re),re=ve.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,re,w),m=z.get(P,S.length),m.init(re),S.push(m),k.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),Ae.setFromProjectionMatrix(k,_i,re.reversedDepth),D=this.localClippingEnabled,U=Y.init(this.clippingPlanes,D),g=C.get(P,M.length),g.init(),M.push(g),ve.enabled===!0&&ve.isPresenting===!0){let Fe=_.xr.getDepthSensingMesh();Fe!==null&&zl(Fe,re,-1/0,_.sortObjects)}zl(P,re,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Te,J),Se=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Se&&xe.addToRenderList(g,P),this.info.render.frame++,U===!0&&Y.beginShadows();let me=m.state.shadowsArray;se.render(me,P,re),U===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,ae=g.transmissive;if(m.setupLights(),re.isArrayCamera){let Fe=re.cameras;if(ae.length>0)for(let Xe=0,Je=Fe.length;Xe<Je;Xe++){let Ze=Fe[Xe];Du(ge,ae,P,Ze)}Se&&xe.render(P);for(let Xe=0,Je=Fe.length;Xe<Je;Xe++){let Ze=Fe[Xe];Iu(g,P,Ze,Ze.viewport)}}else ae.length>0&&Du(ge,ae,P,re),Se&&xe.render(P),Iu(g,P,re);w!==null&&I===0&&(Ie.updateMultisampleRenderTarget(w),Ie.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,re),he.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],U===!0&&Y.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function zl(P,re,me,ge){if(P.visible===!1)return;if(P.layers.test(re.layers)){if(P.isGroup)me=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(re);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ae.intersectsSprite(P)){ge&&ye.setFromMatrixPosition(P.matrixWorld).applyMatrix4(k);let Xe=te.update(P),Je=P.material;Je.visible&&g.push(P,Xe,Je,me,ye.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ae.intersectsObject(P))){let Xe=te.update(P),Je=P.material;if(ge&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ye.copy(P.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ye.copy(Xe.boundingSphere.center)),ye.applyMatrix4(P.matrixWorld).applyMatrix4(k)),Array.isArray(Je)){let Ze=Xe.groups;for(let nt=0,st=Ze.length;nt<st;nt++){let Qe=Ze[nt],dt=Je[Qe.materialIndex];dt&&dt.visible&&g.push(P,Xe,dt,me,ye.z,Qe)}}else Je.visible&&g.push(P,Xe,Je,me,ye.z,null)}}let Fe=P.children;for(let Xe=0,Je=Fe.length;Xe<Je;Xe++)zl(Fe[Xe],re,me,ge)}function Iu(P,re,me,ge){let ae=P.opaque,Fe=P.transmissive,Xe=P.transparent;m.setupLightsView(me),U===!0&&Y.setGlobalState(_.clippingPlanes,me),ge&&j.viewport(E.copy(ge)),ae.length>0&&ha(ae,re,me),Fe.length>0&&ha(Fe,re,me),Xe.length>0&&ha(Xe,re,me),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Du(P,re,me,ge){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ge.id]===void 0&&(m.state.transmissionRenderTarget[ge.id]=new ni(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Vr:wi,minFilter:Ps,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Fe=m.state.transmissionRenderTarget[ge.id],Xe=ge.viewport||E;Fe.setSize(Xe.z*_.transmissionResolutionScale,Xe.w*_.transmissionResolutionScale);let Je=_.getRenderTarget(),Ze=_.getActiveCubeFace(),nt=_.getActiveMipmapLevel();_.setRenderTarget(Fe),_.getClearColor(H),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Se&&xe.render(me);let st=_.toneMapping;_.toneMapping=rs;let Qe=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),m.setupLightsView(ge),U===!0&&Y.setGlobalState(_.clippingPlanes,ge),ha(P,me,ge),Ie.updateMultisampleRenderTarget(Fe),Ie.updateRenderTargetMipmap(Fe),le.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let St=0,kt=re.length;St<kt;St++){let Pt=re[St],Et=Pt.object,et=Pt.geometry,Ft=Pt.material,vt=Pt.group;if(Ft.side===ut&&Et.layers.test(ge.layers)){let On=Ft.side;Ft.side=jt,Ft.needsUpdate=!0,Lu(Et,me,ge,et,Ft,vt),Ft.side=On,Ft.needsUpdate=!0,dt=!0}}dt===!0&&(Ie.updateMultisampleRenderTarget(Fe),Ie.updateRenderTargetMipmap(Fe))}_.setRenderTarget(Je,Ze,nt),_.setClearColor(H,V),Qe!==void 0&&(ge.viewport=Qe),_.toneMapping=st}function ha(P,re,me){let ge=re.isScene===!0?re.overrideMaterial:null;for(let ae=0,Fe=P.length;ae<Fe;ae++){let Xe=P[ae],Je=Xe.object,Ze=Xe.geometry,nt=Xe.group,st=Xe.material;st.allowOverride===!0&&ge!==null&&(st=ge),Je.layers.test(me.layers)&&Lu(Je,re,me,Ze,st,nt)}}function Lu(P,re,me,ge,ae,Fe){P.onBeforeRender(_,re,me,ge,ae,Fe),P.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ae.onBeforeRender(_,re,me,ge,P,Fe),ae.transparent===!0&&ae.side===ut&&ae.forceSinglePass===!1?(ae.side=jt,ae.needsUpdate=!0,_.renderBufferDirect(me,re,ge,ae,P,Fe),ae.side=ji,ae.needsUpdate=!0,_.renderBufferDirect(me,re,ge,ae,P,Fe),ae.side=ut):_.renderBufferDirect(me,re,ge,ae,P,Fe),P.onAfterRender(_,re,me,ge,ae,Fe)}function ua(P,re,me){re.isScene!==!0&&(re=ue);let ge=_e.get(P),ae=m.state.lights,Fe=m.state.shadowsArray,Xe=ae.state.version,Je=de.getParameters(P,ae.state,Fe,re,me),Ze=de.getProgramCacheKey(Je),nt=ge.programs;ge.environment=P.isMeshStandardMaterial?re.environment:null,ge.fog=re.fog,ge.envMap=(P.isMeshStandardMaterial?$e:We).get(P.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&P.envMap===null?re.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",ce),nt=new Map,ge.programs=nt);let st=nt.get(Ze);if(st!==void 0){if(ge.currentProgram===st&&ge.lightsStateVersion===Xe)return Nu(P,Je),st}else Je.uniforms=de.getUniforms(P),P.onBeforeCompile(Je,_),st=de.acquireProgram(Je,Ze),nt.set(Ze,st),ge.uniforms=Je.uniforms;let Qe=ge.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=Y.uniform),Nu(P,Je),ge.needsLights=m0(P),ge.lightsStateVersion=Xe,ge.needsLights&&(Qe.ambientLightColor.value=ae.state.ambient,Qe.lightProbe.value=ae.state.probe,Qe.directionalLights.value=ae.state.directional,Qe.directionalLightShadows.value=ae.state.directionalShadow,Qe.spotLights.value=ae.state.spot,Qe.spotLightShadows.value=ae.state.spotShadow,Qe.rectAreaLights.value=ae.state.rectArea,Qe.ltc_1.value=ae.state.rectAreaLTC1,Qe.ltc_2.value=ae.state.rectAreaLTC2,Qe.pointLights.value=ae.state.point,Qe.pointLightShadows.value=ae.state.pointShadow,Qe.hemisphereLights.value=ae.state.hemi,Qe.directionalShadowMap.value=ae.state.directionalShadowMap,Qe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Qe.spotShadowMap.value=ae.state.spotShadowMap,Qe.spotLightMatrix.value=ae.state.spotLightMatrix,Qe.spotLightMap.value=ae.state.spotLightMap,Qe.pointShadowMap.value=ae.state.pointShadowMap,Qe.pointShadowMatrix.value=ae.state.pointShadowMatrix),ge.currentProgram=st,ge.uniformsList=null,st}function Uu(P){if(P.uniformsList===null){let re=P.currentProgram.getUniforms();P.uniformsList=Yr.seqWithValue(re.seq,P.uniforms)}return P.uniformsList}function Nu(P,re){let me=_e.get(P);me.outputColorSpace=re.outputColorSpace,me.batching=re.batching,me.batchingColor=re.batchingColor,me.instancing=re.instancing,me.instancingColor=re.instancingColor,me.instancingMorph=re.instancingMorph,me.skinning=re.skinning,me.morphTargets=re.morphTargets,me.morphNormals=re.morphNormals,me.morphColors=re.morphColors,me.morphTargetsCount=re.morphTargetsCount,me.numClippingPlanes=re.numClippingPlanes,me.numIntersection=re.numClipIntersection,me.vertexAlphas=re.vertexAlphas,me.vertexTangents=re.vertexTangents,me.toneMapping=re.toneMapping}function d0(P,re,me,ge,ae){re.isScene!==!0&&(re=ue),Ie.resetTextureUnits();let Fe=re.fog,Xe=ge.isMeshStandardMaterial?re.environment:null,Je=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:qs,Ze=(ge.isMeshStandardMaterial?$e:We).get(ge.envMap||Xe),nt=ge.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,st=!!me.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),Qe=!!me.morphAttributes.position,dt=!!me.morphAttributes.normal,St=!!me.morphAttributes.color,kt=rs;ge.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(kt=_.toneMapping);let Pt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,et=_e.get(ge),Ft=m.state.lights;if(U===!0&&(D===!0||P!==y)){let Sn=P===y&&ge.id===b;Y.setState(ge,P,Sn)}let vt=!1;ge.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Ft.state.version||et.outputColorSpace!==Je||ae.isBatchedMesh&&et.batching===!1||!ae.isBatchedMesh&&et.batching===!0||ae.isBatchedMesh&&et.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&et.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&et.instancing===!1||!ae.isInstancedMesh&&et.instancing===!0||ae.isSkinnedMesh&&et.skinning===!1||!ae.isSkinnedMesh&&et.skinning===!0||ae.isInstancedMesh&&et.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&et.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&et.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&et.instancingMorph===!1&&ae.morphTexture!==null||et.envMap!==Ze||ge.fog===!0&&et.fog!==Fe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Y.numPlanes||et.numIntersection!==Y.numIntersection)||et.vertexAlphas!==nt||et.vertexTangents!==st||et.morphTargets!==Qe||et.morphNormals!==dt||et.morphColors!==St||et.toneMapping!==kt||et.morphTargetsCount!==Et)&&(vt=!0):(vt=!0,et.__version=ge.version);let On=et.currentProgram;vt===!0&&(On=ua(ge,re,ae));let hr=!1,zn=!1,no=!1,Ot=On.getUniforms(),Qn=et.uniforms;if(j.useProgram(On.program)&&(hr=!0,zn=!0,no=!0),ge.id!==b&&(b=ge.id,zn=!0),hr||y!==P){j.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ot.setValue(L,"projectionMatrix",P.projectionMatrix),Ot.setValue(L,"viewMatrix",P.matrixWorldInverse);let Rn=Ot.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,ee.setFromMatrixPosition(P.matrixWorld)),q.logarithmicDepthBuffer&&Ot.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Ot.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,zn=!0,no=!0)}if(ae.isSkinnedMesh){Ot.setOptional(L,ae,"bindMatrix"),Ot.setOptional(L,ae,"bindMatrixInverse");let Sn=ae.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ot.setValue(L,"boneTexture",Sn.boneTexture,Ie))}ae.isBatchedMesh&&(Ot.setOptional(L,ae,"batchingTexture"),Ot.setValue(L,"batchingTexture",ae._matricesTexture,Ie),Ot.setOptional(L,ae,"batchingIdTexture"),Ot.setValue(L,"batchingIdTexture",ae._indirectTexture,Ie),Ot.setOptional(L,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Ot.setValue(L,"batchingColorTexture",ae._colorsTexture,Ie));let ei=me.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&O.update(ae,me,On),(zn||et.receiveShadow!==ae.receiveShadow)&&(et.receiveShadow=ae.receiveShadow,Ot.setValue(L,"receiveShadow",ae.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(Qn.envMap.value=Ze,Qn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&re.environment!==null&&(Qn.envMapIntensity.value=re.environmentIntensity),zn&&(Ot.setValue(L,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&p0(Qn,no),Fe&&ge.fog===!0&&Re.refreshFogUniforms(Qn,Fe),Re.refreshMaterialUniforms(Qn,ge,oe,pe,m.state.transmissionRenderTarget[P.id]),Yr.upload(L,Uu(et),Qn,Ie)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(Yr.upload(L,Uu(et),Qn,Ie),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Ot.setValue(L,"center",ae.center),Ot.setValue(L,"modelViewMatrix",ae.modelViewMatrix),Ot.setValue(L,"normalMatrix",ae.normalMatrix),Ot.setValue(L,"modelMatrix",ae.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Sn=ge.uniformsGroups;for(let Rn=0,Gl=Sn.length;Rn<Gl;Rn++){let Os=Sn[Rn];Pe.update(Os,On),Pe.bind(Os,On)}}return On}function p0(P,re){P.ambientLightColor.needsUpdate=re,P.lightProbe.needsUpdate=re,P.directionalLights.needsUpdate=re,P.directionalLightShadows.needsUpdate=re,P.pointLights.needsUpdate=re,P.pointLightShadows.needsUpdate=re,P.spotLights.needsUpdate=re,P.spotLightShadows.needsUpdate=re,P.rectAreaLights.needsUpdate=re,P.hemisphereLights.needsUpdate=re}function m0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,re,me){let ge=_e.get(P);ge.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),_e.get(P.texture).__webglTexture=re,_e.get(P.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:me,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,re){let me=_e.get(P);me.__webglFramebuffer=re,me.__useDefaultFramebuffer=re===void 0};let g0=L.createFramebuffer();this.setRenderTarget=function(P,re=0,me=0){w=P,R=re,I=me;let ge=!0,ae=null,Fe=!1,Xe=!1;if(P){let Ze=_e.get(P);if(Ze.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(L.FRAMEBUFFER,null),ge=!1;else if(Ze.__webglFramebuffer===void 0)Ie.setupRenderTarget(P);else if(Ze.__hasExternalTextures)Ie.rebindTextures(P,_e.get(P.texture).__webglTexture,_e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Qe=P.depthTexture;if(Ze.__boundDepthTexture!==Qe){if(Qe!==null&&_e.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(P)}}let nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Xe=!0);let st=_e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[re])?ae=st[re][me]:ae=st[re],Fe=!0):P.samples>0&&Ie.useMultisampledRTT(P)===!1?ae=_e.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?ae=st[me]:ae=st,E.copy(P.viewport),F.copy(P.scissor),G=P.scissorTest}else E.copy(Z).multiplyScalar(oe).floor(),F.copy($).multiplyScalar(oe).floor(),G=fe;if(me!==0&&(ae=g0),j.bindFramebuffer(L.FRAMEBUFFER,ae)&&ge&&j.drawBuffers(P,ae),j.viewport(E),j.scissor(F),j.setScissorTest(G),Fe){let Ze=_e.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ze.__webglTexture,me)}else if(Xe){let Ze=re;for(let nt=0;nt<P.textures.length;nt++){let st=_e.get(P.textures[nt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+nt,st.__webglTexture,me,Ze)}}else if(P!==null&&me!==0){let Ze=_e.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ze.__webglTexture,me)}b=-1},this.readRenderTargetPixels=function(P,re,me,ge,ae,Fe,Xe,Je=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe]),Ze){j.bindFramebuffer(L.FRAMEBUFFER,Ze);try{let nt=P.textures[Je],st=nt.format,Qe=nt.type;if(!q.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=P.width-ge&&me>=0&&me<=P.height-ae&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Je),L.readPixels(re,me,ge,ae,ne.convert(st),ne.convert(Qe),Fe))}finally{let nt=w!==null?_e.get(w).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(P,re,me,ge,ae,Fe,Xe,Je=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=_e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ze=Ze[Xe]),Ze)if(re>=0&&re<=P.width-ge&&me>=0&&me<=P.height-ae){j.bindFramebuffer(L.FRAMEBUFFER,Ze);let nt=P.textures[Je],st=nt.format,Qe=nt.type;if(!q.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,dt),L.bufferData(L.PIXEL_PACK_BUFFER,Fe.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Je),L.readPixels(re,me,ge,ae,ne.convert(st),ne.convert(Qe),0);let St=w!==null?_e.get(w).__webglFramebuffer:null;j.bindFramebuffer(L.FRAMEBUFFER,St);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await id(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Fe),L.deleteBuffer(dt),L.deleteSync(kt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,re=null,me=0){let ge=Math.pow(2,-me),ae=Math.floor(P.image.width*ge),Fe=Math.floor(P.image.height*ge),Xe=re!==null?re.x:0,Je=re!==null?re.y:0;Ie.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,me,0,0,Xe,Je,ae,Fe),j.unbindTexture()};let x0=L.createFramebuffer(),v0=L.createFramebuffer();this.copyTextureToTexture=function(P,re,me=null,ge=null,ae=0,Fe=null){Fe===null&&(ae!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=ae,ae=0):Fe=0);let Xe,Je,Ze,nt,st,Qe,dt,St,kt,Pt=P.isCompressedTexture?P.mipmaps[Fe]:P.image;if(me!==null)Xe=me.max.x-me.min.x,Je=me.max.y-me.min.y,Ze=me.isBox3?me.max.z-me.min.z:1,nt=me.min.x,st=me.min.y,Qe=me.isBox3?me.min.z:0;else{let ei=Math.pow(2,-ae);Xe=Math.floor(Pt.width*ei),Je=Math.floor(Pt.height*ei),P.isDataArrayTexture?Ze=Pt.depth:P.isData3DTexture?Ze=Math.floor(Pt.depth*ei):Ze=1,nt=0,st=0,Qe=0}ge!==null?(dt=ge.x,St=ge.y,kt=ge.z):(dt=0,St=0,kt=0);let Et=ne.convert(re.format),et=ne.convert(re.type),Ft;re.isData3DTexture?(Ie.setTexture3D(re,0),Ft=L.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(Ie.setTexture2DArray(re,0),Ft=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(re,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,re.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,re.unpackAlignment);let vt=L.getParameter(L.UNPACK_ROW_LENGTH),On=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hr=L.getParameter(L.UNPACK_SKIP_PIXELS),zn=L.getParameter(L.UNPACK_SKIP_ROWS),no=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe);let Ot=P.isDataArrayTexture||P.isData3DTexture,Qn=re.isDataArrayTexture||re.isData3DTexture;if(P.isDepthTexture){let ei=_e.get(P),Sn=_e.get(re),Rn=_e.get(ei.__renderTarget),Gl=_e.get(Sn.__renderTarget);j.bindFramebuffer(L.READ_FRAMEBUFFER,Rn.__webglFramebuffer),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let Os=0;Os<Ze;Os++)Ot&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,ae,Qe+Os),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_e.get(re).__webglTexture,Fe,kt+Os)),L.blitFramebuffer(nt,st,Xe,Je,dt,St,Xe,Je,L.DEPTH_BUFFER_BIT,L.NEAREST);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ae!==0||P.isRenderTargetTexture||_e.has(P)){let ei=_e.get(P),Sn=_e.get(re);j.bindFramebuffer(L.READ_FRAMEBUFFER,x0),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,v0);for(let Rn=0;Rn<Ze;Rn++)Ot?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ei.__webglTexture,ae,Qe+Rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ei.__webglTexture,ae),Qn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,Fe,kt+Rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,Fe),ae!==0?L.blitFramebuffer(nt,st,Xe,Je,dt,St,Xe,Je,L.COLOR_BUFFER_BIT,L.NEAREST):Qn?L.copyTexSubImage3D(Ft,Fe,dt,St,kt+Rn,nt,st,Xe,Je):L.copyTexSubImage2D(Ft,Fe,dt,St,nt,st,Xe,Je);j.bindFramebuffer(L.READ_FRAMEBUFFER,null),j.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Ft,Fe,dt,St,kt,Xe,Je,Ze,Et,et,Pt.data):re.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,Fe,dt,St,kt,Xe,Je,Ze,Et,Pt.data):L.texSubImage3D(Ft,Fe,dt,St,kt,Xe,Je,Ze,Et,et,Pt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Fe,dt,St,Xe,Je,Et,et,Pt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Fe,dt,St,Pt.width,Pt.height,Et,Pt.data):L.texSubImage2D(L.TEXTURE_2D,Fe,dt,St,Xe,Je,Et,et,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,On),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,no),Fe===0&&re.generateMipmaps&&L.generateMipmap(Ft),j.unbindTexture()},this.initRenderTarget=function(P){_e.get(P).__webglFramebuffer===void 0&&Ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ie.setTextureCube(P,0):P.isData3DTexture?Ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ie.setTexture2DArray(P,0):Ie.setTexture2D(P,0),j.unbindTexture()},this.resetState=function(){R=0,I=0,w=null,j.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(t),n.unpackColorSpace=xt._getUnpackColorSpace()}};var Bt={};Bu(Bt,{AV:()=>on,GL_AV:()=>du,RODA:()=>Xn,RUIDO:()=>At,V:()=>fn,agua:()=>rr,arvore:()=>hg,aviao:()=>Dn,bosque:()=>as,caixas:()=>Zn,ceu:()=>qn,chao:()=>Ln,clamp:()=>ci,comAv:()=>Hd,cortina:()=>fg,fachada:()=>Yn,fatias:()=>bl,fumaca:()=>zi,funde:()=>wl,junta:()=>qt,luz:()=>En,luzGuia:()=>cg,mat:()=>ir,mergeGeometries:()=>yt,mix:()=>kd,mt:()=>_n,palmeiras:()=>jo,pinta:()=>Oi,pista:()=>Qo,planta:()=>ug,poeSombra:()=>sr,pontos:()=>or,predio:()=>Ai,quadras:()=>An,recebeSombra:()=>pu,silhueta:()=>Vd,sm:()=>$r,sombra:()=>ar,sorte:()=>os,tela:()=>_t});function yt(s,t=!1){let n=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),o={},a={},c=s[0].morphTargetsRelative,l=new ot,h=0;for(let f=0;f<s.length;++f){let u=s[f],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(n){let f=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+f);f+=s[d].attributes.position.count}l.setIndex(u)}for(let f in o){let u=Gd(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);let x=Gd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function Gd(s){let t,n,i,r=-1,o=0;for(let h=0;h<s.length;++h){let f=s[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*n}let a=new t(o),c=new wt(a,n,i),l=0;for(let h=0;h<s.length;++h){let f=s[h];if(f.isInterleavedBufferAttribute){let u=l/n;for(let d=0,p=f.count;d<p;d++)for(let x=0;x<n;x++){let v=f.getComponent(d,x);c.setComponent(d+u,x,v)}}else a.set(f.array,l);l+=f.count*n}return r!==void 0&&(c.gpuType=r),c}var fn=(...s)=>new X(...s),ci=(s,t=0,n=1)=>Math.min(n,Math.max(t,s)),$r=(s,t,n)=>(n=ci((n-s)/(t-s)),n*n*(3-2*n)),kd=(s,t,n)=>s+(t-s)*n,os=s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296,ir=(s,t={})=>new rt({color:s,roughness:.7,metalness:0,...t}),_t=(s,t,n)=>{let i=document.createElement("canvas");i.width=s,i.height=t,n(i.getContext("2d"),s,t);let r=new Ro(i);return r.colorSpace=ln,r.anisotropy=8,r},At=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let s="shadowmap_pars_fragment",t=ct[s],n=t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),i=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",n);n>0&&i>n&&(ct[s]=t.slice(0,n)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+t.slice(i))}function Oi(s,t,n){s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let i=new ze(t),r=s.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([i.r,i.g,i.b],a*3);return s.setAttribute("color",new wt(o,3)),s}var _n=(s=0,t=0,n=0,i=0,r=0,o=0,a=1)=>new it().compose(fn(s,t,n),new Ht().setFromEuler(new wn(i,r,o)),Array.isArray(a)?fn(...a):fn(a,a,a)),qt=(s,t={})=>new Le(yt(s),new rt({vertexColors:!0,roughness:.75,...t}));function Ml(s){let t=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=t.length,i=[],r=[];s.forEach(c=>t.forEach(([l,h])=>{let f=l*c.c,u=h*c.e;i.push(...c.v?[c.x+u,c.y,c.z-f]:[c.x,c.y+u,c.z-f])}));for(let c=0;c<s.length-1;c++)for(let l=0;l<n;l++){let h=c*n+l,f=c*n+(l+1)%n;r.push(h,f,h+n,f,f+n,h+n)}let o=(s.length-1)*n;for(let c=1;c<n-1;c++)r.push(o,o+c,o+c+1,0,c+1,c);let a=new ot;return a.setAttribute("position",new Ve(i,3)),a.setIndex(r),a.computeVertexNormals(),a}var Sl=()=>Sl.t??=_t(64,64,s=>{let t=s.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffffffb0"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,64,64)}),En=(s,t=.1)=>{let n=new Zt(new Jt({map:Sl(),color:s,blending:ss,transparent:!0,depthWrite:!1}));return n.scale.setScalar(t),n};function Dn({ca:s="#205B5B",cb:t="#E2AE53",nome:n="SAES",q:i=1}={}){let r=new at,o=56,a=2.1,c=.13,l=y=>{let E=ci(y/.13),F=ci((1-y)/.3);return c*Math.pow(Math.sin(Math.PI/2*E),.62)*(1-.93*Math.pow(1-F,1.7))},h=[];for(let y=0;y<=o;y++){let E=y/o;h.push(new Ee(Math.max(8e-4,l(1-E)),-a/2+a*E))}let f=new un(h,40);f.rotateX(Math.PI/2);let u=f.attributes.position;for(let y=0;y<u.count;y++){let E=(u.getZ(y)+a/2)/a;E<.3&&u.setY(y,u.getY(y)+Math.pow(1-E/.3,1.6)*.085)}f.computeVertexNormals();let d=_t(1024*i,2560*i,(y,E,F)=>{y.scale(i,i),E/=i,F/=i,y.fillStyle="#f7f8f8",y.fillRect(0,0,E,F),y.fillStyle="#c9d2d4",y.fillRect(0,0,E*.09,F),y.fillRect(E*.91,0,E*.09,F);for(let G of[1,-1]){let H=V=>E*(G>0?V:1-V);y.fillStyle=s,y.beginPath(),y.moveTo(H(.15),F*.2),y.lineTo(H(.2),F*.12),y.lineTo(H(.205),F),y.lineTo(H(.1),F),y.fill(),y.fillStyle=t,y.fillRect(Math.min(H(.21),H(.223)),F*.13,E*.013,F),y.fillStyle="#1b2b33";for(let V=0;V<44;V++)V===13||V===30||(y.beginPath(),y.roundRect(H(.303)-11,F*(.17+V*.0148),22,17,7),y.fill());y.strokeStyle="#9aa8ab",y.lineWidth=3;for(let V of[.125,.36,.61,.83])y.strokeRect(Math.min(H(.24),H(.34)),F*V,E*.1,F*.022);y.save(),y.translate(H(.375),F*.235),y.rotate(G*Math.PI/2),y.fillStyle=s,y.font='700 118px "Exo 2","Trebuchet MS",sans-serif',y.textAlign=G>0?"left":"right",y.textBaseline="middle",y.fillText(n,0,0),y.restore()}y.fillStyle="#0f1d24";for(let[G,H]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])y.beginPath(),y.moveTo(E*G,F*.058),y.lineTo(E*H,F*.058),y.lineTo(E*(H+(H>.5?-.006:.006)*0),F*.082),y.lineTo(E*G,F*.082),y.fill()}),p=new Le(f,new rt({map:d,roughness:.28,metalness:.05}));r.add(p);let x=ir("#eef1f2",{roughness:.35,metalness:.1}),v=ir(s,{roughness:.35}),g=ir(t,{roughness:.35,metalness:.2}),m=ir("#20282c",{roughness:.6}),M=ir("#aeb9bd",{roughness:.3,metalness:.6}),S=(y,E,F=r)=>{let G=new Le(y,E);return F.add(G),G},_=[],A=[];for(let y of[1,-1]){let E=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*y,y:-.045,z:.13,c:.4,e:.05},{x:1.02*y,y:.03,z:-.27,c:.15,e:.02},{x:1.07*y,y:.045,z:-.31,c:.11,e:.014}];S(Ml(y>0?E:E.map(fe=>fe)),x).material.side=ut,S(Ml([{x:1.07*y,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*y,y:.17,z:-.4,c:.06,e:.01,v:1}]),g).material.side=ut,S(Ml([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*y,y:.13,z:-.95,c:.1,e:.012}]),x);let F=new at;F.position.set(.34*y,-.045,-.25),F.rotation.y=.3*y;let G=S(new we(.52,.012,.1),x,F);G.position.z=-.05,r.add(F),_.push(F);let H=new at;H.position.set(.4*y,-.015,-.12),H.rotation.y=.32*y;let V=S(new we(.3,.008,.07),M,H);V.position.z=-.035,r.add(H),A.push(H);let K=new at;K.position.set(.36*y,-.135,.2),r.add(K);let pe=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(fe=>new Ee(...fe)),oe=new un(pe,28);oe.rotateX(Math.PI/2),S(oe,v,K).material.side=ut;let Te=S(new Kt(.066,.009,10,28),M,K);Te.position.z=.147;let J=new at;J.position.z=.12;for(let fe=0;fe<14;fe++){let Ae=S(new we(.012,.052,.004),M,J);Ae.position.set(-Math.sin(fe*.4488)*.03,Math.cos(fe*.4488)*.03,0),Ae.rotation.z=fe*.4488,Ae.rotateY(.6)}S(new Xt(.018,.04,12).rotateX(Math.PI/2),g,J);let Z=S(new Ui(.058,24),m,K);Z.position.z=.105,K.add(J),(r.userData.fans??=[]).push(J),S(new we(.012,.075,.26),x,K).position.set(0,.085,-.04)}for(let[y,E,F]of[[0,.3,v],[.3,.42,g]]){let G=H=>({x:0,y:.09+H,z:-.6-H*.72,c:.32-H*.36,e:.03-H*.03,v:1});S(Ml([G(y),G(E)]),F).material.side=ut}let R=new at;r.add(R);let I=(y,E,F,G)=>{let H=S(new Be(G,G,.026,18).rotateZ(Math.PI/2),m,R);H.position.set(y,E,F),S(new Be(G*.5,G*.5,.028,12).rotateZ(Math.PI/2),M,R).position.copy(H.position)};for(let y of[1,-1]){S(new Be(.012,.012,.15,8),M,R).position.set(.17*y,-.145,-.1);for(let G of[-.022,.022])for(let H of[-.055,-.145])I(.17*y+G,-.212,H,.032);S(new we(.05,.012,.1),M,R).position.set(.17*y,-.212,-.1)}S(new Be(.009,.009,.13,8),M,R).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let w=[En("#ff4038",.12),En("#35e07a",.12),En("#fff",.2),En("#ff3b30",.13),En("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((y,E)=>{w[E].position.set(...y),r.add(w[E])}),r.traverse(y=>{y.isMesh&&(y.castShadow=!0)}),r.userData.estado=(y,{gear:E=0,flap:F=0,spoil:G=0,farol:H=0}={})=>{R.visible=E>.02,R.scale.set(1,Math.max(.02,E),1),R.position.y=(1-E)*-.05,_.forEach(V=>V.rotation.x=-F*.55),A.forEach(V=>V.rotation.x=G*.95),r.userData.fans.forEach(V=>V.rotation.z=y*23),w[2].visible=y*1.1%1<.09,w[3].visible=(y+.4)*1.1%1<.1,w[4].visible=H>.1};let b=new at;return b.add(r),b.userData=r.userData,b}var Xn=.244;function qn(s,t,n,i,r){let o=new Dt({side:jt,depthWrite:!1,uniforms:{a:{value:new ze(s)},b:{value:new ze(t)},c:{value:new ze(n)},s:{value:i},k:{value:new ze(r)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:At+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Le(new tt(900,40,24),o);return a.frustumCulled=!1,a.renderOrder=5,a}var on={p:{value:new Ct(0,99,-99,0)},r:{value:new Ct(0,99,-99,0)},s:{value:null},l:{value:fn(0,1,0)},e:{value:3.3},h:{value:-9}},Vd=()=>on.s.value??=_t(256,256,(s,t)=>{s.fillStyle="#000",s.fillRect(0,0,t,t),s.filter="blur(1.6px)",s.fillStyle="#fff",s.translate(128,128),s.beginPath(),s.ellipse(0,0,8.5,98,0,0,7),s.fill();for(let n of[1,-1])s.beginPath(),s.moveTo(0,-26),s.lineTo(n*100,22),s.lineTo(n*102,34),s.lineTo(n*26,24),s.lineTo(0,30),s.fill(),s.beginPath(),s.moveTo(0,76),s.lineTo(n*37,92),s.lineTo(n*37,99),s.lineTo(0,96),s.fill(),s.beginPath(),s.ellipse(n*34,-12,6.5,14,0,0,7),s.fill()}),du=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE,avH;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
/* sobre copas e telhados baixos, projeta no ch\xE3o pelo olhar da c\xE2mera: o contorno do avi\xE3o n\xE3o se quebra */
vec3 avQ(vec3 w){vec3 d=w-cameraPosition;return avH<-1.||w.y>4.5||d.y>-.001?w:cameraPosition+d*((avH-cameraPosition.y)/d.y);}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Hd=s=>{s.uniforms.avP=on.p,s.uniforms.avR=on.r,s.uniforms.avS=on.s,s.uniforms.avL=on.l,s.uniforms.avE=on.e,s.uniforms.avH=on.h},pu=s=>{let t=new Set;s.traverse(n=>{if(n.isMesh)for(let i of[].concat(n.material)){if(!i.isMeshStandardMaterial||t.has(i))continue;t.add(i);let r=i.onBeforeCompile,o=i.customProgramCacheKey(),a=Object.hasOwn(i,"customProgramCacheKey");i.onBeforeCompile=function(c,l){if(r?.call(i,c,l),c.fragmentShader.includes("avP"))return;Hd(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let h=!c.fragmentShader.includes("#include <aomap_fragment>");c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+du),h||(c.fragmentShader=c.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.75*sombraAv(avQ(avW));reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;}
#include <aomap_fragment>`)),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=1.-"+(h?".70":".56")+`*sombraAv(avQ(avW));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>(a?o:r?.toString()||"")+"_av"}})},cg=(s,t,n,i=0,r=0)=>{s.updateMatrixWorld();let o=t.clone().project(s),a=fn(ci(o.x+(s.aspect>.8?kd(-.22,.24,$r(.35,-.25,o.y)):0),-.6,.6),ci(Math.min(n,o.y-.26),-.84,0),.5).unproject(s).sub(s.position),c=a.y<-1e-4?(i-s.position.y)/a.y:1e4,l=Math.hypot(a.x,a.z),h=ci(l*c,r,60)/l;return fn(t.x-s.position.x-a.x*h,t.y-i,t.z-s.position.z-a.z*h).divideScalar(t.y-i)},sr=(s,t,n,i=3.3,r=-9)=>{Vd(),on.h.value=r,on.e.value=i,on.p.value.set(s.x,s.y,s.z,t),on.l.value.copy(n)};function rr(s,t,n,i,r,o){let a=new Dt({uniforms:{t:{value:0},f:{value:new ze(s)},r:{value:new ze(t)},s:{value:n},k:{value:new ze(i)},n:{value:new ze(r)},l:{value:o},avP:on.p,avR:on.r,avS:on.s,avL:on.l,avE:on.e,avH:on.h},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:At+du+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Le(new mt(1800,1800).rotateX(-Math.PI/2),a)}function Ln(s,t,n,i,r=0){let o=new Gt(new ts(s.map(h=>new Ee(h[0],-h[1]))).getPoints(s.length*7)),a=new rn(o,{depth:t,bevelEnabled:!0,bevelSize:1.1,bevelThickness:t*.6,bevelSegments:2,curveSegments:4});a.rotateX(-Math.PI/2),a.translate(0,r-t*1.6,0);let c=ir(n,{roughness:1});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),h.uniforms.ld={value:new ze(i)},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+At).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(r-t*.42).toFixed(3)+","+(r-t*.03).toFixed(3)+",wq.y));")},c.customProgramCacheKey=()=>"chao"+t+"_"+r;let l=new Le(a,c);return l.receiveShadow=!0,l}function Wd(){return Wd.t??=_t(2048,512,s=>{let t=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],n=os(21);t.forEach(([i,r,o],a)=>{let c=a*256;s.save(),s.beginPath(),s.rect(c,0,256,512),s.clip(),s.fillStyle=r,s.fillRect(c,0,256,120),s.fillStyle="#0003",s.fillRect(c,104,256,16),s.fillStyle=o,s.font="700 62px Georgia,serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,c+128,56,224);let l=s.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),s.fillStyle=a===6?"#1b2a3a":a===2?"#d9d3c8":l,s.fillRect(c,120,256,392),s.fillStyle="#fff4cf";for(let f=0;f<5;f++)s.beginPath(),s.arc(c+28+f*50,146,8,0,7),s.fill(),s.fillRect(c+27+f*50,120,2,22);let h=(f,u,d,p)=>{s.fillStyle=p,s.beginPath(),s.roundRect(f-d*.13,u-d*.8,d*.26,d*.8,d*.1),s.fill(),s.fillStyle="#8a5c42",s.beginPath(),s.arc(f,u-d*.9,d*.1,0,7),s.fill()};if(a===1||a===6||a===7||a===3)for(let f=0;f<3;f++){let u=236+f*82;s.fillStyle=a===6?"#0c141c":"#5a3c22",s.fillRect(c+10,u,236,8);for(let d=0;d<14;d++){let p=22+n()*34,x=11+n()*4;if(a===6){if(d%3)continue;s.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][d/3&3],s.fillRect(c+14+d*16.6,u-46,42,34),s.fillStyle="#fff6",s.fillRect(c+18+d*16.6,u-42,16,8)}else a===7?(s.fillStyle=["#d99a4e","#b9742c","#eec27f"][d%3],s.beginPath(),s.ellipse(c+22+d*16.4,u-9,10,9,0,0,7),s.fill()):(s.fillStyle=`hsl(${n()*360|0} ${a===3?70:42}% ${36+n()*26}%)`,s.fillRect(c+14+d*16.4,u-p,x,p))}}if(a===2)for(let f=0;f<4;f++){let u=c+40+f*58;s.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][f],s.beginPath(),s.moveTo(u-20,300),s.lineTo(u+20,300),s.lineTo(u+15,372),s.lineTo(u+25,440),s.lineTo(u-25,440),s.lineTo(u-15,372),s.fill(),s.fillStyle="#b9b2a6",s.fillRect(u-4,276,8,26),s.beginPath(),s.arc(u,266,13,0,7),s.fill(),s.fillRect(u-3,440,6,46)}if(a===4)for(let f=0;f<70;f++)s.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][f%5],s.beginPath(),s.arc(c+14+n()*228,330+n()*130,6+n()*9,0,7),s.fill(),f%4===0&&(s.fillStyle="#3f7a35",s.fillRect(c+14+n()*228,360+n()*100,5,40));if(a===0||a===5){for(let f=0;f<3;f++)s.fillStyle="#4a2f1c",s.fillRect(c+26+f*80,402,48,7),s.fillRect(c+47+f*80,408,6,74);for(let f=0;f<5;f++)h(c+30+f*49,470+f%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][f])}else for(let f=0;f<2;f++)h(c+70+f*110,500,170,["#2a2e35","#6b3c34"][f]);s.fillStyle="#0004",s.fillRect(c,488,256,24),s.restore()})})}function Yn(s={value:.3},{esc:t=1,sol:n=fn(-.7,.4,-.5),tinta:i="#ffc987",loja:r=0}={}){let o=new rt({roughness:.86,metalness:0});return o.onBeforeCompile=a=>{a.uniforms.uL=s,a.uniforms.uT={value:new ze(i)},a.uniforms.uS={value:n.clone().normalize()},a.uniforms.uE={value:t},a.uniforms.uJ={value:r},r&&(a.uniforms.uV={value:Wd()}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${r?"uniform sampler2D uV;":""}${At}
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
${r?"if(tr){float sg=X?-sign(fN.x):sign(fN.z),lx=sg*L/.92+floor(fS*9.),lj=floor(lx),ix=floor(h2(vec2(lj,fS*3.))*7.99);vec2 dx=vec2(sg*dFdx(L)/7.36,dFdx(Y)/.42),dy=vec2(sg*dFdy(L)/7.36,dFdy(Y)/.42);float fl=clamp(sg*(q.x-g.x)*cel.x/.92+fract(lx),.004,.996);vec3 le=textureGrad(uV,vec2((ix+clamp(fract(lx),.004,.996))/8.,1.-(1.-clamp((g.y-hi.y-.02)/.22,0.,1.))*.234),dx,dy).rgb,inn=textureGrad(uV,vec2((ix+fl)/8.,clamp(u.y,.01,.99)*.75),dx,dy).rgb;le*=le;inn*=inn;float to=step(hi.y+.02,g.y)*step(g.y,.94);cor=mix(cor,le,to);cor=mix(cor,inn*.35,vi);cAce=mix(inn,le,to);ace=vi*(.55+uL)*.85+to*.22;jan=vi*.34;}":""}
  esp=jan*(gl>.5?1.:.55);jit=(vec2(r,r2)-.5)*(gl>.5?.030:.05)*jan*(1.-k*.6);
  float bx=fB<1.?smoothstep(-.3*uE,3.2*uE,fP.y+fE.y*.5):1.;cor*=mix(.60,1.,bx);diffuseColor.rgb=cor;}
 }else if(an.y>.5){float n=n2(fP.xz*5./uE);diffuseColor.rgb=mix(diffuseColor.rgb*.42,vec3(.17,.17,.17),.6)*(.75+.5*n);}}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.07,jan);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=esp*.82;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 up=normalize((viewMatrix*vec4(0,1,0,0)).xyz),tv=normalize(cross(up,normal)+1e-5);normal=normalize(normal+tv*jit.x+up*jit.y);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},o.customProgramCacheKey=()=>"fachada"+(r?1:0),o}function Zn(s,t){let n=new sn(new we(1,1,1),t,s.length),i=new Tt,r=new ze;return s.forEach((o,a)=>{i.position.set(o.x,o.y+o.h/2,o.z),i.rotation.set(0,o.r||0,0),i.scale.set(o.w,o.h,o.d),i.updateMatrix(),n.setMatrixAt(a,i.matrix),n.setColorAt(a,r.set(o.c))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function bl(s,t,n,i=r=>r.z){let r=new at,o=new Map;return s.forEach(a=>{let c=Math.floor(i(a)/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}),[...o.keys()].sort((a,c)=>a-c).forEach(a=>{let c=n(o.get(a).sort((l,h)=>i(l)-i(h)));for(let l of[].concat(c))l.computeBoundingSphere?.(),l.frustumCulled=!0,r.add(l)}),r}var lg=new si({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),An=(s,t,n=10,i=!0)=>bl(s,n,r=>{let o=Zn(r,t);if(!i)return o;let a=new sn(o.geometry,lg,r.length);return a.instanceMatrix=o.instanceMatrix,a.renderOrder=-1,[o,a]});function Ai(s,t,n,i,r,o,a,c,l,h=0,f=1,u=0){let d=u,p=o,x=a,v=Math.cos(h),g=Math.sin(h),m=(b,y)=>[i+b*v+y*g,r-b*g+y*v],M=(b,y,E,F,G,H,V)=>{let[K,pe]=m(b,y);t.push({x:K,y:E,z:pe,w:F,d:G,h:H,c:V,r:h})},S=new ze(l),_=S.b>S.r+.012,A=_?c>9*f&&n()>.6?2:1:c>9*f?3:c>5*f?2:1,R=_?"#59656a":"#"+S.clone().lerp(new ze("#e8e0d0"),.45).getHexString();for(let b=0;b<A;b++){let y=A===1?c:c*[.56,.28,.16][b]/(A===2?.84:1);s.push({x:i,y:d,z:r,w:p,d:x,h:y,c:l,r:h}),d+=y,_||(M(0,0,d-.1*f,p+.15*f,x+.15*f,.07*f,R),M(0,0,d-.03*f,p+.23*f,x+.23*f,.05*f,R));for(let E of[1,-1])M(E*(p/2-.03*f),0,d,.06*f,x,.16*f,R),M(0,E*(x/2-.03*f),d,p,.06*f,.16*f,R);b<A-1&&(p*=.78,x*=.78)}let I=t.length,w=n();M(p*.12,-x*.1,d,p*.4,x*.36,(.3+w*.35)*f,"#8d8a83");for(let b=0;b<3;b++)M((n()-.5)*p*.7,(n()-.5)*x*.7,d,(.16+n()*.2)*f,(.14+n()*.16)*f,(.1+n()*.14)*f,n()>.5?"#a7adac":"#767c7d");w>.6&&M(-p*.22,x*.2,d,p*.18,x*.18,.36*f,"#6d7a7c"),c>8*f&&w>.35&&(M(0,0,d,.05*f,.05*f,c*.15,"#c5cccd"),M(0,0,d,.12*f,.12*f,c*.05,"#aab2b3"));for(let b=I+1;b<t.length;b++)t[b].mi=1;return d}var zi=()=>zi.t??=_t(128,128,s=>{let t=s.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#fffc"),t.addColorStop(.5,"#fff5"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,128,128)});function wl(s){s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(t.clone().multiply(o.matrixWorld));for(let h of Object.keys(a.attributes))["position","normal","uv","color"].includes(h)||a.deleteAttribute(h);let c=o.material,l=c.map?c.uuid:[c.color?.getHex(),c.roughness,c.metalness,c.side,c.vertexColors,c.emissive?.getHex(),!!a.attributes.uv].join();n.has(l)||n.set(l,{m:c,l:[]}),n.get(l).l.push(a)}else o.isSprite&&i.push(o)});let r=new at;for(let{m:o,l:a}of n.values()){let c=new Le(yt(a),o);c.castShadow=c.receiveShadow=!0,r.add(c)}for(let o of i){let a=new Zt(o.material);o.getWorldPosition(a.position).applyMatrix4(t),a.scale.copy(o.scale),r.add(a)}return r.position.copy(s.position),r.quaternion.copy(s.quaternion),r.scale.copy(s.scale),r}function jo(s){let t=_t(256,64,(l,h,f)=>{let u=os(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,f/2),l.lineTo(h-6,f/2),l.stroke();for(let d=0;d<60;d++){let p=d/60,x=(f/2-2)*Math.sin(Math.PI*Math.min(1,.12+p*.92))**.6,v=150+u()*90|0;l.strokeStyle=`rgb(${v},${v},${v})`,l.lineWidth=2.6;for(let g of[1,-1])l.beginPath(),l.moveTo(p*h,f/2),l.quadraticCurveTo(p*h+9,f/2+g*x*.5,p*h+20,f/2+g*x),l.stroke()}}),n=[],i=[],r=[],o=os(5);for(let l=0;l<24;l++){let h=l*2.399,f=.95-1.55*(l/24)+o()*.12,u=[];for(let d=0;d<=5;d++){let p=d/5,x=1.12*p;u.push(fn(x*Math.cos(f*(1-p*.6)),x*Math.sin(f)*.75-.7*p*p*p,0))}for(let d=0;d<5;d++)for(let p of[1,-1]){let x=u[d],v=u[d+1],g=.115,m=(_,A,R)=>{let I=fn(_.x,_.y-Math.abs(R)*.42,R*g).applyAxisAngle(fn(0,1,0),h);n.push(I.x+.02,I.y+2.02,I.z);let w=fn(-.25,1,R*.5).applyAxisAngle(fn(0,1,0),h).normalize();i.push(w.x,w.y,w.z),r.push(A,.5+R*.5)},M=d/5,S=(d+1)/5;m(x,M,0),m(v,S,0),m(v,S,p),m(x,M,0),m(v,S,p),m(x,M,p)}}let a=new ot;a.setAttribute("position",new Ve(n,3)),a.setAttribute("normal",new Ve(i,3)),a.setAttribute("uv",new Ve(r,2));let c=[];for(let l=0;l<9;l++){let h=l*.225,f=.058-.0022*l+.012*(l===0);c.push(Oi(new Be(f*.9,f*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",_n(.02*Math.sin(h),h+.112,0)))}for(let l=0;l<6;l++)c.push(Oi(new tt(.05,6,5),"#7a5a2c",_n(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return bl(s,24,l=>[[a,new rt({map:t,alphaTest:.4,side:ut,roughness:.8,color:"#a6c574"})],[yt(c),new rt({vertexColors:!0,roughness:.95})]].map(([h,f])=>{let u=new sn(h,f,l.length),d=new Tt;return l.forEach(([p,x,v,g],m)=>{d.position.set(p,x,v),d.rotation.set(.04*Math.sin(m*3),m*2.4,.05*Math.cos(m*5)),d.scale.setScalar(g),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}),u.castShadow=!0,u}),l=>l[2])}function hg(){return yt([Oi(new Be(.05,.08,.6,6),"#6b5238",_n(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([s,t,n,i],r)=>Oi(new As(i,1),["#3d6b35","#4b7c3c","#457438","#568744"][r],_n(s,t,n,r,r*2,0,[1,.86,1])))])}function ug(s,t){let n=new sn(s,new rt({vertexColors:!0,roughness:.95,side:ut}),t.length),i=new Tt;return t.forEach(([r,o,a,c],l)=>{i.position.set(r,o,a),i.rotation.y=l*2.4,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(l,i.matrix)}),n.castShadow=!0,n.frustumCulled=!1,n}function Qo(s,t,n){let i=new at,r=new rt({roughness:.8});r.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${At}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(s/2).toFixed(1)}-abs(wq.y),W=${(t/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},r.customProgramCacheKey=()=>"pista"+s+"_"+t;let o=new Le(new mt(t,s).rotateX(-Math.PI/2),r);o.receiveShadow=!0,i.add(o),n.forEach((u,d)=>{let p=_t(256,512,(v,g,m)=>{v.fillStyle="#d6d4cc",v.font="700 300px Arial,sans-serif",v.textAlign="center",v.save(),v.translate(g/2,m*.82),v.scale(.72,1.75),v.fillText(u,0,0),v.restore();let M=os(d+4);v.globalCompositeOperation="destination-out";for(let S=0;S<900;S++)v.fillStyle=`rgba(0,0,0,${M()*.35})`,v.fillRect(M()*g,M()*m,2+M()*5,4+M()*26)}),x=new Le(new mt(1.9,3.6).rotateX(-Math.PI/2),new rt({map:p,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));x.position.set(0,.004,(d?1:-1)*(s/2-8.4)),x.rotation.y=d?0:Math.PI,x.receiveShadow=!0,i.add(x)});let a=[],c=[],l=new ze,h=[];for(let u=-s/2;u<=s/2;u+=3.4)for(let d of[1,-1]){let p=d*(t/2+.16);h.push(Oi(new Be(.018,.026,.07,8),"#d8a024",_n(p,.035,u))),a.push(p,.085,u),l.set(u>s*.36?"#ffb347":"#ffe9bf"),c.push(l.r,l.g,l.b)}for(let u=0;u<9;u++)for(let[d,p]of[[-s/2-.3,"#3dff8f"],[s/2+.3,"#ff4438"]])a.push((u-4)*t/8,.07,d),l.set(p),c.push(l.r,l.g,l.b);i.add(qt(h));let f=new ot;return f.setAttribute("position",new Ve(a,3)),f.setAttribute("color",new Ve(c,3)),i.add(new Es(f,new es({size:.17,map:Sl(),vertexColors:!0,transparent:!0,blending:ss,depthWrite:!1}))),i}var or=(s,t)=>{let n=new ot;n.setAttribute("position",new Ve(new Float32Array(s*3),3)),n.setAttribute("color",new Ve(new Float32Array(s*3),3));let i=new Es(n,new es({size:t,map:Sl(),vertexColors:!0,transparent:!0,blending:ss,depthWrite:!1}));return i.frustumCulled=!1,i};function fg(){let s=new Dt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new ze("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:At+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),t=new Wt;return t.add(new Le(new mt(2,2),s)),t.children[0].frustumCulled=!1,{s:t,m:s}}function ar(s,t,n,i,r=2048){let o=new Ni(t,n);o.castShadow=!0,o.shadow.mapSize.set(r,r);let a=o.shadow.camera;return a.left=a.bottom=-34,a.right=a.top=34,a.near=1,a.far=160,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,o.userData.dir=i.clone(),o.userData.segue=c=>{o.target.position.copy(c),o.position.copy(c).addScaledVector(o.userData.dir,80),o.target.updateMatrixWorld()},o}function as({cores:s=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:t=164,fatia:n=8}={}){let i=_t(256,256,(v,g)=>{let m=os(77);for(let M=0;M<95;M++){let S=Math.sqrt(m())*104,_=m()*6.3,A=135+m()*85|0;v.save(),v.translate(128+Math.cos(_)*S,128+Math.sin(_)*S),v.rotate(m()*6.3),v.fillStyle=`rgb(${A},${A},${A})`,v.beginPath(),v.moveTo(-23,0),v.quadraticCurveTo(0,-19,24,0),v.quadraticCurveTo(0,19,-23,0),v.fill(),v.restore()}}),r=[],o=[],a=[],c=[],l=os(19),h=[];for(let v=0;v<9;v++){let g=v*2.4,m=v?.24+.09*(v%3):0;h.push([Math.cos(g)*m,.68+v%4*.13,Math.sin(g)*m,.21+.06*(v*7%4)/3])}for(let v=0;v<117;v++){let g=h[v%9],m=l()*2-1,M=l()*6.3,S=Math.sqrt(1-m*m),_=fn(S*Math.cos(M),m*.8,S*Math.sin(M)).normalize(),A=fn(g[0],g[1],g[2]).addScaledVector(_,g[3]*(.72+l()*.35)),R=fn(l()-.5,l()-.5,l()-.5).normalize(),I=R.clone().cross(_).normalize(),w=_.clone().cross(I).addScaledVector(_,(l()-.5)*1.2).normalize(),b=.135+l()*.05,y=ci(.55+(A.y-.55)*.75,.45,1),E=A.clone().sub(fn(0,.72,0)).normalize().lerp(_,.45).normalize();for(let[F,G]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let H=A.clone().addScaledVector(I,F*b).addScaledVector(w,G*b);r.push(H.x,H.y,H.z),o.push(E.x,E.y,E.z),a.push((F+1)/2,(G+1)/2),c.push(y,y,y)}}let f=new ot;f.setAttribute("position",new Ve(r,3)),f.setAttribute("normal",new Ve(o,3)),f.setAttribute("uv",new Ve(a,2)),f.setAttribute("color",new Ve(c,3));let u=new ot;{let v=r.length/3,g=[];for(let m=0;m<v;m+=18)for(let M=0;M<6;M++)g.push(m+M);for(let[m,M,S]of[["position",r,3],["normal",o,3],["uv",a,2],["color",c,3]]){let _=[];for(let A=0;A<g.length;A+=6){let R=[0,1,2].map(I=>(M[g[A]*S+I]+M[g[A+2]*S+I])/2);for(let I=0;I<6;I++)for(let w=0;w<S;w++){let b=M[g[A+I]*S+w];_.push(m==="position"?R[w]+(b-R[w])*1.4:b)}}u.setAttribute(m,new Ve(_,S))}}let d=yt(h.map((v,g)=>Oi(new As(v[3]*.56,1),"#5f5f5f",_n(v[0],v[1],v[2],g,g*2)))),p=yt([Oi(new Be(.02,.042,.62,7),"#54412f",_n(0,.31,0)),Oi(new Be(.01,.02,.36,5),"#54412f",_n(.09,.6,0,0,0,-.6)),Oi(new Be(.01,.02,.36,5),"#54412f",_n(-.08,.62,.04,.3,0,.6))]),x=[1,2,0].map(v=>{let g=new rt({vertexColors:!0,roughness:.95,...v===1?{map:i,alphaTest:.42,side:ut}:{}});return v===1&&(g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),g});return v=>bl(v,n,g=>{let m=[],M=new Tt,S=new ze;return[[f,1],[d,2],[p,0]].forEach(([_,A],R)=>{if(A===2&&Math.abs(g[0][2]-148)<10)return;let I=new sn(A===1&&g[0][2]>t?u:_,x[R],g.length);g.forEach((w,b)=>{M.position.set(w[0],w[1],w[2]),M.rotation.y=b*2.4,M.scale.set(w[3],w[3]*(.9+b%5*.07),w[3]),M.updateMatrix(),I.setMatrixAt(b,M.matrix),A&&I.setColorAt(b,S.set(s[w[4]??(b*7+(b>>3))%7]).multiplyScalar(.75+b%4*.1))}),I.castShadow=I.receiveShadow=!0,m.push(I)}),m},g=>g[2])}var{V:dg,mt:Mn,pinta:pg,mat:Tl,mix:Ex}=Bt,mu=(s,t)=>{let n=atob(s),i=new Uint8Array(n.length);for(let r=0;r<n.length;r++)i[r]=n.charCodeAt(r);return new t(i.buffer)},Kr=At+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function mg(){let s=new rt({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return s.defines={PATINA:1},s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float oc;varying float vO;varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=oc;oP=position;oN=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform mat3 normalMatrix;varying float vO;varying vec3 oP,oN;`+Kr+"float esc,rel;").replace("#include <color_fragment>",`
 {float g=n3(oP*2.3),f=n3(oP*vec3(9.,2.2,9.)),k=n3(oP*31.);esc=smoothstep(.50,.72,n3(oP*vec3(13.,.9,13.)+3.)*.75+f*.28);float ex=clamp(oN.y*.5+.5,0.,1.);
 vec3 a=vec3(.335,.560,.480),b=vec3(.505,.705,.615),c=vec3(.150,.285,.250),d=vec3(.215,.130,.075);vec3 p=mix(a,b,smoothstep(.3,.72,g*.6+ex*.45));p=mix(p,c,esc*.62*(1.-ex*.55));p*=.86+.28*k;
 p=mix(d*.75,p,smoothstep(.10,.50,vO+.12*(k-.5)));float ch=min(abs(fract(oP.y*2.1+.13*sin(atan(oP.x,oP.z)*2.))-.5),.5);p*=1.-.10*(1.-smoothstep(0.,.018,abs(ch-.49)));diffuseColor.rgb=p*mix(.34,1.,vO);rel=k;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {float e=.014;vec3 gr=vec3(n3((oP+vec3(e,0,0))*24.),n3((oP+vec3(0,e,0))*24.),n3((oP+vec3(0,0,e))*24.))-n3(oP*24.);normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*.32);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.86,.52,vO*(1.-esc*.5));`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=mix(.35,1.,vO);reflectedLight.indirectSpecular*=vO;")},s}var gg=s=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");let t=s.attributes.position.count,n=new Float32Array(t).fill(.92);return s.setAttribute("oc",new wt(n,1)),s};function Jr(s,t=[.62,.34],n=1){let i=Tl(s,{roughness:.95});return i.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`+Kr).replace("#include <color_fragment>",`#include <color_fragment>
 {vec3 A=abs(oN);float u=A.x>A.z?oP.z:oP.x;vec2 B=vec2(${t[0]},${t[1]}),p=vec2(u,oP.y)/B;p.x+=.5*mod(floor(p.y),2.);vec2 g=fract(p),fw=fwidth(p)+1e-4;float j=A.y>.6?0.:max(1.-smoothstep(.035,.035+fw.y*1.5,min(g.y,1.-g.y)),1.-smoothstep(.02,.02+fw.x*1.5,min(g.x,1.-g.x)));j*=1.-smoothstep(.3,.9,max(fw.x,fw.y));
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},i.customProgramCacheKey=()=>"pedra"+t,i}function El(){let s=new at,t=window.ESTATUA,n=mg(),i=new at;i.position.y=8.05,s.add(i);let r=(g,m,M=i)=>{let S=new Le(g,m);return S.castShadow=S.receiveShadow=!0,M.add(S),S};{let g=mu(t.p,Int16Array),m=mu(t.n,Int8Array),M=g.length/3,S=new Float32Array(M*3),_=new Float32Array(M*3),A=new Float32Array(M);for(let I=0;I<M;I++){for(let w=0;w<3;w++)S[I*3+w]=g[I*3+w]/4e3,_[I*3+w]=m[I*4+w]/127;A[I]=m[I*4+3]/127}let R=new ot;R.setAttribute("position",new wt(S,3)),R.setAttribute("normal",new wt(_,3)),R.setAttribute("oc",new wt(A,1)),R.setIndex(new wt(mu(t.i,Uint16Array),1)),r(R,n)}let o=[],a=(g,m)=>{g=gg(g),m&&g.applyMatrix4(m),o.push(g)};{let g=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(M=>new Ee(...M)),m=Mn(0,5.155,-.035,-.13);a(new un(g,56,-2,4),m);for(let M=0;M<7;M++){let S=(M-3)*.4,_=new Xt(.036,.7,4,1);_.scale(1,1,.55),_.translate(0,.35,0),a(_,m.clone().multiply(Mn(Math.sin(S*1.1)*.27,.09+Math.cos(S)*.03,.03+.21*Math.cos(S*1.1),.38*Math.cos(S),0,-S*1.02)))}}{let g=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(w=>new Ee(...w)),m=new un(g,40),M=m.attributes.position;for(let w=0;w<M.count;w++){let b=M.getY(w);if(b>-.28&&b<.09){let y=Math.atan2(M.getZ(w),M.getX(w)),E=1+.1*Math.cos(y*12);M.setX(w,M.getX(w)*E),M.setZ(w,M.getZ(w)*E)}}m.computeVertexNormals();let S=Mn(-.872,5.8,.125,.07,0,.05);a(m,S),a(new Kt(.2,.0075,6,40).rotateX(Math.PI/2),S.clone().multiply(Mn(0,.43,0)));for(let w=0;w<26;w++)a(new Be(.0045,.0045,.09,5),S.clone().multiply(Mn(Math.cos(w*.2417)*.2,.385,Math.sin(w*.2417)*.2)));let _=new tt(1,44,40),A=_.attributes.position;for(let w=0;w<A.count;w++){let b=dg().fromBufferAttribute(A,w),y=(b.y+1)/2,E=Math.atan2(b.z,b.x),F=Math.sin(Math.PI*Math.pow(y,.62))*.145*(1+.2*Math.sin(E*5+y*7)*(.3+y)),G=.05*y*y;A.setXYZ(w,Math.cos(E+y*1.1)*F+G,y*.52*(1+.1*Math.sin(E*3+1)*y),Math.sin(E+y*1.1)*F)}_.computeVertexNormals(),_.applyMatrix4(S.clone().multiply(Mn(0,.5,0)));let R=r(_,new rt({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),I=En("#ffb54a",1.25);I.material.opacity=.5,I.position.set(-.88,6.52,.15),i.add(I),s.userData.chama=I}{let g=_t(420,640,(_,A,R)=>{_.fillStyle="#808080",_.fillRect(0,0,A,R),_.strokeStyle="#5a5a5a",_.lineWidth=10,_.strokeRect(22,22,A-44,R-44),_.fillStyle="#3c3c3c",_.textAlign="center",_.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((I,w)=>_.fillText(I,A/2,170+w*116))});g.colorSpace=oi;let m=new rt({color:"#7fb09d",roughness:.75,metalness:.15,map:g.clone(),bumpMap:g,bumpScale:-3});m.map.colorSpace=oi,m.color.multiplyScalar(1.75);let M=Tl("#79ab99",{roughness:.8}),S=r(new we(.56,.86,.085),[M,M,M,M,m,M]);S.position.set(.6,3.52,.7),S.rotation.set(-.24,.3,-.1)}let c=r(yt(o.map(g=>{for(let m of Object.keys(g.attributes))["position","normal","oc"].includes(m)||g.deleteAttribute(m);return g})),n),l=Jr("#cdbb9d",[.52,.27]),h=Jr("#ddceb2",[1.1,.5]),f=Tl("#3b332a",{roughness:1}),u=(g,m,M,S=l,_=g)=>{let A=new we(g,m,_);return A.translate(0,M+m/2,0),r(A,S,s)};{let g=new Be(2.29068,2.828,3,4,6);g.rotateY(Math.PI/4);let m=g.toNonIndexed();m.computeVertexNormals(),m.translate(0,1.5+1.5,0),r(m,l,s)}u(4.5,.34,1.2,h),u(4.1,.22,1.54,h),u(3.55,.2,4.5,h),u(3.2,.28,4.7,h),u(2.62,1.75,4.98),u(3.35,.16,6.73,h),u(3.55,.2,6.89,h),u(2.7,.42,7.09,h),u(2.15,.34,7.51,h),u(1.95,.2,7.85,h);let d=[],p=[],x=[];for(let g=0;g<4;g++){let m=new it().makeRotationY(g*Math.PI/2),M=(S,_,A)=>{let R=pg(S,A,m.clone().multiply(_));p.push(R)};for(let S=0;S<4;S++)M(new Be(.115,.135,1.62,14),Mn(-1.02+S*.68,5.86,1.42),"#d9caae");for(let S=0;S<4;S++)M(new we(.34,.1,.34),Mn(-1.02+S*.68,6.69,1.42),"#e2d4ba"),M(new we(.36,.1,.36),Mn(-1.02+S*.68,5.03,1.42),"#e2d4ba");for(let S=0;S<3;S++)M(new we(.4,1.4,.08),Mn(-.68+S*.68,5.8,1.29),"#2b2620");M(new we(.62,1.15,.14),Mn(0,3.4,1.8,-.13),"#2b2620"),M(new Be(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),Mn(0,3.97,1.725,-.13),"#2b2620");for(let S of[-1,1])M(new we(.14,1.3,.2),Mn(S*.4,3.42,1.82,-.13),"#e0d2b8");for(let S=0;S<9;S++)M(new Be(.075,.075,.05,12).rotateX(Math.PI/2),Mn(-1.28+S*.32,4.6,1.79),"#b9a888");for(let S=0;S<15;S++)M(new Be(.03,.045,.3,8),Mn(-1.6+S*.2285,7.24,1.66),"#d9caae");M(new we(3.5,.07,.14),Mn(0,7.42,1.66),"#e4d7be")}let v=qt(p,{roughness:.92});v.castShadow=v.receiveShadow=!0,s.add(v);{let g=(M,S)=>{let _=[];for(let A=0;A<22;A++){let R=A%2?M:S,I=A/22*6.2832;_.push(new Ee(Math.cos(I)*R,Math.sin(I)*R))}return new Gt(_)},m=(M,S,_,A,R)=>{let I=new rn(g(M,S),{depth:_,bevelEnabled:!1});I.rotateX(-Math.PI/2),I.translate(0,A,0);let w=I.index?I.toNonIndexed():I;return w.computeVertexNormals(),r(w,R,s)};m(4.35,5.9,.95,0,Jr("#a89679",[.7,.24])),m(4.45,6.02,.12,.95,h),m(4.05,5.5,.05,1.03,Tl("#6f8a4e",{roughness:1})),u(5.4,.2,1.02,h)}return s}var{V:an,mix:ea,mat:$n,mt:Vt,pinta:Lt,sorte:xg}=Bt,gu=(s,t,n="",i="")=>(s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+At+n).replace("#include <color_fragment>",t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+i)},s.customProgramCacheKey=()=>t+i,s),ta=(s,t,n,i,r,o=.02)=>{let a=new Le(new mt(s,t).rotateX(-Math.PI/2),r);return a.position.set(n,o,i),a.receiveShadow=!0,a};function Ci(s,t,n=.034){let i=new Pn(s.map(l=>an(l[0],0,l[1])),!1,"catmullrom",.35),r=s.length*14,o=[],a=[];for(let l=0;l<=r;l++){let h=i.getPoint(l/r),f=i.getTangent(l/r);if(o.push(h.x-f.z*t,n,h.z+f.x*t,h.x+f.z*t,n,h.z-f.x*t),l<r){let u=l*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let c=new ot;return c.setAttribute("position",new Ve(o,3)),c.setIndex(a),c}function Al(s,t,n,i){let r=Qo(150,4.4,i?.num||["22","04"]);r.position.set(0,.03,49),s.add(r);let o=gu($n("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");s.add(ta(6,156.5,0,48.6,o,.021));let a=gu($n("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");s.add(ta(2.5,122,7.4,52,a,.022));for(let l of[10,40,72])s.add(ta(5.4,2.5,4.4,l,a,.0225));let c=gu($n("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");s.add(ta(6.6,50,11.7,37,c,.024));{let l=[],h=[],f=[];l.push(Ci([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),Ci([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),Ci([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),Ci([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let d of[-1,1])l.push(Ci([[7.4+d*1.12,-8],[7.4+d*1.12,50],[7.4+d*1.12,112]],.016));let u=[20,28,36,44,52];for(let d of u)l.push(Ci([[7.4,d-3],[7.8,d-1],[9.4,d],[12.4,d]],.022));for(let d of[2.85,2.95,3.12,3.22])for(let p of[10,40,72])l.push(Ci([[d,p-1.2],[d,p],[d,p+1.2]],.018));for(let d of[24,32,40,48])for(let p=0;p<9;p++)f.push(Ci([[9.3+p*.5,d],[9.5+p*.5,d],[9.6+p*.5,d]],.014));h.push(Ci([[13.55,13],[13.55,37],[13.55,61]],.014),Ci([[13.95,13],[13.95,37],[13.95,61]],.014));for(let d=13;d<61;d+=.7)h.push(Ci([[13.75,d],[13.75,d+.15],[13.75,d+.3]],.009));for(let[d,p]of[[l,"#d9a21b"],[h,"#e9e8e2"],[f,"#b8352a"]]){let x=yt(d);x.computeVertexNormals();let v=new Le(x,$n(p,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ut}));v.receiveShadow=!0,s.add(v)}}{let x=[],v=[],g=[],m=(U,D)=>{let k=(U-13.55)/4.6;return i?1.42+.34*Math.sin(k*1.9+.5)+.05*Math.cos((D-13)/48*Math.PI*32):1.34+.42*Math.sin(k*2.5+.25)+.17*Math.cos((D-13)/48*Math.PI*16)*(1-k*.55)};for(let U=0;U<=96;U++)for(let D=0;D<=14;D++){let k=ea(12.4,61.6,U/96),ee=ea(13.45,18.2,D/14);x.push(ee,m(ee,k),k),v.push(U/96*24,D/14)}for(let U=0;U<96;U++)for(let D=0;D<14;D++){let k=U*15+D;g.push(k,k+14+1,k+1,k+1,k+14+1,k+14+2)}let M=new ot;M.setAttribute("position",new Ve(x,3)),M.setAttribute("uv",new Ve(v,2)),M.setIndex(g),M.computeVertexNormals();let S=_t(256,512,(U,D,k)=>{U.fillStyle="#eef0ee",U.fillRect(0,0,D,k),U.fillStyle="#d3d8d8";for(let ee=0;ee<8;ee++)U.fillRect(ee*32,0,2,k);U.fillStyle="#8fa9b3",U.fillRect(100,k*.1,56,k*.62),U.fillStyle="#e8ecec";for(let ee=0;ee<12;ee++)U.fillRect(100,k*(.1+ee*.055),56,3);U.fillStyle="#E2AE53",U.fillRect(0,0,D,12)});S.wrapS=bs;let _=new Le(M,new rt({map:S,roughness:.38,metalness:.25,side:ut}));_.castShadow=_.receiveShadow=!0,s.add(_);let A=M.clone();A.translate(0,.055,0);let R=new Le(A,_.material);R.castShadow=!0,s.add(R);let I=U=>_t(4096,256,(D,k,ee)=>{let ye=xg(12);D.fillStyle=U?"#000":"#26343a",D.fillRect(0,0,k,ee);let ue=D.createLinearGradient(0,0,0,ee);U?(ue.addColorStop(0,"#5a3c1c"),ue.addColorStop(.4,"#8a5f30"),ue.addColorStop(1,"#4a3018")):(ue.addColorStop(0,"#4b555a"),ue.addColorStop(1,"#39424a")),D.fillStyle=ue,D.fillRect(0,0,k,ee);for(let Se=0;Se<64;Se++){let Ue=Se*64;D.fillStyle=U?"#ffdca0":"#fff";for(let L=0;L<4;L++)D.fillRect(Ue+10+L*2,14+L*15,44-L*6,3);D.fillStyle=U?"#3a2814":"#c9c4b8",D.fillRect(Ue+28,60,7,ee)}for(let Se=0;Se<26;Se++){let Ue=ye()*k,L=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][Se%4];D.fillStyle=L,D.fillRect(Ue,96,90,20),D.fillStyle=U?"#ffe9c4":"#fff",D.fillRect(Ue+8,102,60,7),D.fillStyle=U?"#1a4a6a":"#0d2836",D.fillRect(Ue+110,92,44,28),D.fillStyle="#7fd0ff";for(let Q=0;Q<4;Q++)D.fillRect(Ue+114,96+Q*6,20+ye()*14,2)}for(let Se=0;Se<420;Se++){let Ue=ye()*k,L=30+ye()*9,Q=ee-14-ye()*26;D.fillStyle=U?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][Se%5],D.beginPath(),D.roundRect(Ue,Q-L,9,L,4),D.fill(),D.beginPath(),D.arc(Ue+4.5,Q-L-4,4,0,7),D.fill()}D.fillStyle=U?"#2a1c0e":"#5b5f60",D.fillRect(0,ee-13,k,13)}),w=new rt({map:I(0),emissiveMap:I(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),b=[],y=[],E=[];for(let U=0;U<=96;U++){let D=ea(13,61,U/96),k=m(14.3,D);if(b.push(14.3,0,D,14.3+-.22,k,D),y.push(U/96,0,U/96,1),U<96){let ee=U*2;E.push(ee,ee+2,ee+1,ee+1,ee+2,ee+3)}}let F=new ot;if(F.setAttribute("position",new Ve(b,3)),F.setAttribute("uv",new Ve(y,2)),F.setIndex(E),F.computeVertexNormals(),F.attributes.normal.getX(0)>0){for(let D=0;D<E.length;D+=3){let k=E[D];E[D]=E[D+1],E[D+1]=k}F.setIndex(E),F.computeVertexNormals()}let G=new Le(F,w);G.receiveShadow=!0,s.add(G),n.push(U=>w.emissiveIntensity=.55+U*1.5);let H=[],V=(U,D,k,ee,ye,ue,Se,Ue=0,L=0)=>H.push(Lt(new we(U,D,k),ee,Vt(ye,ue,Se,L,0,Ue)));for(let U=0;U<=96;U++){let D=ea(13,61,U/96),k=m(14.3,D);V(.03,k,.018,"#e6eaea",14.3-.115,k/2,D,.11+.05)}for(let U of[.3,.62,.94])V(.02,.018,48,"#dfe4e4",14.3-U*.155,U,74/2);for(let U=0;U<=16;U++){let D=ea(13.4,60.6,U/16),k=m(13.75,D);H.push(Lt(new Be(.035,.045,.75,10),"#f2f3f1",Vt(13.98,.375,D)));for(let ee of[1,-1]){let ye=an(13.98,.73,D),ue=an(13.72,k,D+ee*.75),Se=ue.clone().sub(ye);H.push(Lt(new Be(.018,.03,Se.length(),8),"#f2f3f1",new it().compose(ye.add(ue).multiplyScalar(.5),new Ht().setFromUnitVectors(an(0,1,0),Se.normalize()),an(1,1,1))))}}V(3.4,1,.06,"#dfe3e1",16,.5,13),V(3.4,1,.06,"#dfe3e1",16,.5,61),V(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),V(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let K=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((U,D)=>{let ee=(Q,le,q,j,Me)=>{let _e=le.clone().sub(Q),Ie=new it().makeRotationFromEuler(new wn(0,-Math.atan2(_e.z,_e.x),0)).setPosition(Q.add(le).multiplyScalar(.5));H.push(Lt(new we(_e.length(),j,q),Me,Ie))};H.push(Lt(new Be(.24,.24,.32,18),"#d9dedd",Vt(13.85,.34,U-1.6)),Lt(new Be(.06,.06,.3,10),"#8b9395",Vt(13.85,.12,U-1.6)),Lt(new Be(.27,.27,.03,18),"#205B5B",Vt(13.85,.34+.17,U-1.6))),V(.5,.2,.2,"#cfd5d4",14.05,.34,U-1.6);let ye=an(13.85,.34,U-1.6),ue=an(12.95,.34,U-.98),Se=an(12.12,.34-.01,U-.4);ee(ye.clone(),ue.clone(),.21,.2,"#e9ecea"),ee(ue.clone().lerp(ye,.1),Se.clone(),.17,.165,"#cdd4d4"),ee(ye.clone().add(an(0,.03,0)),ue.clone().add(an(0,.03,0)),.214,.055,"#2b3d45"),ee(ue.clone().add(an(0,.03,0)),Se.clone().add(an(0,.03,0)),.174,.045,"#2b3d45"),ee(ue.clone().add(an(0,.103,0)),Se.clone().add(an(0,.085,0)),.12,.012,"#205B5B");for(let Q=0;Q<4;Q++)V(.05,.2,.2,Q%2?"#3a4042":"#565d60",12.08,.34,U-.36+Q*.045);V(.03,.32,.03,"#99a1a3",12.55,.17,U-.7),V(.03,.32,.03,"#99a1a3",12.45,.17,U-.62),V(.14,.03,.05,"#d79a16",12.5,.06,U-.66);for(let Q of[-.06,.06])H.push(Lt(new Be(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",Vt(12.5+Q,.036,U-.66)));let Ue=(Q,le,q=.022)=>{for(let j of[1,-1])H.push(Lt(new Be(q,q,.016,10).rotateX(Math.PI/2),"#121416",Vt(Q,q,le+j*.05)))};V(.2,.05,.12,"#e2a91c",12.72,.055,U),V(.07,.05,.1,"#22292c",12.74,.1,U),Ue(12.66,U),Ue(12.78,U),V(.24,.01,.01,"#c0392b",12.52,.06,U);for(let Q=0;Q<4;Q++){let le=11.95-Q*.19,q=U+.62;V(.15,.012,.1,"#5d6467",le,.045,q),Ue(le-.045,q,.016),Ue(le+.045,q,.016),V(.005,.1,.1,"#c9cfd0",le+.07,.1,q);for(let j=0;j<4;j++)V(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(j+Q)%4],le-.035+j%2*.06,.068+(j>1?.033:0),q-.02+j%2*.03)}if(V(.13,.05,.09,"#e8ecea",12.16,.055,U+.62),V(.05,.05,.085,"#205B5B",12.15,.095,U+.62),Ue(12.12,U+.62,.018),Ue(12.2,U+.62,.018),V(.34,.018,.07,"#3a4144",11.62,.13,U+.3,0,.35),V(.22,.04,.08,"#e2a91c",11.62,.045,U+.42),Ue(11.56,U+.42,.018),Ue(11.68,U+.42,.018),D%2){V(.16,.15,.36,"#f2f3f0",11.25,.27,U-.62),V(.163,.03,.37,"#205B5B",11.25,.25,U-.62),V(.15,.03,.4,"#4a5154",11.25,.06,U-.62),V(.13,.09,.09,"#e8ecea",11.25,.11,U-.86);for(let Q of[1,-1])V(.012,.2,.012,"#7d8588",11.25+Q*.05,.14,U-.6+Q*.05,0,.6)}else H.push(Lt(new Be(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",Vt(10.75,.135,U+.95))),V(.12,.03,.62,"#c0392b",10.75,.055,U+.9),V(.12,.1,.11,"#c0392b",10.75,.1,U+.62);for(let Q=0;Q<6;Q++)H.push(Lt(new Xt(.016,.045,8),"#ff6a1a",Vt([10,10,10.9,10.9,12.55,12.9][Q],.045,U+[1.12,-1.12,.42,-.42,.25,-.25][Q])));for(let Q=0;Q<5;Q++){let le=11.4+t()*1.3,q=U+(t()-.5)*1.7;H.push(Lt(new Be(.011,.013,.05,6),Q%2?"#ff7a1a":"#d7e021",Vt(le,.066,q)),Lt(new Be(.009,.009,.045,6),"#1f2a38",Vt(le,.022,q)),Lt(new tt(.0095,7,6),"#e8e4da",Vt(le,.102,q)))}let L=Dn({ca:K[D][0],cb:K[D][1],nome:K[D][2],q:.5});L.position.set(11.3,Xn,U),L.rotation.y=Math.PI/2,L.userData.estado(.3+D*.17,{gear:1}),s.add(wl(L))});let pe=_t(2048,i?352:160,(U,D,k)=>{U.clearRect(0,0,D,k),U.fillStyle="#fff",U.textAlign="center",U.textBaseline="middle",i?(U.fillStyle="#133838",U.beginPath(),U.roundRect(6,6,D-12,k-12,46),U.fill(),U.fillStyle="#E2AE53",U.fillRect(60,k-44,D-120,10),U.fillStyle="#fff",U.font='700 138px "Exo 2",Arial,sans-serif',U.fillText(i.nome,D/2,k*.3,D-120),U.font='600 104px "Exo 2",Arial,sans-serif',U.fillText(i.sub,D/2,k*.66,D-120)):(U.font='700 128px "Exo 2",Arial,sans-serif',U.fillText("WELCOME TO NEW YORK",D/2,k/2))}),oe=new rt({map:pe,emissiveMap:pe,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:ut,roughness:.5}),Te=new Le(new mt(i?10.6:10.5,i?1.82:.82),oe);Te.position.set(13.75,i?2.72:2.24,33),Te.rotation.y=-Math.PI/2,s.add(Te),V(.03,.03,10.6,"#8b9395",13.79,1.84,33),V(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let U=0;U<15;U++)V(.02,.62,.02,"#8b9395",13.8,1.86,27.8+U*.745);n.push(U=>oe.emissiveIntensity=.25+U*1.1);for(let U=0;U<11;U++){let D=15+U*4.3;V(.5,.22,.8,"#b5bcbd",16.6,1.72,D),V(.3,.16,.4,"#8f989a",16.6,1.86,D+.1)}for(let U of[16,24,32,40,48,56]){H.push(Lt(new Be(.022,.045,3,10),"#aab2b4",Vt(13.2,1.5,U))),V(.06,.05,.55,"#7e878a",13.2,3,U);for(let k=0;k<5;k++)V(.05,.07,.075,"#fff3d2",13.15,2.98,U-.2+k*.1,.5);let D=En("#ffe8bd",.9);D.position.set(13.1,2.98,U),s.add(D),n.push(k=>D.material.opacity=.15+k*.8)}let J=(U,D,k={})=>{let ee=new Le(new un(U.map(ye=>new Ee(...ye)),28),$n(D,{roughness:.6,...k}));return ee.position.set(16.2,0,66),ee.castShadow=ee.receiveShadow=!0,s.add(ee),ee};J([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),J([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:ut,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),J([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),J([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let U=0;U<14;U++){let D=U*.4488,k=an(16.2+Math.cos(D)*.81,5.98,66+Math.sin(D)*.81),ee=an(16.2+Math.cos(D)*1.05,6.62,66+Math.sin(D)*1.05),ye=ee.clone().sub(k);H.push(Lt(new Be(.012,.012,ye.length(),5),"#e8ebea",new it().compose(k.clone().add(ee).multiplyScalar(.5),new Ht().setFromUnitVectors(an(0,1,0),ye.normalize()),an(1,1,1))),Lt(new Be(.006,.006,.12,5),"#c9cfd0",Vt(16.2+Math.cos(D)*1,5.98,66+Math.sin(D)*1)))}H.push(Lt(new Kt(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",Vt(16.2,6.04,66)),Lt(new Be(1,.86,.05,28),"#d9d8d1",Vt(16.2,5.95,66)),Lt(new tt(.24,18,14),"#f6f6f3",Vt(16.5,7.12,65.8)),Lt(new Be(.012,.02,1.5,6),"#d5dada",Vt(15.9,7.6,66.2)),Lt(new Be(.008,.012,1,6),"#c0392b",Vt(16.1,7.4,66.5)));for(let U=0;U<9;U++)V(.02,.16,.1,"#22343c",15.83-0,1.4+U*.38,66);{let D=new Gt;D.moveTo(-2.6,0),D.lineTo(-2.6,.9),D.quadraticCurveTo(0,2.5,2.6,.9),D.lineTo(2.6,0);let k=new ns;k.moveTo(-2.1,0),k.lineTo(-2.1,.85),k.quadraticCurveTo(0,1.75,2.1,.85),k.lineTo(2.1,0);let ee=new Le(new rn(D,{depth:3.2,bevelEnabled:!1,curveSegments:20}),$n("#d8dedd",{roughness:.5,metalness:.3}));ee.rotation.y=-Math.PI/2,ee.position.set(17.2,.02,78),ee.scale.z=1,ee.castShadow=!0,s.add(ee);let ye=new Le(new Zs(new Gt(k.getPoints(20))),$n("#161c1f"));ye.rotation.y=-Math.PI/2,ye.position.set(13.985,.03,78),s.add(ye);let ue=new Le(new mt(4.6,.1),$n("#205B5B"));ue.rotation.y=-Math.PI/2,ue.position.set(13.98,.98,78),s.add(ue);let Se=Dn({q:.5});Se.scale.setScalar(.9),Se.position.set(12.9,Xn*.9,78+.1),Se.rotation.y=-Math.PI/2,Se.userData.estado(.7,{gear:1}),s.add(wl(Se)),s.add(ta(6,6.4,11.6,78,c,.0235))}let Z=(U,D,k,ee,ye,ue)=>{let Se=_t(256,96,(Q,le,q)=>{Q.fillStyle=D,Q.fillRect(0,0,le,q),Q.fillStyle=k,Q.font="700 76px Arial",Q.textAlign="center",Q.textBaseline="middle",Q.fillText(U,le/2,q/2+5,le-20)}),Ue=new rt({map:Se,emissiveMap:Se,emissive:"#fff",emissiveIntensity:.45}),L=new Le(new we(ue,.2,.04),[$n("#222"),$n("#222"),$n("#222"),$n("#222"),Ue,Ue]);L.position.set(ee,.17,ye),L.rotation.y=-Math.PI/2-.35,L.castShadow=!0,s.add(L);for(let Q of[1,-1])V(.02,.08,.02,"#777",ee,.04,ye+Q*ue*.3)};Z("A","#15181a","#ffd23a",3.4,12,.26),Z(i?.placa||"22-04","#b3221c","#fff",3.4,8.1,.5),Z("A 2","#15181a","#ffd23a",3.4,42.2,.4),Z(i?.placa||"22-04","#b3221c","#fff",3.4,37.9,.5),Z("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let U=0;U<4;U++){V(.24,.13,.18,"#e07a1f",-3.5-U*.5,.12,-8),V(.02,.08,.02,"#777",-3.5-U*.5,.04,-8);let D=En(U<2?"#fff":"#ff4438",.55);D.position.set(-3.5-U*.5,.14,-8.12),s.add(D)}{H.push(Lt(new Be(.015,.02,.95,8),"#d9dddd",Vt(4.9,.475,21)));for(let U=0;U<5;U++)H.push(Lt(new Be(.095-U*.013,.108-U*.013,.17,14,1,!0).rotateZ(Math.PI/2),U%2?"#f7f5ef":"#ff6a1a",Vt(4.9-.12-U*.168,.93-U*.018,21,0,0,.1)))}for(let U=0;U<13;U++)V(.03,.26,.03,U%2?"#e9e6df":"#c0392b",(U-6)*.24,.13,126.5),V(.12,.02,.25,"#c0392b",(U-6)*.24,.26,126.5);H.push(Lt(new Be(.03,.04,1.7,6),"#c0392b",Vt(-4.4,.85,20)));for(let U=0;U<4;U++)V(.05,.1,.35,"#f3f1ea",-4.4,.7+U*.28,20);V(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let $=qt(H,{roughness:.55,metalness:.08});$.castShadow=$.receiveShadow=!0,s.add($);let fe=or(120,.16),Ae=fe.geometry.attributes;for(let U=0;U<120;U++){let D=U%2?1:-1;Ae.position.setXYZ(U,7.4+D*1.3,.07,-7+(U>>1)*2),Ae.color.setXYZ(U,.12,.3,1)}s.add(fe)}}function Xd(s,t,n){let i=new ts([...s,s[0]].map(l=>new Ee(...l))),r=620,o=new sn(new As(.5,0),$n("#fff",{roughness:1,flatShading:!0}),r),a=new Tt,c=new ze;for(let l=0;l<r;l++){let h=i.getPoint(l/r),f=.45+n()*.75;a.position.set(h.x+(n()-.5)*1.2,t+(n()-.5)*.3,h.y+(n()-.5)*1.2),a.rotation.set(n()*6,n()*6,n()*6),a.scale.set(f,f*.7,f*.9),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.set(["#8b8175","#6f675e","#a0968a","#5d5750"][l%4]))}return o.receiveShadow=!0,o.frustumCulled=!1,o}var{V:na,mat:ia,mt:cs,pinta:ls}=Bt;function Cl(s){let t=new at,n=[],i=[],r=0,o="#d6cab4",a=[];for(let[f,u,d]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){n.push({x:0,y:r,z:0,w:f,d:u,h:d,c:o});for(let p of[1,-1]){let x=Math.round(f/.62),v=Math.round(u/.62);for(let g=0;g<=x;g++)i.push({x:-f/2+f*g/x,y:r,z:p*(u/2+.03),w:.12,d:.1,h:d+.1,c:"#e6dcc8"});for(let g=0;g<=v;g++)i.push({x:p*(f/2+.03),y:r,z:-u/2+u*g/v,w:.1,d:.12,h:d+.1,c:"#e6dcc8"})}r+=d,i.push({x:0,y:r-.05,z:0,w:f+.2,d:u+.2,h:.16,c:"#e6ddcb"})}for(let[f,u,d]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])i.push({x:0,y:r,z:0,w:f,d:f*.88,h:u,c:d}),r+=u;let c=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(f=>new Ee(...f)),l=new Le(new un(c,16),ia("#c3cbcd",{metalness:.75,roughness:.32}));l.position.y=r,l.castShadow=!0,t.add(l);for(let f=0;f<4;f++)i.push({x:Math.cos(f*1.571)*.62,y:r,z:Math.sin(f*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let h=En("#ffd9a0",2.2);return h.material.opacity=.45,h.position.y=r+1.4,t.add(h),t.add(Zn(n,s),Zn(i,ia("#fff",{roughness:.75}))),{G:t,h:r+7.7}}function Rl(s){let t=new at,n=[],i=[],r=0;for(let[h,f,u]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){n.push({x:0,y:r,z:0,w:h,d:f,h:u,c:"#d4d2ca"}),r+=u,i.push({x:0,y:r-.05,z:0,w:h+.16,d:f+.16,h:.14,c:"#ece8dd"});for(let d of[1,-1])for(let p of[1,-1])i.push({x:d*h/2,y:r-u,z:p*f/2,w:.34,d:.34,h:u+.1,c:"#e9e6dc"})}let o=new rt({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),a=[],c=[];for(let h of[1,-1])for(let f of[1,-1])a.push(ls(new Xt(.12,.7,6),"#e8eced",cs(h*2.05,r-.1,f*1.95,f*1.1,0,-h*1.1)));for(let h=0;h<6;h++){let f=3.45*Math.pow(.735,h),u=r+[0,1.05,2,2.82,3.52,4.1][h],d=f*.62;for(let p=0;p<2;p++){let x=new Gt;x.moveTo(-f/2,0),x.lineTo(-f/2,d*.35),x.absellipse(0,d*.35,f/2,d*1.25,Math.PI,0,!0),x.lineTo(f/2,0);let v=new rn(x,{depth:f*.94,bevelEnabled:!1,curveSegments:16});v.translate(0,0,-f*.47),a.push(ls(v,h%2?"#cfd6d8":"#f2f5f5",cs(0,u,0,0,p*Math.PI/2)))}for(let p=0;p<4;p++)for(let x=0;x<5;x++){let v=(x-2)*.52;c.push(ls(new Xt(f*.052,f*.19,3).scale(1,1,.3),"#ffe2a6",new it().makeRotationY(p*Math.PI/2).multiply(cs(Math.sin(v)*f*.36,u+d*.35+Math.cos(v)*d*.92,f*.475,0,0,-v))))}}a.push(ls(new Be(.03,.32,4.2,8),"#f4f6f6",cs(0,r+6.6,0)));let l=new Le(yt(a),o);return l.castShadow=!0,t.add(l,new Le(yt(c),new rt({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),t.add(Zn(n,s),Zn(i,ia("#fff",{roughness:.7}))),{G:t,h:r+8.7}}function Pl(){let s=new at,t=2.9,n=26,i=[],r=[],o=[],a=(...x)=>{let v=na(...x[1]).sub(na(...x[0])).cross(na(...x[2]).sub(na(...x[0]))).normalize();v.dot(na(x[0][0]+x[1][0]+x[2][0],0,x[0][2]+x[1][2]+x[2][2]))<0&&(x.reverse(),v.negate()),x.forEach(g=>{i.push(...g),r.push(v.x,v.y,v.z)})},c=[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]],l=t*.72*1.414,h=[[0,n,-l],[l,n,0],[0,n,l],[-l,n,0]];for(let x=0;x<4;x++){let v=(x+1)%4;a(c[x],h[x],c[v]),a(c[v],h[x],h[v])}let f=new ot;f.setAttribute("position",new Ve(i,3)),f.setAttribute("normal",new Ve(r,3));let u=ia("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:ut});u.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+At).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let d=new Le(f,u);d.castShadow=!0;let p=[{x:0,y:n,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:n+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:n+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return s.add(d,Zn(p,ia("#fff",{metalness:.3,roughness:.4}))),{G:s,h:n+7.5}}var Il=()=>{let s=[ls(new Be(.33,.35,.62,14),"#7f5c40",cs(0,.86,0)),ls(new Xt(.4,.3,14),"#5a4636",cs(0,1.32,0)),ls(new Be(.36,.36,.04,12),"#4b4f50",cs(0,.54,0))];for(let t of[.68,.86,1.04])s.push(ls(new Be(.352,.356,.022,14),"#3f3a36",cs(0,t,0)));for(let t=0;t<4;t++)s.push(ls(new we(.04,.56,.04),"#4b4f50",cs(Math.cos(t*1.571+.785)*.27,.27,Math.sin(t*1.571+.785)*.27)));return yt(s)};var{V:Ge,mt:Ne,pinta:vg,mat:qd,mix:Px,clamp:Dl}=Bt,Yd=(s,t,n)=>{let i=s.attributes.position.count,r=new Float32Array(i*2);for(let o=0;o<i;o++)r.set([t,n],o*2);return s.setAttribute("pt",new wt(r,2)),s},gt=(s,t,n,i=0,r=0)=>Yd(vg(s,t,n),i,r),qe=(s,t,n,i=0,r=0)=>{s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n);for(let l of Object.keys(s.attributes))["position","normal"].includes(l)||s.deleteAttribute(l);let o=new ze(t),a=s.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return s.setAttribute("color",new wt(c,3)),Yd(s,i,r)},Rt=(s,t,n,i,r=6,o=0,a=n)=>{let c=t.clone().sub(s);return qe(new Be(a,n,c.length(),r),i,new it().compose(s.clone().add(t).multiplyScalar(.5),new Ht().setFromUnitVectors(Ge(0,1,0),c.normalize()),Ge(1,1,1)),o)};function Un(s,t=!0){let n=s[0].p.length,i=[],r=[];s.forEach(f=>f.p.forEach(([u,d])=>i.push(u,d,f.z)));for(let f=0;f<s.length-1;f++)for(let u=0;u<n;u++){let d=f*n+u,p=f*n+(u+1)%n;r.push(d,d+n,p,p,d+n,p+n)}if(t)for(let[f,u]of[[0,1],[(s.length-1)*n,0]])for(let d=1;d<n-1;d++)u?r.push(f,f+d,f+d+1):r.push(f,f+d+1,f+d);let o=new ot;o.setAttribute("position",new Ve(i,3)),o.setIndex(r),o.computeVertexNormals();let a=o.attributes.position,c=o.attributes.normal,l=0,h=Ge();for(let f=0;f<a.count;f++)h.add(Ge().fromBufferAttribute(a,f));h.divideScalar(a.count);for(let f=0;f<a.count;f++)l+=(a.getX(f)-h.x)*c.getX(f)+(a.getY(f)-h.y)*c.getY(f);if(l<0){let f=o.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}o.computeVertexNormals()}return o}var Zd=(s,t,n,i=.012,r=.24)=>{let o=n-t;return[[-s*.86,t],[-s,t+o*.22],[-s*1.01,t+o*.62],[-s*.97,n-o*r*.55],[-s*.86,n],[-s*.4,n+i*.8],[0,n+i],[s*.4,n+i*.8],[s*.86,n],[s*.97,n-o*r*.55],[s*1.01,t+o*.62],[s,t+o*.22],[s*.86,t]]},ra=(s,t)=>gt(new Ui(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Ne(0,.0035,0,0,0,0,[s*1.22,1,t*1.16]),1),Jn="#ffffff",ki="#0c1318",jr="#c3cbce",hs="#121517";function Ll(s){let t=[ra(.145,.32)],n=s==="suv",i=n?.06:.057,r=n?.066:.054,o=n?.108:.087,a=.14,c=(p,x,v,g=0,m=0)=>t.push(gt(p,x,v,g,m)),l=(p,x,v,g,m,M,S,_=0,A=0,R=0,I=0)=>c(new we(p,x,v),g,Ne(m,M,S,R,I,0),_,A),h=[[-a,.8,.034,r-.014],[-a+.006,.93,.026,r-.004],[-a*.8,1,.02,r],[-.075,1,.018,r+.003],[0,1,.018,r+.003],[.062,1,.018,r+.001],[.095,1,.019,r-.005],[.12,.97,.022,r-.012],[.133,.9,.026,r-.02],[a,.74,.032,r-.028]];t.push(qe(Un(h.map(([p,x,v,g])=>({z:p,p:Zd(i*x,v,g,.004)}))),Jn));let f=n?[[-.132,.86,r,r+.004],[-.118,.83,r,o-.01],[-.104,.8,r,o-.002],[-.03,.8,r,o],[.024,.79,r,o-.005],[.046,.84,r,r+.022],[.068,.9,r,r+.003]]:[[-.112,.86,r,r+.003],[-.09,.82,r,r+.016],[-.062,.76,r,o-.004],[-.02,.76,r,o],[.02,.76,r,o-.004],[.046,.83,r,r+.018],[.074,.9,r,r+.002]];t.push(qe(Un(f.map(([p,x,v,g])=>{let m=i*x,M=m*(1-.16*Dl((g-r)/(o-r)));return{z:p,p:[[-m,v],[-(m+M)/2-.001,(v+g)/2],[-M,g-.003],[-M*.82,g],[0,g+.0015],[M*.82,g],[M,g-.003],[(m+M)/2+.001,(v+g)/2],[m,v]]}})),ki));let u=n?[[-.112,o-.003],[-.1,o+.001],[-.03,o+.003],[.018,o+5e-4],[.028,o-.006]]:[[-.064,o-.004],[-.052,o+5e-4],[-.02,o+.003],[.012,o+.001],[.024,o-.005]],d=i*(n?.68:.645);t.push(qe(Un(u.map(([p,x])=>({z:p,p:[[-d,x-.004],[-d*.98,x],[-d*.6,x+.0022],[0,x+.003],[d*.6,x+.0022],[d*.98,x],[d,x-.004]]}))),Jn));for(let p of[1,-1]){let x=(v,g,m)=>Ge(p*i*m,g,v);t.push(Rt(x(.07,r+.001,.9),x(.023,o-.004,.67),.0026,Jn,5),Rt(x(n?-.126:-.106,r+.002,.86),x(n?-.11:-.062,o-.004,.67),.0034,Jn,5),Rt(x(-.016,r+.001,.95),x(-.016,o-.003,.67),.0028,ki,5)),n&&t.push(Rt(x(-.075,r+.001,.92),x(-.075,o-.003,.68),.003,Jn,5),Rt(Ge(p*i*.62,o+.007,-.1),Ge(p*i*.62,o+.007,.012),.0018,jr,5));for(let v of[.058,-.016,-.078])l(.0012,r*.62,.0012,"#0a0b0c",p*i*1.012,r*.62,v,1);l(.0016,.0016,.16,"#0a0b0c",p*i*1.01,r-.002,-.01,1);for(let v of[-.004,-.066])l(.003,.0026,.012,jr,p*i*1.016,r-.01,v);l(.004,.006,.2,hs,p*i*.97,.021,0,1),t.push(qe(new tt(.0085,8,6),Jn,Ne(p*(i+.01),r+.008,.046,0,0,0,[.9,.75,.6]))),l(.008,.002,.003,hs,p*(i+.003),r+.005,.047,1),t.push(qe(new tt(.01,8,6),"#fff4d8",Ne(p*i*.66,r-.021,.1335,0,p*.35,0,[1.15,.55,.5]),0,2.4),qe(new tt(.011,8,6),"#ff2a18",Ne(p*i*.76,r-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),l(.016,.0022,.002,"#ffffff",p*i*.7,r-.0285,.1385,0,1.2),t.push(qe(new Be(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Ne(p*i*.55,.026,-.14)));for(let v of[.088,-.086]){let m=p*(i-.004);t.push(qe(new Kt(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Ne(m,.0225,v),1),qe(new Be(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Ne(m+p*.001,.0225,v),.4),qe(new Kt(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Ne(p*i*1,.0225+.001,v),1),qe(new Be(.0045,.0045,.009,8).rotateZ(Math.PI/2),jr,Ne(m+p*.002,.0225,v)));for(let M=0;M<5;M++)l(.0045,.0225*1.18,.0036,jr,m+p*.0035,.0225,v,0,0,M*Math.PI/5);t.push(qe(new Be(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Ne(p*(i-.016),.0225+.002,v),1))}}l(i*1.02,.011,.003,hs,0,r-.026,.1395,.5);for(let p=0;p<3;p++)l(i*1,.0012,.0036,jr,0,r-.03+p*.0036,.1398);l(i*1.35,.01,.004,hs,0,.029,.137,1),l(i*1.3,.01,.004,hs,0,.03,-.139,1),l(.03,.011,.002,"#e8dfb8",0,.036,-.1412),l(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let p of[1,-1])t.push(Rt(Ge(p*.004,r+.0045,.071),Ge(p*.004+.026*(p>0?1:.7),r+.01,.063),8e-4,hs,4,1));if(s==="taxi"){l(.04,.013,.016,"#fff3cf",0,o+.0105,-.018,0,.9),l(.044,.004,.02,hs,0,o+.004,-.018,1);for(let p of[1,-1]){for(let x=0;x<20;x++)l(.001,.0048,.0048,x%2?"#0b0c0e":"#f7f4e8",p*i*1.017,r*.6+(x%2?.0024:-.0024),-.062+(x>>1)*.0096+(x%2,0),.5);c(new we(.0012,.013,.034),"#0b0c0e",Ne(p*i*1.0165,r*.8,-.04),.5)}}return yt(t)}function Ul(s){let t=[ra(.14,.31)],n=s==="suv",i=n?.064:.053,r=n?.108:.088,o=(a,c,l)=>t.push(gt(Un(a.map(([h,f,u,d=1])=>({z:h,p:[[-c*d,f],[-c*d,u],[c*d,u],[c*d,f]]}))),l));o([[-.139,.026,i-.01,.95],[-.12,.02,i],[.06,.02,i],[.125,.022,i-.013],[.139,.03,i-.024,.85]],.057,Jn),o(n?[[-.126,i,i+.004,.9],[-.108,i,r],[.022,i,r],[.062,i,i+.002,.95]]:[[-.108,i,i+.002,.9],[-.058,i,r],[.018,i,r],[.07,i,i+.002,.95]],.046,ki),t.push(gt(new we(.078,.004,n?.12:.074),Jn,Ne(0,r+.001,n?-.044:-.02)));for(let a of[1,-1]){for(let c of[.088,-.086])t.push(gt(new Be(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Ne(a*.054,.022,c),1));t.push(gt(new we(.022,.009,.004),"#fff2cf",Ne(a*.04,i-.019,.139),0,2.4),gt(new we(.022,.009,.004),"#ff2a18",Ne(a*.043,i-.013,-.1405),0,1.5))}return s==="taxi"&&t.push(gt(new we(.04,.013,.016),"#fff3cf",Ne(0,r+.01,-.018),0,.9)),yt(t)}function oa(s){let t=(n,i,r,o,a,c,l=0)=>gt(new we(n,i,r),o,Ne(0,a,c),0,l);return yt(s==="onibus"?[t(.15,.155,.73,Jn,.1,0),t(.153,.055,.66,ki,.118,0)]:[t(.112,.038,.276,Jn,.038,0),t(.094,.03,.15,ki,.068,-.02),t(.08,.006,.085,Jn,.086,-.022),t(.09,.008,.004,"#ff2a18",.045,-.139,1.2),t(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function $d(){let s=(t,n,i,r,o)=>gt(new we(t,n,i),r,Ne(0,o,0));return yt([s(.018,.05,.012,sa,.025),s(.034,.042,.018,us,.07),s(.014,.018,.015,Ds,.1015)])}function xu(s){let t=[ra(.18,.78)],n=(r,o,a,c,l,h,f,u=0,d=0)=>t.push(gt(new we(r,o,a),c,Ne(l,h,f),u,d)),i=.075;if(s){t.push(qe(Un([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([r,o,a,c])=>({z:r,p:Zd(i*o,a,c,.004,.1)}))),Jn));for(let r of[1,-1]){n(.002,.062,.655,ki,r*(i+.0012),.118,-.01);for(let o=0;o<9;o++)n(.0035,.064,.006,"#d9dee0",r*(i+.001),.118,-.33+o*.08);n(.0025,.02,.7,"#1f5fa8",r*(i+.0012),.066,0),n(.0028,.004,.7,"#f3f5f5",r*(i+.0014),.078,0),n(.003,.004,.7,"#0b0c0e",r*(i+8e-4),.148,0,1);for(let o of[.215,-.2])t.push(qe(new Kt(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Ne(r*(i-.006),.0265,o),1),qe(new Be(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Ne(r*(i-.004),.0265,o)),qe(new Kt(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Ne(r*(i-0),.026,o),1));t.push(Rt(Ge(r*i,.15,.358),Ge(r*(i+.02),.128,.375),.0018,hs,5,1)),n(.01,.022,.004,hs,r*(i+.02),.12,.375,1)}for(let r of[.29,-.05])n(.003,.115,.056,"#0a1015",-(i+.002),.09,r),n(.0035,.115,.002,jr,-(i+.0025),.09,r);n(.126,.075,.004,ki,0,.112,.3625),n(.11,.016,.005,"#170d04",0,.163,.361);for(let r=0;r<9;r++)n(.007,.009,.002,"#ffab33",-.042+r*.0105,.163,.3645,0,2);n(.09,.028,.24,"#dfe4e5",0,.19,-.08),n(.07,.018,.12,"#cdd4d6",0,.189,.18),n(.118,.05,.004,ki,0,.125,-.3655),n(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{n(.15,.155,.73,Jn,0,.1,0);for(let r of[1,-1]){n(.002,.062,.65,ki,r*.0757,.118,0),n(.002,.018,.7,"#1f5fa8",r*.0757,.066,0);for(let o of[.215,-.2])t.push(gt(new Be(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Ne(r*.069,.026,o),1))}n(.126,.075,.004,ki,0,.112,.3665),n(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let r of[1,-1])n(.022,.01,.005,"#fff2cf",r*.055,.05,.366,0,2.4),n(.016,.02,.005,"#ff2a18",r*.06,.06,-.368,0,1.5);return yt(t)}var Ds="#c68f6c",sa="#ffff00",us="#ffffff";function vu(s,t=!0){let n=[],i=t?8:4,r=(a,c,l)=>new Be(a,c,l,i),o=(a,c,l,h=0)=>n.push(qe(new tt(a,t?10:5,t?8:4),l,c,h));n.push(ra(.034,.034));for(let a of[1,-1])n.push(qe(r(.0075,.0058,.028),sa,Ne(a*.0078,.04,0),a),qe(r(.0058,.0046,.026),sa,Ne(a*.0078,.0165,0),a),gt(new we(.0085,.006,.019),"#1a1512",Ne(a*.0078,.0035,.004),a)),n.push(qe(r(.0052,.0044,.022),us,Ne(a*.0178,.0725,0,0,0,a*.13),-a*2),qe(r(.0044,.0036,.022),us,Ne(a*.0197,.0525,.001,-.12,0,a*.05),-a*2)),o(.0043,Ne(a*.0203,.0405,.003),Ds,-a*2),t&&o(.0062,Ne(a*.016,.0835,0),us);return n.push(qe(r(.0142,.012,.036),us,Ne(0,.066,0,0,0,0,[1,1,.66]))),o(.0142,Ne(0,.0835,0,0,0,0,[1,.42,.66]),us),n.push(qe(r(.004,.0046,.01),Ds,Ne(0,.092,0))),o(.0086,Ne(0,.1025,.0012,0,0,0,[.88,1.15,1]),Ds),n.push(qe(new tt(.0093,t?10:5,t?7:4,0,6.3,0,1.8),s?"#2a1a12":"#4a3524",Ne(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),s?(n.push(gt(new we(.006,.016,.02),"#7a3b26",Ne(.0235,.047,.002)),qe(r(.0142,.0195,.026),us,Ne(0,.04,0,0,0,0,[1,1,.74]))),t&&(o(.0072,Ne(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),n.push(Rt(Ge(.0235,.055,.002),Ge(.012,.086,0),9e-4,"#7a3b26",4)))):t&&n.push(gt(new we(.018,.024,.009),"#2c3b34",Ne(0,.069,-.013))),yt(n)}function yu(s=!0){let t=[ra(.03,.12)],n="#b3262b",i=.0195,r=s?22:10;for(let c of[.0335,-.0335])if(t.push(qe(new Kt(i,.0017,5,r).rotateY(Math.PI/2),"#101214",Ne(0,i+.001,c))),s)for(let l=0;l<6;l++)t.push(gt(new we(6e-4,i*2,6e-4),"#c9cfd1",Ne(0,i+.001,c,l*Math.PI/6)));let o=(c,l)=>Ge(0,c,l),a=(c,l,h=.0014)=>t.push(Rt(c,l,h,"#ffffff",5));a(o(.0205,-.0335),o(.0215,-.004)),a(o(.0205,-.0335),o(.046,-.013)),a(o(.0215,-.004),o(.05,-.0145)),a(o(.0215,-.004),o(.047,.0215)),a(o(.046,-.013),o(.049,.0205)),a(o(.0205,.0335),o(.055,.0195)),t.push(gt(new we(.008,.003,.016),"#15181a",Ne(0,.0515,-.0155)),Rt(Ge(-.0135,.0575,.0185),Ge(.0135,.0575,.0185),.0013,"#15181a",5));for(let c of[1,-1])t.push(Rt(Ge(c*.006,.056,-.012),Ge(c*.0065,.04,.007),.0066,sa,6,c,.0054),Rt(Ge(c*.0065,.04,.007),Ge(c*.0065,.019,-.001),.005,sa,6,c,.004),gt(new we(.007,.004,.015),"#f1f1ee",Ne(c*.0065,.0165,.002),c),Rt(Ge(c*.0135,.084,0),Ge(c*.013,.0595,.0165),.0048,us,6,0,.0036),qe(new tt(.004,6,5),Ds,Ne(c*.013,.0585,.0178)));return t.push(Rt(Ge(0,.055,-.013),Ge(0,.086,-.001),.0118,us,8,0,.0135),qe(new tt(.0084,9,7),Ds,Ne(0,.1005,.005,0,0,0,[.88,1.12,1])),qe(new tt(.0098,9,6,0,6.3,0,1.6),n,Ne(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),yt(t)}var Gi=s=>{let t=[],{ca:n="#7b2f2b",cc:i="#2a3442",cab:r="#2f2018",pe:o=Ds,sent:a=0,saia:c=0,incl:l=0,joelho:h=0,bE:f=Ge(.03,.05,.02),bD:u=Ge(-.03,.05,.02),cabI:d=0}=s,p=a?.022:h?.03:.05,x=8,v=(S,_,A,R,I)=>t.push(Rt(S,_,A,R,x,0,I)),g=Ge(0,p,0),m=Ge(Math.sin(l)*.034,p+.034,0);for(let S of[1,-1]){let _=Ge(S*.0075,p,0);if(a){let A=Ge(S*.0085,p+.002,.026);v(_,A,.007,i,.0058),v(A,Ge(S*.0085,.004,.03),.0055,i,.0044),t.push(gt(new we(.008,.005,.017),"#1a1512",Ne(S*.0085,.003,.034)))}else if(h){let A=S>0?Ge(.009,.028,.022):Ge(-.0085,.004,-.002);v(_,A,.007,i,.0056),v(A,S>0?Ge(.009,.003,.022):Ge(-.0085,.005,-.026),.0054,i,.0044)}else v(_,Ge(S*.0078,.026,.001),.0072,i,.0058),v(Ge(S*.0078,.026,.001),Ge(S*.0078,.005,0),.0056,i,.0045),t.push(gt(new we(.0085,.006,.018),"#1a1512",Ne(S*.0078,.003,.004)))}v(g,m,.0122,n,.0142),t.push(qe(new tt(.0142,9,7),n,Ne(m.x,m.y,m.z,0,0,0,[1,.42,.68]))),c&&t.push(qe(new Be(.0125,.021,.032,x),n,Ne(0,p-.01,0)));for(let[S,_]of[[1,f],[-1,u]]){let A=m.clone().add(Ge(S*.0155,-.002,0)),R=A.clone().lerp(_,.5).add(Ge(S*.004,-.004,-.003));v(A,R,.0052,n,.0046),v(R,_,.0044,n,.0036),t.push(qe(new tt(.0042,6,5),o,Ne(_.x,_.y,_.z)))}let M=m.clone().add(Ge(Math.sin(d+l)*.017,.0195,.001));return v(m,M,.0044,o),t.push(qe(new tt(.0088,10,8),o,Ne(M.x,M.y,M.z,0,0,0,[.88,1.14,1])),qe(new tt(.0095,10,7,0,6.3,0,1.85),r,Ne(M.x,M.y+.0018,M.z-.0014,-.3,0,-d,[.96,1.05,1.05]))),c&&t.push(qe(new tt(.0085,8,6),r,Ne(M.x,M.y-.007,M.z-.0055,0,0,0,[1,1.6,.6]))),yt(t)},_u={banco(){return[Gi({sent:1,ca:"#2f4a6b",bE:Ge(.03,.052,-.004),bD:Ge(-.012,.03,.02),cabI:.18}).applyMatrix4(Ne(-.017,.022,0)),Gi({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:Ge(.012,.03,.02),bD:Ge(-.018,.04,.016)}).applyMatrix4(Ne(.017,.022,0))]},abraco(){return[Gi({ca:"#51603e",bE:Ge(.012,.066,.03),bD:Ge(-.012,.06,.03)}).applyMatrix4(Ne(0,0,-.013)),Gi({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:Ge(.013,.084,.028),bD:Ge(-.013,.084,.028)}).applyMatrix4(Ne(0,0,.013,0,Math.PI,0,.94))]},pedido(){let s=(t,n,i)=>{let r=new Gt;return r.moveTo(0,-.022),r.bezierCurveTo(-.034,.004,-.02,.026,0,.01),r.bezierCurveTo(.02,.026,.034,.004,0,-.022),[qe(new rn(r,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),i,Ne(t,n,-.004)),Rt(Ge(t,n-.022,0),Ge(.008,.058,.034),5e-4,"#eee",3)]};return[Gi({joelho:1,ca:"#23282d",cc:"#23282d",bE:Ge(.006,.058,.032),bD:Ge(-.006,.054,.03)}).applyMatrix4(Ne(0,0,-.03)),Gi({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:Ge(.008,.088,.018),bD:Ge(-.008,.088,.018)}).applyMatrix4(Ne(0,0,.03,0,Math.PI,0,.95)),...s(.03,.15,"#e0202c"),...s(-.012,.172,"#e85a70")]},piquenique(){let s=[];for(let t=0;t<7;t++)for(let n=0;n<6;n++)s.push(gt(new we(.022,.002,.022),(t+n)%2?"#f4efe4":"#c22f2f",Ne((t-3)*.022,.003,(n-2.5)*.022)));return s.push(gt(new we(.026,.016,.018),"#9c6b36",Ne(.045,.012,.02)),Rt(Ge(.034,.02,.02),Ge(.056,.02,.02),.001,"#7a5128",4),qe(new tt(.005,8,6),"#d22b2b",Ne(.01,.009,.01)),qe(new tt(.005,8,6),"#7fae3a",Ne(-.002,.009,.018)),qe(new Be(.003,.004,.018,7),"#2f5a3a",Ne(.022,.012,-.012))),s.push(Gi({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:Ge(.018,.032,.024),bD:Ge(-.018,.032,.024)}).applyMatrix4(Ne(-.045,-.014,-.01,0,.9,0)),Gi({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:Ge(.014,.034,.024),bD:Ge(-.02,.028,.01)}).applyMatrix4(Ne(.02,-.014,-.045,0,-.3,0))),s},barco(){let s=[qe(Un([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([t,n,i])=>({z:t,p:[[-.04*n,.04],[-.034*n,i+.008],[0,i],[.034*n,i+.008],[.04*n,.04]]}))),"#8c5a30")];for(let t of[-.05,.035])s.push(gt(new we(.066,.004,.018),"#b98a55",Ne(0,.03,t)));s.push(Gi({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:Ge(.03,.046,.03),bD:Ge(-.03,.046,.03)}).applyMatrix4(Ne(0,.008,-.052)),Gi({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:Ge(.012,.03,.018),bD:Ge(-.012,.03,.018)}).applyMatrix4(Ne(0,.008,.042,0,Math.PI,0)));for(let t of[1,-1])s.push(Rt(Ge(t*.03,.054,-.022),Ge(t*.11,.012,-.03),.0016,"#c99c62",5),gt(new we(.022,.002,.01),"#c99c62",Ne(t*.112,.011,-.03)));return s}},Qr=s=>{let t=new Le(yt(s.map(n=>{n=n.index?n.toNonIndexed():n;for(let i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n})),new rt({vertexColors:!0,roughness:.75}));return t.castShadow=t.receiveShadow=!0,t};function Jd(){let s=new at,t=[];for(let d=0;d<=40;d++){let p=d/40*Math.PI,x=Math.sin(p)*(1+.16*Math.cos(p))+0,v=-Math.cos(p)*.92+.16*Math.exp(-Math.pow(x/.34,2))*(p<1.57?1:-2.1);t.push(new Ee(Math.max(0,x),v))}let n=new un(t,48),i=n.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),x=i.getY(d),v=i.getZ(d),g=Math.atan2(v,p),m=1+.03*Math.cos(g*5)*(1-(x+1)/2*.7);i.setXYZ(d,p*m,x-.05*Math.cos(g*5)*Dl(-x),v*m)}n.computeVertexNormals();let r=new zo({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});r.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+At).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let o=new Le(n,r);o.scale.setScalar(.4),o.position.y=.6,o.castShadow=!0,s.add(o);let a=[],c=new Pn([Ge(0,.86,0),Ge(.012,.96,0),Ge(.05,1.06,.01)]);a.push(qe(new In(c,8,.017,7),"#4a3018"));let l=new Gt;l.moveTo(0,0),l.quadraticCurveTo(.1,.1,.26,.02),l.quadraticCurveTo(.13,-.09,0,0);let h=new rn(l,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});a.push(qe(h,"#4d8b2c",Ne(.022,.98,0,-.35,-.2,.42)));for(let[d,p,x,v]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])a.push(qe(new Be(d,d,p,40),v,Ne(0,x+p/2,0)));s.add(Qr(a));let f=_t(1024,150,(d,p,x)=>{d.fillStyle="#4a4e50",d.fillRect(0,0,p,x),d.fillStyle="#f0c669",d.font='700 92px "Exo 2",Georgia,serif',d.textAlign="center",d.textBaseline="middle",d.fillText("THE BIG APPLE",p/2,x/2-8,p*.8),d.font='600 26px "Exo 2",Georgia,serif',d.fillText("NEW YORK CITY",p/2,x-22)}),u=new Le(new Be(.332,.332,.135,40,1,!0,-1.15,2.3),new rt({map:f,roughness:.45,metalness:.3}));return u.position.y=.17,s.add(u),s}function Kd(s,t){let n=new at,i=new at;n.add(i);let r=[],o="#E2AE53",a="#205B5B",c="#f5f4ef",l=(w,b,y,E=0)=>({z:w,p:Array.from({length:12},(F,G)=>{let H=G/12*6.2832;return[Math.cos(H)*b,E+Math.sin(H)*y]})});r.push(qe(Un([l(.62,.05,.055),l(.58,.095,.1),l(.4,.115,.125),l(.24,.12,.13,.01),l(.05,.12,.15,.03),l(-.18,.105,.13,.025),l(-.55,.055,.075,.03),l(-.92,.018,.035,.045)]),c)),r.push(qe(Un([l(.18,.1,.02,.15),l(.1,.105,.09,.155),l(-.05,.105,.1,.155),l(-.2,.095,.05,.145),l(-.27,.07,.01,.12)]),"#16262e"));let h=(w,b,y,E,F)=>{let G=new Vn(.5,1,4,14).rotateZ(Math.PI/2);G.scale(w/2,y,b),r.push(qe(G,F,E))};h(2.35,.34,.04,Ne(0,.262,.02),o),h(.86,.2,.022,Ne(0,.065,-.86),o);{let w=new Gt;w.moveTo(0,0),w.lineTo(.26,0),w.lineTo(.02,.3),w.lineTo(-.1,.3),w.quadraticCurveTo(-.1,.1,-.06,0),r.push(qe(new rn(w,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),a,Ne(.01,.07,-.9,0,-Math.PI/2)))}for(let w of[1,-1])r.push(Rt(Ge(w*.1,-.05,.08),Ge(w*.68,.245,.04),.01,c,6),Rt(Ge(w*.08,-.09,.1),Ge(w*.26,-.27,.12),.013,c,6),qe(new Kt(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Ne(w*.275,-.28,.12)),gt(new we(.004,.035,.8),a,Ne(w*.114,0,.02,0,w*-.04))),r.push(gt(new we(.42,.006,.05),a,Ne(w*.85,.283,.02)));r.push(Rt(Ge(0,-.07,.5),Ge(0,-.26,.52),.012,c,6),qe(new Kt(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Ne(0,-.27,.52)),qe(new Xt(.045,.11,14).rotateX(Math.PI/2),a,Ne(0,0,.675)));let f=Qr(r);f.material.roughness=.35,i.add(f);let u=new at;u.position.z=.655;for(let w of[0,Math.PI]){let b=new Le(new we(.045,.36,.012),qd("#23282a"));b.position.set(-Math.sin(w)*.18,Math.cos(w)*.18,0),b.rotation.z=w,b.rotateY(.5),u.add(b)}let d=new Le(new Ui(.37,32),new si({color:"#dfe6e8",transparent:!0,opacity:.2,side:ut,depthWrite:!1}));d.position.z=.67,i.add(u,d);let p=2,x=8.8,v=1.22,g=_t(4096,568,(w,b,y)=>{w.fillStyle="#fdfcf7",w.fillRect(0,0,b,y),w.fillStyle=a,w.fillRect(0,0,b,26),w.fillRect(0,y-26,b,26),w.fillStyle=o,w.fillRect(0,26,b,9),w.fillRect(0,y-35,b,9),w.textBaseline="middle",w.textAlign="center",w.fillStyle=a,w.font='800 262px "Exo 2","Trebuchet MS",sans-serif',w.fillText(s,b/2,y*.345,b*.95),w.fillStyle="#b3701a",w.font='700 196px "Exo 2","Trebuchet MS",sans-serif',w.fillText(t,b/2,y*.725,b*.9)});g.anisotropy=16;let m=new mt(x,v,72,6),M=new Le(m,new rt({map:g,side:ut,roughness:.8,emissive:"#fff",emissiveMap:g,emissiveIntensity:.16}));M.rotation.y=Math.PI/2,M.position.z=-(.95+p+x/2),n.add(M);let S=new si({color:"#39444a"}),_=(w,b)=>{let y=b.clone().sub(w),E=new Le(new Be(.006,.006,y.length(),4),S);E.position.copy(w).add(b).multiplyScalar(.5),E.quaternion.setFromUnitVectors(Ge(0,1,0),y.normalize()),n.add(E)};_(Ge(0,.03,-.92),Ge(0,0,-.95-p+.5)),_(Ge(0,0,-.95-p+.5),Ge(0,v/2,-.95-p)),_(Ge(0,0,-.95-p+.5),Ge(0,-v/2,-.95-p));let A=new Le(new Be(.018,.018,v+.12,8),qd("#8a9498"));A.position.z=-.95-p,n.add(A);let R=m.attributes.position,I=R.array.slice();return n.userData={av:i,passo(w){u.rotation.z=w*41,i.rotation.z=Math.sin(w*1.3)*.05,i.position.y=Math.sin(w*1.9)*.03;for(let b=0;b<R.count;b++){let y=(I[b*3]+x/2)/x,E=.25+.75*(1-y);R.setZ(b,Math.sin(y*13+w*4.6)*.085*(1.2-y)+Math.sin(y*27+w*7+I[b*3+1])*.022),R.setY(b,I[b*3+1]+Math.sin(y*8+w*3.1)*.05*(1.1-y)-.1*(1-y)*(1-y))}R.needsUpdate=!0,m.computeVertexNormals()}},n}function fs(s="#f6f7f5",t="#205B5B",n=1){let i=new at,r=new at,o=[],a=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],c=(x,v,g)=>[[-.19*x,g],[-.175*x,(v+g)/2+.02],[-.1*x,v+.03],[0,v],[.1*x,v+.03],[.175*x,(v+g)/2+.02],[.19*x,g]];o.push(qe(Un(a.map(([x,v,g])=>({z:x,p:c(v,g,.115+.05*Dl((x+.1)/.6))}))),s)),o.push(qe(Un(a.map(([x,v])=>{let g=.115+.05*Dl((x+.1)/.6),m=.194*v;return{z:x*1.004,p:[[-m,g-.03],[-m*1.02,g],[-m*.94,g+.006],[m*.94,g+.006],[m*1.02,g],[m,g-.03]]}})),t)),o.push(gt(new we(.27,.03,.36),"#d9c7a5",Ne(0,.105,-.24))),o.push(qe(Un([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([x,v,g])=>({z:x,p:[[-.17*v,.12],[-.15*v,g],[0,g+.018],[.15*v,g],[.17*v,.12]]}))),s));let l=[];for(let x of[1,-1])o.push(Rt(Ge(x*.135,.14,.05),Ge(x*.105,.215,-.02),.004,"#cfd6d8",5));o.push(qe(Un([[-.03,.98,.215],[.055,1.18,.145]].map(([x,v,g])=>({z:x,p:[[-.105*v,g],[-.05*v,g+.004],[0,g+.006],[.05*v,g+.004],[.105*v,g],[.105*v,g-.006],[-.105*v,g-.006]]}))),"#16303a"));for(let x of[-.07,.07])o.push(gt(new we(.085,.05,.08),"#f3efe6",Ne(x,.14,-.12)),gt(new we(.085,.075,.02),"#b8322a",Ne(x,.18,-.165)));o.push(gt(new we(.24,.05,.09),"#f3efe6",Ne(0,.14,-.36)),gt(new we(.24,.07,.02),"#b8322a",Ne(0,.17,-.41)),qe(new Vn(.045,.05,4,10),"#23282b",Ne(0,.17,-.54)),gt(new we(.035,.18,.05),"#23282b",Ne(0,.05,-.55))),o.push(Rt(Ge(.14,.12,-.46),Ge(.14,.34,-.48),.004,"#d9dee0",5));for(let x=0;x<5;x++)o.push(gt(new we(.003,.012,.1),x%2?"#fff":"#B22234",Ne(.14,.285+x*.012,-.535)));o.push(gt(new we(.0035,.032,.045),"#2f3266",Ne(.14,.319,-.508)));for(let[x,v,g,m]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])o.push(qe(new Vn(.03,.05,4,8),g,Ne(x,.205,v)),qe(new tt(.021,9,7),Ds,Ne(x,.275,v)),qe(new tt(.0225,9,6,0,6.3,0,1.7),m,Ne(x,.279,v-.004,-.3)));let h=Qr(o);h.material.roughness=.28,r.add(h),i.add(r);let f={t:{value:0},f:{value:1}},u=new Le(new mt(1,1,1,24).rotateX(-Math.PI/2),new Dt({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:At+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let x=u.geometry,v=x.attributes.position;u.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}u.position.y=.02,i.add(u);let d=zi(),p=[];for(let x=0;x<14;x++){let v=new Zt(new Jt({map:d,color:"#f4fafb",transparent:!0,depthWrite:!1}));i.add(v),p.push(v)}return i.scale.setScalar(n),i.userData.passo=x=>{f.t.value=x,r.rotation.x=-.09+Math.sin(x*7.3)*.022,r.position.y=.03+Math.sin(x*7.3+.8)*.016,p.forEach((v,g)=>{let m=(x*2.1+g*.37)%1,M=g%2?1:-1;v.position.set(M*(.13+m*.34),.03+.24*m*(1-m)*2.4,.14-m*.75-g%3*.1),v.scale.setScalar(.07+m*.24),v.material.opacity=.62*(1-m)})},i}var{V:Cn,sm:Nn,mix:Kn,clamp:Nx,mat:Nl,sorte:_g,mt:Ls,pinta:Vi}=Bt,aa=4.4;function Mu(s){let t=_t(1140,600,s||(h=>{for(let f=0;f<13;f++)h.fillStyle=f%2?"#fff":"#B22234",h.fillRect(0,f*600/13,1140,47);h.fillStyle="#2f3266",h.fillRect(0,0,456,323),h.fillStyle="#fff";for(let f=0;f<9;f++)for(let u=0;u<(f%2?5:6);u++){let d=38+(f%2?38:0)+u*76,p=32.3+f*32.3;h.beginPath();for(let x=0;x<10;x++){let v=-1.5708+x*.6283,g=x%2?6.5:16;h.lineTo(d+Math.cos(v)*g,p+Math.sin(v)*g)}h.fill()}})),n=new mt(5.4,2.84,36,10);n.translate(2.7,0,0);let i=new Le(n,new rt({map:t,side:ut,roughness:.85}));i.castShadow=!0;let r=new at,o=new Le(new Be(.05,.08,10,10),Nl("#e8ecec",{metalness:.5,roughness:.3})),a=new Le(new tt(.13,12,10),Nl("#E2AE53",{metalness:.7,roughness:.25}));o.position.y=5,a.position.y=10.05,i.position.set(.06,8.4,0),r.add(o,a,i);let c=n.attributes.position,l=c.array.slice();return r.userData.vento=h=>{for(let f=0;f<c.count;f++){let u=l[f*3],d=u/5.4;c.setZ(f,Math.sin(u*1.9-h*5.2)*.34*d+Math.sin(u*3.7-h*7+l[f*3+1])*.09*d),c.setY(f,l[f*3+1]-d*d*.25+Math.sin(u*1.4-h*4)*.06*d)}c.needsUpdate=!0,n.computeVertexNormals()},r}function jd(s){let t=new Wt,n=Cn(-.72,.3,-.42).normalize(),i="#edc7a8";t.fog=new bi(i,95,430);let r=["#2c62a8","#a8b6cc",i,n,"#ffcf8c"],o=qn(...r);t.add(o);let a=rr("#123f55","#a9b7c6",n,"#ffd9a0",i,300);a.position.y=-.9,t.add(a);{let J=new Wt;J.add(qn("#2c62a8","#a8b6cc","#8a7466",n,"#ffd08a")),t.environment=new ai(s).fromScene(J,0,.1,2e3).texture,t.environmentIntensity=.75}t.add(new Wn("#bcd3ee","#6b5a4a",.75));let c=ar(n,"#ffc98a",3.6,n);t.add(c,c.target);let l=_g(29);t.add(Ln([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),t.add(Ln([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),t.add(Ln([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let h=[];Al(t,l,h),t.add(Xd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,l));{let J=or(66,.5),Z=J.geometry.attributes;for(let fe=0;fe<66;fe++){let Ae=fe/6|0,U=fe%6;Z.position.setXYZ(fe,(U-2.5)*.55,.15,-28-Ae*3.4),Z.color.setXYZ(fe,1,.95,.8)}t.add(J);let $=[];for(let fe=0;fe<11;fe++)$.push({x:0,y:-.06,z:-28-fe*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-fe*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-fe*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});t.add(Zn($,Nl("#fff")))}let f=El();f.position.set(35,.05,-41),f.rotation.y=-2.2,f.scale.setScalar(.95),t.add(f);let u=[],d=[],p=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],x=J=>Math.exp(-((J+42)**2)/900)*17+Math.exp(-((J-62)**2)/2300)*19,v=[[78,58],[74,26],[73,-44]],g=(J,Z)=>J>58+Math.max(0,(Z-60)*.09)+Math.max(0,-(Z+70)*.25)&&J<118&&Z>-98&&Z<172;for(let J=-98;J<172;J+=5.1)for(let Z=58;Z<118;Z+=5.6){if(!g(Z,J)||v.some(Ae=>Math.hypot(Ae[0]-Z,Ae[1]-J)<5.2)||J>92&&J<128&&Z>74&&Z<90)continue;let $=(Z-58)/60,fe=(2.6+l()*3+x(J)*(.28+l()*.85))*(1-.35*$)*(Z<63?.62:1);Ai(u,d,l,Z+l()*.7,J+l()*.6,3.3+l()*1.1,3+l()*1.1,fe,p[l()*8|0])}let m={value:.2},M=Yn(m,{sol:n,loja:0});{let J=(Z,$,fe,Ae)=>{Z.G.position.set($,.3,fe),Z.G.scale.setScalar(Ae),t.add(Z.G)};J(Cl(M),78,58,1),J(Rl(M),74,26,1),J(Pl(),73,-44,1)}for(let J of[An(u,M,30),An(d,Nl("#fff",{roughness:.8}),30,!1)])J.traverse(Z=>Z.castShadow=!1),t.add(J);{let J=u.filter((fe,Ae)=>fe.h<7&&Ae%7===0).slice(0,46),Z=new sn(Il(),new rt({vertexColors:!0}),J.length),$=new it;J.forEach((fe,Ae)=>Z.setMatrixAt(Ae,$.makeTranslation(fe.x-.7,fe.y+fe.h,fe.z+.6))),Z.frustumCulled=!1,t.add(Z)}{let J="#a88e70",Z=[],U=[44,20],D=new at,k=ue=>{for(let Se of[-1.7,0,1.7])Z.push(Vi(new we(1.5,11,.8),J,Ls(ue,4.6,Se)));Z.push(Vi(new we(1.7,1.4,4.6),J,Ls(ue,10.6,0)),Vi(new we(2,.4,5),"#c3ab8a",Ls(ue,11.4,0)),Vi(new we(1.7,.7,4.6),J,Ls(ue,3.6,0)))};k(-13),k(13),Z.push(Vi(new we(72,.34,3.7),"#5c6063",Ls(0,3.4,0)));let ee=(ue,Se,Ue,L,Q,le)=>{let q=[];for(let j=0;j<=22;j++){let Me=j/22;q.push(Cn(Kn(ue,Ue,Me),Kn(Se,L,Me)-Q*4*Me*(1-Me),le))}Z.push(Vi(new In(new Pn(q),22,.075,5),"#3d4446"));for(let j=1;j<22;j++){let Me=q[j];Me.y>3.7&&Z.push(Vi(new we(.035,Me.y-3.5,.035),"#4c5356",Ls(Me.x,(Me.y+3.5)/2,le)))}};for(let ue of[-1.7,1.7])ee(-13,11.4,13,11.4,7,ue),ee(-36,3.6,-13,11.4,1.6,ue),ee(13,11.4,36,3.6,1.6,ue);let ye=qt(Z);ye.castShadow=!0,D.add(ye),D.position.set(30,-.2,138),D.rotation.y=.12,t.add(D),t.userData.ponte=D}{let J=[];for(let Z=0;Z<120;Z++)J.push([Kn(75,89,l()),.3,Kn(93,127,l()),1.1+l()*.9]);for(let Z=0;Z<60;Z++)J.push([Kn(28,41,l()),.05,Kn(-47,-36,l()),.8+l()*.5]);for(let Z=0;Z<150;Z++)J.push([56.6+l()*1.6+Math.max(0,(Z/150*230-90-60)*.09),.3,-60+Z/150*210,.8+l()*.5]);for(let Z=0;Z<50;Z++)J.push([-10-l()*4,0,-10+Z*2.4,.7+l()*.5]);t.add(as({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})(J.filter(Z=>!(Z[1]===.05&&Math.hypot(Z[0]-35,Z[2]+41)<6.6))))}let S=Mu();S.position.set(9.4,0,17),S.scale.setScalar(.82),S.rotation.y=2.75,t.add(S);let _=150,A=or(_,.62),R=or(26,1.5),I=u.filter(J=>J.y+J.h>19).slice(0,26),w=[];for(let J=0;J<7;J++){let Z=[Vi(new we(1.2,.5,3.4),J%2?"#d9772f":"#e9ecea"),Vi(new we(.95,.5,2.3),"#f7f5ee",Ls(0,.5,-.1)),Vi(new we(.7,.3,1),"#205B5B",Ls(0,.9,.4))],$=qt(Z);$.position.set(25+l()*24,-.6,-50+J*26),t.add($),w.push($)}t.add(A,R);let b=[[fs("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[fs("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[J]of b)J.traverse(Z=>Z.castShadow=!1),t.add(J);let y=Dn();t.add(y);let E=[],F=Cn(-.02,.5,-.8).normalize(),G=new ze("#ffd7a2"),H=new ze("#ffc98a"),V=new ze("#dccdbd"),K=new ze(i),pe=_t(128,128,J=>{let Z=J.createRadialGradient(64,64,4,64,64,64);Z.addColorStop(0,"#fffc"),Z.addColorStop(.5,"#fff5"),Z.addColorStop(1,"#fff0"),J.fillStyle=Z,J.fillRect(0,0,128,128)});for(let J=0;J<26;J++){let Z=new Zt(new Jt({map:pe,color:"#e9e2d8",transparent:!0,depthWrite:!1}));Z.visible=!1,t.add(Z),E.push({s:Z,l:J%2?1:-1,a:l(),b:l(),d:J/26*.42})}let oe=34,Te=J=>{let Z=aa-J;if(Z>0)return[Cn(Math.sin(Z*.9)*Z*Z*.16,Xn+.03+3.1*(Math.sqrt(Z*Z+.5)-.7071),-oe*Z),Z];let $=-Z;return[Cn(0,Xn+.03,$<2.6?oe*$-5*$*$:oe*2.6-33.8+8*($-2.6)),Z]};return{S:t,aviao:y,quadro(J,Z,$,fe){{let q=Nn(.2,2.6,J);c.userData.dir.copy(F).lerp(n,q).normalize(),c.color.copy(G).lerp(H,q),c.intensity=Kn(4,3.6,q)}b.forEach(([q,j,Me,_e,Ie])=>{q.position.set(j+Math.sin(J*.7+Me)*1.1,-.82,Me+_e*J),q.rotation.y=Ie+Math.cos(J*.7+Me)*.06,q.userData.passo($)});let[Ae,U]=Te(J);y.position.copy(Ae);let D=U>0?Kn(.05,.115,Nn(1.1,.12,U)):.115*(1-Nn(.28,1.15,-U)),k=.115*Nn(0,.25,-U)*0;y.rotation.set(-D,U>0?-Math.cos(U*.9)*U*.012:0,U>0?Math.sin(U*1.7)*.05*Nn(.2,1.2,U):0),U<=0&&(y.position.y+=.1*Math.sin(D)-Xn*(1-Math.cos(D))-.1*Math.sin(D)*0,y.position.y=Xn*Math.cos(D)+.03-.1*Math.sin(D)),y.userData.estado($,{gear:1,flap:1,spoil:Nn(.05,.3,-U),farol:1}),E.forEach(q=>{let j=(-U-q.d)/1.15;if(q.s.visible=j>0&&j<1,q.s.visible){let Me=oe*q.d-5*q.d*q.d;q.s.position.set(.17*q.l+(q.a-.5)*.5*j,.09+j*.55*q.b,Me-.1+j*(1.4+q.a*2)),q.s.scale.setScalar(.22+j*1.25),q.s.material.opacity=.62*(1-j)*(1-q.d*1.2)}});let ee=Ae.clone().add(Cn(-4.4,2.5,-9.6)),ye=Cn(-5.9,1.05,Ae.z+3.1),ue=Nn(aa-1.55,aa-.25,J),Se=Nn(aa+1.25,aa+2.5,J);Z.position.copy(ee).lerp(ye,ue);let Ue=Ae.clone().add(Cn(9,-1.6,15)).lerp(Cn(Ae.x+2.2,fe?2.45:1.5,Ae.z-.4),ue);Z.position.lerp(Cn(-7.5,3.2,Ae.z-5),Se),Ue.lerp(fe?Cn(Ae.x+3.2,2.9,Ae.z+2.4):Cn(13,6.4,Ae.z+9),Se),fe&&ue>0&&(Z.position.x+=.7*ue);{let q=Nn(5.7,7.7,J),j=74*q*q;Z.position.y+=j,Z.position.z-=10*q,Ue.lerp(Cn(Ae.x+10*q,Math.max(.5,Ue.y*(1-q)),Ae.z+4+22*q),Nn(0,.5,q))}Z.up.set(0,1,0),Z.lookAt(Ue);{let q=c.userData.dir,j=Nn(1.3,3.6,y.position.y),Me=q.clone().divideScalar(q.y);Me.lerp(Cn(.16,1,-2.2),j),sr(y.position,y.rotation.y,Me,Kn(3.3,5,j))}U<0&&U>-.4&&(Z.position.y+=Math.sin(U*70)*.018*(1+U/.4));{let q=Nn(.2,4.8,J);m.value=Kn(.06,.24,q),h.forEach(j=>j(q))}{let q=Nn(-.7,2.7,J)*(1-Nn(6.1,7.4,J));t.fog.near=Kn(10,95,q),t.fog.far=Kn(74,430,q),a.material.uniforms.l.value=Kn(62,300,q),t.fog.color.copy(V).lerp(K,q),o.material.uniforms.c.value.copy(t.fog.color),a.material.uniforms.n.value.copy(t.fog.color)}S.userData.vento($),a.material.uniforms.t.value=$,o.position.copy(Z.position),c.userData.segue(Ae),w.forEach((q,j)=>{q.position.z+=j%2?.012:-.01});let L=A.geometry.attributes,Q=t.userData.ponte;for(let q=0;q<_;q++){let j=q%2?1:-1,Me=((q*.0731+$*.028*j)%1+1)%1;if(q<100){let _e=-70+Me*230;L.position.setXYZ(q,55.6+(j>0?.5:0)+Math.max(0,(_e-60)*.09),.75,_e)}else{let _e=Cn(-36+Me*72,3.85,j*.8).applyMatrix4(Q.matrixWorld);L.position.setXYZ(q,_e.x,_e.y,_e.z)}j>0?L.color.setXYZ(q,1,.24,.14):L.color.setXYZ(q,1,.9,.66)}L.position.needsUpdate=L.color.needsUpdate=!0;let le=R.geometry.attributes;I.forEach((q,j)=>{let Me=($*.7+j*.37)%1<.45?1:.05;le.position.setXYZ(j,q.x,q.y+q.h+.5,q.z),le.color.setXYZ(j,Me,Me*.16,Me*.1)}),le.position.needsUpdate=le.color.needsUpdate=!0}}}var ca={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:cr,sm:Ut,mix:eo,clamp:Tu,mat:Su}=Bt,Bn=(s,t,n=1)=>{let i=s*Math.PI/180,r=t*Math.PI/180;return cr(Math.cos(i)*Math.sin(r),Math.sin(i),Math.cos(i)*Math.cos(r)).multiplyScalar(n)},Bl=(s,t,n)=>{let i=s.angleTo(t);return i<1e-4?s.clone():s.clone().multiplyScalar(Math.sin((1-n)*i)/Math.sin(i)).addScaledVector(t,Math.sin(n*i)/Math.sin(i))},Qd=(s,t,n)=>{class i extends Tn{getPoint(o){return o=Tu(o),Bl(s,t,o).multiplyScalar(1.012+n*Math.pow(Math.sin(Math.PI*o),1.2))}}return new i};function bu(s,t,n,i){let r=_t(512,320,a=>{a.fillStyle=i,a.beginPath(),a.roundRect(12,12,488,232,70),a.fill(),a.beginPath(),a.moveTo(120,230),a.lineTo(96,308),a.lineTo(214,236),a.fill(),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='700 124px "Exo 2","Trebuchet MS",sans-serif',a.fillText(s,256,112),a.font="500 40px Poppins,sans-serif",a.fillText(t,256,198)}),o=new Zt(new Jt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.userData.k=[.24,.15],o}function wu(s){let t=new at,n=_t(640,140,o=>{o.font='600 62px "Exo 2",sans-serif';let a=o.measureText(s).width+80;o.fillStyle="#133838e8",o.beginPath(),o.roundRect(320-a/2,16,a,100,50),o.fill(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.fillText(s,320,68)}),i=new Zt(new Jt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1})),r=new Zt(En("#ffc45c").material);return t.add(r,i),t.userData={s:i,p:r},t}var Mg=()=>{let s="#1b4d4d",t="#E2AE53",{pinta:n,mt:i}=Bt;return qt([n(new Be(.42,.36,.32,24),s,i(0,-.2)),n(new we(1.15,.07,1.15),s,i(0,0,0,0,.785)),n(new Be(.015,.015,.5,6),t,i(.62,-.25)),n(new Xt(.07,.2,10),t,i(.62,-.55)),n(new tt(.05,10,8),t,i(0,.05)),n(new we(.62,.015,.02),t,i(.31,.045))])},Sg=()=>{let s=[],{pinta:t,mt:n}=Bt;for(let i of[1,-1]){let r=(o,a,c=0)=>n(0,0,0,0,0,.22*i).multiply(n(o*i,a,c));s.push(t(new we(.62,.05,.85),"#E2AE53",r(.3,-.05)),t(new we(.56,.09,.77),"#fbfaf5",r(.29,.01)));for(let o=0;o<5;o++)s.push(t(new we(.38,.006,.03),"#5a8f88",r(.3,.06,-.27+o*.13)))}return qt(s)},bg=()=>{let{pinta:s,mt:t}=Bt;return qt([s(new we(1,.62,.36),"#f3f4f2"),s(new we(1.01,.22,.37),"#205B5B",t(0,-.05)),s(new Be(.23,.25,.24,28),"#1b2a2e",t(0,0,.26,1.571)),s(new Kt(.2,.035,8,28),"#E2AE53",t(0,0,.38)),s(new Be(.15,.15,.03,24),"#4d8ea6",t(0,0,.37,1.571)),s(new we(.3,.14,.22),"#1b2a2e",t(0,.36))])},wg=()=>{let s=_t(360,500,r=>{r.fillStyle="#143f52",r.fillRect(0,0,360,500),r.strokeStyle=r.fillStyle="#E2AE53",r.lineWidth=7,r.beginPath(),r.arc(180,235,78,0,7),r.stroke(),r.beginPath(),r.ellipse(180,235,33,78,0,0,7),r.stroke(),r.beginPath(),r.moveTo(102,235),r.lineTo(258,235),r.stroke(),r.textAlign="center",r.font="600 42px Poppins,sans-serif",r.fillText("PASSPORT",180,415)}),t=Su("#fff",{map:s,roughness:.6}),n=Su("#143f52"),i=Su("#f3f0e6");return new Le(new we(.72,1,.09),[n,i,i,i,t,t])};function e0(s,[t,n,i,r],o){let c=Math.round(1400*(r-i)/(n-t)*1.18),l=m=>(m-t)/(n-t)*1400,h=m=>(r-m)/(r-i)*c,f=_t(1400,c,m=>{let M=()=>{m.beginPath();for(let S of s){for(let _=0;_<S.length;_+=2)_?m.lineTo(l(S[_]/100),h(S[_+1]/100)):m.moveTo(l(S[0]/100),h(S[1]/100));m.closePath()}};m.save(),M(),m.clip(),o(m,1400,c),m.restore(),M(),m.lineJoin="round",m.strokeStyle="#ffe2a0",m.lineWidth=7,m.stroke()}),u=44,d=30,p=[],x=[],v=[];for(let m=0;m<=d;m++)for(let M=0;M<=u;M++){let S=Bn(eo(i,r,m/d),eo(t,n,M/u),1.0035);if(p.push(S.x,S.y,S.z),x.push(M/u,m/d),M<u&&m<d){let _=m*(u+1)+M;v.push(_,_+1,_+u+1,_+1,_+u+2,_+u+1)}}let g=new ot;return g.setAttribute("position",new Ve(p,3)),g.setAttribute("uv",new Ve(x,2)),g.setIndex(v),g.computeVertexNormals(),new Le(g,new rt({map:f,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:f,emissiveIntensity:.32}))}var Tg=(s,t,n)=>{for(let o=0;o<13;o++)s.fillStyle=o%2?"#fff":"#B22234",s.fillRect(0,o*n/13,t,n/13+1);let i=t*.42,r=n*7/13;s.fillStyle="#2f3266",s.fillRect(0,0,i,r),s.fillStyle="#fff";for(let o=0;o<9;o++)for(let a=0;a<(o%2?5:6);a++){let c=i*(a*2+1+o%2)/12,l=r*(o+1)/10;s.beginPath();for(let h=0;h<10;h++){let f=-1.5708+h*.6283,u=h%2?6.5:16;s.lineTo(c+Math.cos(f)*u,l+Math.sin(f)*u)}s.fill()}},Eu=(s,t,n)=>{s.fillStyle="#0a9a48",s.fillRect(0,0,t,n),s.fillStyle="#ffdf22",s.beginPath(),s.moveTo(t*.5,n*.1),s.lineTo(t*.93,n*.48),s.lineTo(t*.5,n*.86),s.lineTo(t*.07,n*.48),s.fill(),s.fillStyle="#123a86",s.beginPath(),s.arc(t*.5,n*.48,n*.17,0,7),s.fill(),s.strokeStyle="#fff",s.lineWidth=n*.028,s.save(),s.clip(),s.beginPath(),s.arc(t*.42,n*.86,n*.4,-2.2,-.6),s.stroke(),s.restore()};function t0(s,t,n=!1){let i=new Wt;i.background=new ze("#06151b"),i.add(new Wn("#e8f3f6","#23404a",1.5));let r=new Ni("#fff3dc",2.6),o=cr(-.75,.42,.55).normalize();r.position.copy(o).multiplyScalar(5),i.add(r);{let U=[],D=[],k=os(7);for(let ye=0;ye<1500;ye++){let ue=cr(k()-.5,k()-.5,k()-.5).normalize().multiplyScalar(26+k()*8);U.push(ue.x,ue.y,ue.z);let Se=.25+k()**4*.75;D.push(Se,Se,Se*1.05)}let ee=new ot;ee.setAttribute("position",new Ve(U,3)),ee.setAttribute("color",new Ve(D,3)),i.add(new Es(ee,new es({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let a=new Ni("#ffffff",1.7);i.add(a,a.target);let c=new it,l=new at;i.add(l);let h={d:{value:t.dia},w:{value:t.agua},n:{value:t.nuvens},s:{value:o},g:{value:0},pt:{value:0}},f=new Le(new tt(1,128,80),new Dt({uniforms:h,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:At+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.y=-Math.PI/2,l.add(f);let u=new Le(new tt(1.011,96,60),new rt({color:"#fff",alphaMap:t.nuvens,transparent:!0,depthWrite:!1,roughness:1}));u.rotation.y=-Math.PI/2,l.add(u),l.add(new Le(new tt(1.14,64,40),new Dt({transparent:!0,side:jt,depthWrite:!1,blending:ss,uniforms:{s:{value:o}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let d=(U,D,k)=>{let ee=[];for(let Se of U)for(let Ue=0;Ue<Se.length-2;Ue+=2){let L=Bn(Se[Ue+1]/100,Se[Ue]/100,k),Q=Bn(Se[Ue+3]/100,Se[Ue+2]/100,k);ee.push(L.x,L.y,L.z,Q.x,Q.y,Q.z)}let ye=new ot;ye.setAttribute("position",new Ve(ee,3));let ue=new Ao(ye,new Fr({color:D,transparent:!0,opacity:.4,depthWrite:!1}));return l.add(ue),ue},p=d(ca.fr,"#fff3d6",1.0025),x=d(ca.st,"#fff",1.0045),v=e0(ca.us,[-125.5,-66,24,50],Tg),g=e0(ca.br,[-74.5,-34,-34.2,5.6],Eu);l.add(v,g);let m=n?Bn(-22.9,-43.2):Bn(-23.4,-46.5),M=Bn(40.7,-73.9),S=Qd(m,M,.13),_=280,A=new In(S,_,.0032,8),R=new Le(A,new si({color:"#ffc65e",toneMapped:!1}));l.add(R);let I={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},w=[n?[-23.5,-46.6,"S\xE3o Paulo","BOS"]:[-22.9,-43.2,"Rio de Janeiro","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],b=.85,y=w.length*b,{pinta:E,mt:F}=Bt,G=(U,D)=>{let k=[];for(let ye of[1,-1])for(let ue of ye>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])k.push(U[ue][0]*ye,U[ue][1],U[ue][2]);let ee=new ot;return ee.setAttribute("position",new Ve(k,3)),ee.setAttribute("uv",new Ve(new Float32Array(k.length/3*2),2)),E(ee,D)},H=qt([E(new Vn(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),G([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),G([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),E(new we(.03,.42,.26),"#E2AE53",F(0,.28,-.93,-.5)),E(new Be(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",F(.36,-.12,.12)),E(new Be(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",F(-.36,-.12,.12))],{side:ut,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),V=w.map(([U,D,k,ee],ye)=>{let ue=Bn(U,D),Se=Bn(...I[ee]),Ue=ue.angleTo(Se),L=Qd(ue,Se,.05+Ue*.2),Q=ye%3===1?"#a9f0dc":ye%3===2?"#ffffff":"#ffc65e",le=new Le(new In(L,80,.0042,6),new Dt({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new ze(Q)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),q=new Le(H.geometry,H.material),j=wu(k);return j.position.copy(ue).multiplyScalar(1.006),l.add(le,q,j),{c:L,m:le,av:q,et:j,dur:3.6+Ue*2.6}});function K(U,D){V.forEach((k,ee)=>{let ye=U-ee*b,ue=ye<0?-1:ye%y,Se=ue>=0&&ue<k.dur+1.6;if(k.m.visible=k.av.visible=k.et.visible=Se,!Se)return;let Ue=Ut(0,1,ue/k.dur)*.5+Tu(ue/k.dur)*.5,L=k.c.getPoint(Ue),Q=k.c.getPoint(Math.min(1,Ue+.01)).sub(k.c.getPoint(Math.max(0,Ue-.01))).normalize(),le=L.clone().normalize(),q=le.clone().addScaledVector(Q,-le.dot(Q)).normalize(),j=Q.clone().cross(q);k.m.material.uniforms.h.value=Ue,k.m.material.uniforms.o.value=1-Ut(k.dur,k.dur+1.6,ue),k.av.position.copy(L),c.makeBasis(j.negate(),q,Q),k.av.quaternion.setFromRotationMatrix(c),k.av.scale.setScalar(.058*Ut(0,.5,ue)*(1-Ut(k.dur-.25,k.dur+.15,ue))+1e-4);let Me=k.et.position.clone().normalize(),_e=Ut(.12,.4,Me.dot(D.position.clone().normalize())),Ie=Ut(0,.35,ue)*(1-Ut(1.9,2.6,ue))*_e,We=D.position.distanceTo(k.et.position);k.et.visible=Ie>.01,k.et.userData.s.scale.set(.215*We,.047*We,1),k.et.userData.s.position.copy(Me).multiplyScalar(.036*We),k.et.userData.s.material.opacity=Ie,k.et.userData.p.scale.setScalar(.06*We*Ie)})}let pe=wu(n?"Rio de Janeiro":"S\xE3o Paulo"),oe=wu("Nova York");pe.position.copy(m).multiplyScalar(1.006),oe.position.copy(M).multiplyScalar(1.006),l.add(pe,oe);let Te=Dn();l.add(Te);let J=(U,D,k)=>{let ee=S.getPoint(U),ye=S.getPoint(Math.min(1,U+.01)).sub(ee).normalize(),ue=ee.clone().normalize(),Se=ye.clone().cross(ue).normalize();return ee.addScaledVector(Se,D).addScaledVector(ue,k)},Z=()=>innerWidth/innerHeight<.8,$=[[bu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[wg(),.3,.17,.02,.1],[bu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[Sg(),.48,-.17,.02,.1],[bg(),.57,.17,.01,.09],[bu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[Mg(),.73,.16,.03,.1]].map(([U,D,k,ee,ye])=>{l.add(U);let ue=Se=>U.position.copy(J(D,k*Se,ee));return ue(1),{m:U,t:D,e:ye,poe:ue,q:new Ht().setFromUnitVectors(cr(0,1,0),U.position.clone().normalize())}}),fe=U=>{let D=S.getPoint(U),k=S.getPoint(Math.min(1,U+.004)).sub(S.getPoint(Math.max(0,U-.004))).normalize(),ee=D.clone().normalize(),ye=ee.clone().addScaledVector(k,-ee.dot(k)).normalize();return{p:D,f:k,r:ee,up:ye,s:k.clone().cross(ye).normalize()}},Ae=Bn(39.5,-90,1);return{S:i,aviao:Te,tamanho(){$.forEach(U=>U.poe(Z()?.31:1))},quadro(U,D,k,ee=0,ye=0,ue=0,Se=0){let Ue=.05+.93*(Ut(0,5.7,U)*.45+Tu(U/5.7)*.55),{p:L,f:Q,r:le,up:q,s:j}=fe(Ue);A.setDrawRange(0,Math.floor(_*Ue)*48),Te.visible=ee<.02&&Se<.6,R.visible=Se<.75,Te.position.copy(L),c.makeBasis(j.clone().negate(),q,Q),Te.quaternion.setFromRotationMatrix(c),Te.rotateZ(Math.sin(U*1.2)*.12),Te.scale.setScalar(.055*(1-Ut(.15,.6,Se))*(Z()?.85:1)),Te.userData.estado(k,{});for(let z of $){let Y=Ut(z.t-.17,z.t-.08,Ue)*(1-Ut(z.t+.015,z.t+.07,Ue))*(1-ee),se=Math.max(1e-4,(Z()?.5:1)*Y);z.m.isSprite?z.m.scale.set(z.m.userData.k[0]*se,z.m.userData.k[1]*se,1):(z.m.scale.setScalar(z.e*se),z.m.quaternion.copy(z.q),z.m.rotateY(k*.7+z.t*9),z.m.rotateX(.35)),z.m.visible=Y>.001}let Me=L.clone().addScaledVector(Q,-.44).addScaledVector(le,.29).addScaledVector(j,-.08),_e=Z()?Bn(27,-82,2.15):Bn(24,-81,1.62),Ie=Ut(3.5,5.6,U),We=Me.lerp(_e,Ie),$e=innerWidth/innerHeight,N=-49-29*Math.cos((ye-2)*2*Math.PI/(y*2)+.55)-ue*30,T=Bn(17+3*Math.sin(ye*.12),N,$e>1.1?4.05:$e>.7?4.5:5.1),te=Ut(0,1,ee),de=L.clone().addScaledVector(Q,.1).addScaledVector(le,-.05).lerp(Bl(M,Ae.clone().normalize(),Z()?.12:.55),Ie),Re=le.clone().lerp(cr(0,1,0),Math.max(te,Ie)).normalize();if(te>0){let z=We.length();We=Bl(We.clone().normalize(),T.clone().normalize(),te).multiplyScalar(eo(z,T.length(),te)),de.lerp(cr(0,0,0),te)}if(Se>0){let z=Bn(39.6,-73.4),Y=Math.exp(eo(Math.log(We.length()-1),Math.log(.085),Se));We=Bl(We.clone().normalize(),z,Ut(0,.8,Se)).multiplyScalar(1+Y),de.lerp(Bn(41.6,-74.2),Ut(0,.8,Se)),Re.lerp(cr(0,1,0),Se).normalize()}We.length()<1.05&&We.setLength(1.05),a.position.copy(We),a.target.position.copy(de),a.intensity=1.7*(1-te),D.up.copy(Re),D.position.copy(We),D.lookAt(de);let C=We.length()-1;K(ye,D),R.material.opacity=(1-Ut(2.5,4.5,ye))*(1-Ut(.1,.7,Se)),R.material.transparent=!0,g.material.opacity=.8*(1-Ut(1.1,2.6,U))*(1-ee),v.material.opacity=Math.max(.92*Ut(2.7,4.3,U)*(1-ee),.55*ee)*(1-Ut(.1,.75,Se)),x.material.opacity=.55*Math.max(Ut(3.2,4.6,U)*(1-ee),0),p.material.opacity=eo(.42,.2,ee),h.pt.value=1-Ut(.5,1.6,C),h.g.value=u.material.opacity=eo(.3,.85,Ut(.25,2,C)),u.rotation.y=-Math.PI/2+k*.004;for(let[z,Y]of[[pe,1-Ut(1.2,2.2,U)],[oe,Ut(3.4,4.4,U)]]){let se=z===oe?Math.max(Y*(1-ee),0):Y*(1-ee),xe=D.position.distanceTo(z.position);z.visible=se*(1-Se)>.01,z.userData.s.scale.set(.2*xe,.044*xe,1),z.userData.s.position.copy(z.position).normalize().multiplyScalar(.045*xe),z.userData.s.material.opacity=se*(1-Se),z.userData.p.scale.setScalar((.055+.02*Math.sin(k*5))*xe)}return te}}}var{V:Us,sm:li,mix:Ns,mat:Fl,sorte:Eg}=Bt;function n0(s){let t=new Wt,n=Us(-.55,.62,-.3).normalize(),i="#d3e0e8",r=new ze("#86aecb"),o=new ze("#06151b"),a=["#2f78bd","#93bfe0",i].map(b=>new ze(b));t.fog=new bi(i,110,430);let c=qn("#2f78bd","#93bfe0",i,n,"#ffe9bd");t.add(c);{let b=new ai(s),y=new Wt;y.add(qn("#2f78bd","#93bfe0","#8a9a84",n,"#ffe9bd")),t.environment=b.fromScene(y,0,.1,2e3).texture,t.environmentIntensity=.6}t.add(new Wn("#dcebf6","#66704e",.9));let l=ar(n,"#fff0d2",3.1,n);t.add(l,l.target);let h=Eg(11);{let b=Fl("#fff",{roughness:1});b.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+At).replace("#include <color_fragment>",`{float f=length(fwidth(wq));vec3 g=mix(vec3(.13,.21,.055),vec3(.26,.32,.10),fbm(wq*.22));g*=.8+.35*n2(wq*4.)*(1.-smoothstep(.1,.5,f));
   vec2 r=vec2(wq.x*.94+wq.y*.34,-wq.x*.34+wq.y*.94);vec2 b=vec2(6.2,3.4),c=floor(r/b),u=fract(r/b)*b;float ru=1.-smoothstep(.30,.30+f,min(min(u.x,b.x-u.x),min(u.y,b.y-u.y)));vec2 l=floor(r/vec2(.62,.85));float h=h2(l),k=h2(c+7.);vec3 t=h<.42?vec3(.42,.20,.12):h<.62?vec3(.50,.47,.43):h<.80?vec3(.60,.58,.54):vec3(.30,.31,.32);t*=.7+.5*h2(l+3.);t=mix(t,vec3(.40,.33,.28),smoothstep(.25,.9,f));t=mix(t,vec3(.10,.17,.05),step(.86,k)*.9);t=mix(t,vec3(.20,.20,.205),ru);
   float d=max(abs(wq.x-2.)-23.,max(-70.-wq.y,wq.y-133.));diffuseColor.rgb=mix(g,t,smoothstep(-.4,.4,d));}`)},b.customProgramCacheKey=()=>"mancha";let y=new Le(new mt(1500,1500).rotateX(-Math.PI/2),b);y.receiveShadow=!0,t.add(y)}let f=[];Al(t,h,f,{num:["28","10"],placa:"10-28",nome:"AEROPORTO INTERNACIONAL",sub:"DE S\xC3O PAULO, GUARULHOS"}),f.forEach(b=>b(.05));let u=Mu(b=>Eu(b,1140,600));u.position.set(9.6,0,31.8),u.scale.setScalar(.62),u.rotation.y=2.75,t.add(u);let d=()=>{let b=new rt({color:"#fff",roughness:1,envMapIntensity:.3});return b.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Kr).replace("#include <color_fragment>","{float b=n3(oP*.9),c=n3(oP*2.6);vec3 g=mix(vec3(.040,.085,.032),vec3(.095,.150,.058),b*.6+c*.4);g*=.6+.75*n3(oP*3.6);diffuseColor.rgb=g;}").replace("#include <normal_fragment_maps>","{float e=.12;vec3 p=oP*2.2;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*4.);}")},b.customProgramCacheKey=()=>"mata",b},p=d();{let y=new mt(520,120,150,30).rotateX(-Math.PI/2),E=y.attributes.position,F=(G,H)=>.62+.26*Math.sin(G*.013+H)+.16*Math.sin(G*.031+H*2.1)+.07*Math.sin(G*.083+H*3);for(let G=0;G<E.count;G++){let H=E.getX(G),V=E.getZ(G),K=1-Math.abs(V)/60;E.setY(G,Math.pow(Math.max(0,K),.8)*(6+21*F(H,1.3))+1.4*Math.sin(H*.31+V*.2)*K+1.1*Math.sin(V*.4-H*.17)*K-.6)}y.computeVertexNormals();for(let[G,H,V,K]of[[205,70,-Math.PI/2+.1,1],[300,120,-Math.PI/2-.05,1.55]]){let pe=new Le(y,p);pe.position.set(G,0,H),pe.rotation.y=V,pe.scale.set(1,K,1),t.add(pe)}}{let b=[],y=[],E=["#efeae0","#e2d8c8","#d9dcdc","#cfc3b2","#f4f2ec","#c9ced0","#e6cfb4","#b9a99a"],F=["#a4512f","#b8643c","#8f4a30","#c7b9a6","#9aa0a2"],G=(V,K)=>{let pe=.35+h()*.5,oe=.8+h()*.7,Te=.8+h()*.7;y.push({x:V,y:0,z:K,w:oe,d:Te,h:pe,c:E[h()*8|0],r:.35},{x:V,y:pe,z:K,w:oe+.12,d:Te+.12,h:.1,c:F[h()*5|0],r:.35})};for(let V=0;V<900;V++){let K=27+h()*46,pe=-70+h()*330;G(K,pe)}for(let V=0;V<1100;V++){let K=-95+h()*122,pe=146+h()*170;G(K,pe)}for(let V=0;V<330;V++){let K=h(),pe=62+h()*78,oe=-90+K*330,Te=Math.exp(-((oe-30)**2)/2600)+.75*Math.exp(-((oe-135)**2)/1800);Ai(b,y,h,pe,oe,2+h()*1.3,2+h()*1.3,3+h()*5+Te*h()*13,E[h()*8|0],.35)}for(let V=0;V<120;V++){let K=-90+h()*150,pe=175+h()*130;Ai(b,y,h,K,pe,1.8+h(),1.8+h(),2+h()*5,E[h()*8|0],.35)}let H={value:.05};for(let V of[An(b,Yn(H,{sol:n}),40),An(y.filter(K=>!K.mi),Fl("#fff",{roughness:.85}),40,!1)])V.traverse(K=>K.castShadow=!1),t.add(V)}let x=Fl("#4a4e51",{roughness:.95}),v=(b,y,E,F)=>{let G=new Le(new mt(E,F).rotateX(-Math.PI/2),x);G.position.set(b,.03,y),G.receiveShadow=!0,t.add(G)};v(23.2,40,1.5,420),v(24.9,40,1.5,420),v(0,139.2,420,1.5),v(0,140.9,420,1.5);let g=170,m=new sn(new we(.24,.15,.5).translate(0,.11,0),Fl("#fff",{roughness:.35,metalness:.2}),g),M=new Tt,S=new ze,_=[];for(let b=0;b<g;b++)_.push([b%4,h(),4+h()*2.5]),m.setColorAt(b,S.set(["#f4f4f2","#22262a","#9aa1a5","#b3262b","#e9e6df","#2b4f86"][h()*6|0]));m.frustumCulled=!1,t.add(m);{let b=[];for(let E=0;E<150;E++)b.push([20.2+h()*1.6,0,-60+E*1.25+h(),.7+h()*.6]);for(let E=0;E<90;E++)b.push([-19-h()*3,0,-60+E*2.1+h(),.7+h()*.7]);for(let E=0;E<260;E++)b.push([27+h()*44,0,-70+h()*300,.7+h()*.6]);for(let E=0;E<200;E++)b.push([-80+h()*100,0,147+h()*130,.7+h()*.7]);let y=[];for(let E=0;E<16;E++)y.push([19.4,0,14+E*3,.6+h()*.2]);t.add(jo(y),as({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:30})(b)),t.children.at(-1).traverse(E=>{E.isInstancedMesh&&!E.material.map&&(E.castShadow=!1)})}let A=[],R=zi();for(let b=0;b<34;b++){let y=new Zt(new Jt({map:R,color:b%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));y.visible=!1,y.position.set((h()-.5)*150,14+h()*34,105+h()*170),y.scale.set(16+h()*30,6+h()*10,1),y.userData.o=.35+h()*.4,t.add(y),A.push(y)}let I=Dn();t.add(I);let w=b=>{let y=11+4*b+8.6*b*b,E=b-1.75,F=E>0?6.2*(Math.sqrt(E*E+.12)-.346):0,G=Math.max(0,b-2.35);return Us(0,Xn+.03+F+9*G*G*G+5*G*G,y)};return{S:t,aviao:I,quadro(b,y,E,F){let G=w(b);I.position.copy(G),I.rotation.set(-(li(1.5,2.05,b)*.17+li(1.9,2.8,b)*.07+li(2.6,3.5,b)*.1),0,Math.sin(b*2)*.02*li(1.9,2.4,b)),I.userData.estado(E,{gear:1-li(2.35,3,b),flap:.5*(1-li(2.6,3.4,b)),farol:1});let H=Us(-5.6,1.15,G.z+6.4-b*2.2),V=G.clone().add(Us(-7.2,2.2,-9.5)),K=li(1.1,2.9,b),pe=Us(Ns(G.x+1.2,G.x+5.5,K),Ns(1.45,G.y+2.6,K),Ns(G.z+.6,G.z+13,K)),oe=li(2.55,3.75,b),Te=F?.85:1;F&&(H.set(-5.5,1.4,G.z+5-b*1.6),V.copy(G).add(Us(-5.6,2.4,-9.5)),pe.set(Ns(0,G.x+1.4,K),Ns(1.9,G.y+1,K),Ns(G.z+.15,G.z+5,K))),y.position.copy(H).lerp(V,K).lerp(G.clone().add(Us(1.45,5.27,-8).divideScalar(Te)),oe),pe.lerp(G.clone().add(Us(0,-.9,1.8).divideScalar(Te)),oe),y.up.set(0,1,0),y.lookAt(pe);{let J=li(2.7,4.3,b),Z=li(2.6,4.05,b),$=c.material.uniforms;[$.a,$.b,$.c].forEach((fe,Ae)=>fe.value.copy(a[Ae]).lerp(o,J*[1,.9,.6][Ae])),t.fog.color.copy(a[2]).lerp(r,Z),t.fog.near=Ns(110,22,Z),t.fog.far=Ns(430,120,Z),A.forEach(fe=>{let Ae=fe.userData.o*li(2.4,3.1,b)*li(7,20,y.position.distanceTo(fe.position));fe.visible=Ae>.01,fe.material.opacity=Ae})}_.forEach(([J,Z,$],fe)=>{let Ae=J%2?1:-1,U=((Z*400+Ae*$*E*1.6)%400+400)%400-160;J<2?(M.position.set(Ae>0?24.9:23.2,0,U),M.rotation.y=0):(M.position.set(U,0,Ae>0?139.2:140.9),M.rotation.y=Math.PI/2),M.position[J<2?"x":"z"]+=fe%8<4?.32:-.32,M.updateMatrix(),m.setMatrixAt(fe,M.matrix)}),m.instanceMatrix.needsUpdate=!0,u.userData.vento(E),c.position.copy(y.position),l.userData.segue(G)}}}var{V:dn,sm:hi,mix:Fn,clamp:Yx,mat:Hi,sorte:Ag}=Bt;function i0(s){let t=new Wt,n=dn(-.55,.62,-.3).normalize(),i="#cfe3ea",r=new ze("#7fb2cf"),o=new ze("#06151b"),a=["#2f7fc4","#8cc4e6",i].map($=>new ze($));t.fog=new bi(i,120,520);let c=qn("#2f7fc4","#8cc4e6",i,n,"#ffe9bd");t.add(c);let l=rr("#0b5a6e","#a5d3e6",n,"#fff1cf",i,330);l.position.y=-.9,t.add(l);let h=new ai(s);{let $=new Wt;$.add(qn("#2f7fc4","#8cc4e6","#7fa3a0",n,"#ffe9bd")),t.environment=h.fromScene($,0,.1,2e3).texture,t.environmentIntensity=.55}t.add(new Wn("#d6edf8","#5a6b4a",.9));let f=ar(n,"#fff0d2",3.1,n);t.add(f,f.target);let u=Ag(11);t.add(Ln([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),t.add(Ln([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),t.add(Ln([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let d=Qo(170,4.4,["20","02"]);d.position.set(0,.03,15),t.add(d);let p=Hi("#5b6165",{roughness:.95}),x=new Le(new mt(2.4,120).rotateX(-Math.PI/2),p);x.position.set(8,.02,5),x.receiveShadow=!0,t.add(x);let v=$=>{let fe=new rt({color:"#fff",roughness:.95,envMapIntensity:.35});return fe.onBeforeCompile=Ae=>{Ae.uniforms.uH={value:$},Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+Kr+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},fe.customProgramCacheKey=()=>"rocha",fe},g=($,fe,Ae,U,D,k,ee=1)=>{let ye=new tt(1,72,44,0,7,0,Math.PI/2),ue=ye.attributes.position,Se=[],Ue=dn(),L=new ze,Q=new ze("#8f8a80"),le=new ze("#6e6a66"),q=new ze("#3f6e38"),j=new ze("#5a8747");for(let _e=0;_e<ue.count;_e++){Ue.fromBufferAttribute(ue,_e);let Ie=Math.atan2(Ue.z,Ue.x),We=Ue.y,$e=Math.hypot(Ue.x,Ue.z),N=.5*Math.sin(Ie*3+k)+.3*Math.sin(Ie*7+k*2+We*4)+.2*Math.sin(Ie*13-We*9+k),T=Math.pow($e,D)*(1+.07*N*(1-We*.6));ue.setXYZ(_e,Math.cos(Ie)*T*Ae*ee,(We+.02*Math.sin(Ie*5+We*14)*$e)*U,Math.sin(Ie)*T*Ae)}ye.computeVertexNormals();let Me=new Le(ye,v(U));return Me.receiveShadow=!0,Me.position.set($,0,fe),t.add(Me),Me};g(84,78,15,38,.72,1),g(64,66,11,15,.8,3,1.2),g(190,120,34,58,.95,2),g(160,40,30,30,1,5),g(220,20,42,44,1,7),g(150,160,30,34,.95,4),g(120,-120,36,26,1,8),t.add(Ln([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{g(150,215,34,66,1.55,9);let $=[],fe="#e9e4d8";$.push(qe(Un([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([D,k,ee])=>({z:D,p:Array.from({length:12},(ye,ue)=>{let Se=ue/12*6.2832;return[Math.cos(Se)*k,Math.sin(Se)*ee]})}))).rotateX(-Math.PI/2),fe),qe(new tt(.34,14,10),fe,_n(0,6.15,.04,0,0,0,[.86,1.15,.95])),Rt(dn(0,5,0),dn(3.2,5.05,0),.42,fe,8,0,.17),Rt(dn(0,5,0),dn(-3.2,5.05,0),.42,fe,8,0,.17),qe(new tt(.2,8,6),fe,_n(3.35,5.05,0,0,0,0,[1.4,.8,.6])),qe(new tt(.2,8,6),fe,_n(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let D of[-1,1])$.push(qe(new Xt(.5,2.2,8),fe,_n(D*1,4.2,0,Math.PI,0,D*.42,[1,1,.45])));$.push(qe(new Be(1,1.3,1.4,8),"#cfc8b8",_n(0,-.6,0)));let Ae=yt($),U=new Le(Ae,new rt({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));U.position.set(150,67,215),U.rotation.y=Math.PI+.55,U.scale.setScalar(1.5),t.add(U)}let m=dn(64,15.4,66),M=dn(82,38.2,77),S=new Pn([m,m.clone().lerp(M,.5).add(dn(0,-1.7,0)),M]),_=Hi("#30383b");t.add(new Le(new In(S,30,.05,5),_));let A=new at;A.add(new Le(new Vn(.42,.9,6,14).rotateZ(Math.PI/2),Hi("#E2AE53",{roughness:.3})));let R=new Le(new we(1.5,.3,.88),Hi("#17323a",{roughness:.15,metalness:.5}));A.add(R),A.children.forEach($=>$.position.y=-.9),A.scale.setScalar(1.25),t.add(A);for(let[$,fe]of[[m,1.2],[M,1.3]]){let Ae=new Le(new we(2.4,fe,1.8),Hi("#e9e6dc"));Ae.position.copy($).add(dn(0,-.3,0)),t.add(Ae)}let I=[],w=[],b=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let $=0;$<230;$++){let fe=u(),Ae=Fn(-86,30,fe)+u()*3,U=44+Math.abs(Ae+28)*.16+u()*52,D=2.2+u()*5.5*(1-(U-44)/90);U<48||Ai(I,w,u,U,Ae,2.2+u()*1.4,2.2+u()*1.6,D,b[u()*6|0],u()*.2)}let y={value:.05};for(let $ of[An(I,Yn(y,{sol:n}),30),An(w.filter(fe=>!fe.mi),Hi("#fff"),30,!1)])$.traverse(fe=>fe.castShadow=!1),t.add($);let E=[],F=[];E.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),F.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map($=>({x:11.13,y:0,z:4+$*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),t.add(Zn(E,Yn({value:.1},{sol:n})),Zn(F,Hi("#fff")));let G=new Le(new Be(1,.75,.9,10),Hi("#1d3a42",{roughness:.12,metalness:.6}));G.position.set(13,4.85,-38),t.add(G);let H=[],V=[];for(let $=0;$<26;$++)H.push([10.8+u()*.6+$%2*2.6,0,14+$*2.6+u(),.8+u()*.35]);for(let $=0;$<34;$++)H.push([-9.4-u()*4.5,0,-55+$*4.6+u()*2,.8+u()*.4]);for(let $=0;$<60;$++)H.push([37+Math.abs(-28-(-86+$*1.9))*.09+u()*3,.2,-86+$*1.9,1+u()*.5]);for(let $=0;$<260;$++)V.push([Fn(62,104,u()),0,Fn(52,104,u()),1+u()*1.6]);for(let $=0;$<150;$++)V.push([Fn(-14,-10,u()),0,Fn(-60,100,u()),.6+u()*.5]);t.add(jo(H),as({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(V.filter($=>$[0]<0||Math.hypot($[0]-84,$[2]-78)>13).map($=>[$[0],$[1],$[2],$[3]*1.5]))),t.children.at(-1).traverse($=>{$.isInstancedMesh&&$.material.map||($.castShadow=!1)});let K=[];for(let $=0;$<11;$++){let fe=new at,Ae=new Le(new tt(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),Hi("#f7f7f4")),U=new Gt([new Ee(0,0),new Ee(1,0),new Ee(0,2.7)]),D=new Le(new Zs(U).rotateY(Math.PI/2),Hi($%3?"#fff":"#E2AE53",{side:ut}));D.position.y=.2,fe.add(Ae,D),fe.position.set(20+u()*28,-.75,-20+$*13+u()*6),fe.rotation.y=u()*3,t.add(fe),K.push(fe)}let pe=[],oe=zi();for(let $=0;$<34;$++){let fe=new Zt(new Jt({map:oe,color:$%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));fe.visible=!1,fe.position.set((u()-.5)*150,14+u()*34,60+u()*170),fe.scale.set(16+u()*30,6+u()*10,1),fe.userData.o=.35+u()*.4,t.add(fe),pe.push(fe)}let Te=fs("#f6f7f5","#205B5B",1.5);Te.traverse($=>$.castShadow=!1),t.add(Te);let J=Dn();t.add(J);let Z=$=>{let fe=-34+4*$+8.6*$*$,Ae=$-1.75,U=Ae>0?6.2*(Math.sqrt(Ae*Ae+.12)-.346):0,D=Math.max(0,$-2.35);return dn(0,Xn+.03+U+9*D*D*D+5*D*D,fe)};return{S:t,aviao:J,quadro($,fe,Ae,U){let D=Z($);J.position.copy(D),J.rotation.set(-(hi(1.5,2.05,$)*.17+hi(1.9,2.8,$)*.07+hi(2.6,3.5,$)*.1),0,Math.sin($*2)*.02*hi(1.9,2.4,$)),J.userData.estado(Ae,{gear:1-hi(2.35,3,$),flap:.5*(1-hi(2.6,3.4,$)),farol:1});let k=dn(-5.6,1.15,D.z+6.4-$*2.2),ee=D.clone().add(dn(-7.2,2.2,-9.5)),ye=hi(1.1,2.9,$);al=dn(Fn(D.x+1.2,D.x+5.5,ye),Fn(1.35,D.y+2.6,ye),Fn(D.z+.6,D.z+13,ye)),su=hi(2.55,3.75,$),e=U?.85:1,U&&(k.set(-5.5,1.4,D.z+5-$*1.6),ee.copy(D).add(dn(-5.6,2.4,-9.5)),al.set(Fn(0,D.x+1.4,ye),Fn(1.9,D.y+1,ye),Fn(D.z+.15,D.z+5,ye))),fe.position.copy(k).lerp(ee,ye).lerp(D.clone().add(dn(1.45,5.27,-8).divideScalar(e)),su),al.lerp(D.clone().add(dn(0,-.9,1.8).divideScalar(e)),su),fe.up.set(0,1,0),fe.lookAt(al);{let Se=hi(2.7,4.3,$),Ue=hi(2.5,4,$),L=c.material.uniforms;[L.a,L.b,L.c].forEach((Q,le)=>Q.value.copy(a[le]).lerp(o,Se*[1,.9,.6][le])),t.fog.color.copy(a[2]).lerp(r,Ue),l.material.uniforms.n.value.copy(t.fog.color),t.fog.near=Fn(120,30,Ue),t.fog.far=Fn(520,170,Ue),l.material.uniforms.l.value=Fn(330,70,Ue),pe.forEach(Q=>{let le=Q.userData.o*hi(2.4,3.1,$)*hi(7,20,fe.position.distanceTo(Q.position));Q.visible=le>.01,Q.material.opacity=le})}let ue=.5-.5*Math.cos(Ae*.35);S.getPoint(ue,A.position),K.forEach((Se,Ue)=>{Se.position.z+=.004,Se.rotation.z=Math.sin(Ae*1.1+Ue)*.05}),l.material.uniforms.t.value=Ae,c.position.copy(fe.position),Te.position.set(24+1.5*Math.sin(Ae*.6),-.8,-8+15*Ae),Te.rotation.y=.08*Math.cos(Ae*.6),Te.userData.passo(Ae),f.userData.segue(D),sr(D,0,n)}}}var{V:ke,sm:tn,mix:pn,clamp:s0,mat:to,sorte:Cg,mt:je,pinta:Ke}=Bt,o0=20.6,ui=.55,lr=153.1,cn=68,Nt=141,fi=212,ps=9,di=5.2,Rg=s=>cn+Math.round((s-cn)/di)*di;var a0=1.5,ds=s=>a0*(1-tn(54,67,s)),Kx=`float deck(float z){return ${a0.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,Pg="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",Cu=s=>-6+2.6*Math.sin(s*.16),Ru=s=>8.6+2.2*Math.sin(s*.13+1),r0=(s,t)=>{let n=(s-1.6)/5.4,i=(t-172)/12;return Math.hypot(n,i)-1-.18*Math.sin(Math.atan2(i,n)*3+1)-.08*Math.sin(Math.atan2(i,n)*7)},{AV:Ig,GL_AV:c0,comAv:l0,silhueta:jx}=Bt;function Au(s,t,{tipo:n=0,mata:i={},perto:r=6,meio:o=17,longe:a=70,raio:c=.2}={}){let l={value:0},h=new rt({vertexColors:!0,roughness:.6,...i}),f=t.length,u=new ze,d=new at;t.forEach(x=>{u.set(x.c),x.cr=[u.r,u.g,u.b],x.sa=Math.sin(x.a||0),x.ca=Math.cos(x.a||0),x.l??=1,x.f??=0,x.v??=0,x.s??=1,x.k??=0}),h.onBeforeCompile=x=>{l0(x),x.uniforms.uT=l,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${n?"1.":"pt.x"};
 ${n===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":n===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${n?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+c0).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${n?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},h.customProgramCacheKey=()=>"traf"+n;let p=s.map(x=>{let v=new Wo;for(let A in x.attributes)v.setAttribute(A,x.attributes[A]);x.index&&v.setIndex(x.index);let g=A=>{let R=new ws(new Float32Array(f*4),4);return R.setUsage(Hh),v.setAttribute(A,R),R},m=g("iA"),M=g("iB"),S=g("iK"),_=new Le(v,h);return _.frustumCulled=!1,_.receiveShadow=!0,d.add(_),{g:v,A:m,B:M,Q:S,o:_,n:0}});return d.userData.passo=(x,v,g,m)=>{l.value=x;for(let w of p)w.n=0;let M=v.position.x,S=v.position.y,_=v.position.z,A=a*a,R=r*r,I=o*o;for(let w=0;w<f;w++){let b=t[w];if(m<1&&w*.618034%1>m)continue;let y=(b.f+b.v*x)%b.l,E=b.x+b.sa*y,F=b.z+b.ca*y,G=b.y||0,H=b.a||0;if(b.tp===1)G=ds(F);else if(b.tp>1){let U=b.tp===2?Cu:Ru,D=U(F+.1)-U(F);E+=U(F),H=Math.atan2(D*b.ca,.1*b.ca)}let V=E-M,K=G-S,pe=F-_,oe=V*V+K*K+pe*pe;if(oe>A)continue;let Te=!0;for(let U=0;U<5;U++){let D=g[U];if(D.normal.x*E+D.normal.y*(G+.05)+D.normal.z*F+D.constant<-c){Te=!1;break}}if(!Te)continue;let J=p[oe>I?p.length-1:oe>R?1:0],Z=J.n++*4,$=J.A.array,fe=J.B.array,Ae=J.Q.array;$[Z]=E,$[Z+1]=G,$[Z+2]=F,$[Z+3]=H,fe[Z]=b.f,fe[Z+1]=b.v>.001?1:0,fe[Z+2]=b.s,fe[Z+3]=0,Ae[Z]=b.cr[0],Ae[Z+1]=b.cr[1],Ae[Z+2]=b.cr[2],Ae[Z+3]=b.k}for(let w of p)if(w.g.instanceCount=w.n,w.o.visible=w.n>0,w.n)for(let b of[w.A,w.B,w.Q])b.clearUpdateRanges(),b.addUpdateRange(0,w.n*4),b.needsUpdate=!0},d}function Dg(){let s=to("#fff",{roughness:.9});s.onBeforeCompile=n=>{l0(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${c0}${At}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${ps/2},${ps}.)-${ps/2},v=mod(wq.y-${cn}.+${di/2},${di})-${di/2},f=max(fw.x,fw.y);bool cp=wq.y>${Nt}.&&wq.y<${fi}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let t=new Le(new mt(96,176).rotateX(-Math.PI/2),s);return t.position.set(0,0,cn-1.4+88),t.receiveShadow=!0,t}function Lg(){let s=to("#fff",{roughness:1});s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${At}${Pg}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let t=new Le(new mt(34,fi-Nt).rotateX(-Math.PI/2),s);return t.position.set(0,.012,(Nt+fi)/2),t.receiveShadow=!0,t}function Ug(){let s=new at,t=Jr("#b59b7c",[.34,.17]),n=[],i=[],r=22,o=46,a=1.3,c=new Gt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(g=>new Ee(...g)));for(let g of[-.66,.66]){let m=new ns,M=.5;m.moveTo(g-M,.95),m.lineTo(g+M,.95),m.lineTo(g+M,4.05),m.quadraticCurveTo(g+M*.95,4.75,g,5.25),m.quadraticCurveTo(g-M*.95,4.75,g-M,4.05),m.lineTo(g-M,.95),c.holes.push(m)}for(let g of[r,o]){let m=new rn(c,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),M=new Le(m,t);M.position.set(0,0,g-.475),M.castShadow=M.receiveShadow=!0,s.add(M);for(let[S,_,A,R]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let I=new Le(new we(S,_,A),t);I.position.set(0,R+_/2,g),I.castShadow=I.receiveShadow=!0,s.add(I)}for(let S of[-1.55,0,1.55])for(let _ of[1,-1]){let A=new Le(new we(.24,5.9,.18),t);A.position.set(S*.98,3.55,g+_*.53),A.castShadow=!0,s.add(A)}}let l=(g,m,M,S,_)=>{for(let A of[-a,a]){let R=[];for(let I=0;I<=30;I++){let w=I/30;R.push(ke(A,pn(m,S,w)-_*4*w*(1-w),pn(g,M,w)))}i.push(Ke(new In(new Pn(R),40,.038,7),"#5d544c"));for(let I=1;I<60;I++){let w=pn(g,M,I/60),b=I/60,y=pn(m,S,b)-_*4*b*(1-b),E=ds(w)+.05;y>E+.06&&i.push(Ke(new we(.009,y-E,.009),"#6a625a",je(A,(y+E)/2,w)))}}};l(r,6.7,o,6.7,4.75),l(7,1.55,r,6.7,.5),l(o,6.7,61,.9,.5);for(let g of[r,o])for(let m of[1,-1])for(let M of[-a,a])for(let S=1;S<10;S++){let _=ke(M,6.6,g),A=ke(M,ds(g+m*S*.95)+.08,g+m*S*.95),R=A.clone().sub(_);i.push(Ke(new Be(.006,.006,R.length(),4),"#6f675f",new it().compose(_.add(A).multiplyScalar(.5),new Ht().setFromUnitVectors(ke(0,1,0),R.normalize()),ke(1,1,1))))}let h="#7d6a55";for(let g=6;g<67;g+=.62){let m=ds(g),M=ds(g+.62),S=Math.atan2(M-m,.62);for(let _ of[-a,a,-.05,.05]){let A=Math.abs(_)>1;n.push(Ke(new we(A?.03:.018,.02,.63),h,je(_,(m+M)/2+(A?.17:.07),g+.31,-S))),A&&n.push(Ke(new we(.03,.03,.63),h,je(_,(m+M)/2+.02,g+.31,-S)),Ke(new we(.014,.18,.018),h,je(_,m+.09,g)),Ke(new we(.01,.012,.64),h,je(_,(m+M)/2+.09,g+.31,-S+.25)))}n.push(Ke(new we(2.7,.07,.06),"#5c5046",je(0,m-.08,g)))}for(let g=9;g<62;g+=3.1)for(let m of[-1.24,1.24]){let M=ds(g);n.push(Ke(new Be(.007,.01,.5,6),"#2f3a3a",je(m,M+.25,g)),Ke(new tt(.024,8,6),"#fff0c8",je(m,M+.52,g)))}for(let g=58;g<66;g+=2.4)n.push(Ke(new we(2.3,ds(g),.3),"#9b8468",je(0,ds(g)/2-.08,g)));let f=qt(n,{roughness:.7}),u=qt(i,{roughness:.5,metalness:.3});f.castShadow=u.castShadow=f.receiveShadow=!0,s.add(f,u);let d=new mt(2.62,62,1,124).rotateX(-Math.PI/2);d.translate(0,0,37);let p=d.attributes.position;for(let g=0;g<p.count;g++)p.setY(g,ds(p.getZ(g))+0);d.computeVertexNormals();let x=to("#fff",{roughness:.85,side:ut});x.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+At).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let v=new Le(d,x);return v.receiveShadow=!0,s.add(v),s}function Ng(){let s=new Dt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{o:{value:0},a:{value:1.7},t:{value:0}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:At+`varying vec2 v;uniform float o,a,t;
 float cx(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
 void main(){vec2 p=v*vec2(a,1.);float u=v.x,e=fwidth(v.y)*1.5,l=min(a,1.6);
  float top=-.60-.10*u*u+.018*cos(u*9.),d=smoothstep(top+e,top-e,v.y);                 // painel
  float te=.86+.10*u*u;float f=smoothstep(te-e,te+e,v.y);                              // teto
  float x=abs(p.x)-((a<.8?.80:.60)*a+(v.y+.6)*-.10*l),w=(a<.8?.018:.026)+.012*(1.-v.y)*.5;float c=smoothstep(w+e,w-e,abs(x)); // colunas
  float m=max(max(d,f),c);vec3 k=vec3(.040,.050,.055);k+=.035*smoothstep(.05,0.,top-v.y)*d;k*=.85+.3*n2(p*60.);k+=vec3(.03,.036,.04)*smoothstep(w*.2,-w,x)*c*(1.-d);
  // telas e luzes do painel
  float q=0.;vec3 g=vec3(0.);for(int i=-2;i<=2;i++){float X=float(i)*.40*l*.62;vec2 r=p-vec2(X,-.845);float s=cx(r,vec2(.105*l*.8,.085),.012);float on=smoothstep(e,-e,s);vec2 z=r/vec2(.105*l*.8,.085);vec3 h=i==0||abs(float(i))>1.5?mix(vec3(.02,.05,.06),vec3(.10,.55,.50),.9*smoothstep(.03,.0,abs(z.y-.45*sin(z.x*4.+t*.8+float(i))*.6))+.35*step(.92,fract(z.x*3.))):mix(vec3(.05,.16,.30),vec3(.24,.14,.06),step(z.y,.08*sin(t*.6)+z.x*.06));h+=vec3(.7,.6,.3)*smoothstep(.05,.0,abs(z.y))*step(abs(z.x),.28)*(i==1||i==-1?1.:0.);g+=h*on;q=max(q,on);}
  k=mix(k,g,q*d);gl_FragColor=vec4(k,m*o);
#include <colorspace_fragment>
}`}),t=new Le(new mt(2,2),s);return t.frustumCulled=!1,t.renderOrder=999,t.visible=!1,{o:t,m:s}}function h0(s,t,n){let i=t||n,r=new Wt,o=ke(-.02,.5,-.8).normalize(),a="#dfcdb8";r.fog=new bi(a,60,300);let c=qn("#2e6db3","#9dbbd8",a,o,"#ffdca6");r.add(c);let l=rr("#15465a","#a3bccd",o,"#ffe2b0",a,230);l.position.set(0,-.9,60),r.add(l);{let C=new Wt;C.add(qn("#2e6db3","#a9c2da","#75695c",o,"#ffdca6")),r.environment=new ai(s).fromScene(C,0,.1,2e3).texture,r.environmentIntensity=.62}r.add(new Wn("#d8e0ec","#7d6a55",.95));let h=new Ni("#ffd7a2",4),f=t?2048:4096;h.castShadow=!0,h.shadow.mapSize.set(f,f),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.target.position.set(0,0,95),h.position.copy(h.target.position).addScaledVector(o,160),r.add(h,h.target);{let C=h.shadow.camera,z=new it().lookAt(h.position,h.target.position,ke(0,1,0)).setPosition(h.position).invert(),Y=new ii;for(let se of[-20,22])for(let xe of[0,15])for(let O of[0,196])Y.expandByPoint(ke(se,xe,O).applyMatrix4(z));C.left=Y.min.x,C.right=Y.max.x,C.bottom=Y.min.y,C.top=Y.max.y,C.near=1,C.far=340}let u=Cg(41),d=to("#fff",{roughness:.8});r.add(Ln([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let p=El();p.position.set(-13,0,2),p.scale.setScalar(.6),p.rotation.y=Math.PI+.36,r.add(p),r.add(Ln([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let x=[],v=[],g=[],m=[],M=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],S=.45,_=()=>M[u()*10|0];for(let C=0;C<70;C++){let z=6+u()*50,Y=-12+u()*17;z<9&&Y>-2||Ai(x,v,u,z,Y,1.2+u(),1.2+u(),.8+u()*2.6,_(),0,S)}for(let C=0;C<(i?150:260);C++){let z=C%2?1:-1,Y=z*(74+u()*50),se=-40+u()*250;m.push({x:Y,y:-.4,z:se,w:3+u()*4,d:3+u()*5,h:1+u()*u()*9,c:_()})}for(let C of[1,-1])m.push({x:C*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});r.add(Ln([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),Dg());let A=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],R=[],I=(C,z,Y,se,xe,O)=>Ai(x,v,u,C,z,Y,se,xe,O,0,S);for(let C=-5;C<5;C++)for(let z=0;z<33;z++){let Y=C*ps+1.4,se=(C+1)*ps-1.4,xe=cn+z*di+.48,O=xe+di-.96;if(O>237||xe>fi+2&&(z+C)%7===3||O>Nt&&xe<fi&&se<18&&Y>-18)continue;let W=xe<Nt?1:.62,ie=Math.exp(-((xe-100)**2)/900);for(let ne=0;ne<2;ne++){let he=Y;for(;he<se-.1;){let Pe=Math.min(1.15+u()*1.5,se-he);se-he-Pe<.8&&(Pe=se-he);let B=he+Pe/2,ve=(O-xe)/2-.02,be=xe+ve/2+ne*(ve+.04);if(he+=Pe,A.some(ce=>Math.abs(ce[0]-B)<ce[2]+Pe/2-.15&&Math.abs(ce[1]-be)<ce[2]+ve/2-.15))continue;let De=Math.min(B-Y,se-B)<1.6,Ce=(1.3+u()*2.4+(u()<.36?u()*7*(.45+ie):0)+(De?u()*2.6:0))*W;xe>Nt&&(Ce=1.5+u()*2.2+(u()<.12?u()*4:0)),xe<cn+6&&Math.abs(B)<6&&(Ce=Math.min(Ce,4)),I(B,be,Pe-.03,ve,Ce,_())}}}for(let[C,z,Y]of A){let se=Math.floor(C/ps)*ps+1.4,xe=se+ps-2.8;for(let[O,W]of[[se,C-Y],[C+Y,xe]])if(W-O>.6)for(let ie of[1,-1])I((O+W)/2,z+ie*1.06,W-O-.05,2.06,2.6+u()*2.4,_())}let w={value:.09},b=Yn(w,{esc:S,sol:o,loja:1});for(let C of[[5.9,143.5-4],[-7.2,Nt-3.6]])x.push({x:C[0],y:0,z:C[1],w:1,d:1,h:C[0]>0?19:15,c:C[0]>0?"#e4e0d6":"#8fabbb"});{let C=Cl(Yn(w,{esc:.72,sol:o}));C.G.scale.setScalar(.56),C.G.position.set(4.95,0,91.4);let z=Rl(Yn(w,{esc:.72,sol:o}));z.G.scale.setScalar(.6),z.G.position.set(-13.9,0,107);let Y=Pl();Y.G.scale.setScalar(.5),Y.G.position.set(-4.75,0,75.8),r.add(C.G,z.G,Y.G)}let y=An(x,b),E=An(v.filter(C=>!C.mi),d,10,!1),F=An(v.filter(C=>C.mi),d,10,!1),G=An(m,Yn(w,{esc:.9,sol:o}),40);G.traverse(C=>C.castShadow=!1),r.add(y,E,F,G);{let C=x.filter((se,xe)=>se.y+se.h<5.5&&se.y+se.h>1.2&&xe%4===0).slice(0,90),z=new sn(Il(),new rt({vertexColors:!0,roughness:.9}),C.length),Y=new it;C.forEach((se,xe)=>z.setMatrixAt(xe,Y.compose(ke(se.x-se.w*.25,se.y+se.h,se.z+se.d*.2),new Ht,ke(.42,.42,.42)))),z.castShadow=!0,z.frustumCulled=!1,r.add(z)}r.add(Ug(),Lg());{let C=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let z=0;z<10;z++){let Y=C[z%6],se=z%2?1:-1,xe=Rg(74+z*5.2)+2.6+(z%3-1)*.5,O=_t(512,320,(ne,he,Pe)=>{let B=ne.createLinearGradient(0,0,he,Pe);B.addColorStop(0,Y[2]),B.addColorStop(1,"#"+new ze(Y[2]).multiplyScalar(.55).getHexString()),ne.fillStyle=B,ne.fillRect(0,0,he,Pe),ne.strokeStyle=Y[3],ne.lineWidth=8,ne.strokeRect(14,14,he-28,Pe-28),ne.fillStyle=Y[3],ne.textAlign="center",ne.font='700 86px "Exo 2",Arial,sans-serif',ne.fillText(Y[0],he/2,150,he-70),ne.font='600 48px "Exo 2",Arial,sans-serif',ne.fillText(Y[1],he/2,232,he-70)}),W=new Le(new mt(1.15,.72),new rt({color:"#111",emissive:"#fff",emissiveMap:O,emissiveIntensity:.95,roughness:.4}));W.position.set(se*1.33,.95+z%3*.42,xe),W.rotation.y=-se*(Math.PI/2+0)+(se>0?-.32:.32)*0,W.rotation.y=se>0?-Math.PI/2-.42:Math.PI/2+.42,r.add(W);let ie=new Le(new we(1.2,.77,.05),to("#22272a"));ie.position.copy(W.position).add(ke(Math.sin(W.rotation.y),0,Math.cos(W.rotation.y)).multiplyScalar(-.032)),ie.rotation.y=W.rotation.y,ie.castShadow=!0,r.add(ie)}}{let C=[],z=[],Y="#2d4a3c";for(let W=0;W<15;W++){let ie=cn+W*di;for(let ne of[1,-1]){let he=ne*1.03,Pe=ie-ne*.4;C.push(Ke(new Be(.01,.014,.42,8),"#3b4446",je(he,.21,Pe)),Ke(new Be(.006,.008,.5,6),"#3b4446",je(he-ne*.25,.41,Pe,0,0,Math.PI/2)));for(let B of[.18,.46])C.push(Ke(new we(.03,.078,.03),"#d79a16",je(he-ne*B,.365,Pe)),Ke(new Be(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",je(he-ne*B,.39,Pe)),Ke(new Be(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",je(he-ne*B,.342,Pe)));z.push(je(he-ne*.02,.455,Pe-.02,0,Math.PI)),C.push(Ke(new Be(.01,.013,.045,8),"#b8322a",je(he,.022,ie+1.2)),Ke(new tt(.011,8,6),"#b8322a",je(he,.047,ie+1.2)));for(let B=0;B<3;B++)C.push(Ke(new we(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][B],je(he,.03,ie+3.3+B*.036)));C.push(Ke(new Be(.016,.014,.05,10),"#2f3a36",je(he,.026,ie-.44*ne)))}for(let ne of[1.4,3.8])for(let he of[1,-1])C.push(Ke(new Be(.007,.011,.52,6),"#454d50",je(he*1,.26,ie+ne)),Ke(new we(.2,.008,.012),"#454d50",je(he*.92,.52,ie+ne)),Ke(new we(.055,.01,.022),"#fff0cf",je(he*.83,.515,ie+ne)));if(W%3===1){let ne=W%2?1:-1,he=ne*1.1,Pe=ie+2.2;C.push(Ke(new we(.07,.06,.13),"#d5dadb",je(he,.055,Pe)),Ke(new Be(.003,.003,.12,5),"#999",je(he,.13,Pe)));for(let B=0;B<8;B++)C.push(Ke(new Xt(.095,.035,8,1,!0,B*.7854,.7854),B%2?"#e9e4d6":"#c9302a",je(he,.19,Pe)))}if(W%4===2){let ne=W%2?-1:1,he=ne*1.12,Pe=ie+.95;for(let B of[-.05,.05])C.push(Ke(new we(.006,.055,.24),Y,je(he+B,.03,Pe)));C.push(Ke(new we(.11,.055,.006),Y,je(he,.03,Pe+.12)),Ke(new mt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",je(he,.004,Pe)));for(let B of[-.05,.05])C.push(Ke(new Be(.004,.004,.11,5),Y,je(he+B,.055,Pe-.12)),Ke(new tt(.013,8,6),"#4fd08a",je(he+B,.118,Pe-.12)))}}let se=_t(320,64,(W,ie,ne)=>{W.fillStyle="#14623d",W.fillRect(0,0,ie,ne),W.strokeStyle="#fff",W.lineWidth=3,W.strokeRect(5,5,ie-10,ne-10),W.fillStyle="#fff",W.font="700 42px Arial,sans-serif",W.textAlign="center",W.textBaseline="middle",W.fillText("Broadway",ie/2,ne/2+3)}),xe=new sn(new we(.16,.032,.004),new rt({map:se,roughness:.5}),z.length);z.forEach((W,ie)=>xe.setMatrixAt(ie,W)),xe.frustumCulled=!1,r.add(xe);let O=qt(C,{roughness:.6});O.castShadow=!0,O.receiveShadow=!0,O.frustumCulled=!1,r.add(O)}let H=as({longeZ:i?150:164}),V=[];for(let C=0;C<14;C++)for(let z of[.85,1.75,2.65,3.45,4.25])for(let Y of[1,-1])u()<.62&&!(Y<0&&C>0&&C<4)&&V.push([Y*1.06,0,cn+C*di+z,.32+u()*.1]);for(let C=0;C<70;C++){let z=-44+C*1.28+u()*.5;Math.abs(z)>1.9&&V.push([z,0,64.7+u()*1.1,.45+u()*.35])}for(let C=0;C<9;C++)for(let z of[1,-1]){let Y=143.5+C*1.12+(z>0?.3:0);z>0&&Y>146.6&&Y<150.3||V.push([ui+z*(.66+C%2*.1),.01,Y,1+u()*.18,[1,2,0,3,1,5][(C*2+(z>0))%6]])}let K=(C,z)=>r0(C,z)>.1&&!(Math.abs(C-ui)<1.75&&z<156.8)&&!(Math.abs(C-.4)<1.15&&z>150&&z<163)&&Math.abs(C-Cu(z))>.5&&Math.abs(C-Ru(z))>.5&&Math.abs(z-155-1.2*Math.sin(C*.35))>.42&&Math.abs(z-191-1.4*Math.sin(C*.3+2))>.42&&Math.hypot(C-1.2,z-154.5)>2.1&&!(Math.hypot((C+11)/3.4,(z-166)/6)<1)&&!(Math.hypot((C-12.6)/2.6,(z-160)/5)<1);for(let C=0,z=0;z<(t?520:n?720:1e3)&&C<6e3;C++){let Y=-15.8+u()*31.6,se=Nt+2.1+u()*(fi-Nt-3.4);!K(Y,se)||Bg(Y*.35,se*.35)<.3||(V.push([Y,.01,se,.62+u()*.55]),z++)}for(let C=0;C<(i?130:210);C++){let z=-45+u()*90;V.push([z,.01,238.6+u()*(2+11*(1-(z/47)**2)),.8+u()*.8])}r.add(H(V));{let C=Jr("#d9cfbb",[.3,.12]),z=new Gt,Y=2;z.moveTo(-Y,0),z.lineTo(-Y,.12),z.quadraticCurveTo(0,.86,Y,.12),z.lineTo(Y,0),z.lineTo(1.35,0),z.quadraticCurveTo(0,.92,-1.35,0);let se=new Le(new rn(z,{depth:.34,bevelEnabled:!1,curveSegments:24}),C);se.position.set(-3,0,168.6),se.rotation.y=.35,se.castShadow=se.receiveShadow=!0,r.add(se);let xe=[];for(let B=0;B<=22;B++){let ve=-Y+B*2*Y/22,be=.12+2*.25*(1-(ve/Y)**2)*.74+0;for(let De of[.02,.32])xe.push(Ke(new Be(.008,.01,.09,6),"#e4dac6",je(ve,be+.04,De)));if(B<22){let De=ve+2*Y/22,Ce=.12+.5*(1-(De/Y)**2)*.74;for(let ce of[.02,.32])xe.push(Ke(new we(Math.hypot(De-ve,Ce-be)+.01,.016,.024),"#eee6d4",je((ve+De)/2,(be+Ce)/2+.09,ce,0,0,Math.atan2(Ce-be,De-ve))))}}let O=qt(xe);O.position.copy(se.position),O.rotation.copy(se.rotation),r.add(O);let W=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(B=>new Ee(...B)),ie=new Le(new un(W,32),C);ie.position.set(1.2,.012,154.5),ie.castShadow=!0,r.add(ie);let ne=new Le(new Ui(.53,32).rotateX(-Math.PI/2),to("#4c8390",{roughness:.08,metalness:.3}));ne.position.set(1.2,.066,154.5),r.add(ne);let he=[];for(let B=Nt+3;B<fi-3;B+=1.5)for(let[ve,be]of[[Cu,1],[Ru,-1]]){let De=ve(B)+be*.27;r0(De,B)<.05||he.push(Ke(new we(.035,.006,.15),"#6b4a2e",je(De,.036,B)),Ke(new we(.006,.034,.15),"#6b4a2e",je(De+be*.018,.055,B)),Ke(new we(.03,.032,.008),"#2a2e2c",je(De,.018,B+.05)),Ke(new we(.03,.032,.008),"#2a2e2c",je(De,.018,B-.05)),Ke(new Be(.005,.009,.24,6),"#1f2a27",je(De,.12,B+.5)),Ke(new tt(.017,8,6),"#fff3cf",je(De,.255,B+.5)))}for(let B=143.6;B<152.6;B+=1.45)for(let ve of[1,-1]){let be=ui+ve*.355,De=B===143.6?B:B-.1;he.push(Ke(new we(.035,.005,.17),"#6b4a2e",je(be,.034,De+1)),Ke(new we(.005,.032,.17),"#6b4a2e",je(be+ve*.018,.053,De+1)),Ke(new we(.03,.032,.007),"#2a2e2c",je(be,.017,De+1.06)),Ke(new we(.03,.032,.007),"#2a2e2c",je(be,.017,De+.94)),Ke(new Be(.005,.009,.26,7),"#1f2a27",je(be,.13,De+.4)),Ke(new tt(.018,9,7),"#fff3cf",je(be,.275,De+.4)),Ke(new Be(.02,.012,.012,8),"#1f2a27",je(be,.293,De+.4)))}for(let B=0;B<9;B++){let ve=u()*6.3,be=.2+u()*.5,De=1.6+Math.cos(ve)*5.4*be,Ce=172+Math.sin(ve)*12*be;he.push(Ke(new tt(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][B%3],je(De,.045,Ce,0,ve,0,[.8,.55,2.1])),Ke(new Vn(.014,.03,3,6),["#c9402f","#2b5fa5"][B%2],je(De,.07,Ce)))}let Pe=qt(he);Pe.castShadow=!0,Pe.receiveShadow=!0,r.add(Pe)}let pe=[],oe=[],Te=[],J=[],Z=[],$=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],fe=(C,z)=>{let Y=u();Y<.36?oe.push({...C,c:"#f0ac12"}):Y<.7?Te.push({...C,c:$[u()*10|0]}):Y<.955||z?J.push({...C,c:$[u()*10|0]}):Z.push({...C,c:"#eef0f1"})},Ae=Nt-.6-6;for(let[C,z]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let Y=0;Y<Ae-.8;Y+=.62+u()*1.1)fe({x:C,z:C<0?6:Nt-.6,a:C<0?0:Math.PI,tp:1,v:z,f:Y,l:Ae},C===-.7);for(let C of[-3,-2,-1,1,2,3])for(let[z,Y]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let se=Math.abs(C)<2?Nt-cn:fi-cn;for(let xe=0;xe<se;xe+=1.1+u()*2.2)fe({x:C*ps+z,z:z<0?cn:cn+se,a:z<0?0:Math.PI,v:Y,f:xe,l:se})}for(let C=0;C<15;C++)for(let z of[1,-1])for(let Y=0;Y<9;Y++)u()<.8-Y*.05&&fe({x:z*(1.42+Y*.4+u()*.04),z:cn+C*di-z*.15,a:-z*Math.PI/2},1);let U={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[C,z]of[[[Ll("taxi"),Ul("taxi"),oa("taxi")],oe],[[Ll("sedan"),Ul("sedan"),oa("sedan")],Te],[[Ll("suv"),Ul("suv"),oa("suv")],J],[[xu(1),xu(0),oa("onibus")],Z]])pe.push(Au(C,z,{mata:U,perto:t?3.4:i?4.2:5.2,meio:i?14:18,longe:62,raio:.25}));{let C=[[],[]],z=[],Y=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],se=(W,ie)=>C[ie??u()*2|0].push({c:Y[u()*12|0],k:u(),s:.86+u()*.24,...W});for(let W=0;W<620;W++){let ie=u()<.5?1:-1,ne=u()<.5;se({x:ie*(1.1+u()*.23),z:ne?cn:Nt,a:ne?0:Math.PI,v:.085+u()*.06,f:u()*(Nt-cn),l:Nt-cn})}for(let W=0;W<14;W++)for(let ie of[1,-1]){for(let ne=0;ne<5;ne++)se({x:ie*(1+u()*.14),z:cn+W*di+(u()<.5?1:-1)*(.38+u()*.14),a:-ie*Math.PI/2+(u()-.5)*.8});for(let ne=0;ne<2;ne++)se({x:ie*(1.12+u()*.2),z:cn+W*di+.7+u()*3.6,a:u()*6.3})}for(let W=0;W<110;W++){let ie=u()<.5?1:-1,ne=u()<.5;se({x:ie*(1.02+u()*.2),z:ne?6:66,a:ne?0:Math.PI,tp:1,v:.09+u()*.05,f:u()*60,l:60})}let xe=fi-Nt-2;for(let W=0;W<230;W++){let ie=u()<.5,ne=u()<.5?2:3;se({x:(u()-.5)*.3,z:ie?Nt+1:fi-1,a:ie?0:Math.PI,tp:ne,v:.08+u()*.08,f:u()*xe,l:xe})}for(let W=0;W<44;W++){let ie=u()<.5;se({x:ui+(ie?-1:1)*(.05+u()*.16),z:ie?Nt+1.6:lr,a:ie?0:Math.PI,v:.07+u()*.05,f:u()*(lr-Nt-1.6),l:lr-Nt-1.6})}for(let W=0;W<34;W++){let ie=W<14,ne=u()<.5,he=ie?lr-Nt-1.6:xe,Pe={z:ne?Nt+(ie?1.6:1):ie?lr:fi-1,a:ne?0:Math.PI,tp:ie?0:W%2?2:3,v:.072,f:u()*he,l:he,s:.95},B=ie?ui+(ne?-.14:.14):0;se({...Pe,x:B-.021},0),se({...Pe,x:B+.021,s:.88},1)}for(let W=0;W<44;W++){let ie=u()*6.3,ne=.78+u()*.9;se({x:1.2+Math.cos(ie)*ne,z:154.5+Math.sin(ie)*ne*.8,a:ie+1.6})}for(let W=0;W<50;W++)se({x:-11+(u()-.5)*5,z:166+(u()-.5)*9,a:u()*6.3});let O=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let W=0;W<58;W++){let ie=W<16,ne=u()<.5,he=ie?lr-Nt-1.6:xe;z.push({x:ie?ui+(ne?-.055:.055):ne?-.08:.08,z:ne?Nt+(ie?1.6:1):ie?lr:fi-1,a:ne?0:Math.PI,tp:ie?0:W%2?2:3,v:.55+u()*.3,f:u()*he,l:he,c:O[W%7],k:u(),s:1})}C.forEach((W,ie)=>pe.push(Au([vu(ie,!0),vu(ie,!1),$d()],W,{tipo:1,mata:{roughness:.85},perto:t?2.4:i?2.8:3.6,meio:9,longe:i?24:30,raio:.12}))),pe.push(Au([yu(!0),yu(!1)],z,{tipo:2,mata:{roughness:.5},perto:t?2.6:4,longe:34,raio:.12}))}pe.forEach(C=>r.add(C));{let C=[],z=(se,xe,O,W,ie=1)=>{for(let ne of _u[se]())C.push(ne.applyMatrix4(je(xe,.013,O,0,W,0,ie)))};for(let[se,xe]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])z("banco",ui+xe*.335,se,-xe*Math.PI/2);z("abraco",ui-.42,148.2,.7),z("abraco",ui+.5,151.9,2.1),z("abraco",2.75,154.2,1.2),z("pedido",.02,153.25,1.25),z("piquenique",ui-1.05,150.4,.5),z("piquenique",ui+1.25,147.2,2.2),z("piquenique",-1.6,156.9,1.1),r.add(Qr(C));let Y=Jd();Y.position.set(ui+1.02,.012,149),Y.rotation.y=Math.PI+.26,Y.scale.setScalar(.86),r.add(Y)}let D=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([C,z,Y])=>{let se=Qr(_u.barco());return se.position.set(C,.012,z),se.rotation.y=Y,se.scale.setScalar(1.12),r.add(se),se}),k=document.documentElement.lang==="es",ee=Kd("SAES PROFESSIONAL SERVICES",k?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");ee.traverse(C=>C.castShadow=!1),r.add(ee);let ye=[[fs("#f6f7f5","#205B5B",1.7),(C,z)=>[z?-6.4+2.3*(C-1.6):-9+5.2*(C-1.6),17.6+1.2*Math.sin(C*.8)]],[fs("#16323c","#E2AE53",1.35),C=>[4.6+1.1*Math.sin(C*.55),9+7.4*(C-1.4)]],[fs("#b8322a","#f6f7f5",1.35),C=>[-5.2+1.2*Math.sin(C*.7+1),54-6.5*(C-1.5)]]];ye.forEach(([C])=>{C.traverse(z=>z.castShadow=!1),r.add(C)});let ue=[],Se=zi();for(let C=0;C<24;C++){let z=new Zt(new Jt({map:Se,color:"#f1e6d6",transparent:!0,depthWrite:!1}));r.add(z),ue.push({s:z,x:[.88,-.86,.9][C%3],z:[80.6,92.4,103][C%3],f:C/24*3+u(),r:u()})}let Ue=[];for(let C=0;C<6;C++){let z=C<2,Y=z?[Ke(new we(.9,.36,3.2),"#d9772f"),Ke(new we(.8,.3,2.8),"#e8842f",je(0,.33,0)),Ke(new we(.82,.09,2.6),"#1d2a30",je(0,.36,0)),Ke(new we(.5,.18,.5),"#f3efe6",je(0,.56,1)),Ke(new Be(.09,.09,.4,8),"#2b2f31",je(0,.68,-.3))]:[Ke(new tt(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",je(0,.1,0,0,0,0,[.8,.8,2.6])),Ke(new Be(.008,.01,1.1,5),"#ddd",je(0,.6,.05)),Ke(new Be(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",je(0,.62,-.16))],se=qt(Y,{side:ut});se.position.set(z?6+C*9:-9+C*5,-.76,[24,40,16,30,38,50][C]),se.rotation.y=z?1.35:.6*C,r.add(se),Ue.push(se)}let L=Dn();L.traverse(C=>C.castShadow=!1),r.add(L);let Q=ke(-Math.sin(.36),0,-Math.cos(.36)),le=ke(-13,7.93,2),q=[[0,ke(-2.6,9.6,-18),ke(-9.4,5.2,6)],[1,ke(-3.6,8.8,-15),ke(-10.4,5.4,5)],[1.7,ke(-4.6,7.9,-10.6),ke(-10.4,5.4,7)],[2.4,ke(-4.4,6.9,-5),ke(-6.6,5.8,14)],[3.2,ke(-2,5.4,3.2),ke(-.6,5.4,26)],[4.4,ke(.35,3.5,12.4),ke(.2,4.3,33)],[5.2,ke(.64,2.48,23),ke(.3,3.5,50)],[6,ke(.58,2.5,37),ke(.2,3.7,64)],[6.8,ke(.62,2.3,49),ke(.1,2.4,72)],[7.6,ke(.15,1.25,63.5),ke(0,1,84)],[8.5,ke(-.8,.34,73),ke(-.55,.5,88)],[9.5,ke(-.905,.215,79.4),ke(-.62,.42,92)],[10.2,ke(-.58,.86,82),ke(-.1,.25,90)],[10.9,ke(-.25,2.9,87),ke(0,-.2,93.6)],[11.6,ke(-.1,4.9,97.5),ke(.1,1.3,111)],[12.2,ke(-.1,6.6,115),ke(.3,3,143)],[13,ke(.12,3.3,129.5),ke(.6,.7,148)],[13.8,ke(.4,.72,139.6),ke(.95,.52,149)],[14.6,ke(.5,.4,144.4),ke(1,.4,152)],[15.5,ke(.44,.33,149.3),ke(.82,.3,155.5)],[16.3,ke(-.05,.62,154),ke(.7,.45,165)],[17,ke(.1,1.5,160.5),ke(.9,3.2,176)],[19.6,ke(.5,9,190),ke(6,12,214)]],j=(C,z,Y)=>{let se=0;for(;se<C.length-2&&z>C[se+1][0];)se++;let[xe,O]=[C[se],C[se+1]],W=C[Math.max(0,se-1)],ie=C[Math.min(C.length-1,se+2)],ne=O[0]-xe[0],he=s0((z-xe[0])/ne),Pe=O[Y].clone().sub(W[Y]).multiplyScalar(se?ne/(O[0]-W[0]):ne/(O[0]-xe[0])*.4),B=ie[Y].clone().sub(xe[Y]).multiplyScalar(ne/(ie[0]-xe[0])),ve=he*he,be=ve*he;return xe[Y].clone().multiplyScalar(2*be-3*ve+1).addScaledVector(Pe,be-2*ve+he).addScaledVector(O[Y],3*ve-2*be).addScaledVector(B,be-ve)},Me=[[7.6,ke(-.75,30,12)],[9.6,ke(-1.1,30,26)],[10.5,ke(-1.1,30,37.5)],[10.95,ke(-1.1,30,44)],[11.4,ke(-1.1,30,53)],[12.8,ke(-.9,23,70)],[14.6,ke(-.8,15.2,92)],[15.9,ke(.2,12.6,120)],[16.6,ke(.8,12.2,141)],[17.1,ke(1.1,12.3,157)],[17.9,ke(1.4,12.8,183)],[18.7,ke(1.4,13,210)],[19.6,ke(1.4,12.9,238)],[20.6,ke(1.4,11.6,271)],[21.6,ke(1.4,8.6,305)]],_e=C=>{if(C>=6.8)return j(Me,C,1);let z=j(q,C,1),Y=j(q,C+.06,1).sub(j(q,C-.06,1)).setY(0).normalize(),se=pn(8.6,6.4,tn(.4,2.3,C)),xe=pn(pn(-.9,.9,tn(.6,1.8,C)),.3,tn(1.9,3,C)),O=ke(z.x+Y.x*se-Y.z*xe,z.y-pn(1.5,1.25,tn(.4,2.3,C)),z.z+Y.z*se+Y.x*xe),W=j(q,C,2).sub(z).normalize(),ie=z.clone().addScaledVector(W,pn(6.6,-.35,tn(2.15,3.65,C)));return ie.y-=pn(.95,.08,tn(2.3,3.4,C)),O.lerp(ie,tn(1.6,2.5,C))},Ie=[],We=[],$e=Ng();{let C=new Map;L.traverse(z=>{if(z.isSprite||z.isPoints){We.push(z);return}if(!z.isMesh)return;let Y=se=>{if(!C.has(se)){let xe=se.clone();xe.onBeforeCompile=se.onBeforeCompile,Object.hasOwn(se,"customProgramCacheKey")&&(xe.customProgramCacheKey=se.customProgramCacheKey),xe.transparent=!0,xe.depthWrite=!0,C.set(se,xe),Ie.push([xe,se.opacity])}return C.get(se)};z.material=Array.isArray(z.material)?z.material.map(Y):Y(z.material)})}r.add($e.o),pu(r);let N=new Ts,T=new it,te=yt,de=1,Re={};return{S:r,aviao:L,luz:h,nivel(C){de=C},pos:_e,quadro(C,z,Y,se){let xe=j(q,C,1),O=j(q,C,2),W=_e(C),ie=_e(C+.05),ne=ie.clone().sub(W),he=_e(C+.35).sub(_e(C+.3)),Pe=tn(17.2,19.4,C),B=Math.atan2(ne.x,ne.z)-Math.atan2(he.x,he.z),ve=tn(16.5,18.9,C);xe.lerp(W.clone().add(ke(-4.4,2.5,-9.6)),ve),O.lerp(W.clone().add(ke(9,-1.6,15)),ve);{let ce=1-tn(.05,1.7,C);ce>0&&(xe.y+=46*ce*ce,xe.z-=16*ce*(1-ce)+5*ce,O.lerp(ke(-7.5,0,16),ce*.7))}if(z.position.copy(xe),z.up.set(Math.sin(Y*.7)*.004*(1-ve),1,0),z.lookAt(O),z.updateMatrixWorld(),L.position.copy(W),L.rotation.order="YXZ",L.rotation.set(pn(-Math.atan2(ne.y,Math.hypot(ne.x,ne.z))*.7,-.05,Pe),pn(Math.atan2(ne.x,ne.z),0,Pe),pn(s0(B*(C<6.8?1.1:2.4),C<6.8?-.2:-.45,C<6.8?.2:.45),0,Pe)),C>1.6&&C<6.8){let ce=O.clone().sub(xe).normalize(),Oe=tn(1.6,2.5,C),Ye=L.rotation;Ye.y+=Math.atan2(Math.sin(Math.atan2(ce.x,ce.z)-Ye.y),Math.cos(Math.atan2(ce.x,ce.z)-Ye.y))*Oe,Ye.x=pn(Ye.x,-Math.asin(ce.y),Oe),Ye.z*=1-Oe*.8}L.userData.estado(Y,{farol:1,gear:Pe,flap:Pe});{let ce=tn(12.5,13.5,C);sr(W,L.rotation.y,ke(pn(.04,.16,ce),1,-pn(1.6,2.2,ce)),pn(3.3,5,ce),C>15?0:-9)}let be=W.x-o.x/o.y*W.y,De=W.z-o.z/o.y*W.y;{let ce=C>6.8?1:1-tn(2.75,3.5,C)*.8-tn(3.45,3.75,C)*.2;L.visible=ce>.01,Ie.forEach(([Ye,ft])=>{Ye.opacity=ft*ce});let Oe=C>6.8?1:1-tn(1.5,2.3,C);We.forEach(Ye=>{let ft=Ye.userData.b||(Ye.userData.b=Ye.scale.clone());Ye.scale.copy(ft).multiplyScalar(Math.max(Oe,.001)),Oe<.01&&(Ye.visible=!1)}),$e.m.uniforms.o.value=tn(3.15,3.7,C)*(1-tn(5,5.7,C)),$e.o.visible=$e.m.uniforms.o.value>.004,$e.m.uniforms.a.value=z.aspect,$e.m.uniforms.t.value=Y}Ig.r.value.set(be,3.4,De+5.5,L.rotation.y),N.setFromProjectionMatrix(T.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse));for(let ce of pe)ce.userData.passo(Y,z,N.planes,de);l.material.uniforms.t.value=Y,c.position.copy(z.position),Ue.forEach((ce,Oe)=>ce.position.y=-.76+Math.sin(Y*1.3+Oe)*.02),D.forEach((ce,Oe)=>{ce.position.y=.014+Math.sin(Y*1.6+Oe)*.003,ce.rotation.z=Math.sin(Y*1.2+Oe*2)*.025}),F.visible=xe.y>1.5&&(C<1||C>7),ee.visible=C<5,ee.visible&&(se?ee.position.set(5.3+(C-3)*.9,10+Math.sin(C*1.1)*.08,27):ee.position.set(3.6+(C-2.75)*5.4,8.15+Math.sin(C*1.1)*.08,17),ee.rotation.y=Math.PI/2,ee.userData.passo(Y)),ye.forEach(([ce,Oe])=>{if(ce.visible=C<7.4,!ce.visible)return;let[Ye,ft]=Oe(C,se),[pt,gi]=Oe(C+.05,se);ce.position.set(Ye,-.84,ft),ce.rotation.y=Math.atan2(pt-Ye,gi-ft),ce.userData.passo(Y)});let Ce=C>6&&C<12.5;ue.forEach(ce=>{if(ce.s.visible=Ce,!Ce)return;let Oe=(Y*.35+ce.f)%1;ce.s.position.set(ce.x+Math.sin(Oe*3+ce.r*6)*.05,.02+Oe*.75,ce.z+Oe*.2),ce.s.scale.setScalar(.1+Oe*.55),ce.s.material.opacity=.3*(1-Oe)*tn(0,.15,Oe)})}}}function Bg(s,t){return .5+.5*Math.sin(s*1.7+Math.sin(t*1.3)*1.4)*Math.cos(t*1.1-Math.sin(s*.9))}var Bs=4.05,jn=9.75,mi=jn+o0,la=.75,$t=mi+7,pi=$t+2.5,Ol=$t+5,Fg=[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[mi+.9,3],[$t-.65,-1]],Og=()=>{let s=new Dt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:At+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),t=new Wt,n=new Le(new mt(2,2),s);return n.frustumCulled=!1,t.add(n),{s:t,m:s,x:null}},f0=(s,t)=>new Promise((n,i)=>{if(window[s])return n();let r=document.createElement("script");r.src=(window.BASE||"")+"js/"+t+".js?v=20",r.onload=n,r.onerror=i,document.head.append(r)}),u0=()=>f0("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(s=>new ko().loadAsync(window.TERRA[s])))).then(([s,t,n])=>{s.colorSpace=ln;for(let i of[s,t,n])i.anisotropy=8,i.wrapS=bs;return{dia:s,agua:t,nuvens:n}});function zg(s,{onCaption:t=()=>{},onEnd:n=()=>{},onCarga:i=()=>{},onPerda:r=()=>{},direto:o=!1,parado:a=!1,saida:c="sp"}={}){let l=new yl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);l.setPixelRatio(h),l.toneMapping=Pc,l.toneMappingExposure=1,l.shadowMap.enabled=!0,l.shadowMap.type=Sc,l.autoClear=!1,s.appendChild(l.domElement);let f=Og(),u=new xn(38,1,.02,1500),d=null,p=null,x=null,v=null,g=!0,m=!1,M=0,S=0,_=0,A=-2,R=!1,I=0,w=[],b=0,y="",E=0,F=h,G=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((O=>{let W=O.getExtension("WEBGL_debug_renderer_info");return W?O.getParameter(W.UNMASKED_RENDERER_WEBGL):""})(l.getContext())),H=null,V=0,K=0,pe=0,oe=!0,Te=()=>{let O=s.clientWidth||innerWidth,W=s.clientHeight||innerHeight;if(!H){u.clearViewOffset(),l.setScissorTest(!1);return}let{x:ie,y:ne,w:he,h:Pe,k:B}=H,ve=2*W*.5*Math.tan(Math.asin(1/u.position.length()))/Math.tan(u.fov*Math.PI/360),be=Math.min(he,Pe)*.9/ve,De=Math.pow(be,B);u.setViewOffset(O*De,W*De,O*De/2-ie-he/2,W*De/2-ne-Pe/2,O,W),l.setScissorTest(!0),l.setScissor(Math.max(0,ie-2),Math.max(0,W-ne-Pe-2),he+4,Pe+4)},J=()=>{let O=s.clientWidth||innerWidth,W=s.clientHeight||innerHeight;l.setSize(O,W),u.aspect=O/W,u.fov=54,u.updateProjectionMatrix(),p?.tamanho(),g&&p&&a&&k(pi+6,pi+6)},Z=(O,W)=>{let ie=u.near!==O||u.far!==W;u.near=O,u.far=W,ie&&u.updateProjectionMatrix()},$=(O,W=1)=>{let ie=u.aspect,ne=ie>=.8?38:O==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/ie)*114.6)-54)*W;Math.abs(ne-u.fov)>.001&&(u.fov=ne,u.updateProjectionMatrix())},fe={A(O,W,ie){return Z(.2,1400),$("A",1-$r(2.4,3.3,O)),l.toneMappingExposure=.95,d.quadro(Math.min(O,Bs+.7),u,W,ie),d},G(O,W){Z(.01,60),$("G"),l.toneMappingExposure=1.05;let ie=O<$t-1?$r(jn-1.15,jn+.55,O):1-$r($t-.55,$t+1.5,O);return p.quadro(O<$t-1?ci(O-Bs,0,5.7):5.7,u,W,O<$t?0:ci((O-$t)/(pi-$t)),Math.max(0,O-$t-.7),V,ie),p},M(O,W,ie){return Z(.03,1200),$("M"),l.toneMappingExposure=.92,v.quadro(O-jn,u,W,ie),v},N(O,W,ie){return Z(.2,1400),$("N"),l.toneMappingExposure=.92,x.quadro(O-mi,u,W,ie),x}},Ae=[[Bs,.55,"A","G",1],[jn,.5,"G","M",0],[mi,la,"M","N",1],[$t,.5,"N","G",0]],U=O=>({A:d,G:p,M:v,N:x})[O];function D([O,W,ie,ne,he],Pe,B,ve){let be=l.getDrawingBufferSize(new Ee),De=ci((Pe-O+W)/(2*W));(!f.x||f.x.image.width!==be.x||f.x.image.height!==be.y)&&(f.x?.dispose(),f.x=new Co(be.x,be.y),f.m.uniforms.q.value=f.x);let Ce=fe[ie](Pe,B,ve);he&&(Ce.aviao.visible=!1),l.render(Ce.S,u),he&&(Ce.aviao.visible=!0),l.copyFramebufferToTexture(f.x),l.clear();let ce=fe[ne](Pe,B,ve);if(l.render(ce.S,u),f.m.uniforms.k.value=De,f.m.uniforms.a.value=u.aspect,l.render(f.s,u),he){let Oe=l.shadowMap.autoUpdate,Ye=ce.S.background;ce.S.background=null,l.shadowMap.autoUpdate=!1,l.clearDepth(),u.layers.set(1),l.render(ce.S,u),u.layers.set(0),l.shadowMap.autoUpdate=Oe,ce.S.background=Ye}}function k(O,W){let ie=u.aspect<.8;O<$t+.5&&(u.clearViewOffset(),l.setScissorTest(!1)),l.clear();let ne=Ae.find(B=>Math.abs(O-B[0])<B[1]&&U(B[2])&&U(B[3]));if(ne)return D(ne,O,W,ie);let he=O<Bs||!p?"A":O>=jn&&O<mi&&v?"M":O>=mi&&O<$t&&x?"N":"G";if(!U(he))return;let Pe=fe[he](O,W,ie);he==="G"&&O>=$t+.5&&Te(),l.render(Pe.S,u)}let ee=O=>O<Bs||!p?"A":O>=jn&&O<mi+la?"M":O>=mi+la&&O<$t?"N":"G";function ye(O,W){{let ne=ee(O);ne!==y&&(y=ne,!m&&z[ne]!==h&&(h=z[ne],w=[],b=0,l.setPixelRatio(h),J()))}let ie=-1;for(let[ne,he]of Fg)O>=ne&&(ie=he);ie!==A&&(A=ie,t(ie)),k(O,W),O>=(K||Ol)&&!R&&(R=!0,n(),setTimeout(()=>{m||(ue(d),ue(x),ue(v),d=x=v=null)},2500))}let ue=O=>O?.S.traverse(W=>{W.geometry?.dispose(),[].concat(W.material||[]).forEach(ie=>{ie.map?.dispose(),ie.dispose()})});function Se(O){if(!g)return;if(M=requestAnimationFrame(Se),document.hidden){I=0;return}if(m)return;if(I||(S=O-_*1e3),I){let ie=O-I;if(ie>80&&(S+=ie-80),E=ie>130?E+Math.min(ie,400):Math.max(0,E-ie*2),E>3500&&_<Ol-1.6&&!R&&!window.__semMedida&&(E=-1e9,xe.skip()),ie<700&&(w.push(ie),b+=ie,w.length>8&&b>1400)){let ne=w.sort((Pe,B)=>Pe-B)[w.length*.6|0];w=[],b=0;let he=Math.min(1,F)*.66;ne>27&&h>he?(z[y]=h=Math.max(he,h*(ne>45?.74:.86)),l.setPixelRatio(h),J()):ne>40&&y==="M"&&v?.nivel(.5)}}if(I=O,_=(O-S)/1e3,(!oe||R)&&_<$t){if(!_e)return;S=O-(pi+.7)*1e3,_=pi+.7}let W=_>=Bs-.55&&_<jn&&!_e?Bs-.55:_>=jn-.5&&_<mi&&!We?jn-.5:_>=mi-la&&_<$t&&!Ie?mi-la:0;W&&(S=O-W*1e3,_=W,pe+=.012),_>=Bs+.9&&_e&&!Me&&_<jn&&de().catch(C),We&&!j&&_>=jn+.9&&_<$t&&Re().catch(C),ye(_,_+pe)}let Ue=new ni(64,64),L=()=>new Promise(O=>requestAnimationFrame(()=>setTimeout(O,0))),Q=async(O,W)=>{if(O.S.traverse(ne=>{ne.isLight&&ne.layers.enable(1)}),O.aviao?.traverse(ne=>ne.layers.enable(1)),await l.compileAsync(O.S,u),!g)return;await L();let ie=H;H=null,l.setScissorTest(!1),u.clearViewOffset();for(let ne of W)ne(),l.setRenderTarget(Ue),l.render(O.S,u),l.setRenderTarget(null),await L();H=ie},le=null,q=null,j=null,Me=null,_e=!1,Ie=!1,We=!1,$e=!1,N=null,T=new Promise(O=>N=O),te=()=>q??=(async()=>{if(le=le||await u0(),!g)return;let O=t0(l,le,c==="rio");for(let W in le)l.initTexture(le[W]);await Q(O,[()=>{Z(.01,60),O.quadro(2,u,0)}]),g&&(p=O,p.tamanho(),_e=!0)})(),de=()=>Me??=(async()=>{if(await Promise.all([te(),f0("ESTATUA","estatua")]),await L(),!g)return;let O=h0(l,innerWidth<700,G),W=ie=>()=>{Z(.03,1200),O.quadro(ie,u,0)};await Q(O,[W(1),W(4),W(9.5),W(14.6),W(17.5)]),g&&(v=O,We=!0)})(),Re=()=>j??=(async()=>{if(await de(),await L(),!g)return;let O=jd(l),W=ie=>()=>{Z(.2,1400),O.quadro(ie,u,0,!1)};await Q(O,[W(1),W(4)]),g&&(x=O,Ie=!0)})(),C=O=>{console.warn("abertura",O),R||(R=!0,n())};l.domElement.addEventListener("webglcontextlost",O=>{if(O.preventDefault(),!g)return;g=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let W=R;R=!0,r(W)});let z=G?{A:Math.min(F,.85),G:Math.min(F,1.15),M:Math.min(F,.72),N:Math.min(F,.85)}:{A:F,G:F,M:F,N:F};async function Y(){if(window.__semMedida||a)return;let O=l.getContext(),W=new Uint8Array(4),ie=ve=>{h=ve,l.setPixelRatio(ve),J()},ne=ve=>{ve(),O.readPixels(0,0,1,1,O.RGBA,O.UNSIGNED_BYTE,W);let be=performance.now();return ve(),ve(),O.readPixels(0,0,1,1,O.RGBA,O.UNSIGNED_BYTE,W),(performance.now()-be)/2},he=async(ve,be,De)=>{let Ce=F*.5,ce=F*.85;ie(Ce);let Oe=ne(be);if(await L(),Oe>70)return z[ve]=De,Oe;ie(ce);let Ye=ne(be);await L();let ft=Math.max(.01,(Ye-Oe)/(ce*ce-Ce*Ce)),pt=Math.max(0,Oe-ft*Ce*Ce);return z[ve]=Math.min(F,Math.max(De,Math.sqrt(Math.max(0,13.5-pt)/ft))),pt},Pe=Math.min(1,F)*.7,B=await he("M",()=>k(jn+15,1),Pe);B>11&&v&&v.nivel(B>20?.45:.7),await he("N",()=>k(mi+3.6,1),Pe),z.A=Math.min(F,Math.max(z.N*.95,Pe)),z.G=Math.min(F,Math.max(z.N*1.25,Pe)),ie(z.A)}let se=(async()=>{let O=u0();if(O.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),o)le=await O,await te();else{let W=performance.now(),ie=innerWidth<700?14e3:13e3;i(.06);let ne=c==="rio"?i0(l):n0(l);if(await Q(ne,[()=>{Z(.2,1400),ne.quadro(1,u,0)},()=>ne.quadro(3,u,0)]),!g)return;d=ne,i(.25);let he=(async()=>{for(let[Pe,B]of[[te,.42],[de,.8],[Re,.95]]){if(!g||!oe)return;await Pe(),i(B)}g&&oe&&!$e&&(J(),await Y()),i(1)})();he.catch(C),await Promise.race([he,T,new Promise(Pe=>setTimeout(Pe,Math.max(0,ie-performance.now()+W)))]),oe||await te()}g&&(J(),$e=!0,_=o?pi+.7:0,I=0,S=performance.now()-(o?(pi+.7)*1e3:0),a?k(pi+6,pi+6):M=requestAnimationFrame(Se))})();se.catch(C),addEventListener("resize",J);let xe={FIM:Ol,pronto:se,tudo:()=>se.then(Re),nitido(){let O=z.G;h<O&&(h=O,w=[],l.setPixelRatio(h),J())},skip(){if(!$e||!p){oe=!1,N(),R||(R=!0,n());return}if(_<Ol-.6){let O=_<$t?pi-1.5:_;_=O,S=performance.now()-O*1e3,K=O+1.5}},janela(O){H=O,a&&p&&k(pi+6,pi+6)},gira(O){V=O},get cedo(){return!p},get _d(){return{R:l,A:d,G:p,N:x,M:v,cam:u}},seek(O){m=!0,_=O,ye(O,O)},dispose(){g=!1,cancelAnimationFrame(M),removeEventListener("resize",J),[d,p,x,v].forEach(ue),l.dispose(),l.forceContextLoss(),l.domElement.remove()}};return xe}return b0(Gg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
