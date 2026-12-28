var Abertura=(()=>{var kl=Object.defineProperty;var y0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var M0=Object.prototype.hasOwnProperty;var Bu=(s,t)=>{for(var n in t)kl(s,n,{get:t[n],enumerable:!0})},S0=(s,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of _0(t))!M0.call(s,r)&&r!==n&&kl(s,r,{get:()=>t[r],enumerable:!(i=y0(t,r))||i.enumerable});return s};var b0=s=>S0(kl({},"__esModule",{value:!0}),s);var zg={};Bu(zg,{start:()=>Og});var xf=0,Ch=1,vf=2;var Rh=1,Sc=2,Ni=3,ji=0,jt=1,ut=2,is=0,Ws=1,ss=2,Ph=3,Ih=4,yf=5,Ss=100,_f=101,Mf=102,Sf=103,bf=104,wf=200,Tf=201,Ef=202,Af=203,Ha=204,Wa=205,Cf=206,Rf=207,Pf=208,If=209,Df=210,Lf=211,Uf=212,Nf=213,Bf=214,bc=0,wc=1,Tc=2,Xs=3,Ec=4,Ac=5,Cc=6,Rc=7,Dh=0,Ff=1,Of=2,rs=0,zf=1,Gf=2,kf=3,Pc=4,Vf=5,Hf=6,Wf=7;var Lh=300,Js=301,Ks=302,Ic=303,Dc=304,Xo=306,bs=1e3,Ms=1001,Xa=1002,xn=1003,Xf=1004;var qo=1005;var _i=1006,Lc=1007;var Ps=1008;var bi=1009,Uh=1010,Nh=1011,kr=1012,Uc=1013,Is=1014,wi=1015,Vr=1016,Nc=1017,Bc=1018,Hr=1020,Bh=35902,Fh=35899,Oh=1021,zh=1022,ri=1023,Pr=1026,Wr=1027,Fc=1028,Oc=1029,Gh=1030,zc=1031;var Gc=1033,Yo=33776,Zo=33777,$o=33778,Jo=33779,kc=35840,Vc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,$c=37809,Jc=37810,Kc=37811,jc=37812,Qc=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,cl=37821,ll=36492,hl=36494,ul=36495,fl=36283,dl=36284,pl=36285,ml=36286;var xo=2300,qa=2301,ka=2302,xh=2400,vh=2401,yh=2402;var qf=3200,Yf=3201;var kh=0,Zf=1,oi="",cn="srgb",qs="srgb-linear",vo="linear",Mt="srgb";var Hs=7680;var _h=519,$f=512,Jf=513,Kf=514,Vh=515,jf=516,Qf=517,ed=518,td=519,Ya=35044,Hh=35048;var Wh="300 es",yi=2e3,yo=2001;var Qi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,a=r.length;o<a;o++)r[o].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Za=180/Math.PI;function Ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ht(s,t,n){return Math.max(t,Math.min(n,s))}function w0(s,t){return(s%t+t)%t}function Hl(s,t,n){return(1-n)*s+n*t}function Pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ce=class s{constructor(t=0,n=0){s.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*r+t.x,this.y=o*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,o,a,c){let l=i[r+0],h=i[r+1],f=i[r+2],u=i[r+3],d=o[a+0],p=o[a+1],x=o[a+2],v=o[a+3];if(c===0){t[n+0]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u;return}if(c===1){t[n+0]=d,t[n+1]=p,t[n+2]=x,t[n+3]=v;return}if(u!==v||l!==d||h!==p||f!==x){let g=1-c,m=l*d+h*p+f*x+u*v,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let A=Math.sqrt(S),C=Math.atan2(A,m*M);g=Math.sin(g*C)/A,c=Math.sin(c*C)/A}let _=c*M;if(l=l*g+d*_,h=h*g+p*_,f=f*g+x*_,u=u*g+v*_,g===1-c){let A=1/Math.sqrt(l*l+h*h+f*f+u*u);l*=A,h*=A,f*=A,u*=A}}t[n]=l,t[n+1]=h,t[n+2]=f,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,o,a){let c=i[r],l=i[r+1],h=i[r+2],f=i[r+3],u=o[a],d=o[a+1],p=o[a+2],x=o[a+3];return t[n]=c*x+f*u+l*p-h*d,t[n+1]=l*x+f*d+h*u-c*p,t[n+2]=h*x+f*p+c*d-l*u,t[n+3]=f*x-c*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,o=t._z,a=t._order,c=Math.cos,l=Math.sin,h=c(i/2),f=c(r/2),u=c(o/2),d=l(i/2),p=l(r/2),x=l(o/2);switch(a){case"XYZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"YXZ":this._x=d*f*u+h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"ZXY":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u-d*p*x;break;case"ZYX":this._x=d*f*u-h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u+d*p*x;break;case"YZX":this._x=d*f*u+h*p*x,this._y=h*p*u+d*f*x,this._z=h*f*x-d*p*u,this._w=h*f*u-d*p*x;break;case"XZY":this._x=d*f*u-h*p*x,this._y=h*p*u-d*f*x,this._z=h*f*x+d*p*u,this._w=h*f*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],o=n[8],a=n[1],c=n[5],l=n[9],h=n[2],f=n[6],u=n[10],d=i+c+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(o-h)*p,this._z=(a-r)*p}else if(i>c&&i>u){let p=2*Math.sqrt(1+i-c-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(o+h)/p}else if(c>u){let p=2*Math.sqrt(1+c-i-u);this._w=(o-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-c);this._w=(a-r)/p,this._x=(o+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ht(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,o=t._z,a=t._w,c=n._x,l=n._y,h=n._z,f=n._w;return this._x=i*f+a*c+r*h-o*l,this._y=r*f+a*l+o*c-i*h,this._z=o*f+a*h+i*l-r*c,this._w=a*f-i*c-r*l-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,o=this._z,a=this._w,c=a*t._w+i*t._x+r*t._y+o*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=i,this._y=r,this._z=o,this;let l=1-c*c;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,c),u=Math.sin((1-n)*f)/h,d=Math.sin(n*f)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class s{constructor(t=0,n=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Fu.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=t.elements,a=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*a,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*a,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,o=t.x,a=t.y,c=t.z,l=t.w,h=2*(a*r-c*i),f=2*(c*n-o*r),u=2*(o*i-a*n);return this.x=n+l*h+a*u-c*f,this.y=i+l*f+c*h-o*u,this.z=r+l*u+o*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,o=t.z,a=n.x,c=n.y,l=n.z;return this.x=r*l-o*c,this.y=o*a-i*l,this.z=i*c-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ht(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new W,Fu=new Ht,lt=class s{constructor(t,n,i,r,o,a,c,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,h)}set(t,n,i,r,o,a,c,l,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=n,f[4]=o,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[3],l=i[6],h=i[1],f=i[4],u=i[7],d=i[2],p=i[5],x=i[8],v=r[0],g=r[3],m=r[6],M=r[1],S=r[4],_=r[7],A=r[2],C=r[5],I=r[8];return o[0]=a*v+c*M+l*A,o[3]=a*g+c*S+l*C,o[6]=a*m+c*_+l*I,o[1]=h*v+f*M+u*A,o[4]=h*g+f*S+u*C,o[7]=h*m+f*_+u*I,o[2]=d*v+p*M+x*A,o[5]=d*g+p*S+x*C,o[8]=d*m+p*_+x*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8];return n*a*f-n*c*h-i*o*f+i*c*l+r*o*h-r*a*l}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=f*a-c*h,d=c*l-f*o,p=h*o-a*l,x=n*u+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(r*h-f*i)*v,t[2]=(c*i-r*a)*v,t[3]=d*v,t[4]=(f*n-r*l)*v,t[5]=(r*o-c*n)*v,t[6]=p*v,t[7]=(i*l-h*n)*v,t[8]=(a*n-i*o)*v,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,o,a,c){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*a+h*c)+a+t,-r*h,r*l,-r*(-h*a+l*c)+c+n,0,0,1),this}scale(t,n){return this.premultiply(Xl.makeScale(t,n)),this}rotate(t){return this.premultiply(Xl.makeRotation(-t)),this}translate(t,n){return this.premultiply(Xl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new lt;function Xh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nd(){let s=Ir("canvas");return s.style.display="block",s}var Ou={};function Dr(s){s in Ou||(Ou[s]=!0,console.warn(s))}function id(s,t,n){return new Promise(function(i,r){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}var zu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let s={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(r,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Mt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===oi?vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,a){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qs]:{primaries:t,whitePoint:i,transfer:vo,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Mt,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}var mt=T0();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ur,$a=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=Ir("canvas")),ur.width=t.width,ur.height=t.height;let r=ur.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ir("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let a=0;a<o.length;a++)o[a]=Ki(o[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ki(n[i]/255)*255):n[i]=Ki(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,Lr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?o.push(ql(r[a].image)):o.push(ql(r[a]))}else o=ql(r);i.url=o}return n||(t.images[this.uuid]=i),i}};function ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$a.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var A0=0,Yl=new W,ln=class s extends Qi{constructor(t=s.DEFAULT_IMAGE,n=s.DEFAULT_MAPPING,i=Ms,r=Ms,o=_i,a=Ps,c=ri,l=bi,h=s.DEFAULT_ANISOTROPY,f=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Ji(),this.name="",this.source=new Lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Lh;ln.DEFAULT_ANISOTROPY=1;var At=class s{constructor(t=0,n=0,i=0,r=1){s.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,o=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*o,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*o,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*o,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,o,l=t.elements,h=l[0],f=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(h+1)/2,_=(p+1)/2,A=(m+1)/2,C=(f+d)/4,I=(u+v)/4,w=(x+g)/4;return S>_&&S>A?S<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(S),r=C/i,o=I/i):_>A?_<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(_),i=C/r,o=w/r):A<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(A),i=I/o,r=w/o),this.set(i,r,o,n),this}let M=Math.sqrt((g-x)*(g-x)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(u-v)/M,this.z=(d-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ht(this.x,t.x,n.x),this.y=ht(this.y,t.y,n.y),this.z=ht(this.z,t.z,n.z),this.w=ht(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ht(this.x,t,n),this.y=ht(this.y,t,n),this.z=ht(this.z,t,n),this.w=ht(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Qi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,t,n),this.scissorTest=!1,this.viewport=new At(0,0,t,n);let r={width:t,height:n,depth:i.depth},o=new ln(r);this.textures=[];let a=i.count;for(let c=0;c<a;c++)this.textures[c]=o.clone(),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:_i,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},t.textures[n].image);this.textures[n].source=new Lr(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Ja{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},_o=class extends ln{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends ln{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(gi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(gi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=gi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=o.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(o,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let r=t.children;for(let o=0,a=r.length;o<a;o++)this.expandByObject(r[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),da.subVectors(this.max,io),fr.subVectors(t.a,io),dr.subVectors(t.b,io),pr.subVectors(t.c,io),ms.subVectors(dr,fr),gs.subVectors(pr,dr),zs.subVectors(fr,pr);let n=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!Zl(n,fr,dr,pr,da)||(n=[1,0,0,0,1,0,0,0,1],!Zl(n,fr,dr,pr,da))?!1:(pa.crossVectors(ms,gs),n=[pa.x,pa.y,pa.z],Zl(n,fr,dr,pr,da))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new W,new W,new W,new W,new W,new W,new W,new W],gi=new W,fa=new ii,fr=new W,dr=new W,pr=new W,ms=new W,gs=new W,zs=new W,io=new W,da=new W,pa=new W,Gs=new W;function Zl(s,t,n,i,r){for(let o=0,a=s.length-3;o<=a;o+=3){Gs.fromArray(s,o);let c=r.x*Math.abs(Gs.x)+r.y*Math.abs(Gs.y)+r.z*Math.abs(Gs.z),l=t.dot(Gs),h=n.dot(Gs),f=i.dot(Gs);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>c)return!1}return!0}var C0=new ii,so=new W,$l=new W,Di=class{constructor(t=new W,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):C0.setFromPoints(t).getCenter(i);let r=0;for(let o=0,a=t.length;o<a;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add($l)),this.expandByPoint(so.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xi=new W,Jl=new W,ma=new W,xs=new W,Kl=new W,ga=new W,jl=new W,Ur=class{constructor(t=new W,n=new W(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Xi.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,n),Xi.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){Jl.copy(t).add(n).multiplyScalar(.5),ma.copy(n).sub(t).normalize(),xs.copy(this.origin).sub(Jl);let o=t.distanceTo(n)*.5,a=-this.direction.dot(ma),c=xs.dot(this.direction),l=-xs.dot(ma),h=xs.lengthSq(),f=Math.abs(1-a*a),u,d,p,x;if(f>0)if(u=a*l-c,d=a*c-l,x=o*f,u>=0)if(d>=-x)if(d<=x){let v=1/f;u*=v,d*=v,p=u*(u+a*d+2*c)+d*(a*u+d+2*l)+h}else d=o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d=-o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;else d<=-x?(u=Math.max(0,-(-a*o+c)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h):d<=x?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+h):(u=Math.max(0,-(a*o+c)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+h);else d=a>0?-o:o,u=Math.max(0,-(a*d+c)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jl).addScaledVector(ma,d),p}intersectSphere(t,n){Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,o=t.radius*t.radius;if(r>o)return null;let a=Math.sqrt(o-r),c=i-a,l=i+a;return l<0?null:c<0?this.at(l,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,o,a,c,l,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,r=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,r=(t.min.x-d.x)*h),f>=0?(o=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(o=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),i>a||o>r||((o>i||isNaN(i))&&(i=o),(a<r||isNaN(r))&&(r=a),u>=0?(c=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||c>r)||((c>i||i!==i)&&(i=c),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,n,i,r,o){Kl.subVectors(n,t),ga.subVectors(i,t),jl.crossVectors(Kl,ga);let a=this.direction.dot(jl),c;if(a>0){if(r)return null;c=1}else if(a<0)c=-1,a=-a;else return null;xs.subVectors(this.origin,t);let l=c*this.direction.dot(ga.crossVectors(xs,ga));if(l<0)return null;let h=c*this.direction.dot(Kl.cross(xs));if(h<0||l+h>a)return null;let f=-c*xs.dot(jl);return f<0?null:this.at(f/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class s{constructor(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g)}set(t,n,i,r,o,a,c,l,h,f,u,d,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=r,m[1]=o,m[5]=a,m[9]=c,m[13]=l,m[2]=h,m[6]=f,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/mr.setFromMatrixColumn(t,0).length(),o=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,o=t.z,a=Math.cos(i),c=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=-l*u,n[8]=h,n[1]=p+x*h,n[5]=d-v*h,n[9]=-c*l,n[2]=v-d*h,n[6]=x+p*h,n[10]=a*l}else if(t.order==="YXZ"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d+v*c,n[4]=x*c-p,n[8]=a*h,n[1]=a*u,n[5]=a*f,n[9]=-c,n[2]=p*c-x,n[6]=v+d*c,n[10]=a*l}else if(t.order==="ZXY"){let d=l*f,p=l*u,x=h*f,v=h*u;n[0]=d-v*c,n[4]=-a*u,n[8]=x+p*c,n[1]=p+x*c,n[5]=a*f,n[9]=v-d*c,n[2]=-a*h,n[6]=c,n[10]=a*l}else if(t.order==="ZYX"){let d=a*f,p=a*u,x=c*f,v=c*u;n[0]=l*f,n[4]=x*h-p,n[8]=d*h+v,n[1]=l*u,n[5]=v*h+d,n[9]=p*h-x,n[2]=-h,n[6]=c*l,n[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=v-d*u,n[8]=x*u+p,n[1]=u,n[5]=a*f,n[9]=-c*f,n[2]=-h*f,n[6]=p*u+x,n[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*h,x=c*l,v=c*h;n[0]=l*f,n[4]=-u,n[8]=h*f,n[1]=d*u+v,n[5]=a*f,n[9]=p*u-x,n[2]=x*u-p,n[6]=c*f,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,P0)}lookAt(t,n,i){let r=this.elements;return Gn.subVectors(t,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),vs.crossVectors(i,Gn),vs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),vs.crossVectors(i,Gn)),vs.normalize(),xa.crossVectors(Gn,vs),r[0]=vs.x,r[4]=xa.x,r[8]=Gn.x,r[1]=vs.y,r[5]=xa.y,r[9]=Gn.y,r[2]=vs.z,r[6]=xa.z,r[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,o=this.elements,a=i[0],c=i[4],l=i[8],h=i[12],f=i[1],u=i[5],d=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],M=i[3],S=i[7],_=i[11],A=i[15],C=r[0],I=r[4],w=r[8],b=r[12],y=r[1],E=r[5],O=r[9],z=r[13],H=r[2],V=r[6],j=r[10],fe=r[14],re=r[3],Ae=r[7],K=r[11],Z=r[15];return o[0]=a*C+c*y+l*H+h*re,o[4]=a*I+c*E+l*V+h*Ae,o[8]=a*w+c*O+l*j+h*K,o[12]=a*b+c*z+l*fe+h*Z,o[1]=f*C+u*y+d*H+p*re,o[5]=f*I+u*E+d*V+p*Ae,o[9]=f*w+u*O+d*j+p*K,o[13]=f*b+u*z+d*fe+p*Z,o[2]=x*C+v*y+g*H+m*re,o[6]=x*I+v*E+g*V+m*Ae,o[10]=x*w+v*O+g*j+m*K,o[14]=x*b+v*z+g*fe+m*Z,o[3]=M*C+S*y+_*H+A*re,o[7]=M*I+S*E+_*V+A*Ae,o[11]=M*w+S*O+_*j+A*K,o[15]=M*b+S*z+_*fe+A*Z,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],o=t[12],a=t[1],c=t[5],l=t[9],h=t[13],f=t[2],u=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15];return x*(+o*l*u-r*h*u-o*c*d+i*h*d+r*c*p-i*l*p)+v*(+n*l*p-n*h*d+o*a*d-r*a*p+r*h*f-o*l*f)+g*(+n*h*u-n*c*p-o*a*u+i*a*p+o*c*f-i*h*f)+m*(-r*c*f-n*l*u+n*c*d+r*a*u-i*a*d+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],o=t[3],a=t[4],c=t[5],l=t[6],h=t[7],f=t[8],u=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],M=u*g*h-v*d*h+v*l*p-c*g*p-u*l*m+c*d*m,S=x*d*h-f*g*h-x*l*p+a*g*p+f*l*m-a*d*m,_=f*v*h-x*u*h+x*c*p-a*v*p-f*c*m+a*u*m,A=x*u*l-f*v*l-x*c*d+a*v*d+f*c*g-a*u*g,C=n*M+i*S+r*_+o*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=M*I,t[1]=(v*d*o-u*g*o-v*r*p+i*g*p+u*r*m-i*d*m)*I,t[2]=(c*g*o-v*l*o+v*r*h-i*g*h-c*r*m+i*l*m)*I,t[3]=(u*l*o-c*d*o-u*r*h+i*d*h+c*r*p-i*l*p)*I,t[4]=S*I,t[5]=(f*g*o-x*d*o+x*r*p-n*g*p-f*r*m+n*d*m)*I,t[6]=(x*l*o-a*g*o-x*r*h+n*g*h+a*r*m-n*l*m)*I,t[7]=(a*d*o-f*l*o+f*r*h-n*d*h-a*r*p+n*l*p)*I,t[8]=_*I,t[9]=(x*u*o-f*v*o-x*i*p+n*v*p+f*i*m-n*u*m)*I,t[10]=(a*v*o-x*c*o+x*i*h-n*v*h-a*i*m+n*c*m)*I,t[11]=(f*c*o-a*u*o-f*i*h+n*u*h+a*i*p-n*c*p)*I,t[12]=A*I,t[13]=(f*v*r-x*u*r+x*i*d-n*v*d-f*i*g+n*u*g)*I,t[14]=(x*c*r-a*v*r-x*i*l+n*v*l+a*i*g-n*c*g)*I,t[15]=(a*u*r-f*c*r+f*i*l-n*u*l-a*i*d+n*c*d)*I,this}scale(t){let n=this.elements,i=t.x,r=t.y,o=t.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),o=1-i,a=t.x,c=t.y,l=t.z,h=o*a,f=o*c;return this.set(h*a+i,h*c-r*l,h*l+r*c,0,h*c+r*l,f*c+i,f*l-r*a,0,h*l-r*c,f*l+r*a,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,o,a){return this.set(1,i,o,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,o=n._x,a=n._y,c=n._z,l=n._w,h=o+o,f=a+a,u=c+c,d=o*h,p=o*f,x=o*u,v=a*f,g=a*u,m=c*u,M=l*h,S=l*f,_=l*u,A=i.x,C=i.y,I=i.z;return r[0]=(1-(v+m))*A,r[1]=(p+_)*A,r[2]=(x-S)*A,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(d+m))*C,r[6]=(g+M)*C,r[7]=0,r[8]=(x+S)*I,r[9]=(g-M)*I,r[10]=(1-(d+v))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,o=mr.set(r[0],r[1],r[2]).length(),a=mr.set(r[4],r[5],r[6]).length(),c=mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],xi.copy(this);let h=1/o,f=1/a,u=1/c;return xi.elements[0]*=h,xi.elements[1]*=h,xi.elements[2]*=h,xi.elements[4]*=f,xi.elements[5]*=f,xi.elements[6]*=f,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,n.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,n,i,r,o,a,c=yi,l=!1){let h=this.elements,f=2*o/(n-t),u=2*o/(i-r),d=(n+t)/(n-t),p=(i+r)/(i-r),x,v;if(l)x=o/(a-o),v=a*o/(a-o);else if(c===yi)x=-(a+o)/(a-o),v=-2*a*o/(a-o);else if(c===yo)x=-a/(a-o),v=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,n,i,r,o,a,c=yi,l=!1){let h=this.elements,f=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),p=-(i+r)/(i-r),x,v;if(l)x=1/(a-o),v=a/(a-o);else if(c===yi)x=-2/(a-o),v=-(a+o)/(a-o);else if(c===yo)x=-1/(a-o),v=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},mr=new W,xi=new it,R0=new W(0,0,0),P0=new W(1,1,1),vs=new W,xa=new W,Gn=new W,ku=new it,Vu=new Ht,wn=class s{constructor(t=0,n=0,i=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,o=r[0],a=r[4],c=r[8],l=r[1],h=r[5],f=r[9],u=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ku,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Hu=new W,gr=new Ht,qi=new it,va=new W,ro=new W,D0=new W,L0=new Ht,Wu=new W(1,0,0),Xu=new W(0,1,0),qu=new W(0,0,1),Yu={type:"added"},U0={type:"removed"},xr={type:"childadded",child:null},Ql={type:"childremoved",child:null},Tt=class s extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,n=new wn,i=new Ht,r=new W(1,1,1);function o(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new lt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,n){return gr.setFromAxisAngle(t,n),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,n){return Hu.copy(t).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?va.copy(t):va.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ro,va,this.up):qi.lookAt(va,ro,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(qi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(U0),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let u=l[h];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,h=this.material.length;l<h;l++)c.push(o(t.materials,this.material[l]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];r.animations.push(o(t.animations,l))}}if(n){let c=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);c.length>0&&(i.geometries=c),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(c){let l=[];for(let h in c){let f=c[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new W(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new W,Yi=new W,eh=new W,Zi=new W,vr=new W,yr=new W,Zu=new W,th=new W,nh=new W,ih=new W,sh=new At,rh=new At,oh=new At,$i=class s{constructor(t=new W,n=new W,i=new W){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),vi.subVectors(t,n),r.cross(vi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,n,i,r,o){vi.subVectors(r,n),Yi.subVectors(i,n),eh.subVectors(t,n);let a=vi.dot(vi),c=vi.dot(Yi),l=vi.dot(eh),h=Yi.dot(Yi),f=Yi.dot(eh),u=a*h-c*c;if(u===0)return o.set(0,0,0),null;let d=1/u,p=(h*l-c*f)*d,x=(a*f-c*l)*d;return o.set(1-p-x,x,p)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,n,i,r,o,a,c,l){return this.getBarycoord(t,n,i,r,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(c,Zi.z),l)}static getInterpolatedAttribute(t,n,i,r,o,a){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(sh,o.x),a.addScaledVector(rh,o.y),a.addScaledVector(oh,o.z),a}static isFrontFacing(t,n,i,r){return vi.subVectors(i,n),Yi.subVectors(t,n),vi.cross(Yi).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),vi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return s.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,o){return s.getInterpolation(t,this.a,this.b,this.c,n,i,r,o)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,r=this.b,o=this.c,a,c;vr.subVectors(r,i),yr.subVectors(o,i),th.subVectors(t,i);let l=vr.dot(th),h=yr.dot(th);if(l<=0&&h<=0)return n.copy(i);nh.subVectors(t,r);let f=vr.dot(nh),u=yr.dot(nh);if(f>=0&&u<=f)return n.copy(r);let d=l*u-f*h;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(vr,a);ih.subVectors(t,o);let p=vr.dot(ih),x=yr.dot(ih);if(x>=0&&p<=x)return n.copy(o);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return c=h/(h-x),n.copy(i).addScaledVector(yr,c);let g=f*x-p*u;if(g<=0&&u-f>=0&&p-x>=0)return Zu.subVectors(o,r),c=(u-f)/(u-f+(p-x)),n.copy(r).addScaledVector(Zu,c);let m=1/(g+v+d);return a=v*m,c=d*m,n.copy(i).addScaledVector(vr,a).addScaledVector(yr,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},ya={h:0,s:0,l:0};function ah(s,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(t-s)*6*n:n<1/2?t:n<2/3?s+(t-s)*6*(2/3-n):s}var Fe=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,mt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=mt.workingColorSpace){return this.r=t,this.g=n,this.b=i,mt.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=mt.workingColorSpace){if(t=w0(t,1),n=ht(n,0,1),i=ht(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,a=2*i-o;this.r=ah(a,o,t+1/3),this.g=ah(a,o,t),this.b=ah(a,o,t-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(t,n=cn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=cn){let i=sd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return mt.workingToColorSpace(mn.copy(this),t),Math.round(ht(mn.r*255,0,255))*65536+Math.round(ht(mn.g*255,0,255))*256+Math.round(ht(mn.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=mt.workingColorSpace){mt.workingToColorSpace(mn.copy(this),n);let i=mn.r,r=mn.g,o=mn.b,a=Math.max(i,r,o),c=Math.min(i,r,o),l,h,f=(c+a)/2;if(c===a)l=0,h=0;else{let u=a-c;switch(h=f<=.5?u/(a+c):u/(2-a-c),a){case i:l=(r-o)/u+(r<o?6:0);break;case r:l=(o-i)/u+2;break;case o:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,n=mt.workingColorSpace){return mt.workingToColorSpace(mn.copy(this),n),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=cn){mt.workingToColorSpace(mn.copy(this),t);let n=mn.r,i=mn.g,r=mn.b;return t!==cn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+n,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ys),t.getHSL(ya);let i=Hl(ys.h,ya.h,n),r=Hl(ys.s,ya.s,n),o=Hl(ys.l,ya.l,n);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Fe;Fe.NAMES=sd;var N0=0,Mi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ws,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Wa,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ha&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}if(n){let o=r(t.textures),a=r(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},si=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Yt=new W,_a=new Ce,B0=0,wt=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Ya,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)_a.fromBufferAttribute(this,n),_a.applyMatrix3(t),this.setXY(n,_a.x,_a.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(t),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Pi(n,this.array)),n}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Pi(n,this.array)),n}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Pi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Pi(n,this.array)),n}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t*=this.itemSize,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ya&&(t.usage=this.usage),t}};var So=class extends wt{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var bo=class extends wt{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ve=class extends wt{constructor(t,n,i){super(new Float32Array(t),n,i)}},F0=0,ti=new it,ch=new Tt,_r=new W,kn=new ii,oo=new ii,tn=new W,ot=class s extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?bo:So)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new lt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,n,i){return ti.makeTranslation(t,n,i),this.applyMatrix4(ti),this}scale(t,n,i){return ti.makeScale(t,n,i),this.applyMatrix4(ti),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,n.count);for(let r=0;r<i;r++){let o=t[r];n.setXYZ(r,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){let o=n[i];kn.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),n)for(let o=0,a=n.length;o<a;o++){let c=n[o];oo.setFromBufferAttribute(c),this.morphTargetsRelative?(tn.addVectors(kn.min,oo.min),kn.expandByPoint(tn),tn.addVectors(kn.max,oo.max),kn.expandByPoint(tn)):(kn.expandByPoint(oo.min),kn.expandByPoint(oo.max))}kn.getCenter(i);let r=0;for(let o=0,a=t.count;o<a;o++)tn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let o=0,a=n.length;o<a;o++){let c=n[o],l=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)tn.fromBufferAttribute(c,h),l&&(_r.fromBufferAttribute(t,h),tn.add(_r)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),c=[],l=[];for(let w=0;w<i.count;w++)c[w]=new W,l[w]=new W;let h=new W,f=new W,u=new W,d=new Ce,p=new Ce,x=new Ce,v=new W,g=new W;function m(w,b,y){h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),d.fromBufferAttribute(o,w),p.fromBufferAttribute(o,b),x.fromBufferAttribute(o,y),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(E),c[w].add(v),c[b].add(v),c[y].add(v),l[w].add(g),l[b].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,b=M.length;w<b;++w){let y=M[w],E=y.start,O=y.count;for(let z=E,H=E+O;z<H;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new W,_=new W,A=new W,C=new W;function I(w){A.fromBufferAttribute(r,w),C.copy(A);let b=c[w];S.copy(b),S.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(C,b);let E=_.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,E)}for(let w=0,b=M.length;w<b;++w){let y=M[w],E=y.start,O=y.count;for(let z=E,H=E+O;z<H;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,f=new W,u=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),c.add(f),l.add(f),h.add(f),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,o),u.subVectors(r,o),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)tn.fromBufferAttribute(t,n),tn.normalize(),t.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function t(c,l){let h=c.array,f=c.itemSize,u=c.normalized,d=new h.constructor(l.length*f),p=0,x=0;for(let v=0,g=l.length;v<g;v++){c.isInterleavedBufferAttribute?p=l[v]*c.data.stride+c.offset:p=l[v]*f;for(let m=0;m<f;m++)d[x++]=h[p++]}return new wt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new s,i=this.index.array,r=this.attributes;for(let c in r){let l=r[c],h=t(l,i);n.setAttribute(c,h)}let o=this.morphAttributes;for(let c in o){let l=[],h=o[c];for(let f=0,u=h.length;f<u;f++){let d=h[f],p=t(d,i);l.push(p)}n.morphAttributes[c]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let h=a[c];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let r={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];f.push(p.toJSON(t.data))}f.length>0&&(r[l]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(n))}let o=t.morphAttributes;for(let h in o){let f=[],u=o[h];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(n));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new it,ks=new Ur,Ma=new Di,Ju=new W,Sa=new W,ba=new W,wa=new W,lh=new W,Ta=new W,Ku=new W,Ea=new W,Le=class extends Tt{constructor(t=new ot,n=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,n){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Ta.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let f=c[l],u=o[l];f!==0&&(lh.fromBufferAttribute(u,t),a?Ta.addScaledVector(lh,f):Ta.addScaledVector(lh.sub(n),f))}n.add(Ta)}return n}raycast(t,n){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(o),ks.copy(t.ray).recast(t.near),!(Ma.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Ma,Ju)===null||ks.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(o).invert(),ks.copy(t.ray).applyMatrix4($u),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ks)))}_computeIntersections(t,n,i){let r,o=this.geometry,a=this.material,c=o.index,l=o.attributes.position,h=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let C=c.getX(_),I=c.getX(_+1),w=c.getX(_+2);r=Aa(this,m,t,i,h,f,u,C,I,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=c.getX(g),S=c.getX(g+1),_=c.getX(g+2);r=Aa(this,a,t,i,h,f,u,M,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=M,A=S;_<A;_+=3){let C=_,I=_+1,w=_+2;r=Aa(this,m,t,i,h,f,u,C,I,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let M=g,S=g+1,_=g+2;r=Aa(this,a,t,i,h,f,u,M,S,_),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function O0(s,t,n,i,r,o,a,c){let l;if(t.side===jt?l=i.intersectTriangle(a,o,r,!0,c):l=i.intersectTriangle(r,o,a,t.side===ji,c),l===null)return null;Ea.copy(c),Ea.applyMatrix4(s.matrixWorld);let h=n.ray.origin.distanceTo(Ea);return h<n.near||h>n.far?null:{distance:h,point:Ea.clone(),object:s}}function Aa(s,t,n,i,r,o,a,c,l,h){s.getVertexPosition(c,Sa),s.getVertexPosition(l,ba),s.getVertexPosition(h,wa);let f=O0(s,t,n,i,Sa,ba,wa,Ku);if(f){let u=new W;$i.getBarycoord(Ku,Sa,ba,wa,u),r&&(f.uv=$i.getInterpolatedAttribute(r,c,l,h,u,new Ce)),o&&(f.uv1=$i.getInterpolatedAttribute(o,c,l,h,u,new Ce)),a&&(f.normal=$i.getInterpolatedAttribute(a,c,l,h,u,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:c,b:l,c:h,normal:new W,materialIndex:0};$i.getNormal(Sa,ba,wa,d.normal),f.face=d,f.barycoord=u}return f}var Ee=class s extends ot{constructor(t=1,n=1,i=1,r=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:a};let c=this;r=Math.floor(r),o=Math.floor(o),a=Math.floor(a);let l=[],h=[],f=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,n,t,a,o,0),x("z","y","x",1,-1,i,n,-t,a,o,1),x("x","z","y",1,1,t,i,n,r,a,2),x("x","z","y",1,-1,t,i,-n,r,a,3),x("x","y","z",1,-1,t,n,i,r,o,4),x("x","y","z",-1,-1,t,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(u,2));function x(v,g,m,M,S,_,A,C,I,w,b){let y=_/I,E=A/w,O=_/2,z=A/2,H=C/2,V=I+1,j=w+1,fe=0,re=0,Ae=new W;for(let K=0;K<j;K++){let Z=K*E-z;for(let J=0;J<V;J++){let ue=J*y-O;Ae[v]=ue*M,Ae[g]=Z*S,Ae[m]=H,h.push(Ae.x,Ae.y,Ae.z),Ae[v]=0,Ae[g]=0,Ae[m]=C>0?1:-1,f.push(Ae.x,Ae.y,Ae.z),u.push(J/I),u.push(1-K/w),fe+=1}}for(let K=0;K<w;K++)for(let Z=0;Z<I;Z++){let J=d+Z+V*K,ue=d+Z+V*(K+1),Re=d+(Z+1)+V*(K+1),N=d+(Z+1)+V*K;l.push(J,ue,N),l.push(ue,Re,N),re+=6}c.addGroup(p,re,b),p+=re,d+=fe}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(s){let t={};for(let n in s){t[n]={};for(let i in s[n]){let r=s[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function vn(s){let t={};for(let n=0;n<s.length;n++){let i=js(s[n]);for(let r in i)t[r]=i[r]}return t}function z0(s){let t=[];for(let n=0;n<s.length;n++)t.push(s[n].clone());return t}function qh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mt.workingColorSpace}var rd={clone:js,merge:vn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=k0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},wo=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new W,ju=new Ce,Qu=new Ce,gn=class extends wo{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,n){return this.getViewBounds(t,ju,Qu),n.subVectors(Qu,ju)}setViewOffset(t,n,i,r,o,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*r/l,n-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Mr=-90,Sr=1,ja=class extends Tt{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Mr,Sr,t,n);r.layers=this.layers,this.add(r);let o=new gn(Mr,Sr,t,n);o.layers=this.layers,this.add(o);let a=new gn(Mr,Sr,t,n);a.layers=this.layers,this.add(a);let c=new gn(Mr,Sr,t,n);c.layers=this.layers,this.add(c);let l=new gn(Mr,Sr,t,n);l.layers=this.layers,this.add(l);let h=new gn(Mr,Sr,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,r,o,a,c,l]=n;for(let h of n)this.remove(h);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,a,c,l,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,o),t.setRenderTarget(i,1,r),t.render(n,a),t.setRenderTarget(i,2,r),t.render(n,c),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(n,f),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},To=class extends ln{constructor(t=[],n=Js,i,r,o,a,c,l,h,f){super(t,n,i,r,o,a,c,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends ni{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new To(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ee(5,5,5),o=new zt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:is});o.uniforms.tEquirect.value=n;let a=new Le(r,o),c=n.minFilter;return n.minFilter===Ps&&(n.minFilter=_i),new ja(1,10,this).update(t,a),n.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,r);t.setRenderTarget(o)}},at=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,o=null,a=null,c=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=n.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));c!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new at;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Si=class s{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(t),this.near=n,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wt=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},Eo=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=n.array[i+r];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new W,Br=class s{constructor(t,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyMatrix4(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyNormalMatrix(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.transformDirection(t),this.setXYZ(n,bn.x,bn.y,bn.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=bt(i,this.array)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Pi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Pi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Pi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Pi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,n,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array),o=bt(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return new wt(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)n.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jt=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,ao=new W,wr=new W,Tr=new W,Er=new Ce,co=new Ce,od=new it,Ca=new W,lo=new W,Ra=new W,ef=new Ce,hh=new Ce,tf=new Ce,Zt=class extends Tt{constructor(t=new Jt){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new ot;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(n,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new Br(i,3,0,!1)),br.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=br,this.material=t,this.center=new Ce(.5,.5),this.count=1}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Tr.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let a=this.center;Pa(Ca.set(-.5,-.5,0),Tr,a,wr,r,o),Pa(lo.set(.5,-.5,0),Tr,a,wr,r,o),Pa(Ra.set(.5,.5,0),Tr,a,wr,r,o),ef.set(0,0),hh.set(1,0),tf.set(1,1);let c=t.ray.intersectTriangle(Ca,lo,Ra,!1,ao);if(c===null&&(Pa(lo.set(-.5,.5,0),Tr,a,wr,r,o),hh.set(0,1),c=t.ray.intersectTriangle(Ca,Ra,lo,!1,ao),c===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||n.push({distance:l,point:ao.clone(),uv:$i.getInterpolation(ao,Ca,lo,Ra,ef,hh,tf,new Ce),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pa(s,t,n,i,r,o){Er.subVectors(s,n).addScalar(.5).multiply(i),r!==void 0?(co.x=o*Er.x-r*Er.y,co.y=r*Er.x+o*Er.y):co.copy(Er),s.copy(t),s.x+=co.x,s.y+=co.y,s.applyMatrix4(od)}var ec=class extends ln{constructor(t=null,n=1,i=1,r,o,a,c,l,h=xn,f=xn,u,d){super(null,a,c,l,h,f,r,o,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends wt{constructor(t,n,i,r=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new it,nf=new it,Ia=[],sf=new ii,H0=new it,ho=new Le,uo=new Di,nn=class extends Le{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,H0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ar),sf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ar),uo.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(uo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,a=t*o+1;for(let c=0;c<i.length;c++)i[c]=r[a+c]}raycast(t,n){let i=this.matrixWorld,r=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ar),nf.multiplyMatrices(i,Ar),ho.matrixWorld=nf,ho.raycast(t,Ia);for(let a=0,c=Ia.length;a<c;a++){let l=Ia[a];l.instanceId=o,l.object=this,n.push(l)}Ia.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,Fc,wi));let o=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let c=this.geometry.morphTargetsRelative?1:1-a,l=r*t;o[l]=c,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uh=new W,W0=new W,X0=new lt,Ri=class{constructor(t=new W(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let r=uh.subVectors(i,n).cross(W0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(uh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||X0.getNormalMatrix(t),r=this.coplanarPoint(uh).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Di,q0=new Ce(.5,.5),Da=new W,Ts=class{constructor(t=new Ri,n=new Ri,i=new Ri,r=new Ri,o=new Ri,a=new Ri){this.planes=[t,n,i,r,o,a]}set(t,n,i,r,o,a){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(r),c[4].copy(o),c[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=yi,i=!1){let r=this.planes,o=t.elements,a=o[0],c=o[1],l=o[2],h=o[3],f=o[4],u=o[5],d=o[6],p=o[7],x=o[8],v=o[9],g=o[10],m=o[11],M=o[12],S=o[13],_=o[14],A=o[15];if(r[0].setComponents(h-a,p-f,m-x,A-M).normalize(),r[1].setComponents(h+a,p+f,m+x,A+M).normalize(),r[2].setComponents(h+c,p+u,m+v,A+S).normalize(),r[3].setComponents(h-c,p-u,m-v,A-S).normalize(),i)r[4].setComponents(l,d,g,_).normalize(),r[5].setComponents(h-l,p-d,m-g,A-_).normalize();else if(r[4].setComponents(h-l,p-d,m-g,A-_).normalize(),n===yi)r[5].setComponents(h+l,p+d,m+g,A+_).normalize();else if(n===yo)r[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let n=q0.distanceTo(t.center);return Vs.radius=.7071067811865476+n,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let n=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Da.x=r.normal.x>0?t.max.x:t.min.x,Da.y=r.normal.y>0?t.max.y:t.min.y,Da.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends Mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new W,nc=new W,rf=new it,fo=new Ur,La=new Di,fh=new W,of=new W,ic=class extends Tt{constructor(t=new ot,n=new Fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let r=1,o=n.count;r<o;r++)tc.fromBufferAttribute(n,r-1),nc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=tc.distanceTo(nc);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),La.radius+=o,t.ray.intersectsSphere(La)===!1)return;rf.copy(r).invert(),fo.copy(t.ray).applyMatrix4(rf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=f.getX(v),M=f.getX(v+1),S=Ua(this,t,fo,l,m,M,v);S&&n.push(S)}if(this.isLineLoop){let v=f.getX(x-1),g=f.getX(p),m=Ua(this,t,fo,l,v,g,x-1);m&&n.push(m)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,g=x-1;v<g;v+=h){let m=Ua(this,t,fo,l,v,v+1,v);m&&n.push(m)}if(this.isLineLoop){let v=Ua(this,t,fo,l,x-1,p,x-1);v&&n.push(v)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function Ua(s,t,n,i,r,o,a){let c=s.geometry.attributes.position;if(tc.fromBufferAttribute(c,r),nc.fromBufferAttribute(c,o),n.distanceSqToSegment(tc,nc,fh,of)>i)return;fh.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(fh);if(!(h<t.near||h>t.far))return{distance:h,point:of.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var af=new W,cf=new W,Ao=class extends ic{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[];for(let r=0,o=n.count;r<o;r+=2)af.fromBufferAttribute(n,r),cf.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+af.distanceTo(cf);t.setAttribute("lineDistance",new Ve(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new it,Mh=new Ur,Na=new Di,Ba=new W,Es=class extends Tt{constructor(t=new ot,n=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),Na.radius+=o,t.ray.intersectsSphere(Na)===!1)return;lf.copy(r).invert(),Mh.copy(t.ray).applyMatrix4(lf);let c=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=c*c,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,v=p;x<v;x++){let g=h.getX(x);Ba.fromBufferAttribute(u,g),hf(Ba,g,l,r,t,n,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,v=p;x<v;x++)Ba.fromBufferAttribute(u,x),hf(Ba,x,l,r,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=r.length;o<a;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function hf(s,t,n,i,r,o,a){let c=Mh.distanceSqToPoint(s);if(c<n){let l=new W;Mh.closestPointToPoint(s,l),l.applyMatrix4(i);let h=r.ray.origin.distanceTo(l);if(h<r.near||h>r.far)return;o.push({distance:h,distanceToRay:Math.sqrt(c),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Co=class extends ln{constructor(t,n){super({width:t,height:n}),this.isFramebufferTexture=!0,this.magFilter=xn,this.minFilter=xn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ro=class extends ln{constructor(t,n,i,r,o,a,c,l,h){super(t,n,i,r,o,a,c,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Po=class extends ln{constructor(t,n,i=Is,r,o,a,c=xn,l=xn,h,f=Pr,u=1){if(f!==Pr&&f!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,r,o,a,c,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Io=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class s extends ot{constructor(t=1,n=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:r,heightSegments:o},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let a=[],c=[],l=[],h=[],f=n/2,u=Math.PI/2*t,d=n,p=2*u+d,x=i*2+o,v=r+1,g=new W,m=new W;for(let M=0;M<=x;M++){let S=0,_=0,A=0,C=0;if(M<=i){let b=M/i,y=b*Math.PI/2;_=-f-t*Math.cos(y),A=t*Math.sin(y),C=-t*Math.cos(y),S=b*u}else if(M<=i+o){let b=(M-i)/o;_=-f+b*n,A=t,C=0,S=u+b*d}else{let b=(M-i-o)/i,y=b*Math.PI/2;_=f+t*Math.sin(y),A=t*Math.cos(y),C=t*Math.sin(y),S=u+d+b*u}let I=Math.max(0,Math.min(1,S/p)),w=0;M===0?w=.5/r:M===x&&(w=-.5/r);for(let b=0;b<=r;b++){let y=b/r,E=y*Math.PI*2,O=Math.sin(E),z=Math.cos(E);m.x=-A*z,m.y=_,m.z=A*O,c.push(m.x,m.y,m.z),g.set(-A*z,C,A*O),g.normalize(),l.push(g.x,g.y,g.z),h.push(y+w,I)}if(M>0){let b=(M-1)*v;for(let y=0;y<r;y++){let E=b+y,O=b+y+1,z=M*v+y,H=M*v+y+1;a.push(E,O,z),a.push(O,H,z)}}}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Li=class s extends ot{constructor(t=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let o=[],a=[],c=[],l=[],h=new W,f=new Ce;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let p=i+u/n*r;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),c.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=n;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class s extends ot{constructor(t=1,n=1,i=1,r=32,o=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:a,thetaStart:c,thetaLength:l};let h=this;r=Math.floor(r),o=Math.floor(o);let f=[],u=[],d=[],p=[],x=0,v=[],g=i/2,m=0;M(),a===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function M(){let _=new W,A=new W,C=0,I=(n-t)/i;for(let w=0;w<=o;w++){let b=[],y=w/o,E=y*(n-t)+t;for(let O=0;O<=r;O++){let z=O/r,H=z*l+c,V=Math.sin(H),j=Math.cos(H);A.x=E*V,A.y=-y*i+g,A.z=E*j,u.push(A.x,A.y,A.z),_.set(V,I,j).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-y),b.push(x++)}v.push(b)}for(let w=0;w<r;w++)for(let b=0;b<o;b++){let y=v[b][w],E=v[b+1][w],O=v[b+1][w+1],z=v[b][w+1];(t>0||b!==0)&&(f.push(y,E,z),C+=3),(n>0||b!==o-1)&&(f.push(E,O,z),C+=3)}h.addGroup(m,C,0),m+=C}function S(_){let A=x,C=new Ce,I=new W,w=0,b=_===!0?t:n,y=_===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),x++;let E=x;for(let O=0;O<=r;O++){let H=O/r*l+c,V=Math.cos(H),j=Math.sin(H);I.x=b*j,I.y=g*y,I.z=b*V,u.push(I.x,I.y,I.z),d.push(0,y,0),C.x=V*.5+.5,C.y=j*.5*y+.5,p.push(C.x,C.y),x++}for(let O=0;O<r;O++){let z=A+O,H=E+O;_===!0?f.push(H,H+1,z):f.push(H+1,H,z),w+=3}h.addGroup(m,w,_===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xt=class s extends Ne{constructor(t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(0,t,n,i,r,o,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sc=class s extends ot{constructor(t=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:r};let o=[],a=[];c(r),h(i),f(),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(o.slice(),3)),this.setAttribute("uv",new Ve(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let S=new W,_=new W,A=new W;for(let C=0;C<n.length;C+=3)p(n[C+0],S),p(n[C+1],_),p(n[C+2],A),l(S,_,A,M)}function l(M,S,_,A){let C=A+1,I=[];for(let w=0;w<=C;w++){I[w]=[];let b=M.clone().lerp(_,w/C),y=S.clone().lerp(_,w/C),E=C-w;for(let O=0;O<=E;O++)O===0&&w===C?I[w][O]=b:I[w][O]=b.clone().lerp(y,O/E)}for(let w=0;w<C;w++)for(let b=0;b<2*(C-w)-1;b++){let y=Math.floor(b/2);b%2===0?(d(I[w][y+1]),d(I[w+1][y]),d(I[w][y])):(d(I[w][y+1]),d(I[w+1][y+1]),d(I[w+1][y]))}}function h(M){let S=new W;for(let _=0;_<o.length;_+=3)S.x=o[_+0],S.y=o[_+1],S.z=o[_+2],S.normalize().multiplyScalar(M),o[_+0]=S.x,o[_+1]=S.y,o[_+2]=S.z}function f(){let M=new W;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];let _=g(M)/2/Math.PI+.5,A=m(M)/Math.PI+.5;a.push(_,1-A)}x(),u()}function u(){for(let M=0;M<a.length;M+=6){let S=a[M+0],_=a[M+2],A=a[M+4],C=Math.max(S,_,A),I=Math.min(S,_,A);C>.9&&I<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function p(M,S){let _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function x(){let M=new W,S=new W,_=new W,A=new W,C=new Ce,I=new Ce,w=new Ce;for(let b=0,y=0;b<o.length;b+=9,y+=6){M.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),C.set(a[y+0],a[y+1]),I.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),A.copy(M).add(S).add(_).divideScalar(3);let E=g(A);v(C,y+0,M,E),v(I,y+2,S,E),v(w,y+4,_,E)}}function v(M,S,_,A){A<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),o=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(r),n.push(o),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),r=0,o=i.length,a;n?a=n:a=t*i[o-1];let c=0,l=o-1,h;for(;c<=l;)if(r=Math.floor(c+(l-c)/2),h=i[r]-a,h<0)c=r+1;else if(h>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(o-1);let f=i[r],d=i[r+1]-f,p=(a-f)/d;return(r+p)/(o-1)}getTangent(t,n){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let a=this.getPoint(r),c=this.getPoint(o),l=n||(a.isVector2?new Ce:new W);return l.copy(c).sub(a).normalize(),l}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new W,r=[],o=[],a=[],c=new W,l=new it;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new W)}o[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=h&&(h=f,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],c),a[0].crossVectors(r[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[p-1].dot(r[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(c,x))}a[p].crossVectors(r[p],o[p])}if(n===!0){let p=Math.acos(ht(o[0].dot(o[t]),-1,1));p/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0&&(p=-p);for(let x=1;x<=t;x++)o[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),a[x].crossVectors(r[x],o[x])}return{tangents:r,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Or=class extends Tn{constructor(t=0,n=0,i=1,r=1,o=0,a=Math.PI*2,c=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=c,this.aRotation=l}getPoint(t,n=new Ce){let i=n,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(a?o=0:o=r),this.aClockwise===!0&&!a&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+t*o,l=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*f-p*u+this.aX,h=d*u+p*f+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Or{constructor(t,n,i,r,o,a){super(t,n,i,i,r,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let s=0,t=0,n=0,i=0;function r(o,a,c,l){s=o,t=c,n=-3*o+3*a-2*c-l,i=2*o-2*a+c+l}return{initCatmullRom:function(o,a,c,l,h){r(a,c,h*(c-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,c,l,h,f,u){let d=(a-o)/h-(c-o)/(h+f)+(c-a)/f,p=(c-a)/f-(l-a)/(f+u)+(l-c)/u;d*=f,p*=f,r(a,c,d,p)},calc:function(o){let a=o*o,c=a*o;return s+t*o+n*a+i*c}}}var Fa=new W,dh=new Yh,ph=new Yh,mh=new Yh,Pn=class extends Tn{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new W){let i=n,r=this.points,o=r.length,a=(o-(this.closed?0:1))*t,c=Math.floor(a),l=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:l===0&&c===o-1&&(c=o-2,l=1);let h,f;this.closed||c>0?h=r[(c-1)%o]:(Fa.subVectors(r[0],r[1]).add(r[0]),h=Fa);let u=r[c%o],d=r[(c+1)%o];if(this.closed||c+2<o?f=r[(c+2)%o]:(Fa.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),dh.initNonuniformCatmullRom(h.x,u.x,d.x,f.x,x,v,g),ph.initNonuniformCatmullRom(h.y,u.y,d.y,f.y,x,v,g),mh.initNonuniformCatmullRom(h.z,u.z,d.z,f.z,x,v,g)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(h.x,u.x,d.x,f.x,this.tension),ph.initCatmullRom(h.y,u.y,d.y,f.y,this.tension),mh.initCatmullRom(h.z,u.z,d.z,f.z,this.tension));return i.set(dh.calc(l),ph.calc(l),mh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function uf(s,t,n,i,r){let o=(i-t)*.5,a=(r-n)*.5,c=s*s,l=s*c;return(2*n-2*i+o+a)*l+(-3*n+3*i-2*o-a)*c+o*s+n}function Y0(s,t){let n=1-s;return n*n*t}function Z0(s,t){return 2*(1-s)*s*t}function $0(s,t){return s*s*t}function mo(s,t,n,i){return Y0(s,t)+Z0(s,n)+$0(s,i)}function J0(s,t){let n=1-s;return n*n*n*t}function K0(s,t){let n=1-s;return 3*n*n*s*t}function j0(s,t){return 3*(1-s)*s*s*t}function Q0(s,t){return s*s*s*t}function go(s,t,n,i,r){return J0(s,t)+K0(s,n)+j0(s,i)+Q0(s,r)}var Do=class extends Tn{constructor(t=new Ce,n=new Ce,i=new Ce,r=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new Ce){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(go(t,r.x,o.x,a.x,c.x),go(t,r.y,o.y,a.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends Tn{constructor(t=new W,n=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=r}getPoint(t,n=new W){let i=n,r=this.v0,o=this.v1,a=this.v2,c=this.v3;return i.set(go(t,r.x,o.x,a.x,c.x),go(t,r.y,o.y,a.y,c.y),go(t,r.z,o.z,a.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Tn{constructor(t=new Ce,n=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Ce){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Ce){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Tn{constructor(t=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new W){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Tn{constructor(t=new Ce,n=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Ce){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(mo(t,r.x,o.x,a.x),mo(t,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Tn{constructor(t=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new W){let i=n,r=this.v0,o=this.v1,a=this.v2;return i.set(mo(t,r.x,o.x,a.x),mo(t,r.y,o.y,a.y),mo(t,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ts=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Ce){let i=n,r=this.points,o=(r.length-1)*t,a=Math.floor(o),c=o-a,l=r[a===0?a:a-1],h=r[a],f=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(uf(c,l.x,h.x,f.x,u.x),uf(c,l.y,h.y,f.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new Ce().fromArray(r))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Pn,CubicBezierCurve:Do,CubicBezierCurve3:oc,EllipseCurve:Or,LineCurve:Lo,LineCurve3:ac,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:No,SplineCurve:ts}),lc=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let a=r[o]-i,c=this.curves[o],l=c.getLength(),h=l===0?0:1-a/l;return c.getPointAt(h,n)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let r=0,o=this.curves;r<o.length;r++){let a=o[r],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(c);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let r=t.curves[n];this.curves.push(new cc[r.type]().fromJSON(r))}return this}},ns=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new Ce,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Lo(this.currentPoint.clone(),new Ce(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,r){let o=new Uo(this.currentPoint.clone(),new Ce(t,n),new Ce(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,n,i,r,o,a){let c=new Do(this.currentPoint.clone(),new Ce(t,n),new Ce(i,r),new Ce(o,a));return this.curves.push(c),this.currentPoint.set(o,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new ts(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,r,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+c,n+l,i,r,o,a),this}absarc(t,n,i,r,o,a){return this.absellipse(t,n,i,i,r,o,a),this}ellipse(t,n,i,r,o,a,c,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,n+f,i,r,o,a,c,l),this}absellipse(t,n,i,r,o,a,c,l){let h=new Or(t,n,i,r,o,a,c,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gt=class extends ns{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let r=t.holes[n];this.holes.push(new ns().fromJSON(r))}return this}};function ep(s,t,n=2){let i=t&&t.length,r=i?t[0]*n:s.length,o=ad(s,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,h;if(i&&(o=rp(s,t,o,n)),s.length>80*n){c=1/0,l=1/0;let f=-1/0,u=-1/0;for(let d=n;d<r;d+=n){let p=s[d],x=s[d+1];p<c&&(c=p),x<l&&(l=x),p>f&&(f=p),x>u&&(u=x)}h=Math.max(f-c,u-l),h=h!==0?32767/h:0}return Bo(o,a,n,c,l,h,0),a}function ad(s,t,n,i,r){let o;if(r===gp(s,t,n,i)>0)for(let a=t;a<n;a+=i)o=ff(a/i|0,s[a],s[a+1],o);else for(let a=n-i;a>=t;a-=i)o=ff(a/i|0,s[a],s[a+1],o);return o&&zr(o,o.next)&&(Oo(o),o=o.next),o}function Ys(s,t){if(!s)return s;t||(t=s);let n=s,i;do if(i=!1,!n.steiner&&(zr(n,n.next)||Ot(n.prev,n,n.next)===0)){if(Oo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Bo(s,t,n,i,r,o,a){if(!s)return;!a&&o&&hp(s,i,r,o);let c=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(o?np(s,i,r,o):tp(s)){t.push(l.i,s.i,h.i),Oo(s),s=h.next,c=h.next;continue}if(s=h,s===c){a?a===1?(s=ip(Ys(s),t),Bo(s,t,n,i,r,o,2)):a===2&&sp(s,t,n,i,r,o):Bo(Ys(s),t,n,i,r,o,1);break}}}function tp(s){let t=s.prev,n=s,i=s.next;if(Ot(t,n,i)>=0)return!1;let r=t.x,o=n.x,a=i.x,c=t.y,l=n.y,h=i.y,f=Math.min(r,o,a),u=Math.min(c,l,h),d=Math.max(r,o,a),p=Math.max(c,l,h),x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=d&&x.y>=u&&x.y<=p&&po(r,c,o,l,a,h,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function np(s,t,n,i){let r=s.prev,o=s,a=s.next;if(Ot(r,o,a)>=0)return!1;let c=r.x,l=o.x,h=a.x,f=r.y,u=o.y,d=a.y,p=Math.min(c,l,h),x=Math.min(f,u,d),v=Math.max(c,l,h),g=Math.max(f,u,d),m=Sh(p,x,t,n,i),M=Sh(v,g,t,n,i),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=m&&_&&_.z<=M;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&po(c,f,l,u,h,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&po(c,f,l,u,h,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=g&&S!==r&&S!==a&&po(c,f,l,u,h,d,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&po(c,f,l,u,h,d,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ip(s,t){let n=s;do{let i=n.prev,r=n.next.next;!zr(i,r)&&ld(i,n,n.next,r)&&Fo(i,r)&&Fo(r,i)&&(t.push(i.i,n.i,r.i),Oo(n),Oo(n.next),n=s=r),n=n.next}while(n!==s);return Ys(n)}function sp(s,t,n,i,r,o){let a=s;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&dp(a,c)){let l=hd(a,c);a=Ys(a,a.next),l=Ys(l,l.next),Bo(a,t,n,i,r,o,0),Bo(l,t,n,i,r,o,0);return}c=c.next}a=a.next}while(a!==s)}function rp(s,t,n,i){let r=[];for(let o=0,a=t.length;o<a;o++){let c=t[o]*i,l=o<a-1?t[o+1]*i:s.length,h=ad(s,c,l,i,!1);h===h.next&&(h.steiner=!0),r.push(fp(h))}r.sort(op);for(let o=0;o<r.length;o++)n=ap(r[o],n);return n}function op(s,t){let n=s.x-t.x;if(n===0&&(n=s.y-t.y,n===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);n=i-r}return n}function ap(s,t){let n=cp(s,t);if(!n)return t;let i=hd(n,s);return Ys(i,i.next),Ys(n,n.next)}function cp(s,t){let n=t,i=s.x,r=s.y,o=-1/0,a;if(zr(s,n))return n;do{if(zr(s,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>o&&(o=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==t);if(!a)return null;let c=a,l=a.x,h=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&cd(r<h?i:o,r,l,h,r<h?o:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);Fo(n,s)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&lp(a,n)))&&(a=n,f=u)}n=n.next}while(n!==c);return a}function lp(s,t){return Ot(s.prev,s,t.prev)<0&&Ot(t.next,s,s.next)<0}function hp(s,t,n,i){let r=s;do r.z===0&&(r.z=Sh(r.x,r.y,t,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,up(r)}function up(s){let t,n=1;do{let i=s,r;s=null;let o=null;for(t=0;i;){t++;let a=i,c=0;for(let h=0;h<n&&(c++,a=a.nextZ,!!a);h++);let l=n;for(;c>0||l>0&&a;)c!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,c--):(r=a,a=a.nextZ,l--),o?o.nextZ=r:s=r,r.prevZ=o,o=r;i=a}o.nextZ=null,n*=2}while(t>1);return s}function Sh(s,t,n,i,r){return s=(s-n)*r|0,t=(t-i)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function fp(s){let t=s,n=s;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==s);return n}function cd(s,t,n,i,r,o,a,c){return(r-a)*(t-c)>=(s-a)*(o-c)&&(s-a)*(i-c)>=(n-a)*(t-c)&&(n-a)*(o-c)>=(r-a)*(i-c)}function po(s,t,n,i,r,o,a,c){return!(s===a&&t===c)&&cd(s,t,n,i,r,o,a,c)}function dp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!pp(s,t)&&(Fo(s,t)&&Fo(t,s)&&mp(s,t)&&(Ot(s.prev,s,t.prev)||Ot(s,t.prev,t))||zr(s,t)&&Ot(s.prev,s,s.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(s,t,n){return(t.y-s.y)*(n.x-t.x)-(t.x-s.x)*(n.y-t.y)}function zr(s,t){return s.x===t.x&&s.y===t.y}function ld(s,t,n,i){let r=za(Ot(s,t,n)),o=za(Ot(s,t,i)),a=za(Ot(n,i,s)),c=za(Ot(n,i,t));return!!(r!==o&&a!==c||r===0&&Oa(s,n,t)||o===0&&Oa(s,i,t)||a===0&&Oa(n,s,i)||c===0&&Oa(n,t,i))}function Oa(s,t,n){return t.x<=Math.max(s.x,n.x)&&t.x>=Math.min(s.x,n.x)&&t.y<=Math.max(s.y,n.y)&&t.y>=Math.min(s.y,n.y)}function za(s){return s>0?1:s<0?-1:0}function pp(s,t){let n=s;do{if(n.i!==s.i&&n.next.i!==s.i&&n.i!==t.i&&n.next.i!==t.i&&ld(n,n.next,s,t))return!0;n=n.next}while(n!==s);return!1}function Fo(s,t){return Ot(s.prev,s,s.next)<0?Ot(s,t,s.next)>=0&&Ot(s,s.prev,t)>=0:Ot(s,t,s.prev)<0||Ot(s,s.next,t)<0}function mp(s,t){let n=s,i=!1,r=(s.x+t.x)/2,o=(s.y+t.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&r<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==s);return i}function hd(s,t){let n=bh(s.i,s.x,s.y),i=bh(t.i,t.x,t.y),r=s.next,o=t.prev;return s.next=t,t.prev=s,n.next=r,r.prev=n,i.next=n,n.prev=i,o.next=i,i.prev=o,i}function ff(s,t,n,i){let r=bh(s,t,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Oo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function bh(s,t,n){return{i:s,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gp(s,t,n,i){let r=0;for(let o=t,a=n-i;o<n;o+=i)r+=(s[a]-s[o])*(s[o+1]+s[a+1]),a=o;return r}var wh=class{static triangulate(t,n,i=2){return ep(t,n,i)}},Ii=class s{static area(t){let n=t.length,i=0;for(let r=n-1,o=0;o<n;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,n){let i=[],r=[],o=[];df(t),pf(i,t);let a=t.length;n.forEach(df);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,pf(i,n[l]);let c=wh.triangulate(i,r);for(let l=0;l<c.length;l+=3)o.push(c.slice(l,l+3));return o}};function df(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pf(s,t){for(let n=0;n<t.length;n++)s.push(t[n].x),s.push(t[n].y)}var sn=class s extends ot{constructor(t=new Gt([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let c=0,l=t.length;c<l;c++){let h=t[c];a(h)}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2)),this.computeVertexNormals();function a(c){let l=[],h=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:p-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,M=n.UVGenerator!==void 0?n.UVGenerator:xp,S,_=!1,A,C,I,w;m&&(S=m.getSpacedPoints(f),_=!0,d=!1,A=m.computeFrenetFrames(f,!1),C=new W,I=new W,w=new W),d||(g=0,p=0,x=0,v=0);let b=c.extractPoints(h),y=b.shape,E=b.holes;if(!Ii.isClockWise(y)){y=y.reverse();for(let te=0,ae=E.length;te<ae;te++){let X=E[te];Ii.isClockWise(X)&&(E[te]=X.reverse())}}function z(te){let X=10000000000000001e-36,Q=te[0];for(let be=1;be<=te.length;be++){let Se=be%te.length,Ie=te[Se],We=Ie.x-Q.x,$e=Ie.y-Q.y,B=We*We+$e*$e,T=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(Q.x),Math.abs(Q.y)),ne=X*T*T;if(B<=ne){te.splice(Se,1),be--;continue}Q=Ie}}z(y),E.forEach(z);let H=E.length,V=y;for(let te=0;te<H;te++){let ae=E[te];y=y.concat(ae)}function j(te,ae,X){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ae,X)}let fe=y.length;function re(te,ae,X){let Q,be,Se,Ie=te.x-ae.x,We=te.y-ae.y,$e=X.x-te.x,B=X.y-te.y,T=Ie*Ie+We*We,ne=Ie*B-We*$e;if(Math.abs(ne)>Number.EPSILON){let de=Math.sqrt(T),R=Math.sqrt($e*$e+B*B),F=ae.x-We/de,q=ae.y+Ie/de,$=X.x-B/R,ge=X.y+$e/R,Pe=(($-F)*B-(ge-q)*$e)/(Ie*B-We*$e);Q=F+Ie*Pe-te.x,be=q+We*Pe-te.y;let U=Q*Q+be*be;if(U<=2)return new Ce(Q,be);Se=Math.sqrt(U/2)}else{let de=!1;Ie>Number.EPSILON?$e>Number.EPSILON&&(de=!0):Ie<-Number.EPSILON?$e<-Number.EPSILON&&(de=!0):Math.sign(We)===Math.sign(B)&&(de=!0),de?(Q=-We,be=Ie,Se=Math.sqrt(T)):(Q=Ie,be=We,Se=Math.sqrt(T/2))}return new Ce(Q/Se,be/Se)}let Ae=[];for(let te=0,ae=V.length,X=ae-1,Q=te+1;te<ae;te++,X++,Q++)X===ae&&(X=0),Q===ae&&(Q=0),Ae[te]=re(V[te],V[X],V[Q]);let K=[],Z,J=Ae.concat();for(let te=0,ae=H;te<ae;te++){let X=E[te];Z=[];for(let Q=0,be=X.length,Se=be-1,Ie=Q+1;Q<be;Q++,Se++,Ie++)Se===be&&(Se=0),Ie===be&&(Ie=0),Z[Q]=re(X[Q],X[Se],X[Ie]);K.push(Z),J=J.concat(Z)}let ue;if(g===0)ue=Ii.triangulateShape(V,E);else{let te=[],ae=[];for(let X=0;X<g;X++){let Q=X/g,be=p*Math.cos(Q*Math.PI/2),Se=x*Math.sin(Q*Math.PI/2)+v;for(let Ie=0,We=V.length;Ie<We;Ie++){let $e=j(V[Ie],Ae[Ie],Se);ye($e.x,$e.y,-be),Q===0&&te.push($e)}for(let Ie=0,We=H;Ie<We;Ie++){let $e=E[Ie];Z=K[Ie];let B=[];for(let T=0,ne=$e.length;T<ne;T++){let de=j($e[T],Z[T],Se);ye(de.x,de.y,-be),Q===0&&B.push(de)}Q===0&&ae.push(B)}}ue=Ii.triangulateShape(te,ae)}let Re=ue.length,N=x+v;for(let te=0;te<fe;te++){let ae=d?j(y[te],J[te],N):y[te];_?(I.copy(A.normals[0]).multiplyScalar(ae.x),C.copy(A.binormals[0]).multiplyScalar(ae.y),w.copy(S[0]).add(I).add(C),ye(w.x,w.y,w.z)):ye(ae.x,ae.y,0)}for(let te=1;te<=f;te++)for(let ae=0;ae<fe;ae++){let X=d?j(y[ae],J[ae],N):y[ae];_?(I.copy(A.normals[te]).multiplyScalar(X.x),C.copy(A.binormals[te]).multiplyScalar(X.y),w.copy(S[te]).add(I).add(C),ye(w.x,w.y,w.z)):ye(X.x,X.y,u/f*te)}for(let te=g-1;te>=0;te--){let ae=te/g,X=p*Math.cos(ae*Math.PI/2),Q=x*Math.sin(ae*Math.PI/2)+v;for(let be=0,Se=V.length;be<Se;be++){let Ie=j(V[be],Ae[be],Q);ye(Ie.x,Ie.y,u+X)}for(let be=0,Se=E.length;be<Se;be++){let Ie=E[be];Z=K[be];for(let We=0,$e=Ie.length;We<$e;We++){let B=j(Ie[We],Z[We],Q);_?ye(B.x,B.y+S[f-1].y,S[f-1].x+X):ye(B.x,B.y,u+X)}}}D(),G();function D(){let te=r.length/3;if(d){let ae=0,X=fe*ae;for(let Q=0;Q<Re;Q++){let be=ue[Q];he(be[2]+X,be[1]+X,be[0]+X)}ae=f+g*2,X=fe*ae;for(let Q=0;Q<Re;Q++){let be=ue[Q];he(be[0]+X,be[1]+X,be[2]+X)}}else{for(let ae=0;ae<Re;ae++){let X=ue[ae];he(X[2],X[1],X[0])}for(let ae=0;ae<Re;ae++){let X=ue[ae];he(X[0]+fe*f,X[1]+fe*f,X[2]+fe*f)}}i.addGroup(te,r.length/3-te,0)}function G(){let te=r.length/3,ae=0;ie(V,ae),ae+=V.length;for(let X=0,Q=E.length;X<Q;X++){let be=E[X];ie(be,ae),ae+=be.length}i.addGroup(te,r.length/3-te,1)}function ie(te,ae){let X=te.length;for(;--X>=0;){let Q=X,be=X-1;be<0&&(be=te.length-1);for(let Se=0,Ie=f+g*2;Se<Ie;Se++){let We=fe*Se,$e=fe*(Se+1),B=ae+Q+We,T=ae+be+We,ne=ae+be+$e,de=ae+Q+$e;Te(B,T,ne,de)}}}function ye(te,ae,X){l.push(te),l.push(ae),l.push(X)}function he(te,ae,X){De(te),De(ae),De(X);let Q=r.length/3,be=M.generateTopUV(i,r,Q-3,Q-2,Q-1);L(be[0]),L(be[1]),L(be[2])}function Te(te,ae,X,Q){De(te),De(ae),De(Q),De(ae),De(X),De(Q);let be=r.length/3,Se=M.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);L(Se[0]),L(Se[1]),L(Se[3]),L(Se[1]),L(Se[2]),L(Se[3])}function De(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function L(te){o.push(te.x),o.push(te.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return vp(n,i,t)}static fromJSON(t,n){let i=[];for(let o=0,a=t.shapes.length;o<a;o++){let c=n[t.shapes[o]];i.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new cc[r.type]().fromJSON(r)),new s(i,t.options)}},xp={generateTopUV:function(s,t,n,i,r){let o=t[n*3],a=t[n*3+1],c=t[i*3],l=t[i*3+1],h=t[r*3],f=t[r*3+1];return[new Ce(o,a),new Ce(c,l),new Ce(h,f)]},generateSideWallUV:function(s,t,n,i,r,o){let a=t[n*3],c=t[n*3+1],l=t[n*3+2],h=t[i*3],f=t[i*3+1],u=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],v=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(c-f)<Math.abs(a-h)?[new Ce(a,1-l),new Ce(h,1-u),new Ce(d,1-x),new Ce(v,1-m)]:[new Ce(c,1-l),new Ce(f,1-u),new Ce(p,1-x),new Ce(g,1-m)]}};function vp(s,t,n){if(n.shapes=[],Array.isArray(s))for(let i=0,r=s.length;i<r;i++){let o=s[i];n.shapes.push(o.uuid)}else n.shapes.push(s.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var As=class s extends sc{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new s(t.radius,t.detail)}},hn=class s extends ot{constructor(t=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ht(r,0,Math.PI*2);let o=[],a=[],c=[],l=[],h=[],f=1/n,u=new W,d=new Ce,p=new W,x=new W,v=new W,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let M=0;M<=n;M++){let S=i+M*f*r,_=Math.sin(S),A=Math.cos(S);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*_,u.y=t[C].y,u.z=t[C].x*A,a.push(u.x,u.y,u.z),d.x=M/n,d.y=C/(t.length-1),c.push(d.x,d.y);let I=l[3*C+0]*_,w=l[3*C+1],b=l[3*C+0]*A;h.push(I,w,b)}}for(let M=0;M<n;M++)for(let S=0;S<t.length-1;S++){let _=S+M*t.length,A=_,C=_+t.length,I=_+t.length+1,w=_+1;o.push(A,C,w),o.push(I,w,C)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2)),this.setAttribute("normal",new Ve(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var gt=class s extends ot{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};let o=t/2,a=n/2,c=Math.floor(i),l=Math.floor(r),h=c+1,f=l+1,u=t/c,d=n/l,p=[],x=[],v=[],g=[];for(let m=0;m<f;m++){let M=m*d-a;for(let S=0;S<h;S++){let _=S*u-o;x.push(_,-M,0),v.push(0,0,1),g.push(S/c),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<c;M++){let S=M+h*m,_=M+h*(m+1),A=M+1+h*(m+1),C=M+1+h*m;p.push(S,_,C),p.push(_,A,C)}this.setIndex(p),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zs=class s extends ot{constructor(t=new Gt([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],r=[],o=[],a=[],c=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(c,l,f),c+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2));function h(f){let u=r.length/3,d=f.extractPoints(n),p=d.shape,x=d.holes;Ii.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let M=x[g];Ii.isClockWise(M)===!0&&(x[g]=M.reverse())}let v=Ii.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let M=x[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];r.push(M.x,M.y,0),o.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){let M=v[g],S=M[0]+u,_=M[1]+u,A=M[2]+u;i.push(S,_,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return yp(n,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}return new s(i,t.curveSegments)}};function yp(s,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t}var tt=class s extends ot{constructor(t=1,n=32,i=16,r=0,o=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:a,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+c,Math.PI),h=0,f=[],u=new W,d=new W,p=[],x=[],v=[],g=[];for(let m=0;m<=i;m++){let M=[],S=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let A=0;A<=n;A++){let C=A/n;u.x=-t*Math.cos(r+C*o)*Math.sin(a+S*c),u.y=t*Math.cos(a+S*c),u.z=t*Math.sin(r+C*o)*Math.sin(a+S*c),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(C+_,1-S),M.push(h++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<n;M++){let S=f[m][M+1],_=f[m][M],A=f[m+1][M],C=f[m+1][M+1];(m!==0||a>0)&&p.push(S,_,C),(m!==i-1||l<Math.PI)&&p.push(_,A,C)}this.setIndex(p),this.setAttribute("position",new Ve(x,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kt=class s extends ot{constructor(t=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);let a=[],c=[],l=[],h=[],f=new W,u=new W,d=new W;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let v=x/r*o,g=p/i*Math.PI*2;u.x=(t+n*Math.cos(g))*Math.cos(v),u.y=(t+n*Math.cos(g))*Math.sin(v),u.z=n*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),d.subVectors(u,f).normalize(),l.push(d.x,d.y,d.z),h.push(x/r),h.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let v=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,m=(r+1)*(p-1)+x,M=(r+1)*p+x;a.push(v,g,M),a.push(g,m,M)}this.setIndex(a),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var In=class s extends ot{constructor(t=new No(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:r,closed:o};let a=t.computeFrenetFrames(n,o);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new W,l=new W,h=new Ce,f=new W,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function v(){for(let S=0;S<n;S++)g(S);g(o===!1?n:0),M(),m()}function g(S){f=t.getPointAt(S/n,f);let _=a.normals[S],A=a.binormals[S];for(let C=0;C<=r;C++){let I=C/r*Math.PI*2,w=Math.sin(I),b=-Math.cos(I);l.x=b*_.x+w*A.x,l.y=b*_.y+w*A.y,l.z=b*_.z+w*A.z,l.normalize(),d.push(l.x,l.y,l.z),c.x=f.x+i*l.x,c.y=f.y+i*l.y,c.z=f.z+i*l.z,u.push(c.x,c.y,c.z)}}function m(){for(let S=1;S<=n;S++)for(let _=1;_<=r;_++){let A=(r+1)*(S-1)+(_-1),C=(r+1)*S+(_-1),I=(r+1)*S+_,w=(r+1)*(S-1)+_;x.push(A,C,w),x.push(C,I,w)}}function M(){for(let S=0;S<=n;S++)for(let _=0;_<=r;_++)h.x=S/n,h.y=_/r,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var rt=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends rt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var hc=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ga(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var $s=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],o=n[i-1];n:{e:{let a;t:{i:if(!(t<r)){for(let c=i+2;;){if(r===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=r,r=n[++i],t<r)break e}a=n.length;break t}if(!(t>=o)){let c=n[1];t<c&&(i=2,o=c);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=o,o=n[--i-1],t>=o)break e}a=i,i=0;break t}break n}for(;i<a;){let c=i+a>>>1;t<n[c]?a=c:i=c+1}if(r=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let a=0;a!==r;++a)n[a]=i[o+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends $s{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(t,n,i){let r=this.parameterPositions,o=t-2,a=t+1,c=r[o],l=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case vh:o=t,c=2*n-i;break;case yh:o=r.length-2,c=n+r[o]-r[o+1];break;default:o=t,c=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*i-n;break;case yh:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=n}let h=(i-n)*.5,f=this.valueSize;this._weightPrev=h/(n-c),this._weightNext=h/(l-i),this._offsetPrev=o*f,this._offsetNext=a*f}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-n)/(r-n),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,M=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,S=(-1-p)*g+(1.5+p)*v+.5*x,_=p*g-p*v;for(let A=0;A!==c;++A)o[A]=m*a[f+A]+M*a[h+A]+S*a[l+A]+_*a[u+A];return o}},dc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=t*c,h=l-c,f=(i-n)/(r-n),u=1-f;for(let d=0;d!==c;++d)o[d]=a[h+d]*u+a[l+d]*f;return o}},pc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(n,this.TimeBufferType),this.values=Ga(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case xo:n=this.InterpolantFactoryMethodDiscrete;break;case qa:n=this.InterpolantFactoryMethodLinear;break;case ka:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xo;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,o=0,a=r-1;for(;o!==r&&i[o]<t;)++o;for(;a!==-1&&i[a]>n;)--a;if(++a,o!==0||a!==r){o>=a&&(a=Math.max(a,1),o=a-1);let c=this.getValueSize();this.times=i.slice(o,a),this.values=this.values.slice(o*c,a*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==o;c++){let l=i[c];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,l,a),t=!1;break}a=l}if(r!==void 0&&_p(r))for(let c=0,l=r.length;c!==l;++c){let h=r[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ka,o=t.length-1,a=1;for(let c=1;c<o;++c){let l=!1,h=t[c],f=t[c+1];if(h!==f&&(c!==1||h!==t[0]))if(r)l=!0;else{let u=c*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let v=n[u+x];if(v!==n[d+x]||v!==n[p+x]){l=!0;break}}}if(l){if(c!==a){t[a]=t[c];let u=c*i,d=a*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++a}}if(o>0){t[a]=t[o];for(let c=o*i,l=a*i,h=0;h!==i;++h)n[l+h]=n[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=qa;var Cs=class extends Hn{constructor(t,n,i){super(t,n,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=xo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};mc.prototype.ValueTypeName="color";var gc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};gc.prototype.ValueTypeName="number";var xc=class extends $s{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let o=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(i-n)/(r-n),h=t*c;for(let f=h+c;h!==f;h+=4)Ht.slerpFlat(o,0,a,h-c,a,h,l);return o}},Go=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Hn{constructor(t,n,i){super(t,n,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=xo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Hn{constructor(t,n,i,r){super(t,n,i,r)}};vc.prototype.ValueTypeName="vector";var Va={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},yc=class{constructor(t,n,i){let r=this,o=!1,a=0,c=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){c++,o===!1&&r.onStart!==void 0&&r.onStart(f,a,c),o=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,c),a===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ud=new yc,Gr=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,o){i.load(t,r,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,_c=class extends Gr{constructor(t){super(t)}load(t,n,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,a=Va.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(t),setTimeout(function(){n&&n(a),o.manager.itemEnd(t)},0);else{let u=Cr.get(a);u===void 0&&(u=[],Cr.set(a,u)),u.push({onLoad:n,onError:r})}return a}let c=Ir("img");function l(){f(),n&&n(this);let u=Cr.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Cr.delete(this),o.manager.itemEnd(t)}function h(u){f(),r&&r(u),Va.remove(`image:${t}`);let d=Cr.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(u)}Cr.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function f(){c.removeEventListener("load",l,!1),c.removeEventListener("error",h,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Va.add(`image:${t}`,c),o.manager.itemStart(t),c.src=t,c}};var ko=class extends Gr{constructor(t){super(t)}load(t,n,i,r){let o=new ln,a=new _c(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(c){o.image=c,o.needsUpdate=!0,n!==void 0&&n(o)},i,r),o}},Vo=class extends Tt{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Wn=class extends Vo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},gh=new it,mf=new W,gf=new W,Th=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;mf.setFromMatrixPosition(t.matrixWorld),n.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(gf),n.updateMatrixWorld(),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ho=class extends wo{constructor(t=-1,n=1,i=1,r=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,a=i+t,c=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,c-=f*this.view.offsetY,l=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Eh=class extends Th{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Vo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Eh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wo=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Mc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Zh="\\[\\]\\.:\\/",Mp=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",Sp="[^"+Zh.replace("\\.","")+"]",bp=/((?:WC+[\/:])*)/.source.replace("WC",$h),wp=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),Ap=new RegExp("^"+bp+wp+Tp+Ep+"$"),Cp=["material","materials","bones","map"],Ah=class{constructor(t,n,i){let r=i||It.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},It=class s{constructor(t,n,i){this.path=n,this.parsedPath=i||s.parseTrackName(n),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,n,i):new s(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(t){let n=Ap.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Cp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let a=0;a<o.length;a++){let c=o[a];if(c.name===n||c.uuid===n)return c;let l=i(c.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,o=n.propertyIndex;if(t||(t=s.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Ah;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);function Jh(s,t,n,i){let r=Rp(i);switch(n){case Oh:return s*t;case Fc:return s*t/r.components*r.byteLength;case Oc:return s*t/r.components*r.byteLength;case Gh:return s*t*2/r.components*r.byteLength;case zc:return s*t*2/r.components*r.byteLength;case zh:return s*t*3/r.components*r.byteLength;case ri:return s*t*4/r.components*r.byteLength;case Gc:return s*t*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Wc:return Math.max(s,16)*Math.max(t,8)/4;case kc:case Hc:return Math.max(s,8)*Math.max(t,8)/2;case Xc:case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ll:case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Rp(s){switch(s){case bi:case Uh:return{byteLength:1,components:1};case kr:case Nh:case Vr:return{byteLength:2,components:1};case Nc:case Bc:return{byteLength:2,components:4};case Is:case Uc:case wi:return{byteLength:4,components:1};case Bh:case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nd(){let s=null,t=!1,n=null,i=null;function r(o,a){n(o,a),i=s.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=s.requestAnimationFrame(r),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){s=o}}}function Up(s){let t=new WeakMap;function n(c,l){let h=c.array,f=c.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,h){let f=l.array,u=l.updateRanges;if(s.bindBuffer(h,c),u.length===0)s.bufferSubData(h,0,f);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];s.bufferSubData(h,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,n(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Np=`#ifdef USE_ALPHAHASH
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
}`,ct={alphahash_fragment:Np,alphahash_pars_fragment:Bp,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:Gp,aomap_fragment:kp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:Qp,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:s1,cube_uv_reflection_fragment:r1,defaultnormal_vertex:o1,displacementmap_pars_vertex:a1,displacementmap_vertex:c1,emissivemap_fragment:l1,emissivemap_pars_fragment:h1,colorspace_fragment:u1,colorspace_pars_fragment:f1,envmap_fragment:d1,envmap_common_pars_fragment:p1,envmap_pars_fragment:m1,envmap_pars_vertex:g1,envmap_physical_pars_fragment:A1,envmap_vertex:x1,fog_vertex:v1,fog_pars_vertex:y1,fog_fragment:_1,fog_pars_fragment:M1,gradientmap_pars_fragment:S1,lightmap_pars_fragment:b1,lights_lambert_fragment:w1,lights_lambert_pars_fragment:T1,lights_pars_begin:E1,lights_toon_fragment:C1,lights_toon_pars_fragment:R1,lights_phong_fragment:P1,lights_phong_pars_fragment:I1,lights_physical_fragment:D1,lights_physical_pars_fragment:L1,lights_fragment_begin:U1,lights_fragment_maps:N1,lights_fragment_end:B1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:G1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:Y1,morphcolor_vertex:Z1,morphnormal_vertex:$1,morphtarget_pars_vertex:J1,morphtarget_vertex:K1,normal_fragment_begin:j1,normal_fragment_maps:Q1,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:om,iridescence_pars_fragment:am,opaque_fragment:cm,packing:lm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:fm,dithering_pars_fragment:dm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:xm,shadowmap_vertex:vm,shadowmask_pars_fragment:ym,skinbase_vertex:_m,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:bm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Am,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Um,background_frag:Nm,backgroundCube_vert:Bm,backgroundCube_frag:Fm,cube_vert:Om,cube_frag:zm,depth_vert:Gm,depth_frag:km,distanceRGBA_vert:Vm,distanceRGBA_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:s2,meshphysical_frag:r2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:c2,points_frag:l2,shadow_vert:h2,shadow_frag:u2,sprite_vert:f2,sprite_frag:d2},He={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Bi={basic:{uniforms:vn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:vn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:vn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:vn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:vn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:vn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:vn([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:vn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:vn([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:vn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:vn([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:vn([He.common,He.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:vn([He.lights,He.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Bi.physical={uniforms:vn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var gl={r:0,b:0,g:0},Qs=new wn,p2=new it;function m2(s,t,n,i,r,o,a){let c=new Fe(0),l=o===!0?0:1,h,f,u=null,d=0,p=null;function x(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?n:t).get(_)),_}function v(S){let _=!1,A=x(S);A===null?m(c,l):A&&A.isColor&&(m(A,1),_=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,_){let A=x(_);A&&(A.isCubeTexture||A.mapping===Xo)?(f===void 0&&(f=new Le(new Ee(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:js(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(p2.makeRotationFromEuler(Qs)),f.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,(u!==A||d!==A.version||p!==s.toneMapping)&&(f.material.needsUpdate=!0,u=A,d=A.version,p=s.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new Le(new gt(2,2),new zt({name:"BackgroundMaterial",uniforms:js(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=mt.getTransfer(A.colorSpace)!==Mt,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,_){S.getRGB(gl,qh(s)),i.buffers.color.setClear(gl.r,gl.g,gl.b,_,a)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(S,_=1){c.set(S),l=_,m(c,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(c,l)},render:v,addToRenderList:g,dispose:M}}function g2(s,t){let n=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=d(null),o=r,a=!1;function c(y,E,O,z,H){let V=!1,j=u(z,O,E);o!==j&&(o=j,h(o.object)),V=p(y,z,O,H),V&&x(y,z,O,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,_(y,E,O,z),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function f(y){return s.deleteVertexArray(y)}function u(y,E,O){let z=O.wireframe===!0,H=i[y.id];H===void 0&&(H={},i[y.id]=H);let V=H[E.id];V===void 0&&(V={},H[E.id]=V);let j=V[z];return j===void 0&&(j=d(l()),V[z]=j),j}function d(y){let E=[],O=[],z=[];for(let H=0;H<n;H++)E[H]=0,O[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:O,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,E,O,z){let H=o.attributes,V=E.attributes,j=0,fe=O.getAttributes();for(let re in fe)if(fe[re].location>=0){let K=H[re],Z=V[re];if(Z===void 0&&(re==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),re==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;j++}return o.attributesNum!==j||o.index!==z}function x(y,E,O,z){let H={},V=E.attributes,j=0,fe=O.getAttributes();for(let re in fe)if(fe[re].location>=0){let K=V[re];K===void 0&&(re==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),re==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),H[re]=Z,j++}o.attributes=H,o.attributesNum=j,o.index=z}function v(){let y=o.newAttributes;for(let E=0,O=y.length;E<O;E++)y[E]=0}function g(y){m(y,0)}function m(y,E){let O=o.newAttributes,z=o.enabledAttributes,H=o.attributeDivisors;O[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),H[y]!==E&&(s.vertexAttribDivisor(y,E),H[y]=E)}function M(){let y=o.newAttributes,E=o.enabledAttributes;for(let O=0,z=E.length;O<z;O++)E[O]!==y[O]&&(s.disableVertexAttribArray(O),E[O]=0)}function S(y,E,O,z,H,V,j){j===!0?s.vertexAttribIPointer(y,E,O,H,V):s.vertexAttribPointer(y,E,O,z,H,V)}function _(y,E,O,z){v();let H=z.attributes,V=O.getAttributes(),j=E.defaultAttributeValues;for(let fe in V){let re=V[fe];if(re.location>=0){let Ae=H[fe];if(Ae===void 0&&(fe==="instanceMatrix"&&y.instanceMatrix&&(Ae=y.instanceMatrix),fe==="instanceColor"&&y.instanceColor&&(Ae=y.instanceColor)),Ae!==void 0){let K=Ae.normalized,Z=Ae.itemSize,J=t.get(Ae);if(J===void 0)continue;let ue=J.buffer,Re=J.type,N=J.bytesPerElement,D=Re===s.INT||Re===s.UNSIGNED_INT||Ae.gpuType===Uc;if(Ae.isInterleavedBufferAttribute){let G=Ae.data,ie=G.stride,ye=Ae.offset;if(G.isInstancedInterleavedBuffer){for(let he=0;he<re.locationSize;he++)m(re.location+he,G.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<re.locationSize;he++)g(re.location+he);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let he=0;he<re.locationSize;he++)S(re.location+he,Z/re.locationSize,Re,K,ie*N,(ye+Z/re.locationSize*he)*N,D)}else{if(Ae.isInstancedBufferAttribute){for(let G=0;G<re.locationSize;G++)m(re.location+G,Ae.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let G=0;G<re.locationSize;G++)g(re.location+G);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let G=0;G<re.locationSize;G++)S(re.location+G,Z/re.locationSize,Re,K,Z*N,Z/re.locationSize*G*N,D)}}else if(j!==void 0){let K=j[fe];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(re.location,K);break;case 3:s.vertexAttrib3fv(re.location,K);break;case 4:s.vertexAttrib4fv(re.location,K);break;default:s.vertexAttrib1fv(re.location,K)}}}}M()}function A(){w();for(let y in i){let E=i[y];for(let O in E){let z=E[O];for(let H in z)f(z[H].object),delete z[H];delete E[O]}delete i[y]}}function C(y){if(i[y.id]===void 0)return;let E=i[y.id];for(let O in E){let z=E[O];for(let H in z)f(z[H].object),delete z[H];delete E[O]}delete i[y.id]}function I(y){for(let E in i){let O=i[E];if(O[y.id]===void 0)continue;let z=O[y.id];for(let H in z)f(z[H].object),delete z[H];delete O[y.id]}}function w(){b(),a=!0,o!==r&&(o=r,h(o.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:w,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function x2(s,t,n){let i;function r(h){i=h}function o(h,f){s.drawArrays(i,h,f),n.update(f,i,1)}function a(h,f,u){u!==0&&(s.drawArraysInstanced(i,h,f,u),n.update(f,i,u))}function c(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x];n.update(p,i,1)}function l(h,f,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)a(h[x],f[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,f,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=f[v]*d[v];n.update(x,i,1)}}this.setMode=r,this.render=o,this.renderInstances=a,this.renderMultiDraw=c,this.renderMultiDrawInstances=l}function v2(s,t,n,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==ri&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(I){let w=I===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==bi&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==wi&&!w)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:A,maxSamples:C}}function y2(s){let t=this,n=null,i=0,r=!1,o=!1,a=new Ri,c=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!r||x===null||x.length===0||o&&!g)o?f(null):h();else{let M=o?0:i,S=M*4,_=m.clippingState||null;l.value=_,_=f(x,d,S,p);for(let A=0;A!==S;++A)_[A]=n[A];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,p,x){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,M=d.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(M,c),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function _2(s){let t=new WeakMap;function n(a,c){return c===Ic?a.mapping=Js:c===Dc&&(a.mapping=Ks),a}function i(a){if(a&&a.isTexture){let c=a.mapping;if(c===Ic||c===Dc)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Qa(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",r),n(h.texture,a.mapping)}else return null}}return a}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var qr=4,fd=[.125,.215,.35,.446,.526,.582],nr=20,Kh=new Ho,dd=new Fe,jh=null,Qh=0,eu=0,tu=!1,tr=(1+Math.sqrt(5))/2,Xr=1/tr,pd=[new W(-tr,Xr,0),new W(tr,Xr,0),new W(-Xr,0,tr),new W(Xr,0,tr),new W(0,tr,-Xr),new W(0,tr,Xr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],M2=new W,ai=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100,o={}){let{size:a=256,position:c=M2}=o;jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,c),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jh,Qh,eu),this._renderer.xr.enabled=tu,t.scissorTest=!1,xl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Js||t.mapping===Ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jh=this._renderer.getRenderTarget(),Qh=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Vr,format:ri,colorSpace:qs,depthBuffer:!1},r=md(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=md(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(o)),this._blurMaterial=b2(o,t,n)}return r}_compileMaterial(t){let n=new Le(this._lodPlanes[0],t);this._renderer.compile(n,Kh)}_sceneToCubeUV(t,n,i,r,o){let l=new gn(90,1,n,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(dd),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new si({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new Le(new Ee,v),m=!1,M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,m=!0):(v.color.copy(dd),m=!0);for(let S=0;S<6;S++){let _=S%3;_===0?(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+f[S],o.y,o.z)):_===1?(l.up.set(0,0,h[S]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+f[S],o.z)):(l.up.set(0,h[S],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+f[S]));let A=this._cubeSize;xl(r,_*A,S>2?A:0,A,A),u.setRenderTarget(r),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,n){let i=this._renderer,r=t.mapping===Js||t.mapping===Ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gd());let o=r?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],o),c=o.uniforms;c.envMap.value=t;let l=this._cubeSize;xl(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Kh)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let o=1;o<r;o++){let a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),c=pd[(r-o-1)%pd.length];this._blur(t,o-1,o,a,c)}n.autoClear=i}_blur(t,n,i,r,o){let a=this._pingPongRenderTarget;this._halfBlur(t,a,n,i,r,"latitudinal",o),this._halfBlur(a,t,i,i,r,"longitudinal",o)}_halfBlur(t,n,i,r,o,a,c){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Le(this._lodPlanes[r],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*nr-1),v=o/x,g=isFinite(o)?1+Math.floor(f*v):nr;g>nr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let m=[],M=0;for(let I=0;I<nr;++I){let w=I/v,b=Math.exp(-w*w/2);m.push(b),I===0?M+=b:I<g&&(M+=2*b)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",c&&(d.poleAxis.value=c);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let _=this._sizeLods[r],A=3*_*(r>S-qr?r-S+qr:0),C=4*(this._cubeSize-_);xl(n,A,C,3*_,2*_),l.setRenderTarget(n),l.render(u,Kh)}};function S2(s){let t=[],n=[],i=[],r=s,o=s-qr+1+fd.length;for(let a=0;a<o;a++){let c=Math.pow(2,r);n.push(c);let l=1/c;a>s-qr?l=fd[a-s+qr-1]:a===0&&(l=0),i.push(l);let h=1/(c-2),f=-h,u=1+h,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,x=6,v=3,g=2,m=1,M=new Float32Array(v*x*p),S=new Float32Array(g*x*p),_=new Float32Array(m*x*p);for(let C=0;C<p;C++){let I=C%3*2/3-1,w=C>2?0:-1,b=[I,w,0,I+2/3,w,0,I+2/3,w+1,0,I,w,0,I+2/3,w+1,0,I,w+1,0];M.set(b,v*x*C),S.set(d,g*x*C);let y=[C,C,C,C,C,C];_.set(y,m*x*C)}let A=new ot;A.setAttribute("position",new wt(M,v)),A.setAttribute("uv",new wt(S,g)),A.setAttribute("faceIndex",new wt(_,m)),t.push(A),r>qr&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function md(s,t,n){let i=new ni(s,t,n);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(s,t,n,i,r){s.viewport.set(t,n,i,r),s.scissor.set(t,n,i,r)}function b2(s,t,n){let i=new Float32Array(nr),r=new W(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function gd(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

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
		`,blending:is,depthTest:!1,depthWrite:!1})}function xd(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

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
	`}function w2(s){let t=new WeakMap,n=null;function i(c){if(c&&c.isTexture){let l=c.mapping,h=l===Ic||l===Dc,f=l===Js||l===Ks;if(h||f){let u=t.get(c),d=u!==void 0?u.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new ai(s)),u=h?n.fromEquirectangular(c,u):n.fromCubemap(c,u),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),u.texture;if(u!==void 0)return u.texture;{let p=c.image;return h&&p&&p.height>0||f&&p&&r(p)?(n===null&&(n=new ai(s)),u=h?n.fromEquirectangular(c):n.fromCubemap(c),u.texture.pmremVersion=c.pmremVersion,t.set(c,u),c.addEventListener("dispose",o),u.texture):null}}}return c}function r(c){let l=0,h=6;for(let f=0;f<h;f++)c[f]!==void 0&&l++;return l===h}function o(c){let l=c.target;l.removeEventListener("dispose",o);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function T2(s){let t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E2(s,t,n,i){let r={},o=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let p=o.get(d);p&&(t.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function c(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,n.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,_=M.length;S<_;S+=3){let A=M[S+0],C=M[S+1],I=M[S+2];d.push(A,C,C,I,I,A)}}else if(x!==void 0){let M=x.array;v=x.version;for(let S=0,_=M.length/3-1;S<_;S+=3){let A=S+0,C=S+1,I=S+2;d.push(A,C,C,I,I,A)}}else return;let g=new(Xh(d)?bo:So)(d,1);g.version=v;let m=o.get(u);m&&t.remove(m),o.set(u,g)}function f(u){let d=o.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return o.get(u)}return{get:c,update:l,getWireframeAttribute:f}}function A2(s,t,n){let i;function r(d){i=d}let o,a;function c(d){o=d.type,a=d.bytesPerElement}function l(d,p){s.drawElements(i,p,o,d*a),n.update(p,i,1)}function h(d,p,x){x!==0&&(s.drawElementsInstanced(i,p,o,d*a,x),n.update(p,i,x))}function f(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,x);let g=0;for(let m=0;m<x;m++)g+=p[m];n.update(g,i,1)}function u(d,p,x,v){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)h(d[m]/a,p[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,v,0,x);let m=0;for(let M=0;M<x;M++)m+=p[M]*v[M];n.update(m,i,1)}}this.setMode=r,this.setIndex=c,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function C2(s){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,c){switch(n.calls++,a){case s.TRIANGLES:n.triangles+=c*(o/3);break;case s.LINES:n.lines+=c*(o/2);break;case s.LINE_STRIP:n.lines+=c*(o-1);break;case s.LINE_LOOP:n.lines+=c*o;break;case s.POINTS:n.points+=c*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function R2(s,t,n){let i=new WeakMap,r=new At;function o(a,c,l){let h=a.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(c);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(c),c.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let _=c.attributes.position.count*S,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*A*4*u),I=new _o(C,_,A,u);I.type=wi,I.needsUpdate=!0;let w=S*4;for(let y=0;y<u;y++){let E=g[y],O=m[y],z=M[y],H=_*A*4*y;for(let V=0;V<E.count;V++){let j=V*w;p===!0&&(r.fromBufferAttribute(E,V),C[H+j+0]=r.x,C[H+j+1]=r.y,C[H+j+2]=r.z,C[H+j+3]=0),x===!0&&(r.fromBufferAttribute(O,V),C[H+j+4]=r.x,C[H+j+5]=r.y,C[H+j+6]=r.z,C[H+j+7]=0),v===!0&&(r.fromBufferAttribute(z,V),C[H+j+8]=r.x,C[H+j+9]=r.y,C[H+j+10]=r.z,C[H+j+11]=z.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new Ce(_,A)},i.set(c,d),c.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,n);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let x=c.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function P2(s,t,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(n.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:a}}var Bd=new ln,vd=new Po(1,1),Fd=new _o,Od=new Ka,zd=new To,yd=[],_d=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function Zr(s,t,n){let i=s[0];if(i<=0||i>0)return s;let r=t*n,o=yd[r];if(o===void 0&&(o=new Float32Array(r),yd[r]=o),t!==0){i.toArray(o,0);for(let a=1,c=0;a!==t;++a)c+=n,s[a].toArray(o,c)}return o}function Qt(s,t){if(s.length!==t.length)return!1;for(let n=0,i=s.length;n<i;n++)if(s[n]!==t[n])return!1;return!0}function en(s,t){for(let n=0,i=t.length;n<i;n++)s[n]=t[n]}function _l(s,t){let n=_d[t];n===void 0&&(n=new Int32Array(t),_d[t]=n);for(let i=0;i!==t;++i)n[i]=s.allocateTextureUnit();return n}function I2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1f(this.addr,t),n[0]=t)}function D2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2fv(this.addr,t),en(n,t)}}function L2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qt(n,t))return;s.uniform3fv(this.addr,t),en(n,t)}}function U2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4fv(this.addr,t),en(n,t)}}function N2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;bd.set(i),s.uniformMatrix2fv(this.addr,!1,bd),en(n,i)}}function B2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Sd.set(i),s.uniformMatrix3fv(this.addr,!1,Sd),en(n,i)}}function F2(s,t){let n=this.cache,i=t.elements;if(i===void 0){if(Qt(n,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(Qt(n,i))return;Md.set(i),s.uniformMatrix4fv(this.addr,!1,Md),en(n,i)}}function O2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1i(this.addr,t),n[0]=t)}function z2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2iv(this.addr,t),en(n,t)}}function G2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qt(n,t))return;s.uniform3iv(this.addr,t),en(n,t)}}function k2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4iv(this.addr,t),en(n,t)}}function V2(s,t){let n=this.cache;n[0]!==t&&(s.uniform1ui(this.addr,t),n[0]=t)}function H2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qt(n,t))return;s.uniform2uiv(this.addr,t),en(n,t)}}function W2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qt(n,t))return;s.uniform3uiv(this.addr,t),en(n,t)}}function X2(s,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qt(n,t))return;s.uniform4uiv(this.addr,t),en(n,t)}}function q2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let o;this.type===s.SAMPLER_2D_SHADOW?(vd.compareFunction=Vh,o=vd):o=Bd,n.setTexture2D(t||o,r)}function Y2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Od,r)}function Z2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||zd,r)}function $2(s,t,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||Fd,r)}function J2(s){switch(s){case 5126:return I2;case 35664:return D2;case 35665:return L2;case 35666:return U2;case 35674:return N2;case 35675:return B2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return z2;case 35668:case 35672:return G2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return H2;case 36295:return W2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return Z2;case 36289:case 36303:case 36311:case 36292:return $2}}function K2(s,t){s.uniform1fv(this.addr,t)}function j2(s,t){let n=Zr(t,this.size,2);s.uniform2fv(this.addr,n)}function Q2(s,t){let n=Zr(t,this.size,3);s.uniform3fv(this.addr,n)}function e3(s,t){let n=Zr(t,this.size,4);s.uniform4fv(this.addr,n)}function t3(s,t){let n=Zr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function n3(s,t){let n=Zr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function i3(s,t){let n=Zr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function s3(s,t){s.uniform1iv(this.addr,t)}function r3(s,t){s.uniform2iv(this.addr,t)}function o3(s,t){s.uniform3iv(this.addr,t)}function a3(s,t){s.uniform4iv(this.addr,t)}function c3(s,t){s.uniform1uiv(this.addr,t)}function l3(s,t){s.uniform2uiv(this.addr,t)}function h3(s,t){s.uniform3uiv(this.addr,t)}function u3(s,t){s.uniform4uiv(this.addr,t)}function f3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture2D(t[a]||Bd,o[a])}function d3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture3D(t[a]||Od,o[a])}function p3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTextureCube(t[a]||zd,o[a])}function m3(s,t,n){let i=this.cache,r=t.length,o=_l(n,r);Qt(i,o)||(s.uniform1iv(this.addr,o),en(i,o));for(let a=0;a!==r;++a)n.setTexture2DArray(t[a]||Fd,o[a])}function g3(s){switch(s){case 5126:return K2;case 35664:return j2;case 35665:return Q2;case 35666:return e3;case 35674:return t3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return s3;case 35667:case 35671:return r3;case 35668:case 35672:return o3;case 35669:case 35673:return a3;case 5125:return c3;case 36294:return l3;case 36295:return h3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}var iu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=J2(n.type)}},ru=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=g3(n.type)}},ou=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let r=this.seq;for(let o=0,a=r.length;o!==a;++o){let c=r[o];c.setValue(t,n[c.id],i)}}},nu=/(\w+)(\])?(\[|\.)?/g;function wd(s,t){s.seq.push(t),s.map[t.id]=t}function x3(s,t,n){let i=s.name,r=i.length;for(nu.lastIndex=0;;){let o=nu.exec(i),a=nu.lastIndex,c=o[1],l=o[2]==="]",h=o[3];if(l&&(c=c|0),h===void 0||h==="["&&a+2===r){wd(n,h===void 0?new iu(c,s,t):new ru(c,s,t));break}else{let u=n.map[c];u===void 0&&(u=new ou(c),wd(n,u)),n=u}}}var Yr=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),a=t.getUniformLocation(n,o.name);x3(o,a,this)}}setValue(t,n,i,r){let o=this.map[n];o!==void 0&&o.setValue(t,i,r)}setOptional(t,n,i){let r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let o=0,a=n.length;o!==a;++o){let c=n[o],l=i[c.id];l.needsUpdate!==!1&&c.setValue(t,l.value,r)}}static seqWithValue(t,n){let i=[];for(let r=0,o=t.length;r!==o;++r){let a=t[r];a.id in n&&i.push(a)}return i}};function Td(s,t,n){let i=s.createShader(t);return s.shaderSource(i,n),s.compileShader(i),i}var v3=37297,y3=0;function _3(s,t){let n=s.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let a=r;a<o;a++){let c=a+1;i.push(`${c===t?">":" "} ${c}: ${n[a]}`)}return i.join(`
`)}var Ed=new lt;function M3(s){mt._getMatrix(Ed,mt.workingColorSpace,s);let t=`mat3( ${Ed.elements.map(n=>n.toFixed(4))} )`;switch(mt.getTransfer(s)){case vo:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ad(s,t,n){let i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let c=parseInt(a[1]);return n.toUpperCase()+`

`+o+`

`+_3(s.getShaderSource(t),c)}else return o}function S3(s,t){let n=M3(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function b3(s,t){let n;switch(t){case zf:n="Linear";break;case Gf:n="Reinhard";break;case kf:n="Cineon";break;case Pc:n="ACESFilmic";break;case Hf:n="AgX";break;case Wf:n="Neutral";break;case Vf:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vl=new W;function w3(){mt.getLuminanceCoefficients(vl);let s=vl.x.toFixed(4),t=vl.y.toFixed(4),n=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}function L3(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(t="SHADOWMAP_TYPE_VSM"),t}function U3(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case Ks:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N3(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ks&&(t="ENVMAP_MODE_REFRACTION"),t}function B3(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ff:t="ENVMAP_BLENDING_MIX";break;case Of:t="ENVMAP_BLENDING_ADD";break}return t}function F3(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function O3(s,t,n,i){let r=s.getContext(),o=n.defines,a=n.vertexShader,c=n.fragmentShader,l=L3(n),h=U3(n),f=N3(n),u=B3(n),d=F3(n),p=T3(n),x=E3(o),v=r.createProgram(),g,m,M=n.glslVersion?"#version "+n.glslVersion+`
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
`+m);let S=M+g+a,_=M+m+c,A=Td(r,r.VERTEX_SHADER,S),C=Td(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,C),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function I(E){if(s.debug.checkShaderErrors){let O=r.getProgramInfoLog(v)||"",z=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(C)||"",V=O.trim(),j=z.trim(),fe=H.trim(),re=!0,Ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(re=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,v,A,C);else{let K=Ad(r,A,"vertex"),Z=Ad(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+K+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(j===""||fe==="")&&(Ae=!1);Ae&&(E.diagnostics={runnable:re,programLog:V,vertexShader:{log:j,prefix:g},fragmentShader:{log:fe,prefix:m}})}r.deleteShader(A),r.deleteShader(C),w=new Yr(r,v),b=A3(r,v)}let w;this.getUniforms=function(){return w===void 0&&I(this),w};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,v3)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=C,this}var z3=0,cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new lu(t),n.set(t,i)),i}},lu=class{constructor(t){this.id=z3++,this.code=t,this.usedTimes=0}};function G3(s,t,n,i,r,o,a){let c=new Mo,l=new cu,h=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function g(b,y,E,O,z){let H=O.fog,V=z.geometry,j=b.isMeshStandardMaterial?O.environment:null,fe=(b.isMeshStandardMaterial?n:t).get(b.envMap||j),re=fe&&fe.mapping===Xo?fe.image.height:null,Ae=x[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Z=K!==void 0?K.length:0,J=0;V.morphAttributes.position!==void 0&&(J=1),V.morphAttributes.normal!==void 0&&(J=2),V.morphAttributes.color!==void 0&&(J=3);let ue,Re,N,D;if(Ae){let dt=Bi[Ae];ue=dt.vertexShader,Re=dt.fragmentShader}else ue=b.vertexShader,Re=b.fragmentShader,l.update(b),N=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);let G=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),ye=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,Te=!!b.map,De=!!b.matcap,L=!!fe,te=!!b.aoMap,ae=!!b.lightMap,X=!!b.bumpMap,Q=!!b.normalMap,be=!!b.displacementMap,Se=!!b.emissiveMap,Ie=!!b.metalnessMap,We=!!b.roughnessMap,$e=b.anisotropy>0,B=b.clearcoat>0,T=b.dispersion>0,ne=b.iridescence>0,de=b.sheen>0,R=b.transmission>0,F=$e&&!!b.anisotropyMap,q=B&&!!b.clearcoatMap,$=B&&!!b.clearcoatNormalMap,ge=B&&!!b.clearcoatRoughnessMap,Pe=ne&&!!b.iridescenceMap,U=ne&&!!b.iridescenceThicknessMap,Y=de&&!!b.sheenColorMap,ee=de&&!!b.sheenRoughnessMap,ce=!!b.specularMap,xe=!!b.specularColorMap,Me=!!b.specularIntensityMap,k=R&&!!b.transmissionMap,_e=R&&!!b.thicknessMap,we=!!b.gradientMap,Oe=!!b.alphaMap,le=b.alphaTest>0,pe=!!b.alphaHash,Ge=!!b.extensions,je=rs;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=s.toneMapping);let vt={shaderID:Ae,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:Re,defines:b.defines,customVertexShaderID:N,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:ye,instancingColor:ye&&z.instanceColor!==null,instancingMorph:ye&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:qs,alphaToCoverage:!!b.alphaToCoverage,map:Te,matcap:De,envMap:L,envMapMode:L&&fe.mapping,envMapCubeUVHeight:re,aoMap:te,lightMap:ae,bumpMap:X,normalMap:Q,displacementMap:d&&be,emissiveMap:Se,normalMapObjectSpace:Q&&b.normalMapType===Zf,normalMapTangentSpace:Q&&b.normalMapType===kh,metalnessMap:Ie,roughnessMap:We,anisotropy:$e,anisotropyMap:F,clearcoat:B,clearcoatMap:q,clearcoatNormalMap:$,clearcoatRoughnessMap:ge,dispersion:T,iridescence:ne,iridescenceMap:Pe,iridescenceThicknessMap:U,sheen:de,sheenColorMap:Y,sheenRoughnessMap:ee,specularMap:ce,specularColorMap:xe,specularIntensityMap:Me,transmission:R,transmissionMap:k,thicknessMap:_e,gradientMap:we,opaque:b.transparent===!1&&b.blending===Ws&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:le,alphaHash:pe,combine:b.combine,mapUv:Te&&v(b.map.channel),aoMapUv:te&&v(b.aoMap.channel),lightMapUv:ae&&v(b.lightMap.channel),bumpMapUv:X&&v(b.bumpMap.channel),normalMapUv:Q&&v(b.normalMap.channel),displacementMapUv:be&&v(b.displacementMap.channel),emissiveMapUv:Se&&v(b.emissiveMap.channel),metalnessMapUv:Ie&&v(b.metalnessMap.channel),roughnessMapUv:We&&v(b.roughnessMap.channel),anisotropyMapUv:F&&v(b.anisotropyMap.channel),clearcoatMapUv:q&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:$&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:U&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ee&&v(b.sheenRoughnessMap.channel),specularMapUv:ce&&v(b.specularMap.channel),specularColorMapUv:xe&&v(b.specularColorMap.channel),specularIntensityMapUv:Me&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:_e&&v(b.thicknessMap.channel),alphaMapUv:Oe&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Q||$e),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Te||Oe),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:je,decodeVideoTexture:Te&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:Se&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ut,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ge&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&b.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=h.has(1),vt.vertexUv2s=h.has(2),vt.vertexUv3s=h.has(3),h.clear(),vt}function m(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)y.push(E),y.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(M(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){c.disableAll(),y.supportsVertexTextures&&c.enable(0),y.instancing&&c.enable(1),y.instancingColor&&c.enable(2),y.instancingMorph&&c.enable(3),y.matcap&&c.enable(4),y.envMap&&c.enable(5),y.normalMapObjectSpace&&c.enable(6),y.normalMapTangentSpace&&c.enable(7),y.clearcoat&&c.enable(8),y.iridescence&&c.enable(9),y.alphaTest&&c.enable(10),y.vertexColors&&c.enable(11),y.vertexAlphas&&c.enable(12),y.vertexUv1s&&c.enable(13),y.vertexUv2s&&c.enable(14),y.vertexUv3s&&c.enable(15),y.vertexTangents&&c.enable(16),y.anisotropy&&c.enable(17),y.alphaHash&&c.enable(18),y.batching&&c.enable(19),y.dispersion&&c.enable(20),y.batchingColor&&c.enable(21),y.gradientMap&&c.enable(22),b.push(c.mask),c.disableAll(),y.fog&&c.enable(0),y.useFog&&c.enable(1),y.flatShading&&c.enable(2),y.logarithmicDepthBuffer&&c.enable(3),y.reversedDepthBuffer&&c.enable(4),y.skinning&&c.enable(5),y.morphTargets&&c.enable(6),y.morphNormals&&c.enable(7),y.morphColors&&c.enable(8),y.premultipliedAlpha&&c.enable(9),y.shadowMapEnabled&&c.enable(10),y.doubleSided&&c.enable(11),y.flipSided&&c.enable(12),y.useDepthPacking&&c.enable(13),y.dithering&&c.enable(14),y.transmission&&c.enable(15),y.sheen&&c.enable(16),y.opaque&&c.enable(17),y.pointsUvs&&c.enable(18),y.decodeVideoTexture&&c.enable(19),y.decodeVideoTextureEmissive&&c.enable(20),y.alphaToCoverage&&c.enable(21),b.push(c.mask)}function _(b){let y=x[b.type],E;if(y){let O=Bi[y];E=rd.clone(O.uniforms)}else E=b.uniforms;return E}function A(b,y){let E;for(let O=0,z=f.length;O<z;O++){let H=f[O];if(H.cacheKey===y){E=H,++E.usedTimes;break}}return E===void 0&&(E=new O3(s,y,b,o),f.push(E)),E}function C(b){if(--b.usedTimes===0){let y=f.indexOf(b);f[y]=f[f.length-1],f.pop(),b.destroy()}}function I(b){l.remove(b)}function w(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:C,releaseShaderCache:I,programs:f,dispose:w}}function k3(){let s=new WeakMap;function t(a){return s.has(a)}function n(a){let c=s.get(a);return c===void 0&&(c={},s.set(a,c)),c}function i(a){s.delete(a)}function r(a,c,l){s.get(a)[c]=l}function o(){s=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:o}}function V3(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Dd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ld(){let s=[],t=0,n=[],i=[],r=[];function o(){t=0,n.length=0,i.length=0,r.length=0}function a(u,d,p,x,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function c(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.push(m):p.transparent===!0?r.push(m):n.push(m)}function l(u,d,p,x,v,g){let m=a(u,d,p,x,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?r.unshift(m):n.unshift(m)}function h(u,d){n.length>1&&n.sort(u||V3),i.length>1&&i.sort(d||Dd),r.length>1&&r.sort(d||Dd)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:c,unshift:l,finish:f,sort:h}}function H3(){let s=new WeakMap;function t(i,r){let o=s.get(i),a;return o===void 0?(a=new Ld,s.set(i,[a])):r>=o.length?(a=new Ld,o.push(a)):a=o[r],a}function n(){s=new WeakMap}return{get:t,dispose:n}}function W3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new W,color:new Fe};break;case"SpotLight":n={position:new W,direction:new W,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=n,n}}}function X3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=n,n}}}var q3=0;function Y3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Z3(s){let t=new W3,n=X3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new W);let r=new W,o=new it,a=new it;function c(h){let f=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,x=0,v=0,g=0,m=0,M=0,S=0,_=0,A=0,C=0,I=0;h.sort(Y3);for(let b=0,y=h.length;b<y;b++){let E=h[b],O=E.color,z=E.intensity,H=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=O.r*z,u+=O.g*z,d+=O.b*z;else if(E.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(E.sh.coefficients[j],z);I++}else if(E.isDirectionalLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let fe=E.shadow,re=n.get(E);re.shadowIntensity=fe.intensity,re.shadowBias=fe.bias,re.shadowNormalBias=fe.normalBias,re.shadowRadius=fe.radius,re.shadowMapSize=fe.mapSize,i.directionalShadow[p]=re,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=E.shadow.matrix,M++}i.directional[p]=j,p++}else if(E.isSpotLight){let j=t.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(O).multiplyScalar(z),j.distance=H,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,i.spot[v]=j;let fe=E.shadow;if(E.map&&(i.spotLightMap[A]=E.map,A++,fe.updateMatrices(E),E.castShadow&&C++),i.spotLightMatrix[v]=fe.matrix,E.castShadow){let re=n.get(E);re.shadowIntensity=fe.intensity,re.shadowBias=fe.bias,re.shadowNormalBias=fe.normalBias,re.shadowRadius=fe.radius,re.shadowMapSize=fe.mapSize,i.spotShadow[v]=re,i.spotShadowMap[v]=V,_++}v++}else if(E.isRectAreaLight){let j=t.get(E);j.color.copy(O).multiplyScalar(z),j.halfWidth.set(E.width*.5,0,0),j.halfHeight.set(0,E.height*.5,0),i.rectArea[g]=j,g++}else if(E.isPointLight){let j=t.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){let fe=E.shadow,re=n.get(E);re.shadowIntensity=fe.intensity,re.shadowBias=fe.bias,re.shadowNormalBias=fe.normalBias,re.shadowRadius=fe.radius,re.shadowMapSize=fe.mapSize,re.shadowCameraNear=fe.camera.near,re.shadowCameraFar=fe.camera.far,i.pointShadow[x]=re,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=E.shadow.matrix,S++}i.point[x]=j,x++}else if(E.isHemisphereLight){let j=t.get(E);j.skyColor.copy(E.color).multiplyScalar(z),j.groundColor.copy(E.groundColor).multiplyScalar(z),i.hemi[m]=j,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==p||w.pointLength!==x||w.spotLength!==v||w.rectAreaLength!==g||w.hemiLength!==m||w.numDirectionalShadows!==M||w.numPointShadows!==S||w.numSpotShadows!==_||w.numSpotMaps!==A||w.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,w.directionalLength=p,w.pointLength=x,w.spotLength=v,w.rectAreaLength=g,w.hemiLength=m,w.numDirectionalShadows=M,w.numPointShadows=S,w.numSpotShadows=_,w.numSpotMaps=A,w.numLightProbes=I,i.version=q3++)}function l(h,f){let u=0,d=0,p=0,x=0,v=0,g=f.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let S=h[m];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),u++}else if(S.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),a.identity(),o.copy(S.matrixWorld),o.premultiply(g),a.extractRotation(o),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:c,setupView:l,state:i}}function Ud(s){let t=new Z3(s),n=[],i=[];function r(f){h.camera=f,n.length=0,i.length=0}function o(f){n.push(f)}function a(f){i.push(f)}function c(){t.setup(n)}function l(f){t.setupView(n,f)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $3(s){let t=new WeakMap;function n(r,o=0){let a=t.get(r),c;return a===void 0?(c=new Ud(s),t.set(r,[c])):o>=a.length?(c=new Ud(s),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}var J3=`void main() {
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
}`;function j3(s,t,n){let i=new Ts,r=new Ce,o=new Ce,a=new At,c=new hc({depthPacking:Yf}),l=new uc,h={},f=n.maxTextureSize,u={[ji]:jt,[jt]:ji,[ut]:ut},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:J3,fragmentShader:K3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ot;x.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let m=this.type;this.render=function(C,I,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let b=s.getRenderTarget(),y=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),O=s.state;O.setBlending(is),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==Ni&&this.type===Ni,H=m===Ni&&this.type!==Ni;for(let V=0,j=C.length;V<j;V++){let fe=C[V],re=fe.shadow;if(re===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;r.copy(re.mapSize);let Ae=re.getFrameExtents();if(r.multiply(Ae),o.copy(re.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/Ae.x),r.x=o.x*Ae.x,re.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/Ae.y),r.y=o.y*Ae.y,re.mapSize.y=o.y)),re.map===null||z===!0||H===!0){let Z=this.type!==Ni?{minFilter:xn,magFilter:xn}:{};re.map!==null&&re.map.dispose(),re.map=new ni(r.x,r.y,Z),re.map.texture.name=fe.name+".shadowMap",re.camera.updateProjectionMatrix()}s.setRenderTarget(re.map),s.clear();let K=re.getViewportCount();for(let Z=0;Z<K;Z++){let J=re.getViewport(Z);a.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),O.viewport(a),re.updateMatrices(fe,Z),i=re.getFrustum(),_(I,w,re.camera,fe,this.type)}re.isPointLightShadow!==!0&&this.type===Ni&&M(re,w),re.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,y,E)};function M(C,I){let w=t.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(I,null,w,d,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(I,null,w,p,v,null)}function S(C,I,w,b){let y=null,E=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)y=E;else if(y=w.isPointLight===!0?l:c,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=y.uuid,z=I.uuid,H=h[O];H===void 0&&(H={},h[O]=H);let V=H[z];V===void 0&&(V=y.clone(),H[z]=V,I.addEventListener("dispose",A)),y=V}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Ni?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=s.properties.get(y);O.light=w}return y}function _(C,I,w,b,y){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Ni)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let z=t.update(C),H=C.material;if(Array.isArray(H)){let V=z.groups;for(let j=0,fe=V.length;j<fe;j++){let re=V[j],Ae=H[re.materialIndex];if(Ae&&Ae.visible){let K=S(C,Ae,b,y);C.onBeforeShadow(s,C,I,w,z,K,re),s.renderBufferDirect(w,null,z,K,C,re),C.onAfterShadow(s,C,I,w,z,K,re)}}}else if(H.visible){let V=S(C,H,b,y);C.onBeforeShadow(s,C,I,w,z,V,null),s.renderBufferDirect(w,null,z,V,C,null),C.onAfterShadow(s,C,I,w,z,V,null)}}let O=C.children;for(let z=0,H=O.length;z<H;z++)_(O[z],I,w,b,y)}function A(C){C.target.removeEventListener("dispose",A);for(let w in h){let b=h[w],y=C.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Q3={[bc]:wc,[Tc]:Cc,[Ec]:Rc,[Xs]:Ac,[wc]:bc,[Cc]:Tc,[Rc]:Ec,[Ac]:Xs};function eg(s,t){function n(){let k=!1,_e=new At,we=null,Oe=new At(0,0,0,0);return{setMask:function(le){we!==le&&!k&&(s.colorMask(le,le,le,le),we=le)},setLocked:function(le){k=le},setClear:function(le,pe,Ge,je,vt){vt===!0&&(le*=je,pe*=je,Ge*=je),_e.set(le,pe,Ge,je),Oe.equals(_e)===!1&&(s.clearColor(le,pe,Ge,je),Oe.copy(_e))},reset:function(){k=!1,we=null,Oe.set(-1,0,0,0)}}}function i(){let k=!1,_e=!1,we=null,Oe=null,le=null;return{setReversed:function(pe){if(_e!==pe){let Ge=t.get("EXT_clip_control");pe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),_e=pe;let je=le;le=null,this.setClear(je)}},getReversed:function(){return _e},setTest:function(pe){pe?G(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function(pe){we!==pe&&!k&&(s.depthMask(pe),we=pe)},setFunc:function(pe){if(_e&&(pe=Q3[pe]),Oe!==pe){switch(pe){case bc:s.depthFunc(s.NEVER);break;case wc:s.depthFunc(s.ALWAYS);break;case Tc:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case Ec:s.depthFunc(s.EQUAL);break;case Ac:s.depthFunc(s.GEQUAL);break;case Cc:s.depthFunc(s.GREATER);break;case Rc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=pe}},setLocked:function(pe){k=pe},setClear:function(pe){le!==pe&&(_e&&(pe=1-pe),s.clearDepth(pe),le=pe)},reset:function(){k=!1,we=null,Oe=null,le=null,_e=!1}}}function r(){let k=!1,_e=null,we=null,Oe=null,le=null,pe=null,Ge=null,je=null,vt=null;return{setTest:function(dt){k||(dt?G(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(dt){_e!==dt&&!k&&(s.stencilMask(dt),_e=dt)},setFunc:function(dt,Hi,Ci){(we!==dt||Oe!==Hi||le!==Ci)&&(s.stencilFunc(dt,Hi,Ci),we=dt,Oe=Hi,le=Ci)},setOp:function(dt,Hi,Ci){(pe!==dt||Ge!==Hi||je!==Ci)&&(s.stencilOp(dt,Hi,Ci),pe=dt,Ge=Hi,je=Ci)},setLocked:function(dt){k=dt},setClear:function(dt){vt!==dt&&(s.clearStencil(dt),vt=dt)},reset:function(){k=!1,_e=null,we=null,Oe=null,le=null,pe=null,Ge=null,je=null,vt=null}}}let o=new n,a=new i,c=new r,l=new WeakMap,h=new WeakMap,f={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,C=null,I=new Fe(0,0,0),w=0,b=!1,y=null,E=null,O=null,z=null,H=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,fe=0,re=s.getParameter(s.VERSION);re.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=fe>=1):re.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=fe>=2);let Ae=null,K={},Z=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),ue=new At().fromArray(Z),Re=new At().fromArray(J);function N(k,_e,we,Oe){let le=new Uint8Array(4),pe=s.createTexture();s.bindTexture(k,pe),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<we;Ge++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(_e,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,le):s.texImage2D(_e+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,le);return pe}let D={};D[s.TEXTURE_2D]=N(s.TEXTURE_2D,s.TEXTURE_2D,1),D[s.TEXTURE_CUBE_MAP]=N(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[s.TEXTURE_2D_ARRAY]=N(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),D[s.TEXTURE_3D]=N(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),G(s.DEPTH_TEST),a.setFunc(Xs),X(!1),Q(Ch),G(s.CULL_FACE),te(is);function G(k){f[k]!==!0&&(s.enable(k),f[k]=!0)}function ie(k){f[k]!==!1&&(s.disable(k),f[k]=!1)}function ye(k,_e){return u[k]!==_e?(s.bindFramebuffer(k,_e),u[k]=_e,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=_e),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=_e),!0):!1}function he(k,_e){let we=p,Oe=!1;if(k){we=d.get(_e),we===void 0&&(we=[],d.set(_e,we));let le=k.textures;if(we.length!==le.length||we[0]!==s.COLOR_ATTACHMENT0){for(let pe=0,Ge=le.length;pe<Ge;pe++)we[pe]=s.COLOR_ATTACHMENT0+pe;we.length=le.length,Oe=!0}}else we[0]!==s.BACK&&(we[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(we)}function Te(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let De={[Ss]:s.FUNC_ADD,[_f]:s.FUNC_SUBTRACT,[Mf]:s.FUNC_REVERSE_SUBTRACT};De[Sf]=s.MIN,De[bf]=s.MAX;let L={[wf]:s.ZERO,[Tf]:s.ONE,[Ef]:s.SRC_COLOR,[Ha]:s.SRC_ALPHA,[Df]:s.SRC_ALPHA_SATURATE,[Pf]:s.DST_COLOR,[Cf]:s.DST_ALPHA,[Af]:s.ONE_MINUS_SRC_COLOR,[Wa]:s.ONE_MINUS_SRC_ALPHA,[If]:s.ONE_MINUS_DST_COLOR,[Rf]:s.ONE_MINUS_DST_ALPHA,[Lf]:s.CONSTANT_COLOR,[Uf]:s.ONE_MINUS_CONSTANT_COLOR,[Nf]:s.CONSTANT_ALPHA,[Bf]:s.ONE_MINUS_CONSTANT_ALPHA};function te(k,_e,we,Oe,le,pe,Ge,je,vt,dt){if(k===is){v===!0&&(ie(s.BLEND),v=!1);return}if(v===!1&&(G(s.BLEND),v=!0),k!==yf){if(k!==g||dt!==b){if((m!==Ss||_!==Ss)&&(s.blendEquation(s.FUNC_ADD),m=Ss,_=Ss),dt)switch(k){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.ONE,s.ONE);break;case Ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ih:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,S=null,A=null,C=null,I.set(0,0,0),w=0,g=k,b=dt}return}le=le||_e,pe=pe||we,Ge=Ge||Oe,(_e!==m||le!==_)&&(s.blendEquationSeparate(De[_e],De[le]),m=_e,_=le),(we!==M||Oe!==S||pe!==A||Ge!==C)&&(s.blendFuncSeparate(L[we],L[Oe],L[pe],L[Ge]),M=we,S=Oe,A=pe,C=Ge),(je.equals(I)===!1||vt!==w)&&(s.blendColor(je.r,je.g,je.b,vt),I.copy(je),w=vt),g=k,b=!1}function ae(k,_e){k.side===ut?ie(s.CULL_FACE):G(s.CULL_FACE);let we=k.side===jt;_e&&(we=!we),X(we),k.blending===Ws&&k.transparent===!1?te(is):te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),o.setMask(k.colorWrite);let Oe=k.stencilWrite;c.setTest(Oe),Oe&&(c.setMask(k.stencilWriteMask),c.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),c.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function X(k){y!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),y=k)}function Q(k){k!==xf?(G(s.CULL_FACE),k!==E&&(k===Ch?s.cullFace(s.BACK):k===vf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),E=k}function be(k){k!==O&&(j&&s.lineWidth(k),O=k)}function Se(k,_e,we){k?(G(s.POLYGON_OFFSET_FILL),(z!==_e||H!==we)&&(s.polygonOffset(_e,we),z=_e,H=we)):ie(s.POLYGON_OFFSET_FILL)}function Ie(k){k?G(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function We(k){k===void 0&&(k=s.TEXTURE0+V-1),Ae!==k&&(s.activeTexture(k),Ae=k)}function $e(k,_e,we){we===void 0&&(Ae===null?we=s.TEXTURE0+V-1:we=Ae);let Oe=K[we];Oe===void 0&&(Oe={type:void 0,texture:void 0},K[we]=Oe),(Oe.type!==k||Oe.texture!==_e)&&(Ae!==we&&(s.activeTexture(we),Ae=we),s.bindTexture(k,_e||D[k]),Oe.type=k,Oe.texture=_e)}function B(){let k=K[Ae];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{s.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{s.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function R(){try{s.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{s.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{s.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{s.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{s.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function U(){try{s.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(k){ue.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function ee(k){Re.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Re.copy(k))}function ce(k,_e){let we=h.get(_e);we===void 0&&(we=new WeakMap,h.set(_e,we));let Oe=we.get(k);Oe===void 0&&(Oe=s.getUniformBlockIndex(_e,k.name),we.set(k,Oe))}function xe(k,_e){let Oe=h.get(_e).get(k);l.get(_e)!==Oe&&(s.uniformBlockBinding(_e,Oe,k.__bindingPointIndex),l.set(_e,Oe))}function Me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},Ae=null,K={},u={},d=new WeakMap,p=[],x=null,v=!1,g=null,m=null,M=null,S=null,_=null,A=null,C=null,I=new Fe(0,0,0),w=0,b=!1,y=null,E=null,O=null,z=null,H=null,ue.set(0,0,s.canvas.width,s.canvas.height),Re.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:G,disable:ie,bindFramebuffer:ye,drawBuffers:he,useProgram:Te,setBlending:te,setMaterial:ae,setFlipSided:X,setCullFace:Q,setLineWidth:be,setPolygonOffset:Se,setScissorTest:Ie,activeTexture:We,bindTexture:$e,unbindTexture:B,compressedTexImage2D:T,compressedTexImage3D:ne,texImage2D:Pe,texImage3D:U,updateUBOMapping:ce,uniformBlockBinding:xe,texStorage2D:$,texStorage3D:ge,texSubImage2D:de,texSubImage3D:R,compressedTexSubImage2D:F,compressedTexSubImage3D:q,scissor:Y,viewport:ee,reset:Me}}function tg(s,t,n,i,r,o,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ce,f=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,T){return p?new OffscreenCanvas(B,T):Ir("canvas")}function v(B,T,ne){let de=1,R=$e(B);if((R.width>ne||R.height>ne)&&(de=ne/Math.max(R.width,R.height)),de<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let F=Math.floor(de*R.width),q=Math.floor(de*R.height);u===void 0&&(u=x(F,q));let $=T?x(F,q):u;return $.width=F,$.height=q,$.getContext("2d").drawImage(B,0,0,F,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+F+"x"+q+")."),$}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),B;return B}function g(B){return B.generateMipmaps}function m(B){s.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?s.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(B,T,ne,de,R=!1){if(B!==null){if(s[B]!==void 0)return s[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let F=T;if(T===s.RED&&(ne===s.FLOAT&&(F=s.R32F),ne===s.HALF_FLOAT&&(F=s.R16F),ne===s.UNSIGNED_BYTE&&(F=s.R8)),T===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(F=s.R8UI),ne===s.UNSIGNED_SHORT&&(F=s.R16UI),ne===s.UNSIGNED_INT&&(F=s.R32UI),ne===s.BYTE&&(F=s.R8I),ne===s.SHORT&&(F=s.R16I),ne===s.INT&&(F=s.R32I)),T===s.RG&&(ne===s.FLOAT&&(F=s.RG32F),ne===s.HALF_FLOAT&&(F=s.RG16F),ne===s.UNSIGNED_BYTE&&(F=s.RG8)),T===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(F=s.RG8UI),ne===s.UNSIGNED_SHORT&&(F=s.RG16UI),ne===s.UNSIGNED_INT&&(F=s.RG32UI),ne===s.BYTE&&(F=s.RG8I),ne===s.SHORT&&(F=s.RG16I),ne===s.INT&&(F=s.RG32I)),T===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(F=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(F=s.RGB16UI),ne===s.UNSIGNED_INT&&(F=s.RGB32UI),ne===s.BYTE&&(F=s.RGB8I),ne===s.SHORT&&(F=s.RGB16I),ne===s.INT&&(F=s.RGB32I)),T===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(F=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(F=s.RGBA16UI),ne===s.UNSIGNED_INT&&(F=s.RGBA32UI),ne===s.BYTE&&(F=s.RGBA8I),ne===s.SHORT&&(F=s.RGBA16I),ne===s.INT&&(F=s.RGBA32I)),T===s.RGB&&(ne===s.UNSIGNED_INT_5_9_9_9_REV&&(F=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(F=s.R11F_G11F_B10F)),T===s.RGBA){let q=R?vo:mt.getTransfer(de);ne===s.FLOAT&&(F=s.RGBA32F),ne===s.HALF_FLOAT&&(F=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(F=q===Mt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(F=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(F=s.RGB5_A1)}return(F===s.R16F||F===s.R32F||F===s.RG16F||F===s.RG32F||F===s.RGBA16F||F===s.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function _(B,T){let ne;return B?T===null||T===Is||T===Hr?ne=s.DEPTH24_STENCIL8:T===wi?ne=s.DEPTH32F_STENCIL8:T===kr&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Is||T===Hr?ne=s.DEPTH_COMPONENT24:T===wi?ne=s.DEPTH_COMPONENT32F:T===kr&&(ne=s.DEPTH_COMPONENT16),ne}function A(B,T){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==xn&&B.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?T.mipmaps.length:1}function C(B){let T=B.target;T.removeEventListener("dispose",C),w(T),T.isVideoTexture&&f.delete(T)}function I(B){let T=B.target;T.removeEventListener("dispose",I),y(T)}function w(B){let T=i.get(B);if(T.__webglInit===void 0)return;let ne=B.source,de=d.get(ne);if(de){let R=de[T.__cacheKey];R.usedTimes--,R.usedTimes===0&&b(B),Object.keys(de).length===0&&d.delete(ne)}i.remove(B)}function b(B){let T=i.get(B);s.deleteTexture(T.__webglTexture);let ne=B.source,de=d.get(ne);delete de[T.__cacheKey],a.memory.textures--}function y(B){let T=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let R=0;R<T.__webglFramebuffer[de].length;R++)s.deleteFramebuffer(T.__webglFramebuffer[de][R]);else s.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)s.deleteFramebuffer(T.__webglFramebuffer[de]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ne=B.textures;for(let de=0,R=ne.length;de<R;de++){let F=i.get(ne[de]);F.__webglTexture&&(s.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(ne[de])}i.remove(B)}let E=0;function O(){E=0}function z(){let B=E;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),E+=1,B}function H(B){let T=[];return T.push(B.wrapS),T.push(B.wrapT),T.push(B.wrapR||0),T.push(B.magFilter),T.push(B.minFilter),T.push(B.anisotropy),T.push(B.internalFormat),T.push(B.format),T.push(B.type),T.push(B.generateMipmaps),T.push(B.premultiplyAlpha),T.push(B.flipY),T.push(B.unpackAlignment),T.push(B.colorSpace),T.join()}function V(B,T){let ne=i.get(B);if(B.isVideoTexture&&Ie(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ne.__version!==B.version){let de=B.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(ne,B,T);return}}else B.isExternalTexture&&(ne.__webglTexture=B.sourceTexture?B.sourceTexture:null);n.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+T)}function j(B,T){let ne=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){D(ne,B,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+T)}function fe(B,T){let ne=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ne.__version!==B.version){D(ne,B,T);return}n.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+T)}function re(B,T){let ne=i.get(B);if(B.version>0&&ne.__version!==B.version){G(ne,B,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+T)}let Ae={[bs]:s.REPEAT,[Ms]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},K={[xn]:s.NEAREST,[Xf]:s.NEAREST_MIPMAP_NEAREST,[qo]:s.NEAREST_MIPMAP_LINEAR,[_i]:s.LINEAR,[Lc]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},Z={[$f]:s.NEVER,[td]:s.ALWAYS,[Jf]:s.LESS,[Vh]:s.LEQUAL,[Kf]:s.EQUAL,[ed]:s.GEQUAL,[jf]:s.GREATER,[Qf]:s.NOTEQUAL};function J(B,T){if(T.type===wi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===Lc||T.magFilter===qo||T.magFilter===Ps||T.minFilter===_i||T.minFilter===Lc||T.minFilter===qo||T.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(B,s.TEXTURE_WRAP_S,Ae[T.wrapS]),s.texParameteri(B,s.TEXTURE_WRAP_T,Ae[T.wrapT]),(B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY)&&s.texParameteri(B,s.TEXTURE_WRAP_R,Ae[T.wrapR]),s.texParameteri(B,s.TEXTURE_MAG_FILTER,K[T.magFilter]),s.texParameteri(B,s.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(s.texParameteri(B,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(B,s.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==qo&&T.minFilter!==Ps||T.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ne=t.get("EXT_texture_filter_anisotropic");s.texParameterf(B,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ue(B,T){let ne=!1;B.__webglInit===void 0&&(B.__webglInit=!0,T.addEventListener("dispose",C));let de=T.source,R=d.get(de);R===void 0&&(R={},d.set(de,R));let F=H(T);if(F!==B.__cacheKey){R[F]===void 0&&(R[F]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),R[F].usedTimes++;let q=R[B.__cacheKey];q!==void 0&&(R[B.__cacheKey].usedTimes--,q.usedTimes===0&&b(T)),B.__cacheKey=F,B.__webglTexture=R[F].texture}return ne}function Re(B,T,ne){return Math.floor(Math.floor(B/ne)/T)}function N(B,T,ne,de){let F=B.updateRanges;if(F.length===0)n.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,ne,de,T.data);else{F.sort((U,Y)=>U.start-Y.start);let q=0;for(let U=1;U<F.length;U++){let Y=F[q],ee=F[U],ce=Y.start+Y.count,xe=Re(ee.start,T.width,4),Me=Re(Y.start,T.width,4);ee.start<=ce+1&&xe===Me&&Re(ee.start+ee.count-1,T.width,4)===xe?Y.count=Math.max(Y.count,ee.start+ee.count-Y.start):(++q,F[q]=ee)}F.length=q+1;let $=s.getParameter(s.UNPACK_ROW_LENGTH),ge=s.getParameter(s.UNPACK_SKIP_PIXELS),Pe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let U=0,Y=F.length;U<Y;U++){let ee=F[U],ce=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),Me=ce%T.width,k=Math.floor(ce/T.width),_e=xe,we=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,k),n.texSubImage2D(s.TEXTURE_2D,0,Me,k,_e,we,ne,de,T.data)}B.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,$),s.pixelStorei(s.UNPACK_SKIP_PIXELS,ge),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function D(B,T,ne){let de=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=s.TEXTURE_3D);let R=ue(B,T),F=T.source;n.bindTexture(de,B.__webglTexture,s.TEXTURE0+ne);let q=i.get(F);if(F.version!==q.__version||R===!0){n.activeTexture(s.TEXTURE0+ne);let $=mt.getPrimaries(mt.workingColorSpace),ge=T.colorSpace===oi?null:mt.getPrimaries(T.colorSpace),Pe=T.colorSpace===oi||$===ge?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let U=v(T.image,!1,r.maxTextureSize);U=We(T,U);let Y=o.convert(T.format,T.colorSpace),ee=o.convert(T.type),ce=S(T.internalFormat,Y,ee,T.colorSpace,T.isVideoTexture);J(de,T);let xe,Me=T.mipmaps,k=T.isVideoTexture!==!0,_e=q.__version===void 0||R===!0,we=F.dataReady,Oe=A(T,U);if(T.isDepthTexture)ce=_(T.format===Wr,T.type),_e&&(k?n.texStorage2D(s.TEXTURE_2D,1,ce,U.width,U.height):n.texImage2D(s.TEXTURE_2D,0,ce,U.width,U.height,0,Y,ee,null));else if(T.isDataTexture)if(Me.length>0){k&&_e&&n.texStorage2D(s.TEXTURE_2D,Oe,ce,Me[0].width,Me[0].height);for(let le=0,pe=Me.length;le<pe;le++)xe=Me[le],k?we&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,xe.width,xe.height,Y,ee,xe.data):n.texImage2D(s.TEXTURE_2D,le,ce,xe.width,xe.height,0,Y,ee,xe.data);T.generateMipmaps=!1}else k?(_e&&n.texStorage2D(s.TEXTURE_2D,Oe,ce,U.width,U.height),we&&N(T,U,Y,ee)):n.texImage2D(s.TEXTURE_2D,0,ce,U.width,U.height,0,Y,ee,U.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&_e&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,ce,Me[0].width,Me[0].height,U.depth);for(let le=0,pe=Me.length;le<pe;le++)if(xe=Me[le],T.format!==ri)if(Y!==null)if(k){if(we)if(T.layerUpdates.size>0){let Ge=Jh(xe.width,xe.height,T.format,T.type);for(let je of T.layerUpdates){let vt=xe.data.subarray(je*Ge/xe.data.BYTES_PER_ELEMENT,(je+1)*Ge/xe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,je,xe.width,xe.height,1,Y,vt)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,U.depth,Y,xe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,ce,xe.width,xe.height,U.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?we&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,xe.width,xe.height,U.depth,Y,ee,xe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,le,ce,xe.width,xe.height,U.depth,0,Y,ee,xe.data)}else{k&&_e&&n.texStorage2D(s.TEXTURE_2D,Oe,ce,Me[0].width,Me[0].height);for(let le=0,pe=Me.length;le<pe;le++)xe=Me[le],T.format!==ri?Y!==null?k?we&&n.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,xe.width,xe.height,Y,xe.data):n.compressedTexImage2D(s.TEXTURE_2D,le,ce,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?we&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,xe.width,xe.height,Y,ee,xe.data):n.texImage2D(s.TEXTURE_2D,le,ce,xe.width,xe.height,0,Y,ee,xe.data)}else if(T.isDataArrayTexture)if(k){if(_e&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,ce,U.width,U.height,U.depth),we)if(T.layerUpdates.size>0){let le=Jh(U.width,U.height,T.format,T.type);for(let pe of T.layerUpdates){let Ge=U.data.subarray(pe*le/U.data.BYTES_PER_ELEMENT,(pe+1)*le/U.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,U.width,U.height,1,Y,ee,Ge)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,Y,ee,U.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,ce,U.width,U.height,U.depth,0,Y,ee,U.data);else if(T.isData3DTexture)k?(_e&&n.texStorage3D(s.TEXTURE_3D,Oe,ce,U.width,U.height,U.depth),we&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,Y,ee,U.data)):n.texImage3D(s.TEXTURE_3D,0,ce,U.width,U.height,U.depth,0,Y,ee,U.data);else if(T.isFramebufferTexture){if(_e)if(k)n.texStorage2D(s.TEXTURE_2D,Oe,ce,U.width,U.height);else{let le=U.width,pe=U.height;for(let Ge=0;Ge<Oe;Ge++)n.texImage2D(s.TEXTURE_2D,Ge,ce,le,pe,0,Y,ee,null),le>>=1,pe>>=1}}else if(Me.length>0){if(k&&_e){let le=$e(Me[0]);n.texStorage2D(s.TEXTURE_2D,Oe,ce,le.width,le.height)}for(let le=0,pe=Me.length;le<pe;le++)xe=Me[le],k?we&&n.texSubImage2D(s.TEXTURE_2D,le,0,0,Y,ee,xe):n.texImage2D(s.TEXTURE_2D,le,ce,Y,ee,xe);T.generateMipmaps=!1}else if(k){if(_e){let le=$e(U);n.texStorage2D(s.TEXTURE_2D,Oe,ce,le.width,le.height)}we&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Y,ee,U)}else n.texImage2D(s.TEXTURE_2D,0,ce,Y,ee,U);g(T)&&m(de),q.__version=F.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function G(B,T,ne){if(T.image.length!==6)return;let de=ue(B,T),R=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+ne);let F=i.get(R);if(R.version!==F.__version||de===!0){n.activeTexture(s.TEXTURE0+ne);let q=mt.getPrimaries(mt.workingColorSpace),$=T.colorSpace===oi?null:mt.getPrimaries(T.colorSpace),ge=T.colorSpace===oi||q===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,Y=[];for(let pe=0;pe<6;pe++)!Pe&&!U?Y[pe]=v(T.image[pe],!0,r.maxCubemapSize):Y[pe]=U?T.image[pe].image:T.image[pe],Y[pe]=We(T,Y[pe]);let ee=Y[0],ce=o.convert(T.format,T.colorSpace),xe=o.convert(T.type),Me=S(T.internalFormat,ce,xe,T.colorSpace),k=T.isVideoTexture!==!0,_e=F.__version===void 0||de===!0,we=R.dataReady,Oe=A(T,ee);J(s.TEXTURE_CUBE_MAP,T);let le;if(Pe){k&&_e&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Me,ee.width,ee.height);for(let pe=0;pe<6;pe++){le=Y[pe].mipmaps;for(let Ge=0;Ge<le.length;Ge++){let je=le[Ge];T.format!==ri?ce!==null?k?we&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,je.width,je.height,ce,je.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,Me,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,0,0,je.width,je.height,ce,xe,je.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge,Me,je.width,je.height,0,ce,xe,je.data)}}}else{if(le=T.mipmaps,k&&_e){le.length>0&&Oe++;let pe=$e(Y[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,Me,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(U){k?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Y[pe].width,Y[pe].height,ce,xe,Y[pe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Me,Y[pe].width,Y[pe].height,0,ce,xe,Y[pe].data);for(let Ge=0;Ge<le.length;Ge++){let vt=le[Ge].image[pe].image;k?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,vt.width,vt.height,ce,xe,vt.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,Me,vt.width,vt.height,0,ce,xe,vt.data)}}else{k?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ce,xe,Y[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Me,ce,xe,Y[pe]);for(let Ge=0;Ge<le.length;Ge++){let je=le[Ge];k?we&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,0,0,ce,xe,je.image[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ge+1,Me,ce,xe,je.image[pe])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),F.__version=R.version,T.onUpdate&&T.onUpdate(T)}B.__version=T.version}function ie(B,T,ne,de,R,F){let q=o.convert(ne.format,ne.colorSpace),$=o.convert(ne.type),ge=S(ne.internalFormat,q,$,ne.colorSpace),Pe=i.get(T),U=i.get(ne);if(U.__renderTarget=T,!Pe.__hasExternalTextures){let Y=Math.max(1,T.width>>F),ee=Math.max(1,T.height>>F);R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?n.texImage3D(R,F,ge,Y,ee,T.depth,0,q,$,null):n.texImage2D(R,F,ge,Y,ee,0,q,$,null)}n.bindFramebuffer(s.FRAMEBUFFER,B),Se(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,R,U.__webglTexture,0,be(T)):(R===s.TEXTURE_2D||R>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,R,U.__webglTexture,F),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(B,T,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,B),T.depthBuffer){let de=T.depthTexture,R=de&&de.isDepthTexture?de.type:null,F=_(T.stencilBuffer,R),q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=be(T);Se(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$,F,T.width,T.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,$,F,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,F,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,B)}else{let de=T.textures;for(let R=0;R<de.length;R++){let F=de[R],q=o.convert(F.format,F.colorSpace),$=o.convert(F.type),ge=S(F.internalFormat,q,$,F.colorSpace),Pe=be(T);ne&&Se(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ge,T.width,T.height):Se(T)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,ge,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ge,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(B,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,B),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=i.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let R=de.__webglTexture,F=be(T);if(T.depthTexture.format===Pr)Se(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,R,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,R,0);else if(T.depthTexture.format===Wr)Se(T)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,R,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,R,0);else throw new Error("Unknown depthTexture format")}function Te(B){let T=i.get(B),ne=B.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==B.depthTexture){let de=B.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let R=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",R)};de.addEventListener("dispose",R),T.__depthDisposeCallback=R}T.__boundDepthTexture=de}if(B.depthTexture&&!T.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let de=B.texture.mipmaps;de&&de.length>0?he(T.__webglFramebuffer[0],B):he(T.__webglFramebuffer,B)}else if(ne){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=s.createRenderbuffer(),ye(T.__webglDepthbuffer[de],B,!1);else{let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,R,s.RENDERBUFFER,F)}}else{let de=B.texture.mipmaps;if(de&&de.length>0?n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ye(T.__webglDepthbuffer,B,!1);else{let R=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,F=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,F),s.framebufferRenderbuffer(s.FRAMEBUFFER,R,s.RENDERBUFFER,F)}}n.bindFramebuffer(s.FRAMEBUFFER,null)}function De(B,T,ne){let de=i.get(B);T!==void 0&&ie(de.__webglFramebuffer,B,B.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&Te(B)}function L(B){let T=B.texture,ne=i.get(B),de=i.get(T);B.addEventListener("dispose",I);let R=B.textures,F=B.isWebGLCubeRenderTarget===!0,q=R.length>1;if(q||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=T.version,a.memory.textures++),F){ne.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps&&T.mipmaps.length>0){ne.__webglFramebuffer[$]=[];for(let ge=0;ge<T.mipmaps.length;ge++)ne.__webglFramebuffer[$][ge]=s.createFramebuffer()}else ne.__webglFramebuffer[$]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ne.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)ne.__webglFramebuffer[$]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(q)for(let $=0,ge=R.length;$<ge;$++){let Pe=i.get(R[$]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(B.samples>0&&Se(B)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let $=0;$<R.length;$++){let ge=R[$];ne.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[$]);let Pe=o.convert(ge.format,ge.colorSpace),U=o.convert(ge.type),Y=S(ge.internalFormat,Pe,U,ge.colorSpace,B.isXRRenderTarget===!0),ee=be(B);s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Y,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,ne.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),B.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(ne.__webglDepthRenderbuffer,B,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(F){n.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),J(s.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)ie(ne.__webglFramebuffer[$][ge],B,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,ge);else ie(ne.__webglFramebuffer[$],B,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);g(T)&&m(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(q){for(let $=0,ge=R.length;$<ge;$++){let Pe=R[$],U=i.get(Pe),Y=s.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Y=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Y,U.__webglTexture),J(Y,Pe),ie(ne.__webglFramebuffer,B,Pe,s.COLOR_ATTACHMENT0+$,Y,0),g(Pe)&&m(Y)}n.unbindTexture()}else{let $=s.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&($=B.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture($,de.__webglTexture),J($,T),T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)ie(ne.__webglFramebuffer[ge],B,T,s.COLOR_ATTACHMENT0,$,ge);else ie(ne.__webglFramebuffer,B,T,s.COLOR_ATTACHMENT0,$,0);g(T)&&m($),n.unbindTexture()}B.depthBuffer&&Te(B)}function te(B){let T=B.textures;for(let ne=0,de=T.length;ne<de;ne++){let R=T[ne];if(g(R)){let F=M(B),q=i.get(R).__webglTexture;n.bindTexture(F,q),m(F),n.unbindTexture()}}}let ae=[],X=[];function Q(B){if(B.samples>0){if(Se(B)===!1){let T=B.textures,ne=B.width,de=B.height,R=s.COLOR_BUFFER_BIT,F=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=i.get(B),$=T.length>1;if($)for(let Pe=0;Pe<T.length;Pe++)n.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer);let ge=B.texture.mipmaps;ge&&ge.length>0?n.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):n.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(R|=s.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(R|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,q.__webglColorRenderbuffer[Pe]);let U=i.get(T[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,ne,de,0,0,ne,de,R,s.NEAREST),l===!0&&(ae.length=0,X.length=0,ae.push(s.COLOR_ATTACHMENT0+Pe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ae.push(F),X.push(F),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let Pe=0;Pe<T.length;Pe++){n.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,q.__webglColorRenderbuffer[Pe]);let U=i.get(T[Pe]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,U,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let T=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function be(B){return Math.min(r.maxSamples,B.samples)}function Se(B){let T=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(B){let T=a.render.frame;f.get(B)!==T&&(f.set(B,T),B.update())}function We(B,T){let ne=B.colorSpace,de=B.format,R=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ne!==qs&&ne!==oi&&(mt.getTransfer(ne)===Mt?(de!==ri||R!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),T}function $e(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(h.width=B.naturalWidth||B.width,h.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(h.width=B.displayWidth,h.height=B.displayHeight):(h.width=B.width,h.height=B.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=fe,this.setTextureCube=re,this.rebindTextures=De,this.setupRenderTarget=L,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Se}function ng(s,t){function n(i,r=oi){let o,a=mt.getTransfer(r);if(i===bi)return s.UNSIGNED_BYTE;if(i===Nc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return s.BYTE;if(i===Nh)return s.SHORT;if(i===kr)return s.UNSIGNED_SHORT;if(i===Uc)return s.INT;if(i===Is)return s.UNSIGNED_INT;if(i===wi)return s.FLOAT;if(i===Vr)return s.HALF_FLOAT;if(i===Oh)return s.ALPHA;if(i===zh)return s.RGB;if(i===ri)return s.RGBA;if(i===Pr)return s.DEPTH_COMPONENT;if(i===Wr)return s.DEPTH_STENCIL;if(i===Fc)return s.RED;if(i===Oc)return s.RED_INTEGER;if(i===Gh)return s.RG;if(i===zc)return s.RG_INTEGER;if(i===Gc)return s.RGBA_INTEGER;if(i===Yo||i===Zo||i===$o||i===Jo)if(a===Mt)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Yo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Yo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Vc||i===Hc||i===Wc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===kc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xc||i===qc||i===Yc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Xc||i===qc)return a===Mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Yc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===cl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Zc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qc)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return a===Mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===hl||i===ul)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ll)return a===Mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===fl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:n}}var ig=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new zt({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Le(new gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends Qi{constructor(t,n){super();let i=this,r=null,o=1,a=null,c="local-floor",l=1,h=null,f=null,u=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",g=new hu,m={},M=n.getContextAttributes(),S=null,_=null,A=[],C=[],I=new Ce,w=null,b=new gn;b.viewport=new At;let y=new gn;y.viewport=new At;let E=[b,y],O=new Mc,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let G=A[D];return G===void 0&&(G=new Nr,A[D]=G),G.getTargetRaySpace()},this.getControllerGrip=function(D){let G=A[D];return G===void 0&&(G=new Nr,A[D]=G),G.getGripSpace()},this.getHand=function(D){let G=A[D];return G===void 0&&(G=new Nr,A[D]=G),G.getHandSpace()};function V(D){let G=C.indexOf(D.inputSource);if(G===-1)return;let ie=A[G];ie!==void 0&&(ie.update(D.inputSource,D.frame,h||a),ie.dispatchEvent({type:D.type,data:D.inputSource}))}function j(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",fe);for(let D=0;D<A.length;D++){let G=C[D];G!==null&&(C[D]=null,A[D].disconnect(G))}z=null,H=null,g.reset();for(let D in m)delete m[D];t.setRenderTarget(S),p=null,d=null,u=null,r=null,_=null,N.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){c=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(D){h=D},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(S=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",j),r.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(I),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ye=null,he=null;M.depth&&(he=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=M.stencil?Wr:Pr,ye=M.stencil?Hr:Is);let Te={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:o};u=this.getBinding(),d=u.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ni(d.textureWidth,d.textureHeight,{format:ri,type:bi,depthTexture:new Po(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ni(p.framebufferWidth,p.framebufferHeight,{format:ri,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(c),N.setContext(r),N.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function fe(D){for(let G=0;G<D.removed.length;G++){let ie=D.removed[G],ye=C.indexOf(ie);ye>=0&&(C[ye]=null,A[ye].disconnect(ie))}for(let G=0;G<D.added.length;G++){let ie=D.added[G],ye=C.indexOf(ie);if(ye===-1){for(let Te=0;Te<A.length;Te++)if(Te>=C.length){C.push(ie),ye=Te;break}else if(C[Te]===null){C[Te]=ie,ye=Te;break}if(ye===-1)break}let he=A[ye];he&&he.connect(ie)}}let re=new W,Ae=new W;function K(D,G,ie){re.setFromMatrixPosition(G.matrixWorld),Ae.setFromMatrixPosition(ie.matrixWorld);let ye=re.distanceTo(Ae),he=G.projectionMatrix.elements,Te=ie.projectionMatrix.elements,De=he[14]/(he[10]-1),L=he[14]/(he[10]+1),te=(he[9]+1)/he[5],ae=(he[9]-1)/he[5],X=(he[8]-1)/he[0],Q=(Te[8]+1)/Te[0],be=De*X,Se=De*Q,Ie=ye/(-X+Q),We=Ie*-X;if(G.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(We),D.translateZ(Ie),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),he[10]===-1)D.projectionMatrix.copy(G.projectionMatrix),D.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let $e=De+Ie,B=L+Ie,T=be-We,ne=Se+(ye-We),de=te*L/B*$e,R=ae*L/B*$e;D.projectionMatrix.makePerspective(T,ne,de,R,$e,B),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function Z(D,G){G===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(G.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;let G=D.near,ie=D.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),O.near=y.near=b.near=G,O.far=y.far=b.far=ie,(z!==O.near||H!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,H=O.far),O.layers.mask=D.layers.mask|6,b.layers.mask=O.layers.mask&3,y.layers.mask=O.layers.mask&5;let ye=D.parent,he=O.cameras;Z(O,ye);for(let Te=0;Te<he.length;Te++)Z(he[Te],ye);he.length===2?K(O,b,y):O.projectionMatrix.copy(b.projectionMatrix),J(D,O,ye)};function J(D,G,ie){ie===null?D.matrix.copy(G.matrixWorld):(D.matrix.copy(ie.matrixWorld),D.matrix.invert(),D.matrix.multiply(G.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(G.projectionMatrix),D.projectionMatrixInverse.copy(G.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Za*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(D){return m[D]};let ue=null;function Re(D,G){if(f=G.getViewerPose(h||a),x=G,f!==null){let ie=f.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ye=!1;ie.length!==O.cameras.length&&(O.cameras.length=0,ye=!0);for(let L=0;L<ie.length;L++){let te=ie[L],ae=null;if(p!==null)ae=p.getViewport(te);else{let Q=u.getViewSubImage(d,te);ae=Q.viewport,L===0&&(t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_))}let X=E[L];X===void 0&&(X=new gn,X.layers.enable(L),X.viewport=new At,E[L]=X),X.matrix.fromArray(te.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(te.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ae.x,ae.y,ae.width,ae.height),L===0&&(O.matrix.copy(X.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ye===!0&&O.cameras.push(X)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let L=u.getDepthInformation(ie[0]);L&&L.isValid&&L.texture&&g.init(L,r.renderState)}if(he&&he.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<ie.length;L++){let te=ie[L].camera;if(te){let ae=m[te];ae||(ae=new Io,m[te]=ae);let X=u.getCameraImage(te);ae.sourceTexture=X}}}}for(let ie=0;ie<A.length;ie++){let ye=C[ie],he=A[ie];ye!==null&&he!==void 0&&he.update(ye,G,h||a)}ue&&ue(D,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),x=null}let N=new Nd;N.setAnimationLoop(Re),this.setAnimationLoop=function(D){ue=D},this.dispose=function(){}}},er=new wn,rg=new it;function og(s,t){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,qh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,S,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),f(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(o(g,m),x(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?l(g,m,M,S):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(er)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ag(s,t,n,i){let r={},o={},a=[],c=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let _=S.program;i.uniformBlockBinding(M,_)}function h(M,S){let _=r[M.id];_===void 0&&(x(M),_=f(M),r[M.id]=_,M.addEventListener("dispose",g));let A=S.program;i.updateUBOMapping(M,A);let C=t.render.frame;o[M.id]!==C&&(d(M),o[M.id]=C)}function f(M){let S=u();M.__bindingPointIndex=S;let _=s.createBuffer(),A=M.__size,C=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<c;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=r[M.id],_=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let C=0,I=_.length;C<I;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,y=w.length;b<y;b++){let E=w[b];if(p(E,C,b,A)===!0){let O=E.__offset,z=Array.isArray(E.value)?E.value:[E.value],H=0;for(let V=0;V<z.length;V++){let j=z[V],fe=v(j);typeof j=="number"||typeof j=="boolean"?(E.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,O+H,E.__data)):j.isMatrix3?(E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0):(j.toArray(E.__data,H),H+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,S,_,A){let C=M.value,I=S+"_"+_;if(A[I]===void 0)return typeof C=="number"||typeof C=="boolean"?A[I]=C:A[I]=C.clone(),!0;{let w=A[I];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return A[I]=C,!0}else if(w.equals(C)===!1)return w.copy(C),!0}return!1}function x(M){let S=M.uniforms,_=0,A=16;for(let I=0,w=S.length;I<w;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,E=b.length;y<E;y++){let O=b[y],z=Array.isArray(O.value)?O.value:[O.value];for(let H=0,V=z.length;H<V;H++){let j=z[H],fe=v(j),re=_%A,Ae=re%fe.boundary,K=re+Ae;_+=Ae,K!==0&&A-K<fe.storage&&(_+=A-K),O.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=fe.storage}}}let C=_%A;return C>0&&(_+=A-C),M.__size=_,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){let S=M.target;S.removeEventListener("dispose",g);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(r[S.id]),delete r[S.id],delete o[S.id]}function m(){for(let M in r)s.deleteBuffer(r[M]);a=[],r={},o={}}return{bind:l,update:h,dispose:m}}var yl=class{constructor(t={}){let{canvas:n=nd(),context:i=null,depth:r=!0,stencil:o=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,M=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=cn;let C=0,I=0,w=null,b=-1,y=null,E=new At,O=new At,z=null,H=new Fe(0),V=0,j=n.width,fe=n.height,re=1,Ae=null,K=null,Z=new At(0,0,j,fe),J=new At(0,0,j,fe),ue=!1,Re=new Ts,N=!1,D=!1,G=new it,ie=new W,ye=new At,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function De(){return w===null?re:1}let L=i;function te(P,se){return n.getContext(P,se)}try{let P={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",le,!1),L===null){let se="webgl2";if(L=te(se,P),L===null)throw te(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ae,X,Q,be,Se,Ie,We,$e,B,T,ne,de,R,F,q,$,ge,Pe,U,Y,ee,ce,xe,Me;function k(){ae=new T2(L),ae.init(),ce=new ng(L,ae),X=new v2(L,ae,t,ce),Q=new eg(L,ae),X.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),be=new C2(L),Se=new k3,Ie=new tg(L,ae,Q,Se,X,ce,be),We=new _2(_),$e=new w2(_),B=new Up(L),xe=new g2(L,B),T=new E2(L,B,be,xe),ne=new P2(L,T,B,be),U=new R2(L,X,Ie),$=new y2(Se),de=new G3(_,We,$e,ae,X,xe,$),R=new og(_,Se),F=new H3,q=new $3(ae),Pe=new m2(_,We,$e,Q,ne,p,l),ge=new j3(_,ne,X),Me=new ag(L,be,X,Q),Y=new x2(L,ae,be),ee=new A2(L,ae,be),be.programs=de.programs,_.capabilities=X,_.extensions=ae,_.properties=Se,_.renderLists=F,_.shadowMap=ge,_.state=Q,_.info=be}k();let _e=new uu(_,L);this.xr=_e,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(P){P!==void 0&&(re=P,this.setSize(j,fe,!1))},this.getSize=function(P){return P.set(j,fe)},this.setSize=function(P,se,me=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=P,fe=se,n.width=Math.floor(P*re),n.height=Math.floor(se*re),me===!0&&(n.style.width=P+"px",n.style.height=se+"px"),this.setViewport(0,0,P,se)},this.getDrawingBufferSize=function(P){return P.set(j*re,fe*re).floor()},this.setDrawingBufferSize=function(P,se,me){j=P,fe=se,re=me,n.width=Math.floor(P*me),n.height=Math.floor(se*me),this.setViewport(0,0,P,se)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,se,me,ve){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,se,me,ve),Q.viewport(E.copy(Z).multiplyScalar(re).round())},this.getScissor=function(P){return P.copy(J)},this.setScissor=function(P,se,me,ve){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,se,me,ve),Q.scissor(O.copy(J).multiplyScalar(re).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(P){Q.setScissorTest(ue=P)},this.setOpaqueSort=function(P){Ae=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(P=!0,se=!0,me=!0){let ve=0;if(P){let oe=!1;if(w!==null){let Be=w.texture.format;oe=Be===Gc||Be===zc||Be===Oc}if(oe){let Be=w.texture.type,Xe=Be===bi||Be===Is||Be===kr||Be===Hr||Be===Nc||Be===Bc,Ze=Pe.getClearColor(),Ye=Pe.getClearAlpha(),nt=Ze.r,st=Ze.g,Qe=Ze.b;Xe?(x[0]=nt,x[1]=st,x[2]=Qe,x[3]=Ye,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=nt,v[1]=st,v[2]=Qe,v[3]=Ye,L.clearBufferiv(L.COLOR,0,v))}else ve|=L.COLOR_BUFFER_BIT}se&&(ve|=L.DEPTH_BUFFER_BIT),me&&(ve|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",le,!1),Pe.dispose(),F.dispose(),q.dispose(),Se.dispose(),We.dispose(),$e.dispose(),ne.dispose(),xe.dispose(),Me.dispose(),de.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Ci),_e.removeEventListener("sessionend",Pu),Fs.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let P=be.autoReset,se=ge.enabled,me=ge.autoUpdate,ve=ge.needsUpdate,oe=ge.type;k(),be.autoReset=P,ge.enabled=se,ge.autoUpdate=me,ge.needsUpdate=ve,ge.type=oe}function le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pe(P){let se=P.target;se.removeEventListener("dispose",pe),Ge(se)}function Ge(P){je(P),Se.remove(P)}function je(P){let se=Se.get(P).programs;se!==void 0&&(se.forEach(function(me){de.releaseProgram(me)}),P.isShaderMaterial&&de.releaseShaderCache(P))}this.renderBufferDirect=function(P,se,me,ve,oe,Be){se===null&&(se=he);let Xe=oe.isMesh&&oe.matrixWorld.determinant()<0,Ze=d0(P,se,me,ve,oe);Q.setMaterial(ve,Xe);let Ye=me.index,nt=1;if(ve.wireframe===!0){if(Ye=T.getWireframeAttribute(me),Ye===void 0)return;nt=2}let st=me.drawRange,Qe=me.attributes.position,ft=st.start*nt,St=(st.start+st.count)*nt;Be!==null&&(ft=Math.max(ft,Be.start*nt),St=Math.min(St,(Be.start+Be.count)*nt)),Ye!==null?(ft=Math.max(ft,0),St=Math.min(St,Ye.count)):Qe!=null&&(ft=Math.max(ft,0),St=Math.min(St,Qe.count));let kt=St-ft;if(kt<0||kt===1/0)return;xe.setup(oe,ve,Ze,me,Ye);let Pt,Et=Y;if(Ye!==null&&(Pt=B.get(Ye),Et=ee,Et.setIndex(Pt)),oe.isMesh)ve.wireframe===!0?(Q.setLineWidth(ve.wireframeLinewidth*De()),Et.setMode(L.LINES)):Et.setMode(L.TRIANGLES);else if(oe.isLine){let et=ve.linewidth;et===void 0&&(et=1),Q.setLineWidth(et*De()),oe.isLineSegments?Et.setMode(L.LINES):oe.isLineLoop?Et.setMode(L.LINE_LOOP):Et.setMode(L.LINE_STRIP)}else oe.isPoints?Et.setMode(L.POINTS):oe.isSprite&&Et.setMode(L.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))Et.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let et=oe._multiDrawStarts,Bt=oe._multiDrawCounts,xt=oe._multiDrawCount,On=Ye?B.get(Ye).bytesPerElement:1,hr=Se.get(ve).currentProgram.getUniforms();for(let zn=0;zn<xt;zn++)hr.setValue(L,"_gl_DrawID",zn),Et.render(et[zn]/On,Bt[zn])}else if(oe.isInstancedMesh)Et.renderInstances(ft,kt,oe.count);else if(me.isInstancedBufferGeometry){let et=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Bt=Math.min(me.instanceCount,et);Et.renderInstances(ft,kt,Bt)}else Et.render(ft,kt)};function vt(P,se,me){P.transparent===!0&&P.side===ut&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,ua(P,se,me),P.side=ji,P.needsUpdate=!0,ua(P,se,me),P.side=ut):ua(P,se,me)}this.compile=function(P,se,me=null){me===null&&(me=P),m=q.get(me),m.init(se),S.push(m),me.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),P!==me&&P.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),m.setupLights();let ve=new Set;return P.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Be=oe.material;if(Be)if(Array.isArray(Be))for(let Xe=0;Xe<Be.length;Xe++){let Ze=Be[Xe];vt(Ze,me,oe),ve.add(Ze)}else vt(Be,me,oe),ve.add(Be)}),m=S.pop(),ve},this.compileAsync=function(P,se,me=null){let ve=this.compile(P,se,me);return new Promise(oe=>{function Be(){if(ve.forEach(function(Xe){Se.get(Xe).currentProgram.isReady()&&ve.delete(Xe)}),ve.size===0){oe(P);return}setTimeout(Be,10)}ae.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let dt=null;function Hi(P){dt&&dt(P)}function Ci(){Fs.stop()}function Pu(){Fs.start()}let Fs=new Nd;Fs.setAnimationLoop(Hi),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(P){dt=P,_e.setAnimationLoop(P),P===null?Fs.stop():Fs.start()},_e.addEventListener("sessionstart",Ci),_e.addEventListener("sessionend",Pu),this.render=function(P,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(se),se=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,se,w),m=q.get(P,S.length),m.init(se),S.push(m),G.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Re.setFromProjectionMatrix(G,yi,se.reversedDepth),D=this.localClippingEnabled,N=$.init(this.clippingPlanes,D),g=F.get(P,M.length),g.init(),M.push(g),_e.enabled===!0&&_e.isPresenting===!0){let Be=_.xr.getDepthSensingMesh();Be!==null&&zl(Be,se,-1/0,_.sortObjects)}zl(P,se,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Ae,K),Te=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Te&&Pe.addToRenderList(g,P),this.info.render.frame++,N===!0&&$.beginShadows();let me=m.state.shadowsArray;ge.render(me,P,se),N===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=g.opaque,oe=g.transmissive;if(m.setupLights(),se.isArrayCamera){let Be=se.cameras;if(oe.length>0)for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++){let Ye=Be[Xe];Du(ve,oe,P,Ye)}Te&&Pe.render(P);for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++){let Ye=Be[Xe];Iu(g,P,Ye,Ye.viewport)}}else oe.length>0&&Du(ve,oe,P,se),Te&&Pe.render(P),Iu(g,P,se);w!==null&&I===0&&(Ie.updateMultisampleRenderTarget(w),Ie.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,se),xe.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],N===!0&&$.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function zl(P,se,me,ve){if(P.visible===!1)return;if(P.layers.test(se.layers)){if(P.isGroup)me=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(se);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Re.intersectsSprite(P)){ve&&ye.setFromMatrixPosition(P.matrixWorld).applyMatrix4(G);let Xe=ne.update(P),Ze=P.material;Ze.visible&&g.push(P,Xe,Ze,me,ye.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Re.intersectsObject(P))){let Xe=ne.update(P),Ze=P.material;if(ve&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ye.copy(P.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ye.copy(Xe.boundingSphere.center)),ye.applyMatrix4(P.matrixWorld).applyMatrix4(G)),Array.isArray(Ze)){let Ye=Xe.groups;for(let nt=0,st=Ye.length;nt<st;nt++){let Qe=Ye[nt],ft=Ze[Qe.materialIndex];ft&&ft.visible&&g.push(P,Xe,ft,me,ye.z,Qe)}}else Ze.visible&&g.push(P,Xe,Ze,me,ye.z,null)}}let Be=P.children;for(let Xe=0,Ze=Be.length;Xe<Ze;Xe++)zl(Be[Xe],se,me,ve)}function Iu(P,se,me,ve){let oe=P.opaque,Be=P.transmissive,Xe=P.transparent;m.setupLightsView(me),N===!0&&$.setGlobalState(_.clippingPlanes,me),ve&&Q.viewport(E.copy(ve)),oe.length>0&&ha(oe,se,me),Be.length>0&&ha(Be,se,me),Xe.length>0&&ha(Xe,se,me),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Du(P,se,me,ve){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ve.id]===void 0&&(m.state.transmissionRenderTarget[ve.id]=new ni(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Vr:bi,minFilter:Ps,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Be=m.state.transmissionRenderTarget[ve.id],Xe=ve.viewport||E;Be.setSize(Xe.z*_.transmissionResolutionScale,Xe.w*_.transmissionResolutionScale);let Ze=_.getRenderTarget(),Ye=_.getActiveCubeFace(),nt=_.getActiveMipmapLevel();_.setRenderTarget(Be),_.getClearColor(H),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Te&&Pe.render(me);let st=_.toneMapping;_.toneMapping=rs;let Qe=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),m.setupLightsView(ve),N===!0&&$.setGlobalState(_.clippingPlanes,ve),ha(P,me,ve),Ie.updateMultisampleRenderTarget(Be),Ie.updateRenderTargetMipmap(Be),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let St=0,kt=se.length;St<kt;St++){let Pt=se[St],Et=Pt.object,et=Pt.geometry,Bt=Pt.material,xt=Pt.group;if(Bt.side===ut&&Et.layers.test(ve.layers)){let On=Bt.side;Bt.side=jt,Bt.needsUpdate=!0,Lu(Et,me,ve,et,Bt,xt),Bt.side=On,Bt.needsUpdate=!0,ft=!0}}ft===!0&&(Ie.updateMultisampleRenderTarget(Be),Ie.updateRenderTargetMipmap(Be))}_.setRenderTarget(Ze,Ye,nt),_.setClearColor(H,V),Qe!==void 0&&(ve.viewport=Qe),_.toneMapping=st}function ha(P,se,me){let ve=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Be=P.length;oe<Be;oe++){let Xe=P[oe],Ze=Xe.object,Ye=Xe.geometry,nt=Xe.group,st=Xe.material;st.allowOverride===!0&&ve!==null&&(st=ve),Ze.layers.test(me.layers)&&Lu(Ze,se,me,Ye,st,nt)}}function Lu(P,se,me,ve,oe,Be){P.onBeforeRender(_,se,me,ve,oe,Be),P.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),oe.onBeforeRender(_,se,me,ve,P,Be),oe.transparent===!0&&oe.side===ut&&oe.forceSinglePass===!1?(oe.side=jt,oe.needsUpdate=!0,_.renderBufferDirect(me,se,ve,oe,P,Be),oe.side=ji,oe.needsUpdate=!0,_.renderBufferDirect(me,se,ve,oe,P,Be),oe.side=ut):_.renderBufferDirect(me,se,ve,oe,P,Be),P.onAfterRender(_,se,me,ve,oe,Be)}function ua(P,se,me){se.isScene!==!0&&(se=he);let ve=Se.get(P),oe=m.state.lights,Be=m.state.shadowsArray,Xe=oe.state.version,Ze=de.getParameters(P,oe.state,Be,se,me),Ye=de.getProgramCacheKey(Ze),nt=ve.programs;ve.environment=P.isMeshStandardMaterial?se.environment:null,ve.fog=se.fog,ve.envMap=(P.isMeshStandardMaterial?$e:We).get(P.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&P.envMap===null?se.environmentRotation:P.envMapRotation,nt===void 0&&(P.addEventListener("dispose",pe),nt=new Map,ve.programs=nt);let st=nt.get(Ye);if(st!==void 0){if(ve.currentProgram===st&&ve.lightsStateVersion===Xe)return Nu(P,Ze),st}else Ze.uniforms=de.getUniforms(P),P.onBeforeCompile(Ze,_),st=de.acquireProgram(Ze,Ye),nt.set(Ye,st),ve.uniforms=Ze.uniforms;let Qe=ve.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Qe.clippingPlanes=$.uniform),Nu(P,Ze),ve.needsLights=m0(P),ve.lightsStateVersion=Xe,ve.needsLights&&(Qe.ambientLightColor.value=oe.state.ambient,Qe.lightProbe.value=oe.state.probe,Qe.directionalLights.value=oe.state.directional,Qe.directionalLightShadows.value=oe.state.directionalShadow,Qe.spotLights.value=oe.state.spot,Qe.spotLightShadows.value=oe.state.spotShadow,Qe.rectAreaLights.value=oe.state.rectArea,Qe.ltc_1.value=oe.state.rectAreaLTC1,Qe.ltc_2.value=oe.state.rectAreaLTC2,Qe.pointLights.value=oe.state.point,Qe.pointLightShadows.value=oe.state.pointShadow,Qe.hemisphereLights.value=oe.state.hemi,Qe.directionalShadowMap.value=oe.state.directionalShadowMap,Qe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Qe.spotShadowMap.value=oe.state.spotShadowMap,Qe.spotLightMatrix.value=oe.state.spotLightMatrix,Qe.spotLightMap.value=oe.state.spotLightMap,Qe.pointShadowMap.value=oe.state.pointShadowMap,Qe.pointShadowMatrix.value=oe.state.pointShadowMatrix),ve.currentProgram=st,ve.uniformsList=null,st}function Uu(P){if(P.uniformsList===null){let se=P.currentProgram.getUniforms();P.uniformsList=Yr.seqWithValue(se.seq,P.uniforms)}return P.uniformsList}function Nu(P,se){let me=Se.get(P);me.outputColorSpace=se.outputColorSpace,me.batching=se.batching,me.batchingColor=se.batchingColor,me.instancing=se.instancing,me.instancingColor=se.instancingColor,me.instancingMorph=se.instancingMorph,me.skinning=se.skinning,me.morphTargets=se.morphTargets,me.morphNormals=se.morphNormals,me.morphColors=se.morphColors,me.morphTargetsCount=se.morphTargetsCount,me.numClippingPlanes=se.numClippingPlanes,me.numIntersection=se.numClipIntersection,me.vertexAlphas=se.vertexAlphas,me.vertexTangents=se.vertexTangents,me.toneMapping=se.toneMapping}function d0(P,se,me,ve,oe){se.isScene!==!0&&(se=he),Ie.resetTextureUnits();let Be=se.fog,Xe=ve.isMeshStandardMaterial?se.environment:null,Ze=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:qs,Ye=(ve.isMeshStandardMaterial?$e:We).get(ve.envMap||Xe),nt=ve.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,st=!!me.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Qe=!!me.morphAttributes.position,ft=!!me.morphAttributes.normal,St=!!me.morphAttributes.color,kt=rs;ve.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(kt=_.toneMapping);let Pt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,et=Se.get(ve),Bt=m.state.lights;if(N===!0&&(D===!0||P!==y)){let Sn=P===y&&ve.id===b;$.setState(ve,P,Sn)}let xt=!1;ve.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Bt.state.version||et.outputColorSpace!==Ze||oe.isBatchedMesh&&et.batching===!1||!oe.isBatchedMesh&&et.batching===!0||oe.isBatchedMesh&&et.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&et.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&et.instancing===!1||!oe.isInstancedMesh&&et.instancing===!0||oe.isSkinnedMesh&&et.skinning===!1||!oe.isSkinnedMesh&&et.skinning===!0||oe.isInstancedMesh&&et.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&et.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&et.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&et.instancingMorph===!1&&oe.morphTexture!==null||et.envMap!==Ye||ve.fog===!0&&et.fog!==Be||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==$.numPlanes||et.numIntersection!==$.numIntersection)||et.vertexAlphas!==nt||et.vertexTangents!==st||et.morphTargets!==Qe||et.morphNormals!==ft||et.morphColors!==St||et.toneMapping!==kt||et.morphTargetsCount!==Et)&&(xt=!0):(xt=!0,et.__version=ve.version);let On=et.currentProgram;xt===!0&&(On=ua(ve,se,oe));let hr=!1,zn=!1,no=!1,Ft=On.getUniforms(),Qn=et.uniforms;if(Q.useProgram(On.program)&&(hr=!0,zn=!0,no=!0),ve.id!==b&&(b=ve.id,zn=!0),hr||y!==P){Q.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ft.setValue(L,"projectionMatrix",P.projectionMatrix),Ft.setValue(L,"viewMatrix",P.matrixWorldInverse);let Rn=Ft.map.cameraPosition;Rn!==void 0&&Rn.setValue(L,ie.setFromMatrixPosition(P.matrixWorld)),X.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,zn=!0,no=!0)}if(oe.isSkinnedMesh){Ft.setOptional(L,oe,"bindMatrix"),Ft.setOptional(L,oe,"bindMatrixInverse");let Sn=oe.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ft.setValue(L,"boneTexture",Sn.boneTexture,Ie))}oe.isBatchedMesh&&(Ft.setOptional(L,oe,"batchingTexture"),Ft.setValue(L,"batchingTexture",oe._matricesTexture,Ie),Ft.setOptional(L,oe,"batchingIdTexture"),Ft.setValue(L,"batchingIdTexture",oe._indirectTexture,Ie),Ft.setOptional(L,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",oe._colorsTexture,Ie));let ei=me.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&U.update(oe,me,On),(zn||et.receiveShadow!==oe.receiveShadow)&&(et.receiveShadow=oe.receiveShadow,Ft.setValue(L,"receiveShadow",oe.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(Qn.envMap.value=Ye,Qn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&se.environment!==null&&(Qn.envMapIntensity.value=se.environmentIntensity),zn&&(Ft.setValue(L,"toneMappingExposure",_.toneMappingExposure),et.needsLights&&p0(Qn,no),Be&&ve.fog===!0&&R.refreshFogUniforms(Qn,Be),R.refreshMaterialUniforms(Qn,ve,re,fe,m.state.transmissionRenderTarget[P.id]),Yr.upload(L,Uu(et),Qn,Ie)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Yr.upload(L,Uu(et),Qn,Ie),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Ft.setValue(L,"center",oe.center),Ft.setValue(L,"modelViewMatrix",oe.modelViewMatrix),Ft.setValue(L,"normalMatrix",oe.normalMatrix),Ft.setValue(L,"modelMatrix",oe.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Sn=ve.uniformsGroups;for(let Rn=0,Gl=Sn.length;Rn<Gl;Rn++){let Os=Sn[Rn];Me.update(Os,On),Me.bind(Os,On)}}return On}function p0(P,se){P.ambientLightColor.needsUpdate=se,P.lightProbe.needsUpdate=se,P.directionalLights.needsUpdate=se,P.directionalLightShadows.needsUpdate=se,P.pointLights.needsUpdate=se,P.pointLightShadows.needsUpdate=se,P.spotLights.needsUpdate=se,P.spotLightShadows.needsUpdate=se,P.rectAreaLights.needsUpdate=se,P.hemisphereLights.needsUpdate=se}function m0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,se,me){let ve=Se.get(P);ve.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),Se.get(P.texture).__webglTexture=se,Se.get(P.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:me,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,se){let me=Se.get(P);me.__webglFramebuffer=se,me.__useDefaultFramebuffer=se===void 0};let g0=L.createFramebuffer();this.setRenderTarget=function(P,se=0,me=0){w=P,C=se,I=me;let ve=!0,oe=null,Be=!1,Xe=!1;if(P){let Ye=Se.get(P);if(Ye.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),ve=!1;else if(Ye.__webglFramebuffer===void 0)Ie.setupRenderTarget(P);else if(Ye.__hasExternalTextures)Ie.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Qe=P.depthTexture;if(Ye.__boundDepthTexture!==Qe){if(Qe!==null&&Se.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(P)}}let nt=P.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Xe=!0);let st=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(st[se])?oe=st[se][me]:oe=st[se],Be=!0):P.samples>0&&Ie.useMultisampledRTT(P)===!1?oe=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(st)?oe=st[me]:oe=st,E.copy(P.viewport),O.copy(P.scissor),z=P.scissorTest}else E.copy(Z).multiplyScalar(re).floor(),O.copy(J).multiplyScalar(re).floor(),z=ue;if(me!==0&&(oe=g0),Q.bindFramebuffer(L.FRAMEBUFFER,oe)&&ve&&Q.drawBuffers(P,oe),Q.viewport(E),Q.scissor(O),Q.setScissorTest(z),Be){let Ye=Se.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ye.__webglTexture,me)}else if(Xe){let Ye=se;for(let nt=0;nt<P.textures.length;nt++){let st=Se.get(P.textures[nt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+nt,st.__webglTexture,me,Ye)}}else if(P!==null&&me!==0){let Ye=Se.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,me)}b=-1},this.readRenderTargetPixels=function(P,se,me,ve,oe,Be,Xe,Ze=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ye=Ye[Xe]),Ye){Q.bindFramebuffer(L.FRAMEBUFFER,Ye);try{let nt=P.textures[Ze],st=nt.format,Qe=nt.type;if(!X.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=P.width-ve&&me>=0&&me<=P.height-oe&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ze),L.readPixels(se,me,ve,oe,ce.convert(st),ce.convert(Qe),Be))}finally{let nt=w!==null?Se.get(w).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(P,se,me,ve,oe,Be,Xe,Ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ye=Ye[Xe]),Ye)if(se>=0&&se<=P.width-ve&&me>=0&&me<=P.height-oe){Q.bindFramebuffer(L.FRAMEBUFFER,Ye);let nt=P.textures[Ze],st=nt.format,Qe=nt.type;if(!X.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.bufferData(L.PIXEL_PACK_BUFFER,Be.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ze),L.readPixels(se,me,ve,oe,ce.convert(st),ce.convert(Qe),0);let St=w!==null?Se.get(w).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,St);let kt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await id(L,kt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Be),L.deleteBuffer(ft),L.deleteSync(kt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,se=null,me=0){let ve=Math.pow(2,-me),oe=Math.floor(P.image.width*ve),Be=Math.floor(P.image.height*ve),Xe=se!==null?se.x:0,Ze=se!==null?se.y:0;Ie.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,me,0,0,Xe,Ze,oe,Be),Q.unbindTexture()};let x0=L.createFramebuffer(),v0=L.createFramebuffer();this.copyTextureToTexture=function(P,se,me=null,ve=null,oe=0,Be=null){Be===null&&(oe!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=oe,oe=0):Be=0);let Xe,Ze,Ye,nt,st,Qe,ft,St,kt,Pt=P.isCompressedTexture?P.mipmaps[Be]:P.image;if(me!==null)Xe=me.max.x-me.min.x,Ze=me.max.y-me.min.y,Ye=me.isBox3?me.max.z-me.min.z:1,nt=me.min.x,st=me.min.y,Qe=me.isBox3?me.min.z:0;else{let ei=Math.pow(2,-oe);Xe=Math.floor(Pt.width*ei),Ze=Math.floor(Pt.height*ei),P.isDataArrayTexture?Ye=Pt.depth:P.isData3DTexture?Ye=Math.floor(Pt.depth*ei):Ye=1,nt=0,st=0,Qe=0}ve!==null?(ft=ve.x,St=ve.y,kt=ve.z):(ft=0,St=0,kt=0);let Et=ce.convert(se.format),et=ce.convert(se.type),Bt;se.isData3DTexture?(Ie.setTexture3D(se,0),Bt=L.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Ie.setTexture2DArray(se,0),Bt=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(se,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,se.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,se.unpackAlignment);let xt=L.getParameter(L.UNPACK_ROW_LENGTH),On=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hr=L.getParameter(L.UNPACK_SKIP_PIXELS),zn=L.getParameter(L.UNPACK_SKIP_ROWS),no=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe);let Ft=P.isDataArrayTexture||P.isData3DTexture,Qn=se.isDataArrayTexture||se.isData3DTexture;if(P.isDepthTexture){let ei=Se.get(P),Sn=Se.get(se),Rn=Se.get(ei.__renderTarget),Gl=Se.get(Sn.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gl.__webglFramebuffer);for(let Os=0;Os<Ye;Os++)Ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,oe,Qe+Os),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(se).__webglTexture,Be,kt+Os)),L.blitFramebuffer(nt,st,Xe,Ze,ft,St,Xe,Ze,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(oe!==0||P.isRenderTargetTexture||Se.has(P)){let ei=Se.get(P),Sn=Se.get(se);Q.bindFramebuffer(L.READ_FRAMEBUFFER,x0),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,v0);for(let Rn=0;Rn<Ye;Rn++)Ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ei.__webglTexture,oe,Qe+Rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ei.__webglTexture,oe),Qn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,Be,kt+Rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,Be),oe!==0?L.blitFramebuffer(nt,st,Xe,Ze,ft,St,Xe,Ze,L.COLOR_BUFFER_BIT,L.NEAREST):Qn?L.copyTexSubImage3D(Bt,Be,ft,St,kt+Rn,nt,st,Xe,Ze):L.copyTexSubImage2D(Bt,Be,ft,St,nt,st,Xe,Ze);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Qn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Bt,Be,ft,St,kt,Xe,Ze,Ye,Et,et,Pt.data):se.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,Be,ft,St,kt,Xe,Ze,Ye,Et,Pt.data):L.texSubImage3D(Bt,Be,ft,St,kt,Xe,Ze,Ye,Et,et,Pt):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Be,ft,St,Xe,Ze,Et,et,Pt.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Be,ft,St,Pt.width,Pt.height,Et,Pt.data):L.texSubImage2D(L.TEXTURE_2D,Be,ft,St,Xe,Ze,Et,et,Pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,On),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hr),L.pixelStorei(L.UNPACK_SKIP_ROWS,zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,no),Be===0&&se.generateMipmaps&&L.generateMipmap(Bt),Q.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&Ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ie.setTextureCube(P,0):P.isData3DTexture?Ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ie.setTexture2DArray(P,0):Ie.setTexture2D(P,0),Q.unbindTexture()},this.resetState=function(){C=0,I=0,w=null,Q.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(t),n.unpackColorSpace=mt._getUnpackColorSpace()}};var Nt={};Bu(Nt,{AV:()=>rn,GL_AV:()=>du,RODA:()=>Xn,RUIDO:()=>Ct,V:()=>un,agua:()=>rr,arvore:()=>hg,aviao:()=>Dn,bosque:()=>as,caixas:()=>Zn,ceu:()=>qn,chao:()=>Ln,clamp:()=>ci,comAv:()=>Hd,cortina:()=>fg,fachada:()=>Yn,fatias:()=>bl,fumaca:()=>Oi,funde:()=>wl,junta:()=>qt,luz:()=>En,luzGuia:()=>cg,mat:()=>ir,mergeGeometries:()=>yt,mix:()=>kd,mt:()=>yn,palmeiras:()=>jo,pinta:()=>Fi,pista:()=>Qo,planta:()=>ug,poeSombra:()=>sr,pontos:()=>or,predio:()=>Ei,quadras:()=>An,recebeSombra:()=>pu,silhueta:()=>Vd,sm:()=>$r,sombra:()=>ar,sorte:()=>os,tela:()=>_t});function yt(s,t=!1){let n=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),r=new Set(Object.keys(s[0].morphAttributes)),o={},a={},c=s[0].morphTargetsRelative,l=new ot,h=0;for(let f=0;f<s.length;++f){let u=s[f],d=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(n){let f=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+f);f+=s[d].attributes.position.count}l.setIndex(u)}for(let f in o){let u=Gd(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<a[f].length;++v)p.push(a[f][v][d]);let x=Gd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}return l}function Gd(s){let t,n,i,r=-1,o=0;for(let h=0;h<s.length;++h){let f=s[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=f.itemSize),n!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*n}let a=new t(o),c=new wt(a,n,i),l=0;for(let h=0;h<s.length;++h){let f=s[h];if(f.isInterleavedBufferAttribute){let u=l/n;for(let d=0,p=f.count;d<p;d++)for(let x=0;x<n;x++){let v=f.getComponent(d,x);c.setComponent(d+u,x,v)}}else a.set(f.array,l);l+=f.count*n}return r!==void 0&&(c.gpuType=r),c}var un=(...s)=>new W(...s),ci=(s,t=0,n=1)=>Math.min(n,Math.max(t,s)),$r=(s,t,n)=>(n=ci((n-s)/(t-s)),n*n*(3-2*n)),kd=(s,t,n)=>s+(t-s)*n,os=s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296,ir=(s,t={})=>new rt({color:s,roughness:.7,metalness:0,...t}),_t=(s,t,n)=>{let i=document.createElement("canvas");i.width=s,i.height=t,n(i.getContext("2d"),s,t);let r=new Ro(i);return r.colorSpace=cn,r.anisotropy=8,r},Ct=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`;{let s="shadowmap_pars_fragment",t=ct[s],n=t.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )"),i=t.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",n);n>0&&i>n&&(ct[s]=t.slice(0,n)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=vec2(1.)/shadowMapSize,sp=shadowCoord.xy*shadowMapSize-.5,sf=fract(sp),sb=(floor(sp)+.5)*tx;
 shadow=mix(mix(texture2DCompare(shadowMap,sb,shadowCoord.z),texture2DCompare(shadowMap,sb+vec2(tx.x,0.),shadowCoord.z),sf.x),mix(texture2DCompare(shadowMap,sb+vec2(0.,tx.y),shadowCoord.z),texture2DCompare(shadowMap,sb+tx,shadowCoord.z),sf.x),sf.y);
`+t.slice(i))}function Fi(s,t,n){s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n),s.deleteAttribute("uv"),s.computeVertexNormals();let i=new Fe(t),r=s.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)o.set([i.r,i.g,i.b],a*3);return s.setAttribute("color",new wt(o,3)),s}var yn=(s=0,t=0,n=0,i=0,r=0,o=0,a=1)=>new it().compose(un(s,t,n),new Ht().setFromEuler(new wn(i,r,o)),Array.isArray(a)?un(...a):un(a,a,a)),qt=(s,t={})=>new Le(yt(s),new rt({vertexColors:!0,roughness:.75,...t}));function Ml(s){let t=[[0,0],[.06,.42],[.25,.62],[.55,.42],[1,0],[.6,-.18],[.25,-.3],[.06,-.24]],n=t.length,i=[],r=[];s.forEach(c=>t.forEach(([l,h])=>{let f=l*c.c,u=h*c.e;i.push(...c.v?[c.x+u,c.y,c.z-f]:[c.x,c.y+u,c.z-f])}));for(let c=0;c<s.length-1;c++)for(let l=0;l<n;l++){let h=c*n+l,f=c*n+(l+1)%n;r.push(h,f,h+n,f,f+n,h+n)}let o=(s.length-1)*n;for(let c=1;c<n-1;c++)r.push(o,o+c,o+c+1,0,c+1,c);let a=new ot;return a.setAttribute("position",new Ve(i,3)),a.setIndex(r),a.computeVertexNormals(),a}var Sl=()=>Sl.t??=_t(64,64,s=>{let t=s.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#fff"),t.addColorStop(.25,"#ffffffb0"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,64,64)}),En=(s,t=.1)=>{let n=new Zt(new Jt({map:Sl(),color:s,blending:ss,transparent:!0,depthWrite:!1}));return n.scale.setScalar(t),n};function Dn({ca:s="#205B5B",cb:t="#E2AE53",nome:n="SAES",q:i=1}={}){let r=new at,o=56,a=2.1,c=.13,l=y=>{let E=ci(y/.13),O=ci((1-y)/.3);return c*Math.pow(Math.sin(Math.PI/2*E),.62)*(1-.93*Math.pow(1-O,1.7))},h=[];for(let y=0;y<=o;y++){let E=y/o;h.push(new Ce(Math.max(8e-4,l(1-E)),-a/2+a*E))}let f=new hn(h,40);f.rotateX(Math.PI/2);let u=f.attributes.position;for(let y=0;y<u.count;y++){let E=(u.getZ(y)+a/2)/a;E<.3&&u.setY(y,u.getY(y)+Math.pow(1-E/.3,1.6)*.085)}f.computeVertexNormals();let d=_t(1024*i,2560*i,(y,E,O)=>{y.scale(i,i),E/=i,O/=i,y.fillStyle="#f7f8f8",y.fillRect(0,0,E,O),y.fillStyle="#c9d2d4",y.fillRect(0,0,E*.09,O),y.fillRect(E*.91,0,E*.09,O);for(let z of[1,-1]){let H=V=>E*(z>0?V:1-V);y.fillStyle=s,y.beginPath(),y.moveTo(H(.15),O*.2),y.lineTo(H(.2),O*.12),y.lineTo(H(.205),O),y.lineTo(H(.1),O),y.fill(),y.fillStyle=t,y.fillRect(Math.min(H(.21),H(.223)),O*.13,E*.013,O),y.fillStyle="#1b2b33";for(let V=0;V<44;V++)V===13||V===30||(y.beginPath(),y.roundRect(H(.303)-11,O*(.17+V*.0148),22,17,7),y.fill());y.strokeStyle="#9aa8ab",y.lineWidth=3;for(let V of[.125,.36,.61,.83])y.strokeRect(Math.min(H(.24),H(.34)),O*V,E*.1,O*.022);y.save(),y.translate(H(.375),O*.235),y.rotate(z*Math.PI/2),y.fillStyle=s,y.font='700 118px "Exo 2","Trebuchet MS",sans-serif',y.textAlign=z>0?"left":"right",y.textBaseline="middle",y.fillText(n,0,0),y.restore()}y.fillStyle="#0f1d24";for(let[z,H]of[[.37,.43],[.437,.495],[.505,.563],[.57,.63]])y.beginPath(),y.moveTo(E*z,O*.058),y.lineTo(E*H,O*.058),y.lineTo(E*(H+(H>.5?-.006:.006)*0),O*.082),y.lineTo(E*z,O*.082),y.fill()}),p=new Le(f,new rt({map:d,roughness:.28,metalness:.05}));r.add(p);let x=ir("#eef1f2",{roughness:.35,metalness:.1}),v=ir(s,{roughness:.35}),g=ir(t,{roughness:.35,metalness:.2}),m=ir("#20282c",{roughness:.6}),M=ir("#aeb9bd",{roughness:.3,metalness:.6}),S=(y,E,O=r)=>{let z=new Le(y,E);return O.add(z),z},_=[],A=[];for(let y of[1,-1]){let E=[{x:0,y:-.06,z:.3,c:.56,e:.075},{x:.32*y,y:-.045,z:.13,c:.4,e:.05},{x:1.02*y,y:.03,z:-.27,c:.15,e:.02},{x:1.07*y,y:.045,z:-.31,c:.11,e:.014}];S(Ml(y>0?E:E.map(ue=>ue)),x).material.side=ut,S(Ml([{x:1.07*y,y:.04,z:-.31,c:.11,e:.014,v:1},{x:1.1*y,y:.17,z:-.4,c:.06,e:.01,v:1}]),g).material.side=ut,S(Ml([{x:0,y:.09,z:-.78,c:.24,e:.03},{x:.38*y,y:.13,z:-.95,c:.1,e:.012}]),x);let O=new at;O.position.set(.34*y,-.045,-.25),O.rotation.y=.3*y;let z=S(new Ee(.52,.012,.1),x,O);z.position.z=-.05,r.add(O),_.push(O);let H=new at;H.position.set(.4*y,-.015,-.12),H.rotation.y=.32*y;let V=S(new Ee(.3,.008,.07),M,H);V.position.z=-.035,r.add(H),A.push(H);let j=new at;j.position.set(.36*y,-.135,.2),r.add(j);let fe=[[0,-.2],[.035,-.19],[.058,-.1],[.074,.02],[.077,.1],[.07,.145],[.06,.15],[.056,.13]].map(ue=>new Ce(...ue)),re=new hn(fe,28);re.rotateX(Math.PI/2),S(re,v,j).material.side=ut;let Ae=S(new Kt(.066,.009,10,28),M,j);Ae.position.z=.147;let K=new at;K.position.z=.12;for(let ue=0;ue<14;ue++){let Re=S(new Ee(.012,.052,.004),M,K);Re.position.set(-Math.sin(ue*.4488)*.03,Math.cos(ue*.4488)*.03,0),Re.rotation.z=ue*.4488,Re.rotateY(.6)}S(new Xt(.018,.04,12).rotateX(Math.PI/2),g,K);let Z=S(new Li(.058,24),m,j);Z.position.z=.105,j.add(K),(r.userData.fans??=[]).push(K),S(new Ee(.012,.075,.26),x,j).position.set(0,.085,-.04)}for(let[y,E,O]of[[0,.3,v],[.3,.42,g]]){let z=H=>({x:0,y:.09+H,z:-.6-H*.72,c:.32-H*.36,e:.03-H*.03,v:1});S(Ml([z(y),z(E)]),O).material.side=ut}let C=new at;r.add(C);let I=(y,E,O,z)=>{let H=S(new Ne(z,z,.026,18).rotateZ(Math.PI/2),m,C);H.position.set(y,E,O),S(new Ne(z*.5,z*.5,.028,12).rotateZ(Math.PI/2),M,C).position.copy(H.position)};for(let y of[1,-1]){S(new Ne(.012,.012,.15,8),M,C).position.set(.17*y,-.145,-.1);for(let z of[-.022,.022])for(let H of[-.055,-.145])I(.17*y+z,-.212,H,.032);S(new Ee(.05,.012,.1),M,C).position.set(.17*y,-.212,-.1)}S(new Ne(.009,.009,.13,8),M,C).position.set(0,-.16,.7),I(-.018,-.218,.7,.026),I(.018,-.218,.7,.026);let w=[En("#ff4038",.12),En("#35e07a",.12),En("#fff",.2),En("#ff3b30",.13),En("#fff3d0",.34)];[[1.09,.05,-.33],[-1.09,.05,-.33],[0,.12,-1.06],[0,-.16,.05],[0,-.12,.74]].forEach((y,E)=>{w[E].position.set(...y),r.add(w[E])}),r.traverse(y=>{y.isMesh&&(y.castShadow=!0)}),r.userData.estado=(y,{gear:E=0,flap:O=0,spoil:z=0,farol:H=0}={})=>{C.visible=E>.02,C.scale.set(1,Math.max(.02,E),1),C.position.y=(1-E)*-.05,_.forEach(V=>V.rotation.x=-O*.55),A.forEach(V=>V.rotation.x=z*.95),r.userData.fans.forEach(V=>V.rotation.z=y*23),w[2].visible=y*1.1%1<.09,w[3].visible=(y+.4)*1.1%1<.1,w[4].visible=H>.1};let b=new at;return b.add(r),b.userData=r.userData,b}var Xn=.244;function qn(s,t,n,i,r){let o=new zt({side:jt,depthWrite:!1,uniforms:{a:{value:new Fe(s)},b:{value:new Fe(t)},c:{value:new Fe(n)},s:{value:i},k:{value:new Fe(r)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ct+`varying vec3 d;uniform vec3 a,b,c,s,k;void main(){vec3 n=normalize(d);float h=n.y;vec3 q=mix(c,b,smoothstep(-.02,.16,h));q=mix(q,a,smoothstep(.12,.7,h));float w=max(dot(n,s),0.);q+=k*(pow(w,900.)*4.+pow(w,24.)*.28+pow(w,5.)*.14);if(h>.01){vec2 p=n.xz/(h+.12);float f=smoothstep(.52,.86,fbm(p*1.15+7.));q=mix(q,mix(c,vec3(1.),.55)+k*.12,f*.62*smoothstep(.01,.14,h));}gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Le(new tt(900,40,24),o);return a.frustumCulled=!1,a.renderOrder=5,a}var rn={p:{value:new At(0,99,-99,0)},r:{value:new At(0,99,-99,0)},s:{value:null},l:{value:un(0,1,0)},e:{value:3.3},h:{value:-9}},Vd=()=>rn.s.value??=_t(256,256,(s,t)=>{s.fillStyle="#000",s.fillRect(0,0,t,t),s.filter="blur(1.6px)",s.fillStyle="#fff",s.translate(128,128),s.beginPath(),s.ellipse(0,0,8.5,98,0,0,7),s.fill();for(let n of[1,-1])s.beginPath(),s.moveTo(0,-26),s.lineTo(n*100,22),s.lineTo(n*102,34),s.lineTo(n*26,24),s.lineTo(0,30),s.fill(),s.beginPath(),s.moveTo(0,76),s.lineTo(n*37,92),s.lineTo(n*37,99),s.lineTo(0,96),s.fill(),s.beginPath(),s.ellipse(n*34,-12,6.5,14,0,0,7),s.fill()}),du=`uniform vec4 avP,avR;uniform sampler2D avS;uniform vec3 avL;uniform float avE,avH;float silh(vec2 d,float a,float e){float c=cos(a),s=sin(a);vec2 q=vec2(d.x*c-d.y*s,-(d.x*s+d.y*c))/e+.5;return any(lessThan(q,vec2(0.)))||any(greaterThan(q,vec2(1.)))?0.:texture2D(avS,vec2(q.x,1.-q.y)).r;}
/* sobre copas e telhados baixos, projeta no ch\xE3o pelo olhar da c\xE2mera: o contorno do avi\xE3o n\xE3o se quebra */
vec3 avQ(vec3 w){vec3 d=w-cameraPosition;return avH<-1.||w.y>4.5||d.y>-.001?w:cameraPosition+d*((avH-cameraPosition.y)/d.y);}
float sombraAv(vec3 w){return w.y>avP.y-.7?0.:silh(w.xz+avL.xz*((avP.y-w.y)/avL.y)-avP.xz,avP.w,avE);}float reflAv(vec3 w,vec3 R){return R.y<.02?0.:silh(w.xz+R.xz*((avR.y-w.y)/R.y)-avR.xz,avR.w,3.1);}`,Hd=s=>{s.uniforms.avP=rn.p,s.uniforms.avR=rn.r,s.uniforms.avS=rn.s,s.uniforms.avL=rn.l,s.uniforms.avE=rn.e,s.uniforms.avH=rn.h},pu=s=>{let t=new Set;s.traverse(n=>{if(n.isMesh)for(let i of[].concat(n.material)){if(!i.isMeshStandardMaterial||t.has(i))continue;t.add(i);let r=i.onBeforeCompile,o=i.customProgramCacheKey(),a=Object.hasOwn(i,"customProgramCacheKey");i.onBeforeCompile=function(c,l){if(r?.call(i,c,l),c.fragmentShader.includes("avP"))return;Hd(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 avW;`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w=vec4(transformed,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
avW=(modelMatrix*w).xyz;}`);let h=!c.fragmentShader.includes("#include <aomap_fragment>");c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 avW;`+du),h||(c.fragmentShader=c.fragmentShader.replace("#include <aomap_fragment>",`{float sb=1.-.75*sombraAv(avQ(avW));reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;}
#include <aomap_fragment>`)),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>","outgoingLight*=1.-"+(h?".70":".56")+`*sombraAv(avQ(avW));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>(a?o:r?.toString()||"")+"_av"}})},cg=(s,t,n,i=0,r=0)=>{s.updateMatrixWorld();let o=t.clone().project(s),a=un(ci(o.x+(s.aspect>.8?kd(-.22,.24,$r(.35,-.25,o.y)):0),-.6,.6),ci(Math.min(n,o.y-.26),-.84,0),.5).unproject(s).sub(s.position),c=a.y<-1e-4?(i-s.position.y)/a.y:1e4,l=Math.hypot(a.x,a.z),h=ci(l*c,r,60)/l;return un(t.x-s.position.x-a.x*h,t.y-i,t.z-s.position.z-a.z*h).divideScalar(t.y-i)},sr=(s,t,n,i=3.3,r=-9)=>{Vd(),rn.h.value=r,rn.e.value=i,rn.p.value.set(s.x,s.y,s.z,t),rn.l.value.copy(n)};function rr(s,t,n,i,r,o){let a=new zt({uniforms:{t:{value:0},f:{value:new Fe(s)},r:{value:new Fe(t)},s:{value:n},k:{value:new Fe(i)},n:{value:new Fe(r)},l:{value:o},avP:rn.p,avR:rn.r,avS:rn.s,avL:rn.l,avE:rn.e,avH:rn.h},vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ct+du+`varying vec3 w;uniform float t,l;uniform vec3 f,r,s,k,n;float o(vec2 p){return n2(p*.55+t*vec2(.5,.3))*.6+n2(p*1.35-t*vec2(.4,.7))*.3+n2(p*3.1+t*vec2(.9,-.6))*.14;}void main(){vec3 v=cameraPosition-w;float d=length(v);v/=d;vec2 p=w.xz;float e=.08+d*.004,a=.55/(1.+d*.018);float h=o(p);vec3 N=normalize(vec3((h-o(p+vec2(e,0)))/e*a,1.,(h-o(p+vec2(0,e)))/e*a));float F=.04+.96*pow(1.-max(dot(N,v),0.),5.);vec3 q=mix(f*(.75+h*.45),r,clamp(F*1.1+.06,0.,1.));vec3 H=normalize(s+v);float sb=sombraAv(w+vec3(N.x,0.,N.z)*.5);q*=1.-.52*sb;q+=(1.-sb)*(k*pow(max(dot(N,H),0.),160.)*1.6+k*pow(max(dot(N,H),0.),18.)*.12);q=mix(q,n,1.-exp(-pow(d/l,1.6)));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return new Le(new gt(1800,1800).rotateX(-Math.PI/2),a)}function Ln(s,t,n,i,r=0){let o=new Gt(new ts(s.map(h=>new Ce(h[0],-h[1]))).getPoints(s.length*7)),a=new sn(o,{depth:t,bevelEnabled:!0,bevelSize:1.1,bevelThickness:t*.6,bevelSegments:2,curveSegments:4});a.rotateX(-Math.PI/2),a.translate(0,r-t*1.6,0);let c=ir(n,{roughness:1});c.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xyz;`),h.uniforms.ld={value:new Fe(i)},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wq;uniform vec3 ld;`+Ct).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=.72+.5*fbm(wq.xz*.35)+.12*n2(wq.xz*5.);diffuseColor.rgb=mix(ld*(.8+.3*n2(wq.xz*2.)),diffuseColor.rgb,smoothstep(`+(r-t*.42).toFixed(3)+","+(r-t*.03).toFixed(3)+",wq.y));")},c.customProgramCacheKey=()=>"chao"+t+"_"+r;let l=new Le(a,c);return l.receiveShadow=!0,l}function Wd(){return Wd.t??=_t(2048,512,s=>{let t=[["CAF\xC9","#1f4a3a","#f4ead2"],["BOOKS","#6b1f24","#f6e2b0"],["FASHION","#17181a","#ffffff"],["DELI","#c23a1e","#fff6dd"],["FLOWERS","#3d6b3a","#ffe9f0"],["PIZZA","#a81c22","#fff"],["ELECTRONICS","#123a6b","#dff0ff"],["BAKERY","#8a5a2a","#fff3da"]],n=os(21);t.forEach(([i,r,o],a)=>{let c=a*256;s.save(),s.beginPath(),s.rect(c,0,256,512),s.clip(),s.fillStyle=r,s.fillRect(c,0,256,120),s.fillStyle="#0003",s.fillRect(c,104,256,16),s.fillStyle=o,s.font="700 62px Georgia,serif",s.textAlign="center",s.textBaseline="middle",s.fillText(i,c+128,56,224);let l=s.createLinearGradient(0,120,0,512);l.addColorStop(0,"#f6dfae"),l.addColorStop(.5,"#c99f66"),l.addColorStop(1,"#6b4c2e"),s.fillStyle=a===6?"#1b2a3a":a===2?"#d9d3c8":l,s.fillRect(c,120,256,392),s.fillStyle="#fff4cf";for(let f=0;f<5;f++)s.beginPath(),s.arc(c+28+f*50,146,8,0,7),s.fill(),s.fillRect(c+27+f*50,120,2,22);let h=(f,u,d,p)=>{s.fillStyle=p,s.beginPath(),s.roundRect(f-d*.13,u-d*.8,d*.26,d*.8,d*.1),s.fill(),s.fillStyle="#8a5c42",s.beginPath(),s.arc(f,u-d*.9,d*.1,0,7),s.fill()};if(a===1||a===6||a===7||a===3)for(let f=0;f<3;f++){let u=236+f*82;s.fillStyle=a===6?"#0c141c":"#5a3c22",s.fillRect(c+10,u,236,8);for(let d=0;d<14;d++){let p=22+n()*34,x=11+n()*4;if(a===6){if(d%3)continue;s.fillStyle=["#58c4ff","#ff7a5c","#8affc1","#ffd86b"][d/3&3],s.fillRect(c+14+d*16.6,u-46,42,34),s.fillStyle="#fff6",s.fillRect(c+18+d*16.6,u-42,16,8)}else a===7?(s.fillStyle=["#d99a4e","#b9742c","#eec27f"][d%3],s.beginPath(),s.ellipse(c+22+d*16.4,u-9,10,9,0,0,7),s.fill()):(s.fillStyle=`hsl(${n()*360|0} ${a===3?70:42}% ${36+n()*26}%)`,s.fillRect(c+14+d*16.4,u-p,x,p))}}if(a===2)for(let f=0;f<4;f++){let u=c+40+f*58;s.fillStyle=["#7b2f2b","#20406e","#e0b04a","#205B5B"][f],s.beginPath(),s.moveTo(u-20,300),s.lineTo(u+20,300),s.lineTo(u+15,372),s.lineTo(u+25,440),s.lineTo(u-25,440),s.lineTo(u-15,372),s.fill(),s.fillStyle="#b9b2a6",s.fillRect(u-4,276,8,26),s.beginPath(),s.arc(u,266,13,0,7),s.fill(),s.fillRect(u-3,440,6,46)}if(a===4)for(let f=0;f<70;f++)s.fillStyle=["#e24a68","#ffd23f","#f6f1ff","#c13fd0","#ff8a3d"][f%5],s.beginPath(),s.arc(c+14+n()*228,330+n()*130,6+n()*9,0,7),s.fill(),f%4===0&&(s.fillStyle="#3f7a35",s.fillRect(c+14+n()*228,360+n()*100,5,40));if(a===0||a===5){for(let f=0;f<3;f++)s.fillStyle="#4a2f1c",s.fillRect(c+26+f*80,402,48,7),s.fillRect(c+47+f*80,408,6,74);for(let f=0;f<5;f++)h(c+30+f*49,470+f%2*14,150,["#2f4a6b","#7b2f2b","#51603e","#23282d","#c9b48c"][f])}else for(let f=0;f<2;f++)h(c+70+f*110,500,170,["#2a2e35","#6b3c34"][f]);s.fillStyle="#0004",s.fillRect(c,488,256,24),s.restore()})})}function Yn(s={value:.3},{esc:t=1,sol:n=un(-.7,.4,-.5),tinta:i="#ffc987",loja:r=0}={}){let o=new rt({roughness:.86,metalness:0});return o.onBeforeCompile=a=>{a.uniforms.uL=s,a.uniforms.uT={value:new Fe(i)},a.uniforms.uS={value:n.clone().normalize()},a.uniforms.uE={value:t},a.uniforms.uJ={value:r},r&&(a.uniforms.uV={value:Wd()}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 fP,fN,fV;flat varying float fS,fB;flat varying vec3 fE,fL;uniform vec3 uS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 {mat4 I=instanceMatrix;fE=vec3(length(I[0].xyz),length(I[1].xyz),length(I[2].xyz));fS=fract(sin(dot(I[3].xz,vec2(12.98,78.23)))*4375.5);fB=I[3].y-fE.y*.5;mat3 Q=mat3(I[0].xyz/fE.x,I[1].xyz/fE.y,I[2].xyz/fE.z);vec3 cl=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;fV=(cl-(I*vec4(position,1.)).xyz)*Q;fL=uS*Q;fP=position*fE;fN=normal;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 fP,fN,fV;flat varying vec3 fE,fL;flat varying float fS,fB;uniform float uL,uE,uJ;uniform vec3 uT;float jan,ace,esp;vec2 jit;vec3 cAce;${r?"uniform sampler2D uV;":""}${Ct}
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
totalEmissiveRadiance+=cAce*ace*1.15;`).replace("#include <aomap_fragment>","{vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float az=atan(rw.x,rw.z)*7.,li=.10+.34*h2(vec2(floor(az),fS*7.))+.10*n2(vec2(az*3.,2.));reflectedLight.indirectSpecular*=mix(1.,mix(.20+.10*h2(floor(vec2(az*5.,rw.y*40.))),1.12,smoothstep(li-.02,li+.02,rw.y)),clamp(jan*1.2,0.,1.));}")},o.customProgramCacheKey=()=>"fachada"+(r?1:0),o}function Zn(s,t){let n=new nn(new Ee(1,1,1),t,s.length),i=new Tt,r=new Fe;return s.forEach((o,a)=>{i.position.set(o.x,o.y+o.h/2,o.z),i.rotation.set(0,o.r||0,0),i.scale.set(o.w,o.h,o.d),i.updateMatrix(),n.setMatrixAt(a,i.matrix),n.setColorAt(a,r.set(o.c))}),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n}function bl(s,t,n,i=r=>r.z){let r=new at,o=new Map;return s.forEach(a=>{let c=Math.floor(i(a)/t);o.has(c)||o.set(c,[]),o.get(c).push(a)}),[...o.keys()].sort((a,c)=>a-c).forEach(a=>{let c=n(o.get(a).sort((l,h)=>i(l)-i(h)));for(let l of[].concat(c))l.computeBoundingSphere?.(),l.frustumCulled=!0,r.add(l)}),r}var lg=new si({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:.5,polygonOffsetUnits:2}),An=(s,t,n=10,i=!0)=>bl(s,n,r=>{let o=Zn(r,t);if(!i)return o;let a=new nn(o.geometry,lg,r.length);return a.instanceMatrix=o.instanceMatrix,a.renderOrder=-1,[o,a]});function Ei(s,t,n,i,r,o,a,c,l,h=0,f=1,u=0){let d=u,p=o,x=a,v=Math.cos(h),g=Math.sin(h),m=(b,y)=>[i+b*v+y*g,r-b*g+y*v],M=(b,y,E,O,z,H,V)=>{let[j,fe]=m(b,y);t.push({x:j,y:E,z:fe,w:O,d:z,h:H,c:V,r:h})},S=new Fe(l),_=S.b>S.r+.012,A=_?c>9*f&&n()>.6?2:1:c>9*f?3:c>5*f?2:1,C=_?"#59656a":"#"+S.clone().lerp(new Fe("#e8e0d0"),.45).getHexString();for(let b=0;b<A;b++){let y=A===1?c:c*[.56,.28,.16][b]/(A===2?.84:1);s.push({x:i,y:d,z:r,w:p,d:x,h:y,c:l,r:h}),d+=y,_||(M(0,0,d-.1*f,p+.15*f,x+.15*f,.07*f,C),M(0,0,d-.03*f,p+.23*f,x+.23*f,.05*f,C));for(let E of[1,-1])M(E*(p/2-.03*f),0,d,.06*f,x,.16*f,C),M(0,E*(x/2-.03*f),d,p,.06*f,.16*f,C);b<A-1&&(p*=.78,x*=.78)}let I=t.length,w=n();M(p*.12,-x*.1,d,p*.4,x*.36,(.3+w*.35)*f,"#8d8a83");for(let b=0;b<3;b++)M((n()-.5)*p*.7,(n()-.5)*x*.7,d,(.16+n()*.2)*f,(.14+n()*.16)*f,(.1+n()*.14)*f,n()>.5?"#a7adac":"#767c7d");w>.6&&M(-p*.22,x*.2,d,p*.18,x*.18,.36*f,"#6d7a7c"),c>8*f&&w>.35&&(M(0,0,d,.05*f,.05*f,c*.15,"#c5cccd"),M(0,0,d,.12*f,.12*f,c*.05,"#aab2b3"));for(let b=I+1;b<t.length;b++)t[b].mi=1;return d}var Oi=()=>Oi.t??=_t(128,128,s=>{let t=s.createRadialGradient(64,64,4,64,64,64);t.addColorStop(0,"#fffc"),t.addColorStop(.5,"#fff5"),t.addColorStop(1,"#fff0"),s.fillStyle=t,s.fillRect(0,0,128,128)});function wl(s){s.updateMatrixWorld(!0);let t=s.matrixWorld.clone().invert(),n=new Map,i=[];s.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh&&!Array.isArray(o.material)){let a=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(t.clone().multiply(o.matrixWorld));for(let h of Object.keys(a.attributes))["position","normal","uv","color"].includes(h)||a.deleteAttribute(h);let c=o.material,l=c.map?c.uuid:[c.color?.getHex(),c.roughness,c.metalness,c.side,c.vertexColors,c.emissive?.getHex(),!!a.attributes.uv].join();n.has(l)||n.set(l,{m:c,l:[]}),n.get(l).l.push(a)}else o.isSprite&&i.push(o)});let r=new at;for(let{m:o,l:a}of n.values()){let c=new Le(yt(a),o);c.castShadow=c.receiveShadow=!0,r.add(c)}for(let o of i){let a=new Zt(o.material);o.getWorldPosition(a.position).applyMatrix4(t),a.scale.copy(o.scale),r.add(a)}return r.position.copy(s.position),r.quaternion.copy(s.quaternion),r.scale.copy(s.scale),r}function jo(s){let t=_t(256,64,(l,h,f)=>{let u=os(4);l.strokeStyle="#cfd6a8",l.lineWidth=3,l.beginPath(),l.moveTo(0,f/2),l.lineTo(h-6,f/2),l.stroke();for(let d=0;d<60;d++){let p=d/60,x=(f/2-2)*Math.sin(Math.PI*Math.min(1,.12+p*.92))**.6,v=150+u()*90|0;l.strokeStyle=`rgb(${v},${v},${v})`,l.lineWidth=2.6;for(let g of[1,-1])l.beginPath(),l.moveTo(p*h,f/2),l.quadraticCurveTo(p*h+9,f/2+g*x*.5,p*h+20,f/2+g*x),l.stroke()}}),n=[],i=[],r=[],o=os(5);for(let l=0;l<24;l++){let h=l*2.399,f=.95-1.55*(l/24)+o()*.12,u=[];for(let d=0;d<=5;d++){let p=d/5,x=1.12*p;u.push(un(x*Math.cos(f*(1-p*.6)),x*Math.sin(f)*.75-.7*p*p*p,0))}for(let d=0;d<5;d++)for(let p of[1,-1]){let x=u[d],v=u[d+1],g=.115,m=(_,A,C)=>{let I=un(_.x,_.y-Math.abs(C)*.42,C*g).applyAxisAngle(un(0,1,0),h);n.push(I.x+.02,I.y+2.02,I.z);let w=un(-.25,1,C*.5).applyAxisAngle(un(0,1,0),h).normalize();i.push(w.x,w.y,w.z),r.push(A,.5+C*.5)},M=d/5,S=(d+1)/5;m(x,M,0),m(v,S,0),m(v,S,p),m(x,M,0),m(v,S,p),m(x,M,p)}}let a=new ot;a.setAttribute("position",new Ve(n,3)),a.setAttribute("normal",new Ve(i,3)),a.setAttribute("uv",new Ve(r,2));let c=[];for(let l=0;l<9;l++){let h=l*.225,f=.058-.0022*l+.012*(l===0);c.push(Fi(new Ne(f*.9,f*1.06,.225,8),l%2?"#8f7a5c":"#9b8767",yn(.02*Math.sin(h),h+.112,0)))}for(let l=0;l<6;l++)c.push(Fi(new tt(.05,6,5),"#7a5a2c",yn(Math.cos(l)*.07,1.95,Math.sin(l)*.07)));return bl(s,24,l=>[[a,new rt({map:t,alphaTest:.4,side:ut,roughness:.8,color:"#a6c574"})],[yt(c),new rt({vertexColors:!0,roughness:.95})]].map(([h,f])=>{let u=new nn(h,f,l.length),d=new Tt;return l.forEach(([p,x,v,g],m)=>{d.position.set(p,x,v),d.rotation.set(.04*Math.sin(m*3),m*2.4,.05*Math.cos(m*5)),d.scale.setScalar(g),d.updateMatrix(),u.setMatrixAt(m,d.matrix)}),u.castShadow=!0,u}),l=>l[2])}function hg(){return yt([Fi(new Ne(.05,.08,.6,6),"#6b5238",yn(0,.3,0)),...[[0,.95,0,.48],[.26,.78,.1,.34],[-.24,.8,-.12,.36],[.04,.82,-.28,.32]].map(([s,t,n,i],r)=>Fi(new As(i,1),["#3d6b35","#4b7c3c","#457438","#568744"][r],yn(s,t,n,r,r*2,0,[1,.86,1])))])}function ug(s,t){let n=new nn(s,new rt({vertexColors:!0,roughness:.95,side:ut}),t.length),i=new Tt;return t.forEach(([r,o,a,c],l)=>{i.position.set(r,o,a),i.rotation.y=l*2.4,i.scale.setScalar(c),i.updateMatrix(),n.setMatrixAt(l,i.matrix)}),n.castShadow=!0,n.frustumCulled=!1,n}function Qo(s,t,n){let i=new at,r=new rt({roughness:.8});r.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float bor,pin;${Ct}float fa(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 f=fwidth(wq)+1e-5;float x=wq.x,ax=abs(x),s=${(s/2).toFixed(1)}-abs(wq.y),W=${(t/2).toFixed(2)};float det=1.-smoothstep(.006,.05,max(f.x,f.y));
 vec3 a=vec3(.105,.108,.113)*(.78+.42*fbm(wq*vec2(1.3,.6)));a*=1.+.5*(n2(wq*vec2(70.,60.))-.5)*det;a*=1.-.10*step(.5,fract(wq.y*26.))*(1.-smoothstep(.008,.03,f.y));float fx=floor(x/1.1+.5);a*=.93+.13*h2(vec2(fx,floor(wq.y/7.)));float jl=1.-smoothstep(.006,.006+f.x*1.3,abs(fract(x/1.1)-.5)*1.1),jt=1.-smoothstep(.010,.010+f.y*1.3,abs(fract(wq.y/7.)-.5)*7.);a*=1.-.45*max(jl,jt);
 float tr=abs(fbm(wq*vec2(.9,.35)+3.)-.5);a*=1.-.40*(1.-smoothstep(.0,.010,tr))*det;
 float zt=smoothstep(13.,24.,s)*(1.-smoothstep(38.,56.,s));bor=zt*(exp(-pow((ax-.19)/.13,2.))+.55*exp(-pow((ax-.62)/.30,2.))+.25*exp(-ax*ax*20.))*(.35+.95*n2(vec2(x*34.,wq.y*.22)))*(.6+.6*n2(vec2(x*9.,wq.y*.6)));a=mix(a,vec3(.022,.022,.025),clamp(bor,0.,.92));
 pin=fa(ax-W+.16,.055,f.x);float ce=fa(x,.045,f.x)*step(.44,fract(wq.y/3.4))*step(10.5,s);pin=max(pin,ce);
 float ba=fa(fract((ax-.16)/.31)-.5,.30,f.x/.31)*step(.16,ax)*step(ax,W-.28)*fa(s-3.6,2.2,f.y);pin=max(pin,ba);
 float al=fa(ax-.80,.21,f.x);pin=max(pin,al*fa(s-28.5,2.2,f.y));float tz=max(fa(ax-.66,.06,f.x),max(fa(ax-.86,.06,f.x),fa(ax-1.06,.06,f.x)));pin=max(pin,tz*fa(s-17.5,1.2,f.y));pin=max(pin,max(fa(ax-.66,.06,f.x),fa(ax-.86,.06,f.x))*fa(s-40.5,1.2,f.y));
 float gst=.55+.45*smoothstep(.22,.55,n2(wq*vec2(15.,7.)))*(1.-.25*n2(wq*60.)*det);pin*=gst*(1.-clamp(bor,0.,1.)*.62);a=mix(a,vec3(.78,.77,.73),pin);diffuseColor.rgb=a;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.74-.22*fbm(wq*.8),.42,clamp(bor,0.,1.));`)},r.customProgramCacheKey=()=>"pista"+s+"_"+t;let o=new Le(new gt(t,s).rotateX(-Math.PI/2),r);o.receiveShadow=!0,i.add(o),n.forEach((u,d)=>{let p=_t(256,512,(v,g,m)=>{v.fillStyle="#d6d4cc",v.font="700 300px Arial,sans-serif",v.textAlign="center",v.save(),v.translate(g/2,m*.82),v.scale(.72,1.75),v.fillText(u,0,0),v.restore();let M=os(d+4);v.globalCompositeOperation="destination-out";for(let S=0;S<900;S++)v.fillStyle=`rgba(0,0,0,${M()*.35})`,v.fillRect(M()*g,M()*m,2+M()*5,4+M()*26)}),x=new Le(new gt(1.9,3.6).rotateX(-Math.PI/2),new rt({map:p,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));x.position.set(0,.004,(d?1:-1)*(s/2-8.4)),x.rotation.y=d?0:Math.PI,x.receiveShadow=!0,i.add(x)});let a=[],c=[],l=new Fe,h=[];for(let u=-s/2;u<=s/2;u+=3.4)for(let d of[1,-1]){let p=d*(t/2+.16);h.push(Fi(new Ne(.018,.026,.07,8),"#d8a024",yn(p,.035,u))),a.push(p,.085,u),l.set(u>s*.36?"#ffb347":"#ffe9bf"),c.push(l.r,l.g,l.b)}for(let u=0;u<9;u++)for(let[d,p]of[[-s/2-.3,"#3dff8f"],[s/2+.3,"#ff4438"]])a.push((u-4)*t/8,.07,d),l.set(p),c.push(l.r,l.g,l.b);i.add(qt(h));let f=new ot;return f.setAttribute("position",new Ve(a,3)),f.setAttribute("color",new Ve(c,3)),i.add(new Es(f,new es({size:.17,map:Sl(),vertexColors:!0,transparent:!0,blending:ss,depthWrite:!1}))),i}var or=(s,t)=>{let n=new ot;n.setAttribute("position",new Ve(new Float32Array(s*3),3)),n.setAttribute("color",new Ve(new Float32Array(s*3),3));let i=new Es(n,new es({size:t,map:Sl(),vertexColors:!0,transparent:!0,blending:ss,depthWrite:!1}));return i.frustumCulled=!1,i};function fg(){let s=new zt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{k:{value:0},z:{value:0},a:{value:1},c:{value:new Fe("#eef4f5")}},vertexShader:"varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ct+`varying vec2 v;uniform float k,z,a;uniform vec3 c;void main(){vec2 p=v*vec2(a,1.);float s=1./(1.+z*1.6),f=fbm(p*(1.2+s*2.4)+vec2(z*.7,3.)),g=fbm(p*(3.+s*3.)-vec2(2.,z*1.1));float d=f*.68+g*.32,o=smoothstep(1.-k*1.25,1.18-k*1.02,d+k*.22);o=max(o,smoothstep(.82,1.,k));gl_FragColor=vec4(c*(.84+.24*g),clamp(o,0.,1.));
#include <colorspace_fragment>
}`}),t=new Wt;return t.add(new Le(new gt(2,2),s)),t.children[0].frustumCulled=!1,{s:t,m:s}}function ar(s,t,n,i,r=2048){let o=new Ui(t,n);o.castShadow=!0,o.shadow.mapSize.set(r,r);let a=o.shadow.camera;return a.left=a.bottom=-34,a.right=a.top=34,a.near=1,a.far=160,o.shadow.bias=-6e-4,o.shadow.normalBias=.05,o.userData.dir=i.clone(),o.userData.segue=c=>{o.target.position.copy(c),o.position.copy(c).addScaledVector(o.userData.dir,80),o.target.updateMatrixWorld()},o}function as({cores:s=["#b5541c","#d08a1f","#c9a227","#8a9a34","#5e7f33","#a83c1a","#4c7030"],longeZ:t=164,fatia:n=8}={}){let i=_t(256,256,(v,g)=>{let m=os(77);for(let M=0;M<95;M++){let S=Math.sqrt(m())*104,_=m()*6.3,A=135+m()*85|0;v.save(),v.translate(128+Math.cos(_)*S,128+Math.sin(_)*S),v.rotate(m()*6.3),v.fillStyle=`rgb(${A},${A},${A})`,v.beginPath(),v.moveTo(-23,0),v.quadraticCurveTo(0,-19,24,0),v.quadraticCurveTo(0,19,-23,0),v.fill(),v.restore()}}),r=[],o=[],a=[],c=[],l=os(19),h=[];for(let v=0;v<9;v++){let g=v*2.4,m=v?.24+.09*(v%3):0;h.push([Math.cos(g)*m,.68+v%4*.13,Math.sin(g)*m,.21+.06*(v*7%4)/3])}for(let v=0;v<117;v++){let g=h[v%9],m=l()*2-1,M=l()*6.3,S=Math.sqrt(1-m*m),_=un(S*Math.cos(M),m*.8,S*Math.sin(M)).normalize(),A=un(g[0],g[1],g[2]).addScaledVector(_,g[3]*(.72+l()*.35)),C=un(l()-.5,l()-.5,l()-.5).normalize(),I=C.clone().cross(_).normalize(),w=_.clone().cross(I).addScaledVector(_,(l()-.5)*1.2).normalize(),b=.135+l()*.05,y=ci(.55+(A.y-.55)*.75,.45,1),E=A.clone().sub(un(0,.72,0)).normalize().lerp(_,.45).normalize();for(let[O,z]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let H=A.clone().addScaledVector(I,O*b).addScaledVector(w,z*b);r.push(H.x,H.y,H.z),o.push(E.x,E.y,E.z),a.push((O+1)/2,(z+1)/2),c.push(y,y,y)}}let f=new ot;f.setAttribute("position",new Ve(r,3)),f.setAttribute("normal",new Ve(o,3)),f.setAttribute("uv",new Ve(a,2)),f.setAttribute("color",new Ve(c,3));let u=new ot;{let v=r.length/3,g=[];for(let m=0;m<v;m+=18)for(let M=0;M<6;M++)g.push(m+M);for(let[m,M,S]of[["position",r,3],["normal",o,3],["uv",a,2],["color",c,3]]){let _=[];for(let A=0;A<g.length;A+=6){let C=[0,1,2].map(I=>(M[g[A]*S+I]+M[g[A+2]*S+I])/2);for(let I=0;I<6;I++)for(let w=0;w<S;w++){let b=M[g[A+I]*S+w];_.push(m==="position"?C[w]+(b-C[w])*1.4:b)}}u.setAttribute(m,new Ve(_,S))}}let d=yt(h.map((v,g)=>Fi(new As(v[3]*.56,1),"#5f5f5f",yn(v[0],v[1],v[2],g,g*2)))),p=yt([Fi(new Ne(.02,.042,.62,7),"#54412f",yn(0,.31,0)),Fi(new Ne(.01,.02,.36,5),"#54412f",yn(.09,.6,0,0,0,-.6)),Fi(new Ne(.01,.02,.36,5),"#54412f",yn(-.08,.62,.04,.3,0,.6))]),x=[1,2,0].map(v=>{let g=new rt({vertexColors:!0,roughness:.95,...v===1?{map:i,alphaTest:.42,side:ut}:{}});return v===1&&(g.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.24;
#include <opaque_fragment>`)}),g});return v=>bl(v,n,g=>{let m=[],M=new Tt,S=new Fe;return[[f,1],[d,2],[p,0]].forEach(([_,A],C)=>{if(A===2&&Math.abs(g[0][2]-148)<10)return;let I=new nn(A===1&&g[0][2]>t?u:_,x[C],g.length);g.forEach((w,b)=>{M.position.set(w[0],w[1],w[2]),M.rotation.y=b*2.4,M.scale.set(w[3],w[3]*(.9+b%5*.07),w[3]),M.updateMatrix(),I.setMatrixAt(b,M.matrix),A&&I.setColorAt(b,S.set(s[w[4]??(b*7+(b>>3))%7]).multiplyScalar(.75+b%4*.1))}),I.castShadow=I.receiveShadow=!0,m.push(I)}),m},g=>g[2])}var{V:dg,mt:_n,pinta:pg,mat:Tl,mix:Tx}=Nt,mu=(s,t)=>{let n=atob(s),i=new Uint8Array(n.length);for(let r=0;r<n.length;r++)i[r]=n.charCodeAt(r);return new t(i.buffer)},Kr=Ct+"float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}float n3(vec3 p){p+=57.;vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(h3(i),h3(i+e.yxx),f.x),mix(h3(i+e.xyx),h3(i+e.yyx),f.x),f.y),mix(mix(h3(i+e.xxy),h3(i+e.yxy),f.x),mix(h3(i+e.xyy),h3(i+1.),f.x),f.y),f.z);}";function mg(){let s=new rt({color:"#fff",roughness:.72,metalness:.18,envMapIntensity:.7});return s.defines={PATINA:1},s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
 float h=h2(floor(p)+2.);diffuseColor.rgb*=(.80+.24*h)*(.84+.3*n3(oP*6.))*(1.-.42*j)*(.9+.16*n3(oP*38.));diffuseColor.rgb*=1.-.30*smoothstep(.45,.8,n3(oP*vec3(5.,.7,5.)));}`)},i.customProgramCacheKey=()=>"pedra"+t,i}function El(){let s=new at,t=window.ESTATUA,n=mg(),i=new at;i.position.y=8.05,s.add(i);let r=(g,m,M=i)=>{let S=new Le(g,m);return S.castShadow=S.receiveShadow=!0,M.add(S),S};{let g=mu(t.p,Int16Array),m=mu(t.n,Int8Array),M=g.length/3,S=new Float32Array(M*3),_=new Float32Array(M*3),A=new Float32Array(M);for(let I=0;I<M;I++){for(let w=0;w<3;w++)S[I*3+w]=g[I*3+w]/4e3,_[I*3+w]=m[I*4+w]/127;A[I]=m[I*4+3]/127}let C=new ot;C.setAttribute("position",new wt(S,3)),C.setAttribute("normal",new wt(_,3)),C.setAttribute("oc",new wt(A,1)),C.setIndex(new wt(mu(t.i,Uint16Array),1)),r(C,n)}let o=[],a=(g,m)=>{g=gg(g),m&&g.applyMatrix4(m),o.push(g)};{let g=[[.268,0],[.3,.008],[.303,.03],[.29,.04],[.3,.105],[.318,.115],[.322,.14],[.302,.15],[.272,.145],[.268,0]].map(M=>new Ce(...M)),m=_n(0,5.155,-.035,-.13);a(new hn(g,56,-2,4),m);for(let M=0;M<7;M++){let S=(M-3)*.4,_=new Xt(.036,.7,4,1);_.scale(1,1,.55),_.translate(0,.35,0),a(_,m.clone().multiply(_n(Math.sin(S*1.1)*.27,.09+Math.cos(S)*.03,.03+.21*Math.cos(S*1.1),.38*Math.cos(S),0,-S*1.02)))}}{let g=[[0,-.42],[.022,-.4],[.05,-.36],[.03,-.31],[.044,-.27],[.05,-.05],[.058,.08],[.046,.14],[.075,.2],[.12,.27],[.17,.3],[.205,.31],[.212,.34],[.175,.352],[.12,.355],[.12,.47],[.14,.49],[.14,.515],[0,.52]].map(w=>new Ce(...w)),m=new hn(g,40),M=m.attributes.position;for(let w=0;w<M.count;w++){let b=M.getY(w);if(b>-.28&&b<.09){let y=Math.atan2(M.getZ(w),M.getX(w)),E=1+.1*Math.cos(y*12);M.setX(w,M.getX(w)*E),M.setZ(w,M.getZ(w)*E)}}m.computeVertexNormals();let S=_n(-.872,5.8,.125,.07,0,.05);a(m,S),a(new Kt(.2,.0075,6,40).rotateX(Math.PI/2),S.clone().multiply(_n(0,.43,0)));for(let w=0;w<26;w++)a(new Ne(.0045,.0045,.09,5),S.clone().multiply(_n(Math.cos(w*.2417)*.2,.385,Math.sin(w*.2417)*.2)));let _=new tt(1,44,40),A=_.attributes.position;for(let w=0;w<A.count;w++){let b=dg().fromBufferAttribute(A,w),y=(b.y+1)/2,E=Math.atan2(b.z,b.x),O=Math.sin(Math.PI*Math.pow(y,.62))*.145*(1+.2*Math.sin(E*5+y*7)*(.3+y)),z=.05*y*y;A.setXYZ(w,Math.cos(E+y*1.1)*O+z,y*.52*(1+.1*Math.sin(E*3+1)*y),Math.sin(E+y*1.1)*O)}_.computeVertexNormals(),_.applyMatrix4(S.clone().multiply(_n(0,.5,0)));let C=r(_,new rt({color:"#ffbf45",metalness:1,roughness:.24,emissive:"#ff9a1f",emissiveIntensity:.55,envMapIntensity:1.6})),I=En("#ffb54a",1.25);I.material.opacity=.5,I.position.set(-.88,6.52,.15),i.add(I),s.userData.chama=I}{let g=_t(420,640,(_,A,C)=>{_.fillStyle="#808080",_.fillRect(0,0,A,C),_.strokeStyle="#5a5a5a",_.lineWidth=10,_.strokeRect(22,22,A-44,C-44),_.fillStyle="#3c3c3c",_.textAlign="center",_.font='700 74px Georgia,"Times New Roman",serif',["JULY","IV","MDCC","LXXVI"].forEach((I,w)=>_.fillText(I,A/2,170+w*116))});g.colorSpace=oi;let m=new rt({color:"#7fb09d",roughness:.75,metalness:.15,map:g.clone(),bumpMap:g,bumpScale:-3});m.map.colorSpace=oi,m.color.multiplyScalar(1.75);let M=Tl("#79ab99",{roughness:.8}),S=r(new Ee(.56,.86,.085),[M,M,M,M,m,M]);S.position.set(.6,3.52,.7),S.rotation.set(-.24,.3,-.1)}let c=r(yt(o.map(g=>{for(let m of Object.keys(g.attributes))["position","normal","oc"].includes(m)||g.deleteAttribute(m);return g})),n),l=Jr("#cdbb9d",[.52,.27]),h=Jr("#ddceb2",[1.1,.5]),f=Tl("#3b332a",{roughness:1}),u=(g,m,M,S=l,_=g)=>{let A=new Ee(g,m,_);return A.translate(0,M+m/2,0),r(A,S,s)};{let g=new Ne(2.29068,2.828,3,4,6);g.rotateY(Math.PI/4);let m=g.toNonIndexed();m.computeVertexNormals(),m.translate(0,1.5+1.5,0),r(m,l,s)}u(4.5,.34,1.2,h),u(4.1,.22,1.54,h),u(3.55,.2,4.5,h),u(3.2,.28,4.7,h),u(2.62,1.75,4.98),u(3.35,.16,6.73,h),u(3.55,.2,6.89,h),u(2.7,.42,7.09,h),u(2.15,.34,7.51,h),u(1.95,.2,7.85,h);let d=[],p=[],x=[];for(let g=0;g<4;g++){let m=new it().makeRotationY(g*Math.PI/2),M=(S,_,A)=>{let C=pg(S,A,m.clone().multiply(_));p.push(C)};for(let S=0;S<4;S++)M(new Ne(.115,.135,1.62,14),_n(-1.02+S*.68,5.86,1.42),"#d9caae");for(let S=0;S<4;S++)M(new Ee(.34,.1,.34),_n(-1.02+S*.68,6.69,1.42),"#e2d4ba"),M(new Ee(.36,.1,.36),_n(-1.02+S*.68,5.03,1.42),"#e2d4ba");for(let S=0;S<3;S++)M(new Ee(.4,1.4,.08),_n(-.68+S*.68,5.8,1.29),"#2b2620");M(new Ee(.62,1.15,.14),_n(0,3.4,1.8,-.13),"#2b2620"),M(new Ne(.31,.31,.14,20,1,!1,0,Math.PI).rotateX(-Math.PI/2).rotateZ(Math.PI/2),_n(0,3.97,1.725,-.13),"#2b2620");for(let S of[-1,1])M(new Ee(.14,1.3,.2),_n(S*.4,3.42,1.82,-.13),"#e0d2b8");for(let S=0;S<9;S++)M(new Ne(.075,.075,.05,12).rotateX(Math.PI/2),_n(-1.28+S*.32,4.6,1.79),"#b9a888");for(let S=0;S<15;S++)M(new Ne(.03,.045,.3,8),_n(-1.6+S*.2285,7.24,1.66),"#d9caae");M(new Ee(3.5,.07,.14),_n(0,7.42,1.66),"#e4d7be")}let v=qt(p,{roughness:.92});v.castShadow=v.receiveShadow=!0,s.add(v);{let g=(M,S)=>{let _=[];for(let A=0;A<22;A++){let C=A%2?M:S,I=A/22*6.2832;_.push(new Ce(Math.cos(I)*C,Math.sin(I)*C))}return new Gt(_)},m=(M,S,_,A,C)=>{let I=new sn(g(M,S),{depth:_,bevelEnabled:!1});I.rotateX(-Math.PI/2),I.translate(0,A,0);let w=I.index?I.toNonIndexed():I;return w.computeVertexNormals(),r(w,C,s)};m(4.35,5.9,.95,0,Jr("#a89679",[.7,.24])),m(4.45,6.02,.12,.95,h),m(4.05,5.5,.05,1.03,Tl("#6f8a4e",{roughness:1})),u(5.4,.2,1.02,h)}return s}var{V:on,mix:ea,mat:$n,mt:Vt,pinta:Dt,sorte:xg}=Nt,gu=(s,t,n="",i="")=>(s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;float mo;`+Ct+n).replace("#include <color_fragment>",t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+i)},s.customProgramCacheKey=()=>t+i,s),ta=(s,t,n,i,r,o=.02)=>{let a=new Le(new gt(s,t).rotateX(-Math.PI/2),r);return a.position.set(n,o,i),a.receiveShadow=!0,a};function Ai(s,t,n=.034){let i=new Pn(s.map(l=>on(l[0],0,l[1])),!1,"catmullrom",.35),r=s.length*14,o=[],a=[];for(let l=0;l<=r;l++){let h=i.getPoint(l/r),f=i.getTangent(l/r);if(o.push(h.x-f.z*t,n,h.z+f.x*t,h.x+f.z*t,n,h.z-f.x*t),l<r){let u=l*2;a.push(u,u+1,u+2,u+1,u+3,u+2)}}let c=new ot;return c.setAttribute("position",new Ve(o,3)),c.setIndex(a),c}function Al(s,t,n,i){let r=Qo(150,4.4,i?.num||["22","04"]);r.position.set(0,.03,49),s.add(r);let o=gu($n("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.19,.19,.185)*(.8+.4*fbm(wq*1.1));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.35*(1.-smoothstep(0.,.012,abs(fbm(wq*.7+8.)-.5)))*(1.-smoothstep(.02,.08,f));mo=0.;float s=-26.-wq.y;if(s>0.&&abs(wq.x)<2.2){float k=abs(fract((s-abs(wq.x)*.9)/1.5)-.5)*1.5;c=mix(c,vec3(.70,.47,.05),(1.-smoothstep(.13-f*.5,.13+f*.5,k))*.85);}diffuseColor.rgb=c;}");s.add(ta(6,156.5,0,48.6,o,.021));let a=gu($n("#fff"),"{float f=length(fwidth(wq));vec3 c=vec3(.150,.152,.155)*(.8+.4*fbm(wq*.9+4.));c*=1.+.35*(n2(wq*60.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.28*exp(-pow((abs(wq.x-7.4)-.2)/.12,2.))*n2(vec2(wq.x*20.,wq.y*.4));mo=0.;diffuseColor.rgb=c;}");s.add(ta(2.5,122,7.4,52,a,.022));for(let l of[10,40,72])s.add(ta(5.4,2.5,4.4,l,a,.0225));let c=gu($n("#fff"),"{float f=length(fwidth(wq));vec2 p=wq/1.15,g=fract(p),w=fwidth(p);float j=max(1.-smoothstep(.012,.012+w.x*1.2,min(g.x,1.-g.x)),1.-smoothstep(.012,.012+w.y*1.2,min(g.y,1.-g.y)))*(1.-smoothstep(.2,.7,max(w.x,w.y)));vec3 c=vec3(.40,.395,.375)*(.84+.18*h2(floor(p)))*(.80+.36*fbm(wq*1.4));c*=1.+.22*(n2(wq*55.)-.5)*(1.-smoothstep(.01,.05,f));c*=1.-.5*j;float o=smoothstep(.60,.80,fbm(wq*1.9+11.));c*=1.-.45*o;mo=o;c*=1.-.25*smoothstep(.45,.75,n2(wq*vec2(1.1,8.)))*n2(wq*.6);diffuseColor.rgb=c;}","","roughnessFactor=mix(.88,.45,mo);");s.add(ta(6.6,50,11.7,37,c,.024));{let l=[],h=[],f=[];l.push(Ai([[7.4,-8],[7.4,20],[7.4,60],[7.4,112]],.028),Ai([[0,4],[1,7],[4,10],[6.4,11],[7.4,14]],.024),Ai([[0,34],[1,37],[4,40],[6.4,41],[7.4,44]],.024),Ai([[0,66],[1,69],[4,72],[6.4,73],[7.4,76]],.024));for(let d of[-1,1])l.push(Ai([[7.4+d*1.12,-8],[7.4+d*1.12,50],[7.4+d*1.12,112]],.016));let u=[20,28,36,44,52];for(let d of u)l.push(Ai([[7.4,d-3],[7.8,d-1],[9.4,d],[12.4,d]],.022));for(let d of[2.85,2.95,3.12,3.22])for(let p of[10,40,72])l.push(Ai([[d,p-1.2],[d,p],[d,p+1.2]],.018));for(let d of[24,32,40,48])for(let p=0;p<9;p++)f.push(Ai([[9.3+p*.5,d],[9.5+p*.5,d],[9.6+p*.5,d]],.014));h.push(Ai([[13.55,13],[13.55,37],[13.55,61]],.014),Ai([[13.95,13],[13.95,37],[13.95,61]],.014));for(let d=13;d<61;d+=.7)h.push(Ai([[13.75,d],[13.75,d+.15],[13.75,d+.3]],.009));for(let[d,p]of[[l,"#d9a21b"],[h,"#e9e8e2"],[f,"#b8352a"]]){let x=yt(d);x.computeVertexNormals();let v=new Le(x,$n(p,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:ut}));v.receiveShadow=!0,s.add(v)}}{let x=[],v=[],g=[],m=(N,D)=>{let G=(N-13.55)/4.6;return i?1.42+.34*Math.sin(G*1.9+.5)+.05*Math.cos((D-13)/48*Math.PI*32):1.34+.42*Math.sin(G*2.5+.25)+.17*Math.cos((D-13)/48*Math.PI*16)*(1-G*.55)};for(let N=0;N<=96;N++)for(let D=0;D<=14;D++){let G=ea(12.4,61.6,N/96),ie=ea(13.45,18.2,D/14);x.push(ie,m(ie,G),G),v.push(N/96*24,D/14)}for(let N=0;N<96;N++)for(let D=0;D<14;D++){let G=N*15+D;g.push(G,G+14+1,G+1,G+1,G+14+1,G+14+2)}let M=new ot;M.setAttribute("position",new Ve(x,3)),M.setAttribute("uv",new Ve(v,2)),M.setIndex(g),M.computeVertexNormals();let S=_t(256,512,(N,D,G)=>{N.fillStyle="#eef0ee",N.fillRect(0,0,D,G),N.fillStyle="#d3d8d8";for(let ie=0;ie<8;ie++)N.fillRect(ie*32,0,2,G);N.fillStyle="#8fa9b3",N.fillRect(100,G*.1,56,G*.62),N.fillStyle="#e8ecec";for(let ie=0;ie<12;ie++)N.fillRect(100,G*(.1+ie*.055),56,3);N.fillStyle="#E2AE53",N.fillRect(0,0,D,12)});S.wrapS=bs;let _=new Le(M,new rt({map:S,roughness:.38,metalness:.25,side:ut}));_.castShadow=_.receiveShadow=!0,s.add(_);let A=M.clone();A.translate(0,.055,0);let C=new Le(A,_.material);C.castShadow=!0,s.add(C);let I=N=>_t(4096,256,(D,G,ie)=>{let ye=xg(12);D.fillStyle=N?"#000":"#26343a",D.fillRect(0,0,G,ie);let he=D.createLinearGradient(0,0,0,ie);N?(he.addColorStop(0,"#5a3c1c"),he.addColorStop(.4,"#8a5f30"),he.addColorStop(1,"#4a3018")):(he.addColorStop(0,"#4b555a"),he.addColorStop(1,"#39424a")),D.fillStyle=he,D.fillRect(0,0,G,ie);for(let Te=0;Te<64;Te++){let De=Te*64;D.fillStyle=N?"#ffdca0":"#fff";for(let L=0;L<4;L++)D.fillRect(De+10+L*2,14+L*15,44-L*6,3);D.fillStyle=N?"#3a2814":"#c9c4b8",D.fillRect(De+28,60,7,ie)}for(let Te=0;Te<26;Te++){let De=ye()*G,L=["#205B5B","#8c1d2c","#1f4f8f","#E2AE53"][Te%4];D.fillStyle=L,D.fillRect(De,96,90,20),D.fillStyle=N?"#ffe9c4":"#fff",D.fillRect(De+8,102,60,7),D.fillStyle=N?"#1a4a6a":"#0d2836",D.fillRect(De+110,92,44,28),D.fillStyle="#7fd0ff";for(let te=0;te<4;te++)D.fillRect(De+114,96+te*6,20+ye()*14,2)}for(let Te=0;Te<420;Te++){let De=ye()*G,L=30+ye()*9,te=ie-14-ye()*26;D.fillStyle=N?"#120c06":["#2a2e35","#6b3c34","#3c506b","#9a8a6d","#51603e"][Te%5],D.beginPath(),D.roundRect(De,te-L,9,L,4),D.fill(),D.beginPath(),D.arc(De+4.5,te-L-4,4,0,7),D.fill()}D.fillStyle=N?"#2a1c0e":"#5b5f60",D.fillRect(0,ie-13,G,13)}),w=new rt({map:I(0),emissiveMap:I(1),emissive:"#fff",emissiveIntensity:1.15,roughness:.1,metalness:.35,envMapIntensity:.9}),b=[],y=[],E=[];for(let N=0;N<=96;N++){let D=ea(13,61,N/96),G=m(14.3,D);if(b.push(14.3,0,D,14.3+-.22,G,D),y.push(N/96,0,N/96,1),N<96){let ie=N*2;E.push(ie,ie+2,ie+1,ie+1,ie+2,ie+3)}}let O=new ot;if(O.setAttribute("position",new Ve(b,3)),O.setAttribute("uv",new Ve(y,2)),O.setIndex(E),O.computeVertexNormals(),O.attributes.normal.getX(0)>0){for(let D=0;D<E.length;D+=3){let G=E[D];E[D]=E[D+1],E[D+1]=G}O.setIndex(E),O.computeVertexNormals()}let z=new Le(O,w);z.receiveShadow=!0,s.add(z),n.push(N=>w.emissiveIntensity=.55+N*1.5);let H=[],V=(N,D,G,ie,ye,he,Te,De=0,L=0)=>H.push(Dt(new Ee(N,D,G),ie,Vt(ye,he,Te,L,0,De)));for(let N=0;N<=96;N++){let D=ea(13,61,N/96),G=m(14.3,D);V(.03,G,.018,"#e6eaea",14.3-.115,G/2,D,.11+.05)}for(let N of[.3,.62,.94])V(.02,.018,48,"#dfe4e4",14.3-N*.155,N,74/2);for(let N=0;N<=16;N++){let D=ea(13.4,60.6,N/16),G=m(13.75,D);H.push(Dt(new Ne(.035,.045,.75,10),"#f2f3f1",Vt(13.98,.375,D)));for(let ie of[1,-1]){let ye=on(13.98,.73,D),he=on(13.72,G,D+ie*.75),Te=he.clone().sub(ye);H.push(Dt(new Ne(.018,.03,Te.length(),8),"#f2f3f1",new it().compose(ye.add(he).multiplyScalar(.5),new Ht().setFromUnitVectors(on(0,1,0),Te.normalize()),on(1,1,1))))}}V(3.4,1,.06,"#dfe3e1",16,.5,13),V(3.4,1,.06,"#dfe3e1",16,.5,61),V(.05,1.2,48,"#cfd5d5",17.7,.6,74/2),V(.25,.34,48,"#8d9698",14.3-.03,.05,74/2);let j=[["#1d3f73","#c9d6e6","AURORA"],["#205B5B","#E2AE53","SAES"],["#8c1d2c","#e8c07a","LUMEN"],["#c65d1e","#20323c","NORTE"],["#205B5B","#E2AE53","SAES"]];[20,28,36,44,52].forEach((N,D)=>{let ie=(te,ae,X,Q,be)=>{let Se=ae.clone().sub(te),Ie=new it().makeRotationFromEuler(new wn(0,-Math.atan2(Se.z,Se.x),0)).setPosition(te.add(ae).multiplyScalar(.5));H.push(Dt(new Ee(Se.length(),Q,X),be,Ie))};H.push(Dt(new Ne(.24,.24,.32,18),"#d9dedd",Vt(13.85,.34,N-1.6)),Dt(new Ne(.06,.06,.3,10),"#8b9395",Vt(13.85,.12,N-1.6)),Dt(new Ne(.27,.27,.03,18),"#205B5B",Vt(13.85,.34+.17,N-1.6))),V(.5,.2,.2,"#cfd5d4",14.05,.34,N-1.6);let ye=on(13.85,.34,N-1.6),he=on(12.95,.34,N-.98),Te=on(12.12,.34-.01,N-.4);ie(ye.clone(),he.clone(),.21,.2,"#e9ecea"),ie(he.clone().lerp(ye,.1),Te.clone(),.17,.165,"#cdd4d4"),ie(ye.clone().add(on(0,.03,0)),he.clone().add(on(0,.03,0)),.214,.055,"#2b3d45"),ie(he.clone().add(on(0,.03,0)),Te.clone().add(on(0,.03,0)),.174,.045,"#2b3d45"),ie(he.clone().add(on(0,.103,0)),Te.clone().add(on(0,.085,0)),.12,.012,"#205B5B");for(let te=0;te<4;te++)V(.05,.2,.2,te%2?"#3a4042":"#565d60",12.08,.34,N-.36+te*.045);V(.03,.32,.03,"#99a1a3",12.55,.17,N-.7),V(.03,.32,.03,"#99a1a3",12.45,.17,N-.62),V(.14,.03,.05,"#d79a16",12.5,.06,N-.66);for(let te of[-.06,.06])H.push(Dt(new Ne(.035,.035,.03,12).rotateX(Math.PI/2),"#15181a",Vt(12.5+te,.036,N-.66)));let De=(te,ae,X=.022)=>{for(let Q of[1,-1])H.push(Dt(new Ne(X,X,.016,10).rotateX(Math.PI/2),"#121416",Vt(te,X,ae+Q*.05)))};V(.2,.05,.12,"#e2a91c",12.72,.055,N),V(.07,.05,.1,"#22292c",12.74,.1,N),De(12.66,N),De(12.78,N),V(.24,.01,.01,"#c0392b",12.52,.06,N);for(let te=0;te<4;te++){let ae=11.95-te*.19,X=N+.62;V(.15,.012,.1,"#5d6467",ae,.045,X),De(ae-.045,X,.016),De(ae+.045,X,.016),V(.005,.1,.1,"#c9cfd0",ae+.07,.1,X);for(let Q=0;Q<4;Q++)V(.05,.032,.04,["#7a2f2a","#2a4a6e","#3a3a3a","#8a7a4a"][(Q+te)%4],ae-.035+Q%2*.06,.068+(Q>1?.033:0),X-.02+Q%2*.03)}if(V(.13,.05,.09,"#e8ecea",12.16,.055,N+.62),V(.05,.05,.085,"#205B5B",12.15,.095,N+.62),De(12.12,N+.62,.018),De(12.2,N+.62,.018),V(.34,.018,.07,"#3a4144",11.62,.13,N+.3,0,.35),V(.22,.04,.08,"#e2a91c",11.62,.045,N+.42),De(11.56,N+.42,.018),De(11.68,N+.42,.018),D%2){V(.16,.15,.36,"#f2f3f0",11.25,.27,N-.62),V(.163,.03,.37,"#205B5B",11.25,.25,N-.62),V(.15,.03,.4,"#4a5154",11.25,.06,N-.62),V(.13,.09,.09,"#e8ecea",11.25,.11,N-.86);for(let te of[1,-1])V(.012,.2,.012,"#7d8588",11.25+te*.05,.14,N-.6+te*.05,0,.6)}else H.push(Dt(new Ne(.065,.065,.46,16).rotateX(Math.PI/2),"#e9ecec",Vt(10.75,.135,N+.95))),V(.12,.03,.62,"#c0392b",10.75,.055,N+.9),V(.12,.1,.11,"#c0392b",10.75,.1,N+.62);for(let te=0;te<6;te++)H.push(Dt(new Xt(.016,.045,8),"#ff6a1a",Vt([10,10,10.9,10.9,12.55,12.9][te],.045,N+[1.12,-1.12,.42,-.42,.25,-.25][te])));for(let te=0;te<5;te++){let ae=11.4+t()*1.3,X=N+(t()-.5)*1.7;H.push(Dt(new Ne(.011,.013,.05,6),te%2?"#ff7a1a":"#d7e021",Vt(ae,.066,X)),Dt(new Ne(.009,.009,.045,6),"#1f2a38",Vt(ae,.022,X)),Dt(new tt(.0095,7,6),"#e8e4da",Vt(ae,.102,X)))}let L=Dn({ca:j[D][0],cb:j[D][1],nome:j[D][2],q:.5});L.position.set(11.3,Xn,N),L.rotation.y=Math.PI/2,L.userData.estado(.3+D*.17,{gear:1}),s.add(wl(L))});let fe=_t(2048,i?352:160,(N,D,G)=>{N.clearRect(0,0,D,G),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle",i?(N.fillStyle="#133838",N.beginPath(),N.roundRect(6,6,D-12,G-12,46),N.fill(),N.fillStyle="#E2AE53",N.fillRect(60,G-44,D-120,10),N.fillStyle="#fff",N.font='700 138px "Exo 2",Arial,sans-serif',N.fillText(i.nome,D/2,G*.3,D-120),N.font='600 104px "Exo 2",Arial,sans-serif',N.fillText(i.sub,D/2,G*.66,D-120)):(N.font='700 128px "Exo 2",Arial,sans-serif',N.fillText("WELCOME TO NEW YORK",D/2,G/2))}),re=new rt({map:fe,emissiveMap:fe,emissive:"#fff",emissiveIntensity:.35,transparent:!0,alphaTest:.3,color:"#fff",side:ut,roughness:.5}),Ae=new Le(new gt(i?10.6:10.5,i?1.82:.82),re);Ae.position.set(13.75,i?2.72:2.24,33),Ae.rotation.y=-Math.PI/2,s.add(Ae),V(.03,.03,10.6,"#8b9395",13.79,1.84,33),V(.03,.03,10.6,"#8b9395",13.79,2.05,33);for(let N=0;N<15;N++)V(.02,.62,.02,"#8b9395",13.8,1.86,27.8+N*.745);n.push(N=>re.emissiveIntensity=.25+N*1.1);for(let N=0;N<11;N++){let D=15+N*4.3;V(.5,.22,.8,"#b5bcbd",16.6,1.72,D),V(.3,.16,.4,"#8f989a",16.6,1.86,D+.1)}for(let N of[16,24,32,40,48,56]){H.push(Dt(new Ne(.022,.045,3,10),"#aab2b4",Vt(13.2,1.5,N))),V(.06,.05,.55,"#7e878a",13.2,3,N);for(let G=0;G<5;G++)V(.05,.07,.075,"#fff3d2",13.15,2.98,N-.2+G*.1,.5);let D=En("#ffe8bd",.9);D.position.set(13.1,2.98,N),s.add(D),n.push(G=>D.material.opacity=.15+G*.8)}let K=(N,D,G={})=>{let ie=new Le(new hn(N.map(ye=>new Ce(...ye)),28),$n(D,{roughness:.6,...G}));return ie.position.set(16.2,0,66),ie.castShadow=ie.receiveShadow=!0,s.add(ie),ie};K([[0,0],[.95,0],[.95,.55],[.52,.6],[.4,1.6],[.36,4.6],[.52,5.3],[.86,5.75],[.92,5.8],[.92,5.95],[.8,5.96]],"#eceae3"),K([[.8,5.98],[1.04,6.62]],"#1d3a44",{roughness:.06,metalness:.75,side:ut,emissive:"#ffb860",emissiveIntensity:.1,envMapIntensity:1.5}),K([[1.1,6.62],[1.13,6.68],[1.08,6.8],[.5,6.92],[0,6.94]],"#f3f2ed"),K([[1.12,6.66],[1.145,6.7],[1.12,6.74]],"#E2AE53");for(let N=0;N<14;N++){let D=N*.4488,G=on(16.2+Math.cos(D)*.81,5.98,66+Math.sin(D)*.81),ie=on(16.2+Math.cos(D)*1.05,6.62,66+Math.sin(D)*1.05),ye=ie.clone().sub(G);H.push(Dt(new Ne(.012,.012,ye.length(),5),"#e8ebea",new it().compose(G.clone().add(ie).multiplyScalar(.5),new Ht().setFromUnitVectors(on(0,1,0),ye.normalize()),on(1,1,1))),Dt(new Ne(.006,.006,.12,5),"#c9cfd0",Vt(16.2+Math.cos(D)*1,5.98,66+Math.sin(D)*1)))}H.push(Dt(new Kt(1,.007,6,40).rotateX(Math.PI/2),"#c9cfd0",Vt(16.2,6.04,66)),Dt(new Ne(1,.86,.05,28),"#d9d8d1",Vt(16.2,5.95,66)),Dt(new tt(.24,18,14),"#f6f6f3",Vt(16.5,7.12,65.8)),Dt(new Ne(.012,.02,1.5,6),"#d5dada",Vt(15.9,7.6,66.2)),Dt(new Ne(.008,.012,1,6),"#c0392b",Vt(16.1,7.4,66.5)));for(let N=0;N<9;N++)V(.02,.16,.1,"#22343c",15.83-0,1.4+N*.38,66);{let D=new Gt;D.moveTo(-2.6,0),D.lineTo(-2.6,.9),D.quadraticCurveTo(0,2.5,2.6,.9),D.lineTo(2.6,0);let G=new ns;G.moveTo(-2.1,0),G.lineTo(-2.1,.85),G.quadraticCurveTo(0,1.75,2.1,.85),G.lineTo(2.1,0);let ie=new Le(new sn(D,{depth:3.2,bevelEnabled:!1,curveSegments:20}),$n("#d8dedd",{roughness:.5,metalness:.3}));ie.rotation.y=-Math.PI/2,ie.position.set(17.2,.02,78),ie.scale.z=1,ie.castShadow=!0,s.add(ie);let ye=new Le(new Zs(new Gt(G.getPoints(20))),$n("#161c1f"));ye.rotation.y=-Math.PI/2,ye.position.set(13.985,.03,78),s.add(ye);let he=new Le(new gt(4.6,.1),$n("#205B5B"));he.rotation.y=-Math.PI/2,he.position.set(13.98,.98,78),s.add(he);let Te=Dn({q:.5});Te.scale.setScalar(.9),Te.position.set(12.9,Xn*.9,78+.1),Te.rotation.y=-Math.PI/2,Te.userData.estado(.7,{gear:1}),s.add(wl(Te)),s.add(ta(6,6.4,11.6,78,c,.0235))}let Z=(N,D,G,ie,ye,he)=>{let Te=_t(256,96,(te,ae,X)=>{te.fillStyle=D,te.fillRect(0,0,ae,X),te.fillStyle=G,te.font="700 76px Arial",te.textAlign="center",te.textBaseline="middle",te.fillText(N,ae/2,X/2+5,ae-20)}),De=new rt({map:Te,emissiveMap:Te,emissive:"#fff",emissiveIntensity:.45}),L=new Le(new Ee(he,.2,.04),[$n("#222"),$n("#222"),$n("#222"),$n("#222"),De,De]);L.position.set(ie,.17,ye),L.rotation.y=-Math.PI/2-.35,L.castShadow=!0,s.add(L);for(let te of[1,-1])V(.02,.08,.02,"#777",ie,.04,ye+te*he*.3)};Z("A","#15181a","#ffd23a",3.4,12,.26),Z(i?.placa||"22-04","#b3221c","#fff",3.4,8.1,.5),Z("A 2","#15181a","#ffd23a",3.4,42.2,.4),Z(i?.placa||"22-04","#b3221c","#fff",3.4,37.9,.5),Z("B \u2192","#ffd23a","#15181a",5.8,26,.4);for(let N=0;N<4;N++){V(.24,.13,.18,"#e07a1f",-3.5-N*.5,.12,-8),V(.02,.08,.02,"#777",-3.5-N*.5,.04,-8);let D=En(N<2?"#fff":"#ff4438",.55);D.position.set(-3.5-N*.5,.14,-8.12),s.add(D)}{H.push(Dt(new Ne(.015,.02,.95,8),"#d9dddd",Vt(4.9,.475,21)));for(let N=0;N<5;N++)H.push(Dt(new Ne(.095-N*.013,.108-N*.013,.17,14,1,!0).rotateZ(Math.PI/2),N%2?"#f7f5ef":"#ff6a1a",Vt(4.9-.12-N*.168,.93-N*.018,21,0,0,.1)))}for(let N=0;N<13;N++)V(.03,.26,.03,N%2?"#e9e6df":"#c0392b",(N-6)*.24,.13,126.5),V(.12,.02,.25,"#c0392b",(N-6)*.24,.26,126.5);H.push(Dt(new Ne(.03,.04,1.7,6),"#c0392b",Vt(-4.4,.85,20)));for(let N=0;N<4;N++)V(.05,.1,.35,"#f3f1ea",-4.4,.7+N*.28,20);V(.4,.3,.5,"#c0392b",-4.9,.15,20.4);let J=qt(H,{roughness:.55,metalness:.08});J.castShadow=J.receiveShadow=!0,s.add(J);let ue=or(120,.16),Re=ue.geometry.attributes;for(let N=0;N<120;N++){let D=N%2?1:-1;Re.position.setXYZ(N,7.4+D*1.3,.07,-7+(N>>1)*2),Re.color.setXYZ(N,.12,.3,1)}s.add(ue)}}function Xd(s,t,n){let i=new ts([...s,s[0]].map(l=>new Ce(...l))),r=620,o=new nn(new As(.5,0),$n("#fff",{roughness:1,flatShading:!0}),r),a=new Tt,c=new Fe;for(let l=0;l<r;l++){let h=i.getPoint(l/r),f=.45+n()*.75;a.position.set(h.x+(n()-.5)*1.2,t+(n()-.5)*.3,h.y+(n()-.5)*1.2),a.rotation.set(n()*6,n()*6,n()*6),a.scale.set(f,f*.7,f*.9),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,c.set(["#8b8175","#6f675e","#a0968a","#5d5750"][l%4]))}return o.receiveShadow=!0,o.frustumCulled=!1,o}var{V:na,mat:ia,mt:cs,pinta:ls}=Nt;function Cl(s){let t=new at,n=[],i=[],r=0,o="#d6cab4",a=[];for(let[f,u,d]of[[7.4,5.6,3.6],[6.2,4.8,4.4],[4.9,3.9,15],[4,3.3,3.6],[3.1,2.7,2.2]]){n.push({x:0,y:r,z:0,w:f,d:u,h:d,c:o});for(let p of[1,-1]){let x=Math.round(f/.62),v=Math.round(u/.62);for(let g=0;g<=x;g++)i.push({x:-f/2+f*g/x,y:r,z:p*(u/2+.03),w:.12,d:.1,h:d+.1,c:"#e6dcc8"});for(let g=0;g<=v;g++)i.push({x:p*(f/2+.03),y:r,z:-u/2+u*g/v,w:.1,d:.12,h:d+.1,c:"#e6dcc8"})}r+=d,i.push({x:0,y:r-.05,z:0,w:f+.2,d:u+.2,h:.16,c:"#e6ddcb"})}for(let[f,u,d]of[[2.1,.7,"#b9c2c4"],[1.7,.8,"#cfd6d7"]])i.push({x:0,y:r,z:0,w:f,d:f*.88,h:u,c:d}),r+=u;let c=[[.82,0],[.8,.5],[.62,.7],[.6,2.1],[.66,2.2],[.5,2.5],[.3,3],[.16,3.2],[.13,4.2],[.07,4.3],[.05,7.6],[0,7.7]].map(f=>new Ce(...f)),l=new Le(new hn(c,16),ia("#c3cbcd",{metalness:.75,roughness:.32}));l.position.y=r,l.castShadow=!0,t.add(l);for(let f=0;f<4;f++)i.push({x:Math.cos(f*1.571)*.62,y:r,z:Math.sin(f*1.571)*.62,w:.16,d:.16,h:2.2,c:"#e8edee"});let h=En("#ffd9a0",2.2);return h.material.opacity=.45,h.position.y=r+1.4,t.add(h),t.add(Zn(n,s),Zn(i,ia("#fff",{roughness:.75}))),{G:t,h:r+7.7}}function Rl(s){let t=new at,n=[],i=[],r=0;for(let[h,f,u]of[[5.4,5.2,4.6],[4.4,4.2,3.4],[3.7,3.5,10.4]]){n.push({x:0,y:r,z:0,w:h,d:f,h:u,c:"#d4d2ca"}),r+=u,i.push({x:0,y:r-.05,z:0,w:h+.16,d:f+.16,h:.14,c:"#ece8dd"});for(let d of[1,-1])for(let p of[1,-1])i.push({x:d*h/2,y:r-u,z:p*f/2,w:.34,d:.34,h:u+.1,c:"#e9e6dc"})}let o=new rt({color:"#dfe5e6",metalness:.95,roughness:.2,vertexColors:!0,envMapIntensity:1.25}),a=[],c=[];for(let h of[1,-1])for(let f of[1,-1])a.push(ls(new Xt(.12,.7,6),"#e8eced",cs(h*2.05,r-.1,f*1.95,f*1.1,0,-h*1.1)));for(let h=0;h<6;h++){let f=3.45*Math.pow(.735,h),u=r+[0,1.05,2,2.82,3.52,4.1][h],d=f*.62;for(let p=0;p<2;p++){let x=new Gt;x.moveTo(-f/2,0),x.lineTo(-f/2,d*.35),x.absellipse(0,d*.35,f/2,d*1.25,Math.PI,0,!0),x.lineTo(f/2,0);let v=new sn(x,{depth:f*.94,bevelEnabled:!1,curveSegments:16});v.translate(0,0,-f*.47),a.push(ls(v,h%2?"#cfd6d8":"#f2f5f5",cs(0,u,0,0,p*Math.PI/2)))}for(let p=0;p<4;p++)for(let x=0;x<5;x++){let v=(x-2)*.52;c.push(ls(new Xt(f*.052,f*.19,3).scale(1,1,.3),"#ffe2a6",new it().makeRotationY(p*Math.PI/2).multiply(cs(Math.sin(v)*f*.36,u+d*.35+Math.cos(v)*d*.92,f*.475,0,0,-v))))}}a.push(ls(new Ne(.03,.32,4.2,8),"#f4f6f6",cs(0,r+6.6,0)));let l=new Le(yt(a),o);return l.castShadow=!0,t.add(l,new Le(yt(c),new rt({color:"#403420",emissive:"#ffd98a",emissiveIntensity:1.5}))),t.add(Zn(n,s),Zn(i,ia("#fff",{roughness:.7}))),{G:t,h:r+8.7}}function Pl(){let s=new at,t=2.9,n=26,i=[],r=[],o=[],a=(...x)=>{let v=na(...x[1]).sub(na(...x[0])).cross(na(...x[2]).sub(na(...x[0]))).normalize();v.dot(na(x[0][0]+x[1][0]+x[2][0],0,x[0][2]+x[1][2]+x[2][2]))<0&&(x.reverse(),v.negate()),x.forEach(g=>{i.push(...g),r.push(v.x,v.y,v.z)})},c=[[-t,0,-t],[t,0,-t],[t,0,t],[-t,0,t]],l=t*.72*1.414,h=[[0,n,-l],[l,n,0],[0,n,l],[-l,n,0]];for(let x=0;x<4;x++){let v=(x+1)%4;a(c[x],h[x],c[v]),a(c[v],h[x],h[v])}let f=new ot;f.setAttribute("position",new Ve(i,3)),f.setAttribute("normal",new Ve(r,3));let u=ia("#8fb2c2",{metalness:.9,roughness:.1,envMapIntensity:1.35,side:ut});u.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ct).replace("#include <color_fragment>",`#include <color_fragment>
float fy=oP.y/.36,wy=fwidth(fy);diffuseColor.rgb*=mix(1.,.62,(1.-smoothstep(.1,.1+wy*1.5,min(fract(fy),1.-fract(fy))))*(1.-smoothstep(.3,.9,wy)));float hx=(abs(oP.x)+abs(oP.z)*1.37)/.3;vec2 pa=floor(vec2(hx,fy));diffuseColor.rgb*=.86+.26*h2(pa);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+(vec3(h2(pa),h2(pa+3.),h2(pa+7.))-.5)*.03);`)};let d=new Le(f,u);d.castShadow=!0;let p=[{x:0,y:n,z:0,w:2.5,d:2.5,h:.5,c:"#dfe5e6",r:.785},{x:0,y:n+.5,z:0,w:.5,d:.5,h:1,c:"#c9d2d4"},{x:0,y:n+1.5,z:0,w:.16,d:.16,h:6,c:"#e8edee"},{x:0,y:0,z:0,w:6.2,d:6.2,h:1.6,c:"#aebfc6"}];return s.add(d,Zn(p,ia("#fff",{metalness:.3,roughness:.4}))),{G:s,h:n+7.5}}var Il=()=>{let s=[ls(new Ne(.33,.35,.62,14),"#7f5c40",cs(0,.86,0)),ls(new Xt(.4,.3,14),"#5a4636",cs(0,1.32,0)),ls(new Ne(.36,.36,.04,12),"#4b4f50",cs(0,.54,0))];for(let t of[.68,.86,1.04])s.push(ls(new Ne(.352,.356,.022,14),"#3f3a36",cs(0,t,0)));for(let t=0;t<4;t++)s.push(ls(new Ee(.04,.56,.04),"#4b4f50",cs(Math.cos(t*1.571+.785)*.27,.27,Math.sin(t*1.571+.785)*.27)));return yt(s)};var{V:ze,mt:Ue,pinta:vg,mat:qd,mix:Rx,clamp:Dl}=Nt,Yd=(s,t,n)=>{let i=s.attributes.position.count,r=new Float32Array(i*2);for(let o=0;o<i;o++)r.set([t,n],o*2);return s.setAttribute("pt",new wt(r,2)),s},pt=(s,t,n,i=0,r=0)=>Yd(vg(s,t,n),i,r),qe=(s,t,n,i=0,r=0)=>{s=s.index?s.toNonIndexed():s,n&&s.applyMatrix4(n);for(let l of Object.keys(s.attributes))["position","normal"].includes(l)||s.deleteAttribute(l);let o=new Fe(t),a=s.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)c.set([o.r,o.g,o.b],l*3);return s.setAttribute("color",new wt(c,3)),Yd(s,i,r)},Rt=(s,t,n,i,r=6,o=0,a=n)=>{let c=t.clone().sub(s);return qe(new Ne(a,n,c.length(),r),i,new it().compose(s.clone().add(t).multiplyScalar(.5),new Ht().setFromUnitVectors(ze(0,1,0),c.normalize()),ze(1,1,1)),o)};function Un(s,t=!0){let n=s[0].p.length,i=[],r=[];s.forEach(f=>f.p.forEach(([u,d])=>i.push(u,d,f.z)));for(let f=0;f<s.length-1;f++)for(let u=0;u<n;u++){let d=f*n+u,p=f*n+(u+1)%n;r.push(d,d+n,p,p,d+n,p+n)}if(t)for(let[f,u]of[[0,1],[(s.length-1)*n,0]])for(let d=1;d<n-1;d++)u?r.push(f,f+d,f+d+1):r.push(f,f+d+1,f+d);let o=new ot;o.setAttribute("position",new Ve(i,3)),o.setIndex(r),o.computeVertexNormals();let a=o.attributes.position,c=o.attributes.normal,l=0,h=ze();for(let f=0;f<a.count;f++)h.add(ze().fromBufferAttribute(a,f));h.divideScalar(a.count);for(let f=0;f<a.count;f++)l+=(a.getX(f)-h.x)*c.getX(f)+(a.getY(f)-h.y)*c.getY(f);if(l<0){let f=o.index.array;for(let u=0;u<f.length;u+=3){let d=f[u];f[u]=f[u+1],f[u+1]=d}o.computeVertexNormals()}return o}var Zd=(s,t,n,i=.012,r=.24)=>{let o=n-t;return[[-s*.86,t],[-s,t+o*.22],[-s*1.01,t+o*.62],[-s*.97,n-o*r*.55],[-s*.86,n],[-s*.4,n+i*.8],[0,n+i],[s*.4,n+i*.8],[s*.86,n],[s*.97,n-o*r*.55],[s*1.01,t+o*.62],[s,t+o*.22],[s*.86,t]]},ra=(s,t)=>pt(new Li(.5,18).rotateX(-Math.PI/2),"#0b0c0e",Ue(0,.0035,0,0,0,0,[s*1.22,1,t*1.16]),1),Jn="#ffffff",Gi="#0c1318",jr="#c3cbce",hs="#121517";function Ll(s){let t=[ra(.145,.32)],n=s==="suv",i=n?.06:.057,r=n?.066:.054,o=n?.108:.087,a=.14,c=(p,x,v,g=0,m=0)=>t.push(pt(p,x,v,g,m)),l=(p,x,v,g,m,M,S,_=0,A=0,C=0,I=0)=>c(new Ee(p,x,v),g,Ue(m,M,S,C,I,0),_,A),h=[[-a,.8,.034,r-.014],[-a+.006,.93,.026,r-.004],[-a*.8,1,.02,r],[-.075,1,.018,r+.003],[0,1,.018,r+.003],[.062,1,.018,r+.001],[.095,1,.019,r-.005],[.12,.97,.022,r-.012],[.133,.9,.026,r-.02],[a,.74,.032,r-.028]];t.push(qe(Un(h.map(([p,x,v,g])=>({z:p,p:Zd(i*x,v,g,.004)}))),Jn));let f=n?[[-.132,.86,r,r+.004],[-.118,.83,r,o-.01],[-.104,.8,r,o-.002],[-.03,.8,r,o],[.024,.79,r,o-.005],[.046,.84,r,r+.022],[.068,.9,r,r+.003]]:[[-.112,.86,r,r+.003],[-.09,.82,r,r+.016],[-.062,.76,r,o-.004],[-.02,.76,r,o],[.02,.76,r,o-.004],[.046,.83,r,r+.018],[.074,.9,r,r+.002]];t.push(qe(Un(f.map(([p,x,v,g])=>{let m=i*x,M=m*(1-.16*Dl((g-r)/(o-r)));return{z:p,p:[[-m,v],[-(m+M)/2-.001,(v+g)/2],[-M,g-.003],[-M*.82,g],[0,g+.0015],[M*.82,g],[M,g-.003],[(m+M)/2+.001,(v+g)/2],[m,v]]}})),Gi));let u=n?[[-.112,o-.003],[-.1,o+.001],[-.03,o+.003],[.018,o+5e-4],[.028,o-.006]]:[[-.064,o-.004],[-.052,o+5e-4],[-.02,o+.003],[.012,o+.001],[.024,o-.005]],d=i*(n?.68:.645);t.push(qe(Un(u.map(([p,x])=>({z:p,p:[[-d,x-.004],[-d*.98,x],[-d*.6,x+.0022],[0,x+.003],[d*.6,x+.0022],[d*.98,x],[d,x-.004]]}))),Jn));for(let p of[1,-1]){let x=(v,g,m)=>ze(p*i*m,g,v);t.push(Rt(x(.07,r+.001,.9),x(.023,o-.004,.67),.0026,Jn,5),Rt(x(n?-.126:-.106,r+.002,.86),x(n?-.11:-.062,o-.004,.67),.0034,Jn,5),Rt(x(-.016,r+.001,.95),x(-.016,o-.003,.67),.0028,Gi,5)),n&&t.push(Rt(x(-.075,r+.001,.92),x(-.075,o-.003,.68),.003,Jn,5),Rt(ze(p*i*.62,o+.007,-.1),ze(p*i*.62,o+.007,.012),.0018,jr,5));for(let v of[.058,-.016,-.078])l(.0012,r*.62,.0012,"#0a0b0c",p*i*1.012,r*.62,v,1);l(.0016,.0016,.16,"#0a0b0c",p*i*1.01,r-.002,-.01,1);for(let v of[-.004,-.066])l(.003,.0026,.012,jr,p*i*1.016,r-.01,v);l(.004,.006,.2,hs,p*i*.97,.021,0,1),t.push(qe(new tt(.0085,8,6),Jn,Ue(p*(i+.01),r+.008,.046,0,0,0,[.9,.75,.6]))),l(.008,.002,.003,hs,p*(i+.003),r+.005,.047,1),t.push(qe(new tt(.01,8,6),"#fff4d8",Ue(p*i*.66,r-.021,.1335,0,p*.35,0,[1.15,.55,.5]),0,2.4),qe(new tt(.011,8,6),"#ff2a18",Ue(p*i*.76,r-.012,-.1375,0,0,0,[1,.52,.42]),0,1.5)),l(.016,.0022,.002,"#ffffff",p*i*.7,r-.0285,.1385,0,1.2),t.push(qe(new Ne(.0035,.0035,.012,8).rotateX(Math.PI/2),"#8b9295",Ue(p*i*.55,.026,-.14)));for(let v of[.088,-.086]){let m=p*(i-.004);t.push(qe(new Kt(.0225-.006,.0066,7,20).rotateY(Math.PI/2),"#0d0e10",Ue(m,.0225,v),1),qe(new Ne(.0225*.68,.0225*.68,.006,18).rotateZ(Math.PI/2),"#3a4044",Ue(m+p*.001,.0225,v),.4),qe(new Kt(.0225+.0035,.0032,6,18,Math.PI).rotateY(Math.PI/2),"#08090a",Ue(p*i*1,.0225+.001,v),1),qe(new Ne(.0045,.0045,.009,8).rotateZ(Math.PI/2),jr,Ue(m+p*.002,.0225,v)));for(let M=0;M<5;M++)l(.0045,.0225*1.18,.0036,jr,m+p*.0035,.0225,v,0,0,M*Math.PI/5);t.push(qe(new Ne(.0225+.002,.0225+.002,.02,16).rotateZ(Math.PI/2),"#050607",Ue(p*(i-.016),.0225+.002,v),1))}}l(i*1.02,.011,.003,hs,0,r-.026,.1395,.5);for(let p=0;p<3;p++)l(i*1,.0012,.0036,jr,0,r-.03+p*.0036,.1398);l(i*1.35,.01,.004,hs,0,.029,.137,1),l(i*1.3,.01,.004,hs,0,.03,-.139,1),l(.03,.011,.002,"#e8dfb8",0,.036,-.1412),l(.028,.009,.002,"#e8dfb8",0,.033,.1412);for(let p of[1,-1])t.push(Rt(ze(p*.004,r+.0045,.071),ze(p*.004+.026*(p>0?1:.7),r+.01,.063),8e-4,hs,4,1));if(s==="taxi"){l(.04,.013,.016,"#fff3cf",0,o+.0105,-.018,0,.9),l(.044,.004,.02,hs,0,o+.004,-.018,1);for(let p of[1,-1]){for(let x=0;x<20;x++)l(.001,.0048,.0048,x%2?"#0b0c0e":"#f7f4e8",p*i*1.017,r*.6+(x%2?.0024:-.0024),-.062+(x>>1)*.0096+(x%2,0),.5);c(new Ee(.0012,.013,.034),"#0b0c0e",Ue(p*i*1.0165,r*.8,-.04),.5)}}return yt(t)}function Ul(s){let t=[ra(.14,.31)],n=s==="suv",i=n?.064:.053,r=n?.108:.088,o=(a,c,l)=>t.push(pt(Un(a.map(([h,f,u,d=1])=>({z:h,p:[[-c*d,f],[-c*d,u],[c*d,u],[c*d,f]]}))),l));o([[-.139,.026,i-.01,.95],[-.12,.02,i],[.06,.02,i],[.125,.022,i-.013],[.139,.03,i-.024,.85]],.057,Jn),o(n?[[-.126,i,i+.004,.9],[-.108,i,r],[.022,i,r],[.062,i,i+.002,.95]]:[[-.108,i,i+.002,.9],[-.058,i,r],[.018,i,r],[.07,i,i+.002,.95]],.046,Gi),t.push(pt(new Ee(.078,.004,n?.12:.074),Jn,Ue(0,r+.001,n?-.044:-.02)));for(let a of[1,-1]){for(let c of[.088,-.086])t.push(pt(new Ne(.022,.022,.012,7).rotateZ(Math.PI/2),"#0c0d0f",Ue(a*.054,.022,c),1));t.push(pt(new Ee(.022,.009,.004),"#fff2cf",Ue(a*.04,i-.019,.139),0,2.4),pt(new Ee(.022,.009,.004),"#ff2a18",Ue(a*.043,i-.013,-.1405),0,1.5))}return s==="taxi"&&t.push(pt(new Ee(.04,.013,.016),"#fff3cf",Ue(0,r+.01,-.018),0,.9)),yt(t)}function oa(s){let t=(n,i,r,o,a,c,l=0)=>pt(new Ee(n,i,r),o,Ue(0,a,c),0,l);return yt(s==="onibus"?[t(.15,.155,.73,Jn,.1,0),t(.153,.055,.66,Gi,.118,0)]:[t(.112,.038,.276,Jn,.038,0),t(.094,.03,.15,Gi,.068,-.02),t(.08,.006,.085,Jn,.086,-.022),t(.09,.008,.004,"#ff2a18",.045,-.139,1.2),t(.09,.008,.004,"#fff2cf",.036,.139,1.6)])}function $d(){let s=(t,n,i,r,o)=>pt(new Ee(t,n,i),r,Ue(0,o,0));return yt([s(.018,.05,.012,sa,.025),s(.034,.042,.018,us,.07),s(.014,.018,.015,Ds,.1015)])}function xu(s){let t=[ra(.18,.78)],n=(r,o,a,c,l,h,f,u=0,d=0)=>t.push(pt(new Ee(r,o,a),c,Ue(l,h,f),u,d)),i=.075;if(s){t.push(qe(Un([[-.365,.9,.03,.168],[-.355,1,.024,.178],[0,1,.022,.18],[.345,1,.024,.18],[.362,.95,.028,.172]].map(([r,o,a,c])=>({z:r,p:Zd(i*o,a,c,.004,.1)}))),Jn));for(let r of[1,-1]){n(.002,.062,.655,Gi,r*(i+.0012),.118,-.01);for(let o=0;o<9;o++)n(.0035,.064,.006,"#d9dee0",r*(i+.001),.118,-.33+o*.08);n(.0025,.02,.7,"#1f5fa8",r*(i+.0012),.066,0),n(.0028,.004,.7,"#f3f5f5",r*(i+.0014),.078,0),n(.003,.004,.7,"#0b0c0e",r*(i+8e-4),.148,0,1);for(let o of[.215,-.2])t.push(qe(new Kt(.018,.0085,7,18).rotateY(Math.PI/2),"#0d0e10",Ue(r*(i-.006),.0265,o),1),qe(new Ne(.016,.016,.01,12).rotateZ(Math.PI/2),"#a9b0b3",Ue(r*(i-.004),.0265,o)),qe(new Kt(.031,.004,6,16,Math.PI).rotateY(Math.PI/2),"#08090a",Ue(r*(i-0),.026,o),1));t.push(Rt(ze(r*i,.15,.358),ze(r*(i+.02),.128,.375),.0018,hs,5,1)),n(.01,.022,.004,hs,r*(i+.02),.12,.375,1)}for(let r of[.29,-.05])n(.003,.115,.056,"#0a1015",-(i+.002),.09,r),n(.0035,.115,.002,jr,-(i+.0025),.09,r);n(.126,.075,.004,Gi,0,.112,.3625),n(.11,.016,.005,"#170d04",0,.163,.361);for(let r=0;r<9;r++)n(.007,.009,.002,"#ffab33",-.042+r*.0105,.163,.3645,0,2);n(.09,.028,.24,"#dfe4e5",0,.19,-.08),n(.07,.018,.12,"#cdd4d6",0,.189,.18),n(.118,.05,.004,Gi,0,.125,-.3655),n(.1,.03,.004,"#8d969a",0,.055,-.366,1)}else{n(.15,.155,.73,Jn,0,.1,0);for(let r of[1,-1]){n(.002,.062,.65,Gi,r*.0757,.118,0),n(.002,.018,.7,"#1f5fa8",r*.0757,.066,0);for(let o of[.215,-.2])t.push(pt(new Ne(.026,.026,.016,7).rotateZ(Math.PI/2),"#0c0d0f",Ue(r*.069,.026,o),1))}n(.126,.075,.004,Gi,0,.112,.3665),n(.09,.014,.005,"#ffab33",0,.162,.3665,0,1.6)}for(let r of[1,-1])n(.022,.01,.005,"#fff2cf",r*.055,.05,.366,0,2.4),n(.016,.02,.005,"#ff2a18",r*.06,.06,-.368,0,1.5);return yt(t)}var Ds="#c68f6c",sa="#ffff00",us="#ffffff";function vu(s,t=!0){let n=[],i=t?8:4,r=(a,c,l)=>new Ne(a,c,l,i),o=(a,c,l,h=0)=>n.push(qe(new tt(a,t?10:5,t?8:4),l,c,h));n.push(ra(.034,.034));for(let a of[1,-1])n.push(qe(r(.0075,.0058,.028),sa,Ue(a*.0078,.04,0),a),qe(r(.0058,.0046,.026),sa,Ue(a*.0078,.0165,0),a),pt(new Ee(.0085,.006,.019),"#1a1512",Ue(a*.0078,.0035,.004),a)),n.push(qe(r(.0052,.0044,.022),us,Ue(a*.0178,.0725,0,0,0,a*.13),-a*2),qe(r(.0044,.0036,.022),us,Ue(a*.0197,.0525,.001,-.12,0,a*.05),-a*2)),o(.0043,Ue(a*.0203,.0405,.003),Ds,-a*2),t&&o(.0062,Ue(a*.016,.0835,0),us);return n.push(qe(r(.0142,.012,.036),us,Ue(0,.066,0,0,0,0,[1,1,.66]))),o(.0142,Ue(0,.0835,0,0,0,0,[1,.42,.66]),us),n.push(qe(r(.004,.0046,.01),Ds,Ue(0,.092,0))),o(.0086,Ue(0,.1025,.0012,0,0,0,[.88,1.15,1]),Ds),n.push(qe(new tt(.0093,t?10:5,t?7:4,0,6.3,0,1.8),s?"#2a1a12":"#4a3524",Ue(0,.1043,-.0012,-.3,0,0,[.95,1.06,1.04]))),s?(n.push(pt(new Ee(.006,.016,.02),"#7a3b26",Ue(.0235,.047,.002)),qe(r(.0142,.0195,.026),us,Ue(0,.04,0,0,0,0,[1,1,.74]))),t&&(o(.0072,Ue(0,.1005,-.0085,0,0,0,[1,1.5,.7]),"#2a1a12"),n.push(Rt(ze(.0235,.055,.002),ze(.012,.086,0),9e-4,"#7a3b26",4)))):t&&n.push(pt(new Ee(.018,.024,.009),"#2c3b34",Ue(0,.069,-.013))),yt(n)}function yu(s=!0){let t=[ra(.03,.12)],n="#b3262b",i=.0195,r=s?22:10;for(let c of[.0335,-.0335])if(t.push(qe(new Kt(i,.0017,5,r).rotateY(Math.PI/2),"#101214",Ue(0,i+.001,c))),s)for(let l=0;l<6;l++)t.push(pt(new Ee(6e-4,i*2,6e-4),"#c9cfd1",Ue(0,i+.001,c,l*Math.PI/6)));let o=(c,l)=>ze(0,c,l),a=(c,l,h=.0014)=>t.push(Rt(c,l,h,"#ffffff",5));a(o(.0205,-.0335),o(.0215,-.004)),a(o(.0205,-.0335),o(.046,-.013)),a(o(.0215,-.004),o(.05,-.0145)),a(o(.0215,-.004),o(.047,.0215)),a(o(.046,-.013),o(.049,.0205)),a(o(.0205,.0335),o(.055,.0195)),t.push(pt(new Ee(.008,.003,.016),"#15181a",Ue(0,.0515,-.0155)),Rt(ze(-.0135,.0575,.0185),ze(.0135,.0575,.0185),.0013,"#15181a",5));for(let c of[1,-1])t.push(Rt(ze(c*.006,.056,-.012),ze(c*.0065,.04,.007),.0066,sa,6,c,.0054),Rt(ze(c*.0065,.04,.007),ze(c*.0065,.019,-.001),.005,sa,6,c,.004),pt(new Ee(.007,.004,.015),"#f1f1ee",Ue(c*.0065,.0165,.002),c),Rt(ze(c*.0135,.084,0),ze(c*.013,.0595,.0165),.0048,us,6,0,.0036),qe(new tt(.004,6,5),Ds,Ue(c*.013,.0585,.0178)));return t.push(Rt(ze(0,.055,-.013),ze(0,.086,-.001),.0118,us,8,0,.0135),qe(new tt(.0084,9,7),Ds,Ue(0,.1005,.005,0,0,0,[.88,1.12,1])),qe(new tt(.0098,9,6,0,6.3,0,1.6),n,Ue(0,.103,.003,-.12,0,0,[.92,.95,1.18]))),yt(t)}var zi=s=>{let t=[],{ca:n="#7b2f2b",cc:i="#2a3442",cab:r="#2f2018",pe:o=Ds,sent:a=0,saia:c=0,incl:l=0,joelho:h=0,bE:f=ze(.03,.05,.02),bD:u=ze(-.03,.05,.02),cabI:d=0}=s,p=a?.022:h?.03:.05,x=8,v=(S,_,A,C,I)=>t.push(Rt(S,_,A,C,x,0,I)),g=ze(0,p,0),m=ze(Math.sin(l)*.034,p+.034,0);for(let S of[1,-1]){let _=ze(S*.0075,p,0);if(a){let A=ze(S*.0085,p+.002,.026);v(_,A,.007,i,.0058),v(A,ze(S*.0085,.004,.03),.0055,i,.0044),t.push(pt(new Ee(.008,.005,.017),"#1a1512",Ue(S*.0085,.003,.034)))}else if(h){let A=S>0?ze(.009,.028,.022):ze(-.0085,.004,-.002);v(_,A,.007,i,.0056),v(A,S>0?ze(.009,.003,.022):ze(-.0085,.005,-.026),.0054,i,.0044)}else v(_,ze(S*.0078,.026,.001),.0072,i,.0058),v(ze(S*.0078,.026,.001),ze(S*.0078,.005,0),.0056,i,.0045),t.push(pt(new Ee(.0085,.006,.018),"#1a1512",Ue(S*.0078,.003,.004)))}v(g,m,.0122,n,.0142),t.push(qe(new tt(.0142,9,7),n,Ue(m.x,m.y,m.z,0,0,0,[1,.42,.68]))),c&&t.push(qe(new Ne(.0125,.021,.032,x),n,Ue(0,p-.01,0)));for(let[S,_]of[[1,f],[-1,u]]){let A=m.clone().add(ze(S*.0155,-.002,0)),C=A.clone().lerp(_,.5).add(ze(S*.004,-.004,-.003));v(A,C,.0052,n,.0046),v(C,_,.0044,n,.0036),t.push(qe(new tt(.0042,6,5),o,Ue(_.x,_.y,_.z)))}let M=m.clone().add(ze(Math.sin(d+l)*.017,.0195,.001));return v(m,M,.0044,o),t.push(qe(new tt(.0088,10,8),o,Ue(M.x,M.y,M.z,0,0,0,[.88,1.14,1])),qe(new tt(.0095,10,7,0,6.3,0,1.85),r,Ue(M.x,M.y+.0018,M.z-.0014,-.3,0,-d,[.96,1.05,1.05]))),c&&t.push(qe(new tt(.0085,8,6),r,Ue(M.x,M.y-.007,M.z-.0055,0,0,0,[1,1.6,.6]))),yt(t)},_u={banco(){return[zi({sent:1,ca:"#2f4a6b",bE:ze(.03,.052,-.004),bD:ze(-.012,.03,.02),cabI:.18}).applyMatrix4(Ue(-.017,.022,0)),zi({sent:1,saia:1,ca:"#c9403a",cc:"#c68f6c",cab:"#5a3216",incl:-.16,cabI:-.35,bE:ze(.012,.03,.02),bD:ze(-.018,.04,.016)}).applyMatrix4(Ue(.017,.022,0))]},abraco(){return[zi({ca:"#51603e",bE:ze(.012,.066,.03),bD:ze(-.012,.06,.03)}).applyMatrix4(Ue(0,0,-.013)),zi({saia:1,ca:"#e0b04a",cc:"#c68f6c",cab:"#2a1a12",bE:ze(.013,.084,.028),bD:ze(-.013,.084,.028)}).applyMatrix4(Ue(0,0,.013,0,Math.PI,0,.94))]},pedido(){let s=(t,n,i)=>{let r=new Gt;return r.moveTo(0,-.022),r.bezierCurveTo(-.034,.004,-.02,.026,0,.01),r.bezierCurveTo(.02,.026,.034,.004,0,-.022),[qe(new sn(r,{depth:.007,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:3,curveSegments:10}),i,Ue(t,n,-.004)),Rt(ze(t,n-.022,0),ze(.008,.058,.034),5e-4,"#eee",3)]};return[zi({joelho:1,ca:"#23282d",cc:"#23282d",bE:ze(.006,.058,.032),bD:ze(-.006,.054,.03)}).applyMatrix4(Ue(0,0,-.03)),zi({saia:1,ca:"#f2f0ea",cc:"#c68f6c",cab:"#7a4a20",bE:ze(.008,.088,.018),bD:ze(-.008,.088,.018)}).applyMatrix4(Ue(0,0,.03,0,Math.PI,0,.95)),...s(.03,.15,"#e0202c"),...s(-.012,.172,"#e85a70")]},piquenique(){let s=[];for(let t=0;t<7;t++)for(let n=0;n<6;n++)s.push(pt(new Ee(.022,.002,.022),(t+n)%2?"#f4efe4":"#c22f2f",Ue((t-3)*.022,.003,(n-2.5)*.022)));return s.push(pt(new Ee(.026,.016,.018),"#9c6b36",Ue(.045,.012,.02)),Rt(ze(.034,.02,.02),ze(.056,.02,.02),.001,"#7a5128",4),qe(new tt(.005,8,6),"#d22b2b",Ue(.01,.009,.01)),qe(new tt(.005,8,6),"#7fae3a",Ue(-.002,.009,.018)),qe(new Ne(.003,.004,.018,7),"#2f5a3a",Ue(.022,.012,-.012))),s.push(zi({sent:1,ca:"#d9d4c8",cc:"#33506e",bE:ze(.018,.032,.024),bD:ze(-.018,.032,.024)}).applyMatrix4(Ue(-.045,-.014,-.01,0,.9,0)),zi({sent:1,saia:1,ca:"#7a4f9a",cc:"#c68f6c",cab:"#c79a4b",bE:ze(.014,.034,.024),bD:ze(-.02,.028,.01)}).applyMatrix4(Ue(.02,-.014,-.045,0,-.3,0))),s},barco(){let s=[qe(Un([[-.12,.55,.018],[-.1,.85,.008],[-.03,1,.004],[.05,.95,.004],[.1,.55,.01],[.13,.08,.024]].map(([t,n,i])=>({z:t,p:[[-.04*n,.04],[-.034*n,i+.008],[0,i],[.034*n,i+.008],[.04*n,.04]]}))),"#8c5a30")];for(let t of[-.05,.035])s.push(pt(new Ee(.066,.004,.018),"#b98a55",Ue(0,.03,t)));s.push(zi({sent:1,ca:"#e8e4da",cc:"#2d4560",bE:ze(.03,.046,.03),bD:ze(-.03,.046,.03)}).applyMatrix4(Ue(0,.008,-.052)),zi({sent:1,saia:1,ca:"#d1495b",cc:"#c68f6c",cab:"#3a2416",bE:ze(.012,.03,.018),bD:ze(-.012,.03,.018)}).applyMatrix4(Ue(0,.008,.042,0,Math.PI,0)));for(let t of[1,-1])s.push(Rt(ze(t*.03,.054,-.022),ze(t*.11,.012,-.03),.0016,"#c99c62",5),pt(new Ee(.022,.002,.01),"#c99c62",Ue(t*.112,.011,-.03)));return s}},Qr=s=>{let t=new Le(yt(s.map(n=>{n=n.index?n.toNonIndexed():n;for(let i of Object.keys(n.attributes))["position","normal","color"].includes(i)||n.deleteAttribute(i);return n})),new rt({vertexColors:!0,roughness:.75}));return t.castShadow=t.receiveShadow=!0,t};function Jd(){let s=new at,t=[];for(let d=0;d<=40;d++){let p=d/40*Math.PI,x=Math.sin(p)*(1+.16*Math.cos(p))+0,v=-Math.cos(p)*.92+.16*Math.exp(-Math.pow(x/.34,2))*(p<1.57?1:-2.1);t.push(new Ce(Math.max(0,x),v))}let n=new hn(t,48),i=n.attributes.position;for(let d=0;d<i.count;d++){let p=i.getX(d),x=i.getY(d),v=i.getZ(d),g=Math.atan2(v,p),m=1+.03*Math.cos(g*5)*(1-(x+1)/2*.7);i.setXYZ(d,p*m,x-.05*Math.cos(g*5)*Dl(-x),v*m)}n.computeVertexNormals();let r=new zo({color:"#c4101c",roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.3});r.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Ct).replace("#include <color_fragment>",`#include <color_fragment>
{float a=atan(oP.z,oP.x),r=length(oP.xz);float f=n2(vec2(a*9.,oP.y*1.4))*.6+n2(vec2(a*26.,oP.y*2.))*.4;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.42,.06),smoothstep(.55,.85,f)*.34);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.50,.08),(1.-smoothstep(.10,.42,r))*step(.3,oP.y)*.8);}`)};let o=new Le(n,r);o.scale.setScalar(.4),o.position.y=.6,o.castShadow=!0,s.add(o);let a=[],c=new Pn([ze(0,.86,0),ze(.012,.96,0),ze(.05,1.06,.01)]);a.push(qe(new In(c,8,.017,7),"#4a3018"));let l=new Gt;l.moveTo(0,0),l.quadraticCurveTo(.1,.1,.26,.02),l.quadraticCurveTo(.13,-.09,0,0);let h=new sn(l,{depth:.012,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:10});a.push(qe(h,"#4d8b2c",Ue(.022,.98,0,-.35,-.2,.42)));for(let[d,p,x,v]of[[.5,.05,0,"#b9b2a4"],[.42,.05,.05,"#cdc6b8"],[.33,.14,.1,"#5b5f61"],[.36,.025,.235,"#cdc6b8"]])a.push(qe(new Ne(d,d,p,40),v,Ue(0,x+p/2,0)));s.add(Qr(a));let f=_t(1024,150,(d,p,x)=>{d.fillStyle="#4a4e50",d.fillRect(0,0,p,x),d.fillStyle="#f0c669",d.font='700 92px "Exo 2",Georgia,serif',d.textAlign="center",d.textBaseline="middle",d.fillText("THE BIG APPLE",p/2,x/2-8,p*.8),d.font='600 26px "Exo 2",Georgia,serif',d.fillText("NEW YORK CITY",p/2,x-22)}),u=new Le(new Ne(.332,.332,.135,40,1,!0,-1.15,2.3),new rt({map:f,roughness:.45,metalness:.3}));return u.position.y=.17,s.add(u),s}function Kd(s,t){let n=new at,i=new at;n.add(i);let r=[],o="#E2AE53",a="#205B5B",c="#f5f4ef",l=(w,b,y,E=0)=>({z:w,p:Array.from({length:12},(O,z)=>{let H=z/12*6.2832;return[Math.cos(H)*b,E+Math.sin(H)*y]})});r.push(qe(Un([l(.62,.05,.055),l(.58,.095,.1),l(.4,.115,.125),l(.24,.12,.13,.01),l(.05,.12,.15,.03),l(-.18,.105,.13,.025),l(-.55,.055,.075,.03),l(-.92,.018,.035,.045)]),c)),r.push(qe(Un([l(.18,.1,.02,.15),l(.1,.105,.09,.155),l(-.05,.105,.1,.155),l(-.2,.095,.05,.145),l(-.27,.07,.01,.12)]),"#16262e"));let h=(w,b,y,E,O)=>{let z=new Vn(.5,1,4,14).rotateZ(Math.PI/2);z.scale(w/2,y,b),r.push(qe(z,O,E))};h(2.35,.34,.04,Ue(0,.262,.02),o),h(.86,.2,.022,Ue(0,.065,-.86),o);{let w=new Gt;w.moveTo(0,0),w.lineTo(.26,0),w.lineTo(.02,.3),w.lineTo(-.1,.3),w.quadraticCurveTo(-.1,.1,-.06,0),r.push(qe(new sn(w,{depth:.02,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2}),a,Ue(.01,.07,-.9,0,-Math.PI/2)))}for(let w of[1,-1])r.push(Rt(ze(w*.1,-.05,.08),ze(w*.68,.245,.04),.01,c,6),Rt(ze(w*.08,-.09,.1),ze(w*.26,-.27,.12),.013,c,6),qe(new Kt(.045,.022,7,16).rotateY(Math.PI/2),"#15181a",Ue(w*.275,-.28,.12)),pt(new Ee(.004,.035,.8),a,Ue(w*.114,0,.02,0,w*-.04))),r.push(pt(new Ee(.42,.006,.05),a,Ue(w*.85,.283,.02)));r.push(Rt(ze(0,-.07,.5),ze(0,-.26,.52),.012,c,6),qe(new Kt(.036,.018,7,14).rotateY(Math.PI/2),"#15181a",Ue(0,-.27,.52)),qe(new Xt(.045,.11,14).rotateX(Math.PI/2),a,Ue(0,0,.675)));let f=Qr(r);f.material.roughness=.35,i.add(f);let u=new at;u.position.z=.655;for(let w of[0,Math.PI]){let b=new Le(new Ee(.045,.36,.012),qd("#23282a"));b.position.set(-Math.sin(w)*.18,Math.cos(w)*.18,0),b.rotation.z=w,b.rotateY(.5),u.add(b)}let d=new Le(new Li(.37,32),new si({color:"#dfe6e8",transparent:!0,opacity:.2,side:ut,depthWrite:!1}));d.position.z=.67,i.add(u,d);let p=2,x=8.8,v=1.22,g=_t(4096,568,(w,b,y)=>{w.fillStyle="#fdfcf7",w.fillRect(0,0,b,y),w.fillStyle=a,w.fillRect(0,0,b,26),w.fillRect(0,y-26,b,26),w.fillStyle=o,w.fillRect(0,26,b,9),w.fillRect(0,y-35,b,9),w.textBaseline="middle",w.textAlign="center",w.fillStyle=a,w.font='800 262px "Exo 2","Trebuchet MS",sans-serif',w.fillText(s,b/2,y*.345,b*.95),w.fillStyle="#b3701a",w.font='700 196px "Exo 2","Trebuchet MS",sans-serif',w.fillText(t,b/2,y*.725,b*.9)});g.anisotropy=16;let m=new gt(x,v,72,6),M=new Le(m,new rt({map:g,side:ut,roughness:.8,emissive:"#fff",emissiveMap:g,emissiveIntensity:.16}));M.rotation.y=Math.PI/2,M.position.z=-(.95+p+x/2),n.add(M);let S=new si({color:"#39444a"}),_=(w,b)=>{let y=b.clone().sub(w),E=new Le(new Ne(.006,.006,y.length(),4),S);E.position.copy(w).add(b).multiplyScalar(.5),E.quaternion.setFromUnitVectors(ze(0,1,0),y.normalize()),n.add(E)};_(ze(0,.03,-.92),ze(0,0,-.95-p+.5)),_(ze(0,0,-.95-p+.5),ze(0,v/2,-.95-p)),_(ze(0,0,-.95-p+.5),ze(0,-v/2,-.95-p));let A=new Le(new Ne(.018,.018,v+.12,8),qd("#8a9498"));A.position.z=-.95-p,n.add(A);let C=m.attributes.position,I=C.array.slice();return n.userData={av:i,passo(w){u.rotation.z=w*41,i.rotation.z=Math.sin(w*1.3)*.05,i.position.y=Math.sin(w*1.9)*.03;for(let b=0;b<C.count;b++){let y=(I[b*3]+x/2)/x,E=.25+.75*(1-y);C.setZ(b,Math.sin(y*13+w*4.6)*.085*(1.2-y)+Math.sin(y*27+w*7+I[b*3+1])*.022),C.setY(b,I[b*3+1]+Math.sin(y*8+w*3.1)*.05*(1.1-y)-.1*(1-y)*(1-y))}C.needsUpdate=!0,m.computeVertexNormals()}},n}function fs(s="#f6f7f5",t="#205B5B",n=1){let i=new at,r=new at,o=[],a=[[-.5,.9,.02],[-.46,1,-.03],[-.2,1,-.07],[.1,.94,-.07],[.32,.68,-.03],[.46,.36,.04],[.56,.03,.13]],c=(x,v,g)=>[[-.19*x,g],[-.175*x,(v+g)/2+.02],[-.1*x,v+.03],[0,v],[.1*x,v+.03],[.175*x,(v+g)/2+.02],[.19*x,g]];o.push(qe(Un(a.map(([x,v,g])=>({z:x,p:c(v,g,.115+.05*Dl((x+.1)/.6))}))),s)),o.push(qe(Un(a.map(([x,v])=>{let g=.115+.05*Dl((x+.1)/.6),m=.194*v;return{z:x*1.004,p:[[-m,g-.03],[-m*1.02,g],[-m*.94,g+.006],[m*.94,g+.006],[m*1.02,g],[m,g-.03]]}})),t)),o.push(pt(new Ee(.27,.03,.36),"#d9c7a5",Ue(0,.105,-.24))),o.push(qe(Un([[.02,.86,.13],[.12,.8,.155],[.3,.5,.172],[.44,.2,.17]].map(([x,v,g])=>({z:x,p:[[-.17*v,.12],[-.15*v,g],[0,g+.018],[.15*v,g],[.17*v,.12]]}))),s));let l=[];for(let x of[1,-1])o.push(Rt(ze(x*.135,.14,.05),ze(x*.105,.215,-.02),.004,"#cfd6d8",5));o.push(qe(Un([[-.03,.98,.215],[.055,1.18,.145]].map(([x,v,g])=>({z:x,p:[[-.105*v,g],[-.05*v,g+.004],[0,g+.006],[.05*v,g+.004],[.105*v,g],[.105*v,g-.006],[-.105*v,g-.006]]}))),"#16303a"));for(let x of[-.07,.07])o.push(pt(new Ee(.085,.05,.08),"#f3efe6",Ue(x,.14,-.12)),pt(new Ee(.085,.075,.02),"#b8322a",Ue(x,.18,-.165)));o.push(pt(new Ee(.24,.05,.09),"#f3efe6",Ue(0,.14,-.36)),pt(new Ee(.24,.07,.02),"#b8322a",Ue(0,.17,-.41)),qe(new Vn(.045,.05,4,10),"#23282b",Ue(0,.17,-.54)),pt(new Ee(.035,.18,.05),"#23282b",Ue(0,.05,-.55))),o.push(Rt(ze(.14,.12,-.46),ze(.14,.34,-.48),.004,"#d9dee0",5));for(let x=0;x<5;x++)o.push(pt(new Ee(.003,.012,.1),x%2?"#fff":"#B22234",Ue(.14,.285+x*.012,-.535)));o.push(pt(new Ee(.0035,.032,.045),"#2f3266",Ue(.14,.319,-.508)));for(let[x,v,g,m]of[[.07,-.12,"#e0b04a","#2a1a12"],[-.07,-.12,"#1f5e5e","#6b4423"],[.05,-.34,"#c9403a","#1f1510"]])o.push(qe(new Vn(.03,.05,4,8),g,Ue(x,.205,v)),qe(new tt(.021,9,7),Ds,Ue(x,.275,v)),qe(new tt(.0225,9,6,0,6.3,0,1.7),m,Ue(x,.279,v-.004,-.3)));let h=Qr(o);h.material.roughness=.28,r.add(h),i.add(r);let f={t:{value:0},f:{value:1}},u=new Le(new gt(1,1,1,24).rotateX(-Math.PI/2),new zt({transparent:!0,depthWrite:!1,uniforms:f,vertexShader:"varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);vec3 p=vec3(position.x*(.42+k*k*2.4+k*1.5),.0,-.36-k*6.2);v.y=1.-k;v.y=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,p.y,-.36-(position.z+.5)*6.2,1.);v.y=position.z+.5;}",fragmentShader:Ct+`varying vec2 v;uniform float t,f;void main(){float k=v.y,x=abs(v.x);float n=fbm(vec2(v.x*5.,k*13.+t*3.4)),m=n2(vec2(v.x*21.,k*52.+t*13.));float c=(1.-smoothstep(.10+.16*k,.32+.22*k,x))*(1.-k*.55)*smoothstep(.28,.62,n+.22*(1.-k));float b=smoothstep(.70,.86,x)*(1.-smoothstep(.93,1.,x))*smoothstep(.25,.6,n+.12);float a=(c*.95+b*.85*(1.-k))*(1.-smoothstep(.55,1.,k))*(.72+.4*m);gl_FragColor=vec4(vec3(.93,.96,.97),clamp(a*f,0.,.95));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));{let x=u.geometry,v=x.attributes.position;u.material.vertexShader="varying vec2 v;void main(){float k=.5-position.z;v=vec2(position.x*2.,k);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*(.36+k*2.3),0.,-.30-k*6.4,1.);}"}u.position.y=.02,i.add(u);let d=Oi(),p=[];for(let x=0;x<14;x++){let v=new Zt(new Jt({map:d,color:"#f4fafb",transparent:!0,depthWrite:!1}));i.add(v),p.push(v)}return i.scale.setScalar(n),i.userData.passo=x=>{f.t.value=x,r.rotation.x=-.09+Math.sin(x*7.3)*.022,r.position.y=.03+Math.sin(x*7.3+.8)*.016,p.forEach((v,g)=>{let m=(x*2.1+g*.37)%1,M=g%2?1:-1;v.position.set(M*(.13+m*.34),.03+.24*m*(1-m)*2.4,.14-m*.75-g%3*.1),v.scale.setScalar(.07+m*.24),v.material.opacity=.62*(1-m)})},i}var{V:Cn,sm:Nn,mix:Kn,clamp:Ux,mat:Nl,sorte:_g,mt:Ls,pinta:ki}=Nt,aa=4.4;function Mu(s){let t=_t(1140,600,s||(h=>{for(let f=0;f<13;f++)h.fillStyle=f%2?"#fff":"#B22234",h.fillRect(0,f*600/13,1140,47);h.fillStyle="#2f3266",h.fillRect(0,0,456,323),h.fillStyle="#fff";for(let f=0;f<9;f++)for(let u=0;u<(f%2?5:6);u++){let d=38+(f%2?38:0)+u*76,p=32.3+f*32.3;h.beginPath();for(let x=0;x<10;x++){let v=-1.5708+x*.6283,g=x%2?6.5:16;h.lineTo(d+Math.cos(v)*g,p+Math.sin(v)*g)}h.fill()}})),n=new gt(5.4,2.84,36,10);n.translate(2.7,0,0);let i=new Le(n,new rt({map:t,side:ut,roughness:.85}));i.castShadow=!0;let r=new at,o=new Le(new Ne(.05,.08,10,10),Nl("#e8ecec",{metalness:.5,roughness:.3})),a=new Le(new tt(.13,12,10),Nl("#E2AE53",{metalness:.7,roughness:.25}));o.position.y=5,a.position.y=10.05,i.position.set(.06,8.4,0),r.add(o,a,i);let c=n.attributes.position,l=c.array.slice();return r.userData.vento=h=>{for(let f=0;f<c.count;f++){let u=l[f*3],d=u/5.4;c.setZ(f,Math.sin(u*1.9-h*5.2)*.34*d+Math.sin(u*3.7-h*7+l[f*3+1])*.09*d),c.setY(f,l[f*3+1]-d*d*.25+Math.sin(u*1.4-h*4)*.06*d)}c.needsUpdate=!0,n.computeVertexNormals()},r}function jd(s){let t=new Wt,n=Cn(-.72,.3,-.42).normalize(),i="#edc7a8";t.fog=new Si(i,95,430);let r=["#2c62a8","#a8b6cc",i,n,"#ffcf8c"],o=qn(...r);t.add(o);let a=rr("#123f55","#a9b7c6",n,"#ffd9a0",i,300);a.position.y=-.9,t.add(a);{let K=new Wt;K.add(qn("#2c62a8","#a8b6cc","#8a7466",n,"#ffd08a")),t.environment=new ai(s).fromScene(K,0,.1,2e3).texture,t.environmentIntensity=.75}t.add(new Wn("#bcd3ee","#6b5a4a",.75));let c=ar(n,"#ffc98a",3.6,n);t.add(c,c.target);let l=_g(29);t.add(Ln([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],.8,"#74844a","#8d8371",0)),t.add(Ln([[56,-96],[66,-112],[92,-104],[118,-60],[126,30],[128,140],[112,190],[80,176],[64,110],[57,40],[52,-40]],1.3,"#6f7466","#8b8175",.3)),t.add(Ln([[25,-46],[33,-52],[42,-48],[45,-39],[38,-31],[28,-34]],.9,"#5f8147","#a39681",.05));let h=[];Al(t,l,h),t.add(Xd([[-15,-24],[-4,-30],[10,-28],[18,-10],[19,40],[17,110],[4,128],[-14,122],[-17,50]],-.62,l));{let K=or(66,.5),Z=K.geometry.attributes;for(let ue=0;ue<66;ue++){let Re=ue/6|0,N=ue%6;Z.position.setXYZ(ue,(N-2.5)*.55,.15,-28-Re*3.4),Z.color.setXYZ(ue,1,.95,.8)}t.add(K);let J=[];for(let ue=0;ue<11;ue++)J.push({x:0,y:-.06,z:-28-ue*3.4,w:3.1,d:.22,h:.1,c:"#8b8f8c"},{x:-1.1,y:-1.2,z:-28-ue*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"},{x:1.1,y:-1.2,z:-28-ue*3.4,w:.12,d:.12,h:1.2,c:"#6d706c"});t.add(Zn(J,Nl("#fff")))}let f=El();f.position.set(35,.05,-41),f.rotation.y=-2.2,f.scale.setScalar(.95),t.add(f);let u=[],d=[],p=["#b9a48a","#cbb79a","#8f7563","#a4aaa9","#d8cdb8","#7f8f95","#a36f56","#94a7ae"],x=K=>Math.exp(-((K+42)**2)/900)*17+Math.exp(-((K-62)**2)/2300)*19,v=[[78,58],[74,26],[73,-44]],g=(K,Z)=>K>58+Math.max(0,(Z-60)*.09)+Math.max(0,-(Z+70)*.25)&&K<118&&Z>-98&&Z<172;for(let K=-98;K<172;K+=5.1)for(let Z=58;Z<118;Z+=5.6){if(!g(Z,K)||v.some(Re=>Math.hypot(Re[0]-Z,Re[1]-K)<5.2)||K>92&&K<128&&Z>74&&Z<90)continue;let J=(Z-58)/60,ue=(2.6+l()*3+x(K)*(.28+l()*.85))*(1-.35*J)*(Z<63?.62:1);Ei(u,d,l,Z+l()*.7,K+l()*.6,3.3+l()*1.1,3+l()*1.1,ue,p[l()*8|0])}let m={value:.2},M=Yn(m,{sol:n,loja:0});{let K=(Z,J,ue,Re)=>{Z.G.position.set(J,.3,ue),Z.G.scale.setScalar(Re),t.add(Z.G)};K(Cl(M),78,58,1),K(Rl(M),74,26,1),K(Pl(),73,-44,1)}for(let K of[An(u,M,30),An(d,Nl("#fff",{roughness:.8}),30,!1)])K.traverse(Z=>Z.castShadow=!1),t.add(K);{let K=u.filter((ue,Re)=>ue.h<7&&Re%7===0).slice(0,46),Z=new nn(Il(),new rt({vertexColors:!0}),K.length),J=new it;K.forEach((ue,Re)=>Z.setMatrixAt(Re,J.makeTranslation(ue.x-.7,ue.y+ue.h,ue.z+.6))),Z.frustumCulled=!1,t.add(Z)}{let K="#a88e70",Z=[],N=[44,20],D=new at,G=he=>{for(let Te of[-1.7,0,1.7])Z.push(ki(new Ee(1.5,11,.8),K,Ls(he,4.6,Te)));Z.push(ki(new Ee(1.7,1.4,4.6),K,Ls(he,10.6,0)),ki(new Ee(2,.4,5),"#c3ab8a",Ls(he,11.4,0)),ki(new Ee(1.7,.7,4.6),K,Ls(he,3.6,0)))};G(-13),G(13),Z.push(ki(new Ee(72,.34,3.7),"#5c6063",Ls(0,3.4,0)));let ie=(he,Te,De,L,te,ae)=>{let X=[];for(let Q=0;Q<=22;Q++){let be=Q/22;X.push(Cn(Kn(he,De,be),Kn(Te,L,be)-te*4*be*(1-be),ae))}Z.push(ki(new In(new Pn(X),22,.075,5),"#3d4446"));for(let Q=1;Q<22;Q++){let be=X[Q];be.y>3.7&&Z.push(ki(new Ee(.035,be.y-3.5,.035),"#4c5356",Ls(be.x,(be.y+3.5)/2,ae)))}};for(let he of[-1.7,1.7])ie(-13,11.4,13,11.4,7,he),ie(-36,3.6,-13,11.4,1.6,he),ie(13,11.4,36,3.6,1.6,he);let ye=qt(Z);ye.castShadow=!0,D.add(ye),D.position.set(30,-.2,138),D.rotation.y=.12,t.add(D),t.userData.ponte=D}{let K=[];for(let Z=0;Z<120;Z++)K.push([Kn(75,89,l()),.3,Kn(93,127,l()),1.1+l()*.9]);for(let Z=0;Z<60;Z++)K.push([Kn(28,41,l()),.05,Kn(-47,-36,l()),.8+l()*.5]);for(let Z=0;Z<150;Z++)K.push([56.6+l()*1.6+Math.max(0,(Z/150*230-90-60)*.09),.3,-60+Z/150*210,.8+l()*.5]);for(let Z=0;Z<50;Z++)K.push([-10-l()*4,0,-10+Z*2.4,.7+l()*.5]);t.add(as({cores:["#5e7f33","#c9a227","#4c7030","#b5541c","#6f8a3a","#d08a1f","#557a34"],longeZ:-999,fatia:26})(K.filter(Z=>!(Z[1]===.05&&Math.hypot(Z[0]-35,Z[2]+41)<6.6))))}let S=Mu();S.position.set(9.4,0,17),S.scale.setScalar(.82),S.rotation.y=2.75,t.add(S);let _=150,A=or(_,.62),C=or(26,1.5),I=u.filter(K=>K.y+K.h>19).slice(0,26),w=[];for(let K=0;K<7;K++){let Z=[ki(new Ee(1.2,.5,3.4),K%2?"#d9772f":"#e9ecea"),ki(new Ee(.95,.5,2.3),"#f7f5ee",Ls(0,.5,-.1)),ki(new Ee(.7,.3,1),"#205B5B",Ls(0,.9,.4))],J=qt(Z);J.position.set(25+l()*24,-.6,-50+K*26),t.add(J),w.push(J)}t.add(A,C);let b=[[fs("#f6f7f5","#205B5B",1.25),23.5,-74,13,0],[fs("#16323c","#E2AE53",1.1),30,40,-9,Math.PI]];for(let[K]of b)K.traverse(Z=>Z.castShadow=!1),t.add(K);let y=Dn();t.add(y);let E=[],O=Cn(-.02,.5,-.8).normalize(),z=new Fe("#ffd7a2"),H=new Fe("#ffc98a"),V=new Fe("#dccdbd"),j=new Fe(i),fe=_t(128,128,K=>{let Z=K.createRadialGradient(64,64,4,64,64,64);Z.addColorStop(0,"#fffc"),Z.addColorStop(.5,"#fff5"),Z.addColorStop(1,"#fff0"),K.fillStyle=Z,K.fillRect(0,0,128,128)});for(let K=0;K<26;K++){let Z=new Zt(new Jt({map:fe,color:"#e9e2d8",transparent:!0,depthWrite:!1}));Z.visible=!1,t.add(Z),E.push({s:Z,l:K%2?1:-1,a:l(),b:l(),d:K/26*.42})}let re=34,Ae=K=>{let Z=aa-K;if(Z>0)return[Cn(Math.sin(Z*.9)*Z*Z*.16,Xn+.03+3.1*(Math.sqrt(Z*Z+.5)-.7071),-re*Z),Z];let J=-Z;return[Cn(0,Xn+.03,J<2.6?re*J-5*J*J:re*2.6-33.8+8*(J-2.6)),Z]};return{S:t,aviao:y,quadro(K,Z,J,ue){{let X=Nn(.2,2.6,K);c.userData.dir.copy(O).lerp(n,X).normalize(),c.color.copy(z).lerp(H,X),c.intensity=Kn(4,3.6,X)}b.forEach(([X,Q,be,Se,Ie])=>{X.position.set(Q+Math.sin(K*.7+be)*1.1,-.82,be+Se*K),X.rotation.y=Ie+Math.cos(K*.7+be)*.06,X.userData.passo(J)});let[Re,N]=Ae(K);y.position.copy(Re);let D=N>0?Kn(.05,.115,Nn(1.1,.12,N)):.115*(1-Nn(.28,1.15,-N)),G=.115*Nn(0,.25,-N)*0;y.rotation.set(-D,N>0?-Math.cos(N*.9)*N*.012:0,N>0?Math.sin(N*1.7)*.05*Nn(.2,1.2,N):0),N<=0&&(y.position.y+=.1*Math.sin(D)-Xn*(1-Math.cos(D))-.1*Math.sin(D)*0,y.position.y=Xn*Math.cos(D)+.03-.1*Math.sin(D)),y.userData.estado(J,{gear:1,flap:1,spoil:Nn(.05,.3,-N),farol:1}),E.forEach(X=>{let Q=(-N-X.d)/1.15;if(X.s.visible=Q>0&&Q<1,X.s.visible){let be=re*X.d-5*X.d*X.d;X.s.position.set(.17*X.l+(X.a-.5)*.5*Q,.09+Q*.55*X.b,be-.1+Q*(1.4+X.a*2)),X.s.scale.setScalar(.22+Q*1.25),X.s.material.opacity=.62*(1-Q)*(1-X.d*1.2)}});let ie=Re.clone().add(Cn(-4.4,2.5,-9.6)),ye=Cn(-5.9,1.05,Re.z+3.1),he=Nn(aa-1.55,aa-.25,K),Te=Nn(aa+1.25,aa+2.5,K);Z.position.copy(ie).lerp(ye,he);let De=Re.clone().add(Cn(9,-1.6,15)).lerp(Cn(Re.x+2.2,ue?2.45:1.5,Re.z-.4),he);Z.position.lerp(Cn(-7.5,3.2,Re.z-5),Te),De.lerp(ue?Cn(Re.x+3.2,2.9,Re.z+2.4):Cn(13,6.4,Re.z+9),Te),ue&&he>0&&(Z.position.x+=.7*he);{let X=Nn(5.7,7.7,K),Q=74*X*X;Z.position.y+=Q,Z.position.z-=10*X,De.lerp(Cn(Re.x+10*X,Math.max(.5,De.y*(1-X)),Re.z+4+22*X),Nn(0,.5,X))}Z.up.set(0,1,0),Z.lookAt(De);{let X=c.userData.dir,Q=Nn(1.3,3.6,y.position.y),be=X.clone().divideScalar(X.y);be.lerp(Cn(.16,1,-2.2),Q),sr(y.position,y.rotation.y,be,Kn(3.3,5,Q))}N<0&&N>-.4&&(Z.position.y+=Math.sin(N*70)*.018*(1+N/.4));{let X=Nn(.2,4.8,K);m.value=Kn(.06,.24,X),h.forEach(Q=>Q(X))}{let X=Nn(-.7,2.7,K)*(1-Nn(6.1,7.4,K));t.fog.near=Kn(10,95,X),t.fog.far=Kn(74,430,X),a.material.uniforms.l.value=Kn(62,300,X),t.fog.color.copy(V).lerp(j,X),o.material.uniforms.c.value.copy(t.fog.color),a.material.uniforms.n.value.copy(t.fog.color)}S.userData.vento(J),a.material.uniforms.t.value=J,o.position.copy(Z.position),c.userData.segue(Re),w.forEach((X,Q)=>{X.position.z+=Q%2?.012:-.01});let L=A.geometry.attributes,te=t.userData.ponte;for(let X=0;X<_;X++){let Q=X%2?1:-1,be=((X*.0731+J*.028*Q)%1+1)%1;if(X<100){let Se=-70+be*230;L.position.setXYZ(X,55.6+(Q>0?.5:0)+Math.max(0,(Se-60)*.09),.75,Se)}else{let Se=Cn(-36+be*72,3.85,Q*.8).applyMatrix4(te.matrixWorld);L.position.setXYZ(X,Se.x,Se.y,Se.z)}Q>0?L.color.setXYZ(X,1,.24,.14):L.color.setXYZ(X,1,.9,.66)}L.position.needsUpdate=L.color.needsUpdate=!0;let ae=C.geometry.attributes;I.forEach((X,Q)=>{let be=(J*.7+Q*.37)%1<.45?1:.05;ae.position.setXYZ(Q,X.x,X.y+X.h+.5,X.z),ae.color.setXYZ(Q,be,be*.16,be*.1)}),ae.position.needsUpdate=ae.color.needsUpdate=!0}}}var ca={us:[[-7471,4500,-7443,4500,-7401,4500,-7360,4500,-7318,4500,-7277,4501,-7235,4501,-7193,4501,-7152,4501,-7142,4520,-7133,4529,-7120,4526,-7106,4531,-7093,4529,-7080,4540,-7071,4550,-7059,4564,-7047,4571,-7033,4587,-7030,4606,-7025,4625,-7007,4644,-7004,4657,-7001,4671,-6987,4684,-6972,4699,-6963,4708,-6947,4724,-6936,4735,-6924,4746,-6905,4743,-6905,4727,-6894,4721,-6867,4725,-6848,4729,-6836,4734,-6824,4735,-6810,4728,-6793,4717,-6781,4708,-6780,4694,-6780,4678,-6780,4662,-6779,4634,-6779,4621,-6779,4604,-6778,4589,-6780,4577,-6770,4567,-6753,4561,-6741,4557,-6750,4547,-6744,4534,-6740,4521,-6727,4519,-6712,4517,-6708,4499,-6701,4487,-6719,4467,-6737,4470,-6756,4465,-6765,4456,-6779,4459,-6791,4445,-6801,4440,-6812,4449,-6824,4452,-6837,4445,-6852,4438,-6853,4426,-6872,4434,-6879,4445,-6876,4457,-6885,4449,-6896,4443,-6906,4417,-6914,4404,-6935,4400,-6948,4391,-6962,4388,-6976,4386,-6993,4380,-7006,4383,-7018,4377,-7027,4367,-7036,4348,-7052,4335,-7064,4314,-7078,4294,-7083,4283,-7074,4267,-7061,4265,-7075,4257,-7087,4250,-7104,4233,-7082,4227,-7062,4204,-7055,4194,-7052,4180,-7030,4173,-7013,4177,-7e3,4183,-7009,4198,-7023,4207,-7011,4208,-6998,4196,-6994,4181,-6995,4168,-7040,4163,-7066,4153,-7067,4171,-7097,4155,-7117,4149,-7120,4164,-7131,4172,-7143,4163,-7144,4145,-7177,4133,-7193,4134,-7207,4133,-7227,4129,-7248,4128,-7285,4127,-7302,4122,-7318,4118,-7358,4102,-7378,4088,-7391,4082,-7387,4106,-7392,4122,-7391,4100,-7403,4076,-7415,4067,-7426,4053,-7405,4043,-7396,4033,-7400,4017,-7405,3992,-7408,3979,-7407,3999,-7418,3973,-7426,3961,-7441,3955,-7443,3939,-7458,3932,-7464,3921,-7480,3900,-7492,3894,-7490,3915,-7505,3921,-7523,3928,-7535,3934,-7552,3949,-7547,3971,-7535,3983,-7515,3987,-7507,3998,-7517,3989,-7532,3986,-7547,3978,-7559,3964,-7557,3948,-7541,3928,-7539,3909,-7531,3897,-7518,3882,-7508,3872,-7519,3859,-7504,3850,-7505,3838,-7514,3830,-7529,3813,-7560,3763,-7570,3752,-7581,3743,-7585,3730,-7593,3715,-7600,3726,-7597,3740,-7589,3762,-7579,3776,-7566,3795,-7585,3797,-7580,3809,-7593,3817,-7588,3832,-7601,3832,-7621,3836,-7629,3849,-7620,3862,-7600,3860,-7617,3871,-7628,3877,-7617,3885,-7633,3891,-7624,3901,-7614,3908,-7624,3919,-7615,3932,-7598,3937,-7587,3951,-7601,3957,-7608,3947,-7621,3938,-7635,3939,-7640,3925,-7657,3927,-7649,3916,-7647,3903,-7652,3890,-7654,3874,-7650,3853,-7642,3842,-7657,3844,-7665,3854,-7641,3827,-7633,3814,-7646,3817,-7659,3823,-7677,3826,-7687,3839,-7700,3844,-7715,3840,-7724,3849,-7714,3865,-7702,3878,-7716,3868,-7726,3860,-7731,3840,-7711,3837,-7691,3820,-7665,3813,-7647,3801,-7635,3796,-7626,3785,-7630,3772,-7644,3767,-7679,3794,-7694,3810,-7707,3817,-7692,3803,-7671,3781,-7655,3767,-7630,3757,-7625,3743,-7640,3739,-7645,3727,-7676,3751,-7661,3732,-7650,3725,-7633,3715,-7634,3701,-7646,3703,-7660,3714,-7670,3722,-7701,3732,-7725,3733,-7700,3727,-7677,3718,-7663,3705,-7651,3696,-7640,3689,-7624,3695,-7600,3691,-7594,3677,-7589,3666,-7576,3623,-7556,3588,-7573,3610,-7581,3627,-7589,3657,-7599,3647,-7587,3627,-7582,3611,-7595,3621,-7615,3628,-7615,3615,-7627,3619,-7638,3613,-7648,3603,-7668,3607,-7673,3623,-7672,3603,-7661,3594,-7636,3595,-7621,3599,-7607,3597,-7607,3579,-7598,3590,-7585,3596,-7576,3584,-7578,3565,-7597,3551,-7610,3538,-7628,3537,-7644,3541,-7653,3551,-7674,3543,-7689,3546,-7704,3553,-7660,3533,-7661,3515,-7678,3499,-7707,3515,-7697,3502,-7674,3494,-7646,3499,-7644,3484,-7662,3477,-7673,3471,-7689,3470,-7705,3470,-7725,3461,-7738,3469,-7740,3455,-7752,3445,-7765,3436,-7775,3428,-7786,3415,-7793,3394,-7792,3407,-7801,3391,-7841,3392,-7858,3387,-7884,3372,-7914,3341,-7920,3324,-7923,3336,-7923,3318,-7942,3304,-7959,3300,-7974,3282,-7993,3281,-7994,3267,-8012,3259,-8027,3254,-8046,3252,-8064,3251,-8047,3242,-8058,3229,-8065,3240,-8080,3245,-8077,3230,-8076,3214,-8088,3207,-8092,3194,-8105,3189,-8110,3175,-8119,3167,-8126,3154,-8129,3137,-8137,3117,-8145,3109,-8150,3091,-8150,3073,-8138,3027,-8134,3014,-8125,2979,-8110,2946,-8090,2905,-8056,2856,-8057,2843,-8059,2827,-8053,2807,-8046,2790,-8061,2818,-8062,2832,-8061,2852,-8066,2838,-8073,2852,-8077,2863,-8081,2876,-8082,2864,-8075,2838,-8069,2827,-8023,2721,-8012,2708,-8005,2681,-8004,2657,-8011,2613,-8013,2583,-8022,2574,-8030,2562,-8033,2543,-8048,2523,-8074,2516,-8086,2518,-8101,2513,-8117,2523,-8097,2522,-8106,2534,-8123,2558,-8134,2573,-8157,2589,-8172,2598,-8181,2615,-8187,2643,-8190,2660,-8201,2654,-8208,2670,-8207,2689,-8218,2694,-8229,2687,-8244,2706,-8262,2740,-8272,2750,-8252,2768,-8243,2777,-8245,2790,-8258,2796,-8261,2778,-8274,2771,-8284,2785,-8275,2824,-8266,2849,-8265,2877,-8277,2905,-8329,2945,-8370,2993,-8404,3010,-8431,3006,-8436,2993,-8455,2990,-8480,2977,-8497,2975,-8519,2971,-8532,2968,-8541,2977,-8536,2988,-8550,2998,-8568,3012,-8564,3024,-8575,3017,-8618,3033,-8645,3040,-8624,3043,-8637,3048,-8653,3047,-8668,3040,-8697,3037,-8720,3034,-8699,3043,-8700,3057,-8712,3054,-8725,3040,-8748,3029,-8762,3026,-8800,3023,-8779,3029,-8786,3041,-8792,3056,-8801,3069,-8808,3057,-8812,3042,-8825,3036,-8869,3035,-8882,3041,-8905,3037,-8923,3033,-8944,3022,-8959,3017,-8996,3027,-9005,3035,-9023,3038,-9033,3028,-9041,3014,-9028,3006,-9e3,3006,-8989,3013,-8977,3014,-8982,3001,-8963,2990,-8956,3e3,-8940,3005,-8936,2992,-8946,2979,-8959,2972,-8969,2965,-8958,2949,-8925,2933,-8912,2925,-8902,2914,-8914,2905,-8933,2900,-8939,2910,-8952,2925,-8967,2932,-8979,2933,-8988,2946,-9016,2954,-9005,2943,-9007,2930,-9014,2914,-9030,2926,-9050,2930,-9068,2915,-9100,2919,-9129,2929,-9115,2932,-9124,2946,-9151,2956,-9167,2975,-9182,2975,-9202,2980,-9213,2970,-9226,2956,-9267,2960,-9279,2963,-9295,2971,-9317,2978,-9339,2978,-9370,2977,-9383,2972,-9381,2985,-9379,2998,-9394,2981,-9389,2969,-9410,2967,-9457,2948,-9476,2938,-9453,2955,-9473,2954,-9473,2966,-9483,2975,-9493,2968,-9499,2953,-9489,2937,-9502,2926,-9514,2917,-9527,2896,-9539,2890,-9565,2875,-9585,2864,-9602,2859,-9618,2850,-9601,2863,-9627,2866,-9645,2859,-9656,2868,-9653,2849,-9656,2837,-9677,2842,-9681,2822,-9693,2822,-9709,2816,-9707,2799,-9717,2788,-9738,2787,-9729,2767,-9738,2742,-9748,2732,-9768,2739,-9748,2724,-9752,2705,-9753,2691,-9749,2676,-9744,2649,-9721,2607,-9715,2596,-9728,2594,-9744,2589,-9759,2598,-9780,2604,-9808,2606,-9828,2611,-9838,2618,-9860,2624,-9877,2634,-9901,2640,-9917,2656,-9923,2676,-9930,2688,-9944,2704,-9944,2717,-9950,2729,-9949,2747,-9960,2764,-9976,2773,-9989,2787,-1e4,2805,-10011,2817,-10022,2824,-10033,2843,-10040,2861,-10055,2882,-10064,2897,-10076,2918,-10093,2931,-10102,2940,-10130,2963,-10138,2974,-10151,2977,-10175,2978,-10199,2980,-10216,2983,-10234,2987,-10248,2977,-10261,2975,-10273,2964,-10283,2944,-10288,2931,-10296,2919,-10309,2904,-10326,2900,-10342,2907,-10366,2921,-10385,2929,-10399,2932,-10411,2939,-10422,2948,-10440,2957,-10450,2968,-10462,2985,-10468,2999,-10468,3013,-10483,3045,-10492,3058,-10510,3072,-10527,3081,-10552,3098,-10581,3124,-10602,3140,-10615,3145,-10626,3154,-10635,3168,-10644,3176,-10667,3177,-10689,3177,-10711,3177,-10733,3177,-10755,3178,-10777,3178,-10799,3178,-10821,3178,-10821,3155,-10822,3133,-10857,3133,-10892,3133,-10927,3133,-10963,3133,-10998,3133,-11034,3133,-11069,3133,-11104,3133,-11152,3147,-11199,3162,-11246,3177,-11294,3192,-11341,3206,-11389,3221,-11436,3236,-11484,3251,-11472,3272,-11512,3268,-11541,3266,-11570,3264,-11598,3262,-11627,3260,-11656,3258,-11684,3255,-11713,3253,-11718,3269,-11727,3281,-11726,3294,-11732,3310,-11747,3330,-11779,3354,-11795,3362,-11808,3372,-11826,3376,-11841,3374,-11851,3402,-11883,3402,-11914,3411,-11927,3426,-11941,3434,-11961,3442,-11985,3441,-12005,3447,-12040,3446,-12056,3454,-12063,3467,-12062,3481,-12066,3495,-12063,3508,-12086,3521,-12086,3536,-12102,3548,-12114,3561,-12128,3568,-12134,3579,-12146,3593,-12167,3615,-12188,3633,-12192,3657,-12179,3673,-12188,3694,-12217,3699,-12240,3721,-12241,3737,-12250,3754,-12251,3777,-12239,3779,-12237,3766,-12223,3756,-12212,3748,-12216,3763,-12222,3773,-12233,3790,-12222,3804,-12209,3805,-12172,3803,-12157,3805,-12175,3808,-12188,3807,-12199,3812,-12215,3807,-12234,3814,-12248,3811,-12250,3795,-12252,3783,-12268,3790,-12287,3803,-12300,3799,-12298,3823,-12288,3812,-12299,3828,-12312,3845,-12329,3854,-12343,3868,-12370,3891,-12372,3911,-12382,3937,-12378,3952,-12383,3978,-12411,4010,-12433,4025,-12436,4037,-12437,4049,-12428,4071,-12420,4082,-12413,4097,-12414,4116,-12407,4138,-12412,4162,-12425,4179,-12421,4198,-12435,4212,-12441,4230,-12440,4258,-12454,4281,-12450,4294,-12435,4334,-12420,4342,-12424,4354,-12419,4365,-12413,4406,-12410,4433,-12407,4452,-12404,4465,-12406,4478,-12395,4540,-12393,4558,-12396,4584,-12395,4614,-12367,4618,-12352,4622,-12340,4616,-12322,4615,-12340,4622,-12365,4627,-12390,4627,-12407,4628,-12405,4649,-12391,4653,-12389,4666,-12407,4674,-12411,4686,-12384,4696,-12399,4698,-12411,4704,-12420,4721,-12431,4740,-12438,4766,-12446,4778,-12462,4790,-12470,4815,-12468,4829,-12443,4830,-12417,4824,-12398,4817,-12330,4812,-12316,4815,-12303,4808,-12286,4809,-12274,4801,-12266,4788,-12278,4774,-12305,4755,-12313,4744,-12303,4736,-12292,4742,-12307,4740,-12298,4756,-12281,4766,-12272,4776,-12261,4784,-12262,4771,-12259,4753,-12255,4741,-12260,4728,-12277,4722,-12281,4733,-12296,4724,-12303,4714,-12281,4715,-12263,4714,-12254,4728,-12242,4731,-12237,4753,-12241,4765,-12240,4778,-12233,4790,-12224,4801,-12235,4811,-12249,4813,-12247,4826,-12254,4841,-12266,4845,-12254,4849,-12251,4867,-12258,4878,-12272,4885,-12279,4899,-12226,4899,-12183,4899,-12141,4899,-12098,4899,-12056,4899,-12013,4899,-11970,4899,-11927,4899,-11885,4899,-11842,4899,-11800,4899,-11757,4899,-11714,4899,-11672,4899,-11629,4899,-11587,4899,-11544,4899,-11501,4899,-11458,4899,-11416,4899,-11373,4899,-11331,4899,-11288,4899,-11245,4899,-11203,4899,-11160,4899,-11117,4899,-11075,4899,-11032,4899,-10990,4899,-10947,4899,-10904,4899,-10861,4899,-10819,4899,-10776,4899,-10734,4899,-10691,4899,-10648,4899,-10606,4899,-10563,4899,-10521,4899,-10478,4899,-10435,4899,-10392,4899,-10350,4899,-10307,4899,-10265,4899,-10222,4899,-10179,4899,-10137,4899,-10094,4899,-10051,4899,-10009,4899,-9966,4899,-9924,4899,-9881,4899,-9838,4899,-9796,4899,-9753,4899,-9710,4899,-9668,4899,-9625,4899,-9582,4899,-9540,4899,-9516,4899,-9516,4920,-9515,4937,-9494,4935,-9486,4926,-9484,4912,-9481,4900,-9471,4886,-9462,4874,-9441,4870,-9406,4866,-9385,4861,-9371,4853,-9356,4854,-9338,4862,-9326,4863,-9305,4862,-9284,4857,-9258,4846,-9246,4837,-9235,4828,-9217,4834,-9200,4830,-9186,4820,-9165,4811,-9152,4806,-9139,4806,-9122,4811,-9104,4819,-9092,4821,-9080,4813,-9061,4811,-9032,4810,-9009,4812,-8999,4802,-8978,4802,-8955,4800,-8927,4802,-8906,4809,-8890,4816,-8861,4826,-8838,4830,-8816,4823,-8799,4816,-8775,4806,-8749,4796,-8721,4785,-8692,4774,-8667,4764,-8650,4757,-8623,4746,-8604,4738,-8584,4730,-8565,4722,-8546,4714,-8527,4706,-8507,4698,-8488,4690,-8483,4677,-8478,4664,-8467,4654,-8456,4646,-8444,4650,-8419,4655,-8412,4637,-8409,4623,-8398,4608,-8376,4611,-8362,4612,-8348,4602,-8359,4582,-8340,4573,-8318,4563,-8292,4552,-8276,4545,-8255,4535,-8251,4520,-8249,4508,-8245,4492,-8241,4474,-8237,4457,-8233,4439,-8228,4419,-8224,4402,-8220,4382,-8214,4357,-8231,4326,-8241,4307,-8249,4274,-8255,4262,-8275,4249,-8287,4239,-8300,4233,-8311,4225,-8314,4198,-8303,4183,-8287,4175,-8269,4168,-8244,4168,-8221,4178,-8197,4189,-8176,4199,-8151,4210,-8128,4221,-8103,4225,-8068,4230,-8025,4237,-8003,4244,-7976,4254,-7945,4265,-7917,4275,-7904,4280,-7891,4291,-7901,4300,-7907,4311,-7906,4328,-7917,4347,-7900,4353,-7885,4358,-7872,4362,-7846,4363,-7822,4363,-7788,4363,-7760,4363,-7727,4363,-7707,4363,-7682,4363,-7670,4378,-7659,4392,-7646,4406,-7625,4421,-7615,4430,-7602,4436,-7588,4442,-7540,4477,-7518,4490,-7500,4497,-7486,4500,-7471,4500,-7471,4500],[-7251,4099,-7229,4102,-7215,4105,-7200,4104,-7234,4089,-7256,4083,-7268,4079,-7319,4065,-7362,4060,-7377,4059,-7390,4057,-7380,4064,-7393,4060,-7396,4073,-7376,4083,-7364,4088,-7349,4092,-7328,4092,-7311,4096,-7283,4097,-7263,4099,-7237,4112,-7251,4099,-7251,4099],[-6819,4433,-6831,4432,-6830,4446,-6819,4436,-6819,4433],[-7554,3524,-7568,3521,-7554,3528,-7549,3548,-7551,3574,-7545,3556,-7551,3528,-7554,3524],[-11835,3339,-11847,3336,-11856,3344,-11839,3342,-11835,3339],[-12278,4867,-12290,4866,-12278,4867,-12278,4867],[-12257,4816,-12253,4803,-12237,4799,-12249,4798,-12260,4805,-12269,4817,-12267,4835,-12254,4832,-12269,4824,-12257,4816,-12257,4816]],br:[[-6688,122,-6662,99,-6643,82,-6619,76,-6600,81,-6581,94,-6564,97,-6552,84,-6555,69,-6541,79,-6526,93,-6510,111,-6491,122,-6473,125,-6458,137,-6441,145,-6420,153,-6407,177,-6401,193,-6384,198,-6368,205,-6346,214,-6337,234,-6359,243,-6392,245,-6403,258,-6404,280,-6414,301,-6422,321,-6423,349,-6428,366,-6457,390,-6467,401,-6482,423,-6467,424,-6453,414,-6426,414,-6412,407,-6402,393,-6375,393,-6360,392,-6338,394,-6314,376,-6297,359,-6276,367,-6274,394,-6261,404,-6247,414,-6215,410,-6182,420,-6156,429,-6137,443,-6121,451,-6104,452,-6091,469,-6074,477,-6063,489,-6063,508,-6074,520,-6058,519,-6041,521,-6024,526,-6010,519,-5999,508,-6001,491,-6003,474,-6013,460,-5996,450,-5974,442,-5974,423,-5962,402,-5960,382,-5973,367,-5983,346,-5987,328,-5995,309,-6e3,277,-5996,259,-5989,236,-5976,227,-5974,212,-5975,196,-5967,180,-5954,170,-5938,153,-5923,138,-5897,130,-5882,120,-5869,128,-5851,129,-5851,144,-5838,153,-5823,156,-5803,152,-5795,165,-5780,170,-5760,170,-5741,191,-5719,198,-5704,194,-5684,188,-5662,192,-5645,193,-5623,189,-5602,184,-5592,198,-5602,216,-5614,226,-5602,239,-5594,252,-5573,241,-5538,244,-5519,255,-5501,259,-5488,245,-5472,244,-5462,233,-5443,221,-5423,215,-5394,223,-5379,235,-5356,226,-5337,232,-5323,221,-5301,218,-5287,227,-5270,236,-5258,253,-5245,286,-5236,305,-5227,324,-5216,337,-5200,365,-5188,383,-5177,399,-5156,423,-5133,422,-5122,409,-5108,367,-5105,328,-5099,308,-5083,265,-5079,248,-5068,221,-5058,200,-5046,183,-5031,180,-5005,173,-4988,142,-4991,127,-4994,112,-5007,101,-5029,84,-5046,64,-5058,42,-5076,22,-5091,16,-5110,-3,-5128,-8,-5140,-39,-5155,-55,-5170,-76,-5172,-102,-5192,-118,-5198,-137,-5223,-136,-5256,-151,-5231,-156,-5195,-159,-5165,-140,-5130,-122,-5103,-103,-5090,-94,-5092,-112,-5083,-131,-5079,-149,-5068,-164,-5064,-182,-5040,-201,-5026,-192,-5012,-186,-4990,-187,-4972,-193,-4932,-173,-4940,-197,-4946,-219,-4955,-252,-4964,-266,-4946,-250,-4941,-234,-4921,-192,-4899,-183,-4871,-149,-4853,-157,-4835,-148,-4848,-132,-4845,-115,-4831,-104,-4820,-83,-4807,-71,-4788,-69,-4773,-71,-4756,-67,-4742,-77,-4727,-65,-4713,-75,-4694,-74,-4677,-84,-4662,-97,-4642,-103,-4622,-103,-4605,-110,-4578,-125,-4564,-135,-4546,-136,-4535,-157,-4533,-172,-4518,-151,-4503,-151,-4483,-167,-4472,-179,-4455,-195,-4458,-211,-4471,-224,-4452,-219,-4439,-227,-4452,-241,-4459,-257,-4464,-276,-4472,-314,-4444,-294,-4438,-274,-4431,-254,-4411,-249,-4419,-270,-4401,-264,-4386,-259,-4373,-252,-4345,-250,-4323,-239,-4294,-246,-4268,-259,-4225,-279,-4200,-281,-4172,-281,-4148,-292,-4132,-294,-4088,-287,-4047,-280,-4024,-281,-3997,-286,-3977,-299,-3961,-306,-3935,-320,-3902,-339,-3890,-350,-3869,-365,-3848,-372,-3836,-388,-3805,-422,-3779,-440,-3763,-459,-3730,-471,-3718,-491,-3696,-494,-3675,-505,-3659,-510,-3639,-508,-3616,-509,-3598,-505,-3555,-513,-3539,-525,-3524,-557,-3514,-592,-3509,-618,-3499,-639,-3493,-679,-3488,-700,-3481,-729,-3486,-753,-3487,-769,-3484,-787,-3489,-809,-3497,-841,-3516,-893,-3534,-923,-3560,-954,-3576,-970,-3589,-985,-3606,-1008,-3622,-1022,-3640,-1048,-3664,-1059,-3677,-1067,-3694,-1082,-3709,-1105,-3718,-1119,-3732,-1138,-3732,-1122,-3744,-1139,-3747,-1165,-3769,-1210,-3796,-1248,-3824,-1284,-3840,-1297,-3853,-1276,-3866,-1264,-3879,-1278,-3883,-1303,-3896,-1327,-3907,-1348,-3899,-1361,-3904,-1376,-3903,-1399,-3906,-1465,-3901,-1494,-3900,-1525,-3894,-1556,-3889,-1584,-3896,-1619,-3906,-1650,-3912,-1676,-3916,-1704,-3922,-1732,-3917,-1764,-3928,-1785,-3941,-1792,-3965,-1825,-3974,-1864,-3974,-1885,-3970,-1928,-3973,-1945,-3984,-1965,-4e3,-1974,-4014,-1997,-4020,-2021,-4032,-2043,-4039,-2057,-4060,-2078,-4079,-2091,-4096,-2124,-4105,-2150,-4099,-2192,-4112,-2208,-4158,-2224,-4198,-2258,-4199,-2274,-4204,-2295,-4258,-2294,-4283,-2297,-4302,-2294,-4307,-2277,-4323,-2275,-4320,-2294,-4337,-2300,-4353,-2305,-4374,-2307,-4390,-2310,-4368,-2301,-4386,-2291,-4405,-2294,-4437,-2300,-4464,-2306,-4467,-2321,-4495,-2338,-4521,-2358,-4542,-2369,-4553,-2381,-4584,-2376,-4663,-2411,-4687,-2424,-4714,-2449,-4759,-2478,-4783,-2495,-4799,-2504,-4802,-2524,-4820,-2542,-4840,-2527,-4848,-2544,-4865,-2544,-4851,-2552,-4854,-2582,-4862,-2618,-4875,-2627,-4865,-2641,-4868,-2661,-4862,-2688,-4860,-2706,-4860,-2726,-4864,-2756,-4861,-2783,-4862,-2808,-4869,-2831,-4880,-2844,-4902,-2870,-4927,-2887,-4950,-2908,-4975,-2936,-5004,-2980,-5030,-3043,-5062,-3090,-5075,-3107,-5092,-3126,-5115,-3148,-5146,-3170,-5180,-3190,-5192,-3199,-5204,-3212,-5206,-3191,-5189,-3187,-5168,-3178,-5145,-3156,-5127,-3148,-5117,-3134,-5116,-3112,-5098,-3109,-5094,-3090,-5077,-3081,-5072,-3043,-5055,-3032,-5093,-3037,-5104,-3026,-5123,-3012,-5116,-3036,-5129,-3059,-5128,-3075,-5146,-3091,-5151,-3111,-5172,-3124,-5193,-3134,-5199,-3149,-5212,-3170,-5220,-3189,-5217,-3209,-5227,-3232,-5251,-3288,-5265,-3314,-5276,-3327,-5292,-3340,-5337,-3374,-5352,-3368,-5353,-3350,-5353,-3317,-5339,-3301,-5321,-3282,-5316,-3268,-5336,-3258,-5349,-3250,-5365,-3230,-5375,-3210,-5388,-3199,-5410,-3190,-5437,-3175,-5448,-3162,-5459,-3149,-5490,-3139,-5504,-3128,-5526,-3122,-5535,-3109,-5545,-3096,-5560,-3085,-5576,-3099,-5595,-3108,-5600,-3084,-5610,-3071,-5641,-3045,-5672,-3019,-5694,-3010,-5712,-3015,-5721,-3028,-5738,-3028,-5755,-3026,-5740,-3003,-5730,-2986,-5709,-2972,-5694,-2959,-5677,-2942,-5667,-2929,-5657,-2914,-5639,-2900,-5632,-2885,-5610,-2865,-5602,-2853,-5591,-2840,-5573,-2839,-5573,-2820,-5558,-2812,-5541,-2804,-5524,-2790,-5506,-2784,-5491,-2771,-5483,-2755,-5466,-2753,-5448,-2746,-5433,-2742,-5420,-2729,-5404,-2724,-5384,-2712,-5376,-2698,-5373,-2681,-5372,-2644,-5367,-2629,-5375,-2608,-5387,-2575,-5401,-2558,-5415,-2552,-5433,-2557,-5450,-2561,-5461,-2543,-5447,-2522,-5445,-2507,-5441,-2487,-5431,-2453,-5428,-2431,-5432,-2413,-5437,-2397,-5453,-2385,-5472,-2385,-5493,-2395,-5508,-2400,-5529,-2400,-5544,-2387,-5546,-2369,-5554,-2352,-5553,-2336,-5556,-2315,-5562,-2296,-5563,-2274,-5571,-2259,-5575,-2241,-5591,-2231,-5607,-2228,-5625,-2227,-5640,-2209,-5655,-2214,-5670,-2223,-5694,-2227,-5714,-2222,-5733,-2222,-5757,-2218,-5772,-2210,-5788,-2214,-5798,-2201,-5795,-2185,-5792,-2170,-5794,-2155,-5787,-2136,-5783,-2113,-5786,-2092,-5789,-2075,-5799,-2059,-5803,-2042,-5812,-2029,-5807,-2011,-5789,-2002,-5803,-1983,-5807,-1962,-5797,-1942,-5788,-1923,-5780,-1908,-5773,-1892,-5772,-1873,-5764,-1848,-5757,-1828,-5759,-1812,-5766,-1795,-5778,-1767,-5783,-1751,-5799,-1751,-5821,-1736,-5835,-1728,-5842,-1708,-5846,-1691,-5848,-1670,-5835,-1649,-5834,-1634,-5850,-1633,-5896,-1631,-5943,-1630,-5983,-1628,-6018,-1627,-6021,-1590,-6022,-1574,-6024,-1548,-6038,-1532,-6053,-1514,-6027,-1509,-6030,-1462,-6037,-1442,-6046,-1426,-6043,-1410,-6042,-1394,-6051,-1379,-6072,-1367,-6091,-1356,-6108,-1349,-6141,-1353,-6158,-1352,-6179,-1353,-6194,-1341,-6210,-1324,-6226,-1314,-6253,-1306,-6269,-1300,-6284,-1295,-6296,-1285,-6307,-1267,-6325,-1271,-6347,-1260,-6369,-1248,-6394,-1253,-6426,-1248,-6442,-1244,-6451,-1225,-6469,-1215,-6483,-1203,-6499,-1198,-6504,-1183,-6518,-1175,-6521,-1158,-6532,-1144,-6537,-1129,-6537,-1111,-6534,-1089,-6540,-1071,-6545,-1051,-6531,-1025,-6532,-1003,-6531,-987,-6540,-971,-6556,-980,-6571,-977,-6593,-979,-6626,-983,-6648,-989,-6673,-998,-6711,-1027,-6728,-1032,-6742,-1039,-6758,-1051,-6772,-1068,-6799,-1067,-6816,-1079,-6827,-1093,-6840,-1102,-6862,-1111,-6878,-1104,-6900,-1099,-6923,-1096,-6946,-1095,-6967,-1095,-6984,-1093,-7007,-1098,-7022,-1105,-7039,-1106,-7053,-1095,-7064,-1084,-7064,-1059,-7064,-1036,-7064,-1018,-7064,-997,-7059,-977,-7059,-954,-7076,-957,-7088,-967,-7104,-982,-7124,-997,-7161,-1001,-7189,-1001,-7214,-1001,-7217,-984,-7227,-969,-7238,-951,-7260,-945,-7281,-941,-7301,-941,-7321,-941,-7309,-927,-7297,-912,-7307,-888,-7320,-872,-7336,-857,-7344,-843,-7355,-830,-7361,-814,-7372,-798,-7372,-783,-7390,-766,-7396,-751,-7385,-735,-7372,-726,-7381,-708,-7376,-691,-7350,-668,-7332,-658,-7318,-653,-7314,-634,-7320,-616,-7316,-593,-7307,-579,-7298,-563,-7292,-530,-7289,-512,-7270,-507,-7247,-490,-7235,-479,-7208,-464,-7194,-455,-7167,-449,-7144,-444,-7124,-439,-7097,-435,-7086,-423,-7072,-416,-7053,-417,-7034,-419,-7018,-430,-7e3,-433,-6991,-400,-6985,-366,-6980,-336,-6973,-302,-6967,-267,-6960,-231,-6955,-202,-6951,-178,-6948,-162,-6944,-142,-6942,-125,-6945,-109,-6952,-95,-6958,-80,-6959,-64,-6967,-48,-6983,-38,-7004,-20,-7007,2,-7007,19,-7006,45,-6999,59,-6981,61,-6964,66,-6947,73,-6933,66,-6917,64,-6917,80,-6922,96,-6936,106,-6952,106,-6972,106,-6985,131,-6985,154,-6985,171,-6965,174,-6947,176,-6932,172,-6912,172,-6891,172,-6868,172,-6844,172,-6824,172,-6824,190,-6808,186,-6793,175,-6771,192,-6761,204,-6746,212,-6732,203,-6721,184,-6712,170,-6709,140,-6709,121,-6688,122,-6688,122],[-4963,-23,-4940,-21,-4921,-16,-4879,-22,-4859,-23,-4839,-30,-4847,-53,-4852,-69,-4855,-85,-4862,-99,-4873,-113,-4883,-128,-4893,-148,-4909,-150,-4923,-160,-4941,-155,-4959,-171,-4975,-176,-4991,-176,-5007,-170,-5034,-176,-5051,-179,-5062,-164,-5072,-137,-5073,-113,-5058,-110,-5078,-101,-5078,-69,-5070,-53,-5069,-36,-5046,-16,-5025,-12,-4963,-23,-4963,-23],[-4974,27,-4984,1,-5e3,-3,-5029,3,-5027,23,-4988,30,-4974,27],[-5043,14,-5063,5,-5061,21,-5045,33,-5042,56,-5034,38,-5043,14,-5043,14],[-5183,-143,-5180,-120,-5168,-109,-5168,-86,-5155,-65,-5126,-54,-5116,-67,-5128,-102,-5146,-121,-5164,-134,-5183,-143,-5183,-143]],st:[[-11472,3272,-11452,3303,-11470,3336,-11453,3369,-11444,3403,-11413,3426,-11447,3471,-11461,3508,-11467,3545,-11471,3581,-11457,3615,-11424,3601,-11404,3639,-11405,3700,-11333,3700,-11254,3700,-11141,3700,-11049,3700,-10963,3700,-10904,3700,-10904,3555,-10904,3452,-10905,3400,-10905,3133,-10905,3133],[-8561,3498,-8547,3433,-8536,3375,-8519,3287,-8501,3252,-8506,3214,-8512,3173,-8509,3136,-8500,3100,-8438,3069,-8344,3064,-8270,3060,-8221,3057,-8195,3083,-8160,3073,-8144,3071],[-8840,3037,-8842,3087,-8844,3123,-8847,3189,-8837,3275,-8823,3389,-8814,3458,-8820,3500,-8766,3500,-8686,3499,-8640,3499,-8583,3499,-8547,3498,-8498,3499,-8432,3499,-8362,3499,-8311,3500,-8335,3474,-8300,3447,-8274,3421,-8246,3388,-8220,3363,-8192,3337,-8165,3309,-8143,3277,-8120,3247,-8111,3211,-8089,3203],[-8682,4176,-8579,4176,-8512,4176,-8480,4149,-8480,4030,-8481,3993,-8481,3955,-8482,3911,-8495,3878,-8535,3873,-8561,3844,-8591,3816,-8627,3806,-8659,3792,-8701,3792,-8738,3794,-8783,3788,-8798,3820,-8774,3848,-8749,3874,-8763,3910,-8753,3965,-8753,4e3,-8753,4046,-8753,4149,-8752,4171],[-10205,4e3,-10113,4e3,-10076,4e3,-9981,4e3,-9883,4e3,-9825,4e3,-9725,4e3,-9630,4e3,-9579,4e3,-9531,4e3,-9493,3989,-9511,3957,-9489,3929,-9461,3874,-9461,3804,-9462,3732,-9551,3700,-9622,3700,-9682,3700,-9761,3700,-9835,3700,-9928,3700,-9965,3700,-10020,3700,-10074,3700,-10149,3700,-10204,3699,-10204,3699],[-7070,4306,-7096,4333,-7099,4384,-7103,4466,-7108,4531,-7108,4531],[-7122,4171,-7180,4201,-7253,4203,-7301,4204,-7343,4205,-7339,4243,-7246,4273,-7174,4271,-7129,4270,-7090,4289,-7082,4287],[-9201,4671,-9229,4607,-9264,4593,-9289,4562,-9276,4529,-9275,4494,-9257,4460,-9223,4445,-9190,4427,-9158,4403,-9128,4384,-9195,4350,-9275,4350,-9317,4350,-9397,4350,-9462,4350,-9574,4350,-9645,4350,-9645,4454,-9645,4530,-9677,4552,-9658,4583,-9660,4622,-9675,4658,-9676,4693,-9684,4729,-9690,4769,-9707,4805,-9714,4840,-9715,4875,-9723,4900],[-7551,3969,-7513,3990,-7482,4013,-7506,4042,-7517,4078,-7497,4109,-7470,4136,-7391,4100,-7405,4069],[-8432,3499,-8402,3530,-8377,3556,-8337,3564,-8299,3577,-8263,3607,-8225,3613,-8191,3630,-8168,3659,-8118,3657,-8070,3656,-8029,3654,-7951,3654,-7851,3654,-7730,3654,-7692,3654,-7638,3655,-7587,3655,-7587,3655],[-7854,3385,-7887,3413,-7925,3445,-7967,3480,-8016,3481,-8080,3482,-8106,3506,-8162,3517,-8229,3520,-8266,3512,-8311,3500,-8311,3500],[-9656,4594,-9732,4593,-9799,4594,-9841,4594,-9932,4594,-10001,4594,-10065,4594,-10156,4594,-10200,4594,-10305,4595,-10367,4595,-10404,4595,-10404,4837,-10405,4900,-10405,4900],[-9462,3700,-9462,3650,-9455,3610,-9449,3573,-9444,3512,-9445,3469,-9447,3419,-9449,3364,-9483,3374,-9513,3394,-9554,3388,-9594,3389,-9630,3376,-9668,3391,-9704,3384,-9744,3382,-9784,3386,-9812,3408,-9849,3406,-9886,3416,-9921,3434,-9958,3442,-9993,3458,-1e4,3650,-10044,3650,-10108,3650,-10162,3650,-10225,3650,-10300,3650,-10300,3700,-10300,3700],[-7976,4227,-7887,4200,-7800,4200,-7713,4200,-7675,4200,-7635,4200,-7574,4200,-7536,4200,-7505,4175,-7490,4144,-7470,4136],[-7542,3980,-7579,3972,-7657,3972,-7699,3972,-7753,3972,-7838,3972,-7948,3972,-8008,3972,-8052,3972,-8052,4064,-8052,4198,-8052,4198],[-9645,4350,-9644,4312,-9659,4279,-9695,4272,-9731,4287,-9768,4284,-9813,4282,-9847,4295,-9890,4300,-9957,4300,-10012,4300,-10089,4300,-10163,4300,-10249,4300,-10300,4300,-10405,4300,-10406,4487,-10404,4575,-10404,4595],[-9449,3364,-9412,3355,-9404,3302,-9404,3199,-9380,3170,-9366,3136,-9352,3102,-9363,3068,-9377,3033,-9382,2992,-9384,2969],[-10653,3178,-10543,3200,-10453,3200,-10372,3200,-10307,3200,-10307,3304,-10305,3375,-10304,3525,-10304,3562,-10304,3632,-10300,3650],[-10405,4300,-10405,4100,-10405,4100],[-10905,4100,-10818,4100,-10763,4100,-10645,4100,-10572,4100,-10486,4100,-10405,4100,-10304,4100,-10256,4100,-10205,4100,-10205,4e3,-10205,3930,-10205,3805,-10204,3699,-10270,3700,-10373,3700,-10434,3699,-10500,3699,-10620,3699,-10687,3699,-10742,3700,-10825,3700,-10904,3700,-10904,3750,-10904,3816,-10906,3872,-10905,4050,-10905,4100,-10954,4100,-11005,4100,-11071,4100,-11105,4138,-11105,4200,-11105,4258,-11104,4366,-11105,4412,-11105,4462,-11105,4500,-11040,4499,-10980,4500,-10910,4501,-10827,4500,-10714,4500,-10657,4499,-10593,4499,-10537,4500,-10447,4500,-10406,4500,-10406,4500],[-7180,4201,-7179,4160,-7186,4132],[-7366,4098,-7354,4143,-7349,4205,-7349,4205],[-9531,4e3,-9556,4026,-9576,4059,-9517,4058,-9459,4057,-9403,4057,-9357,4058,-9264,4059,-9209,4060,-9173,4061,-9142,4038,-9149,4004,-9128,3967,-9101,3943,-9071,3916,-9041,3896,-9018,3864,-9037,3834,-9013,3806,-8980,3788,-8952,3764,-8952,3729,-8929,3699,-8916,3667,-8945,3646,-8960,3612,-9038,3600,-9011,3627,-9140,3650,-9256,3650,-9307,3650,-9387,3650,-9462,3650,-9462,3650],[-7948,3972,-7949,3921,-7914,3941,-7878,3962,-7842,3955,-7804,3964,-7775,3942,-7811,3931,-7846,3911,-7880,3887,-7909,3866,-7948,3846,-7981,3831,-8001,3799,-8025,3773,-8047,3742,-8086,3743,-8122,3724,-8168,3720,-8199,3745,-8229,3767,-8246,3798,-8257,3831,-8229,3858,-8214,3890,-8178,3892,-8168,3927,-8127,3939,-8094,3961,-8076,3995,-8060,4032,-8052,4064],[-9142,4038,-9112,4067,-9094,4101,-9107,4137,-9065,4147,-9034,4165,-9017,4196,-9043,4228,-8967,4251,-8879,4249,-8809,4250,-8780,4249],[-8803,3780,-8826,3746,-8842,3715,-8880,3719,-8917,3707,-8913,3698],[-8973,3600,-8996,3572,-9017,3542,-9021,3503,-9045,3474,-9066,3438,-9095,3414,-9103,3376,-9123,3344,-9112,3305,-9195,3301,-9251,3301,-9307,3302,-9404,3302,-9404,3302],[-12421,4200,-12366,4200,-12315,4201,-12263,4200,-12216,4201,-12145,4200,-12104,4199,-12033,4199,-12e3,4075,-12e3,4007,-12e3,3933,-11991,3893,-11949,3865,-11908,3836,-11850,3795,-11805,3763,-11738,3713,-11625,3628,-11541,3563,-11463,3500,-11463,3500],[-7505,3845,-7543,3845,-7579,3965,-7579,3972],[-9122,4350,-9115,4315,-9106,4274,-9071,4263,-9064,4251],[-9576,4059,-9583,4098,-9595,4134,-9612,4168,-9622,4203,-9641,4234,-9645,4249],[-8482,3911,-8444,3911,-8423,3883,-8385,3875,-8347,3868,-8305,3870,-8272,3856,-8260,3842],[-8197,3754,-8235,3727,-8272,3712,-8297,3686,-8331,3671,-8368,3660,-8427,3659,-8484,3661,-8529,3663,-8583,3662,-8633,3665,-8711,3664,-8785,3663,-8855,3650,-8900,3650,-8942,3650,-8942,3650],[-7524,3803,-7562,3799,-7567,3795],[-7712,3893,-7746,3908,-7772,3932,-7772,3932],[-8345,4173,-8436,4171,-8481,4170,-8481,4170],[-8500,3100,-8550,3100,-8589,3099,-8652,3099,-8700,3100,-8760,3100,-8740,3067,-8749,3032,-8752,3028],[-8759,4510,-8785,4534,-8781,4571,-8810,4592,-8850,4600,-8909,4614,-9012,4634,-9042,4657,-9042,4657],[-9031,3500,-8949,3499,-8893,3499,-8820,3500,-8820,3500],[-8953,3018,-8972,3049,-8977,3090,-9034,3100,-9083,3100,-9164,3100,-9155,3135,-9140,3171,-9116,3198,-9098,3230,-9103,3265,-9113,3298,-9117,3300],[-11105,4447,-11132,4472,-11170,4456,-11211,4452,-11247,4448,-11284,4442,-11313,4477,-11350,4495,-11369,4525,-11381,4560,-11420,4554,-11457,4564,-11441,4598,-11442,4639,-11464,4667,-11495,4686,-11520,4714,-11553,4730,-11573,4764,-11605,4798,-11605,4900,-11605,4900],[-7246,4273,-7243,4308,-7238,4348,-7218,4381,-7203,4413,-7180,4440,-7163,4475,-7150,4501],[-7334,4501,-7337,4466,-7331,4427,-7341,4393,-7340,4357,-7328,4290,-7326,4275],[-12355,4626,-12317,4619,-12281,4596,-12264,4561,-12227,4554,-12191,4565,-12153,4573,-12118,4561,-12069,4572,-12028,4572,-11980,4585,-11926,4594,-11840,4600,-11750,4600,-11692,4600,-11659,4578,-11668,4531,-11686,4498,-11710,4467,-11722,4429,-11693,4402,-11703,4200,-11762,4200,-11860,4199,-11921,4199,-12e3,4200,-12e3,4200],[-8368,3660,-8328,3660,-8270,3659,-8193,3659,-8168,3659],[-11405,3700,-11405,3776,-11405,3815,-11405,3868,-11405,4010,-11404,4077,-11404,4199,-11288,4200,-11219,4200,-11147,4200,-11105,4200,-11105,4200],[-11703,4900,-11703,4837,-11704,4752,-11704,4641,-11692,4600,-11692,4600],[-11404,4199,-11447,4200,-11503,4200,-11637,4200,-11703,4200,-11703,4200]],fr:[[4032,-1032,3952,-1090,3843,-1129,3783,-1127,3747,-1157,3678,-1160,3531,-1144,3456,-1152,3428,-1016,3394,-969,3276,-923,3219,-893,3156,-876,3116,-859,3074,-834,3020,-708,2962,-652,2942,-594,2952,-542,2934,-450,2975,-445,3012,-409,3050,-357,3074,-303,3047,-241,3081,-170,3042,-114,3187,-103,3390,-95,3770,-310,3777,-368,3920,-468,3920,-468],[-1702,2142,-1475,2150,-1422,2231,-1389,2369,-1250,2477,-1203,2603,-1139,2688,-1055,2699,-974,2686,-879,2712,-882,2766,-869,2588,-1197,2593,-1194,2337,-1288,2329,-1312,2277,-1293,2133,-1685,2133,-1706,2100],[-13054,5480,-12998,5528,-13001,5592,-13171,5655,-13273,5769,-13335,5841,-13427,5886,-13495,5927,-13547,5979,-13648,5946,-13745,5891,-13834,5956,-13904,6e3,-14001,6028,-14100,6031,-14099,6600,-14099,6971,-14099,6971],[-6714,4514,-6779,4570,-6779,4707,-6823,4735,-6891,4719,-6924,4745,-7e3,4669,-7030,4591,-7066,4546,-7108,4531,-7151,4501,-7335,4501,-7487,4500,-7532,4482,-7638,4410,-7682,4363,-7774,4363,-7872,4362,-7917,4347,-7892,4296,-8025,4237,-8128,4221,-8244,4167,-8303,4183,-8290,4243,-8243,4298,-8214,4357,-8234,4444,-8255,4535,-8359,4582,-8389,4612,-8414,4651,-8461,4644,-8488,4690,-8565,4722,-8646,4755,-8744,4794,-8838,4830,-8927,4802,-9083,4827,-9164,4814,-9261,4845,-9363,4861,-9433,4867,-9482,4939,-9516,4900,-9723,4900,-10065,4900,-10405,4900,-10705,4900,-11005,4900,-11300,4900,-11605,4900,-11703,4900,-12e3,4900,-12284,4900,-12284,4900],[-9714,2587,-9824,2606,-9902,2637,-9930,2684,-9952,2754,-10011,2811,-10046,2870,-10096,2938,-10166,2978,-10248,2976,-10311,2897,-10394,2927,-10446,2957,-10471,3012,-10504,3064,-10563,3108,-10614,3140,-10651,3175,-10824,3175,-10824,3134,-10904,3134,-11102,3133,-11331,3204,-11481,3252,-11599,3261,-11713,3253,-11713,3253],[4910,4640,4859,4656,4870,4708,4806,4774,4731,4772,4647,4839,4704,4915,4755,5045,4858,4988,4870,5060,5077,5169,5233,5172,5453,5103,5572,5062,5678,5104,5836,5106,5964,5055,5993,5084,6134,5080,6159,5127,5997,5196,6093,5245,6170,5298,6098,5366,6144,5401,6518,5435,6567,5460,6817,5497,6907,5538,7086,5517,7118,5413,7223,5438,7351,5404,7342,5349,7439,5355,7689,5449,7652,5418,7780,5340,8003,5087,8057,5139,8195,5081,8338,5107,8394,5089,8442,5031,8511,5012,8554,4969,8683,4983,8736,4922,8660,4855,8577,4846,8572,4745,8516,4700,8318,4733,8246,4554,8195,4532,7997,4492,8087,4318,8018,4292,8026,4235,7965,4250,7914,4286,7766,4296,7600,4299,7421,4330,7364,4309,7349,4250,7184,4285,7119,4270,7096,4227,7039,4208,6907,4138,6863,4067,6798,4114,6671,4117,6651,4199,6602,4199,6610,4300,6490,4373,6319,4365,6201,4350,6106,4441,6024,4478,5869,4550,5593,4500,5597,4131,5546,4126,5475,4204,5408,4232,5294,4212,5250,4178,5250,4178],[7096,4227,7042,4152,7116,4114,7187,4139,7305,4087,7178,4015,7101,4024,7060,4022,7067,4096,6933,4073,6901,4009,6854,3953,6770,3958,6744,3914,6818,3890,6839,3816,6783,3715,6707,3736,6652,3736,6654,3797,6522,3840,6417,3889,6352,3936,6238,4005,6188,4108,6046,4122,6008,4143,5997,4222,5863,4275,5779,4217,5693,4183,5709,4132,5597,4131,5597,4131],[14103,-912,14102,-586,14100,-260,14100,-260],[12497,-889,12509,-939,12509,-939],[10966,201,10983,134,11052,77,11116,98,11180,90,11238,141,11286,150,11381,122,11462,143,11513,282,11552,317,11587,431,11701,431,11788,414,11788,414],[-6696,-5490,-6756,-5487,-6863,-5487,-6863,-5264,-6863,-5264],[-6857,-5230,-6950,-5214,-7192,-5201,-7233,-5143,-7231,-5068,-7297,-5074,-7333,-5038,-7341,-4932,-7265,-4888,-7233,-4824,-7245,-4774,-7192,-4688,-7155,-4556,-7166,-4497,-7122,-4478,-7179,-4421,-7146,-4379,-7192,-4341,-7215,-4225,-7175,-4205,-7192,-4083,-7168,-3981,-7141,-3892,-7081,-3855,-7112,-3758,-7112,-3666,-7036,-3601,-7039,-3517,-6982,-3419,-6981,-3327,-7053,-3136,-6992,-3034,-7002,-2937,-6966,-2846,-6900,-2752,-6829,-2690,-6859,-2651,-6842,-2452,-6733,-2403,-6698,-2299,-6627,-2183,-6496,-2208,-6438,-2280,-6399,-2199,-6285,-2203,-6085,-2388,-6003,-2403,-5881,-2477,-5778,-2516,-5763,-2560,-5862,-2712,-5761,-2740,-5649,-2755,-5569,-2739,-5479,-2662,-5463,-2574,-5413,-2555,-5363,-2612,-5365,-2692,-5449,-2747,-5516,-2788,-5629,-2885,-5762,-3022,-5788,-3102,-5814,-3204,-5813,-3304,-5843,-3391,-5843,-3391],[-7037,-1835,-6986,-1809,-6959,-1758,-6910,-1826,-6897,-1898,-6844,-1940,-6876,-2037,-6822,-2149,-6783,-2287,-6711,-2274,-6711,-2274],[3074,-834,3035,-824,2900,-841,2845,-916,2867,-961,2850,-1079,2837,-1179,2934,-1236,2970,-1326,2894,-1325,2852,-1270,2815,-1227,2739,-1213,2716,-1161,2655,-1193,2575,-1178,2542,-1133,2478,-1124,2431,-1126,2391,-1093,2346,-1087,2284,-1102,2240,-1099,2221,-989,2188,-952,2180,-891,2195,-831,2175,-792,2173,-729,2051,-730,2009,-694,1942,-716,1917,-774,1846,-785,1747,-807,1709,-754,1657,-662,1633,-588,1338,-586,1274,-597,1232,-610,1232,-610],[1218,-579,1247,-525,1299,-478,1360,-450,1415,-451,1458,-497,1517,-434,1575,-386,1601,-354,1597,-271,1641,-174,1686,-123,1752,-74,1766,-6,1778,86,1790,174,1810,237,1839,290,1845,350,1854,420,1893,471,1947,503,2029,469,2093,432,2166,422,2240,403,2270,463,2330,461,2441,511,2481,490,2528,517,2640,515,2705,513,2798,441,2843,429,2916,439,2972,460,2995,417,3083,351,3077,234,3117,220,3085,185,3047,158,3009,106,2987,60,2982,-21,2959,-59,2958,-134,2929,-162,2926,-221,2903,-284,2928,-329,2934,-450,2934,-450],[4159,-168,4099,-86,4098,278,4186,392,4213,423,4277,425,4366,496,4496,500,4779,800,4849,884,4894,945,4894,997,4894,1098,4894,1139,4895,1141],[3390,-95,3389,11,3418,52,3467,118,3504,191,3459,305,3448,355,3400,425,3462,485,3530,551,3582,534,3582,478,3616,445,3686,445,3812,360,3867,362,3956,342,3985,384,4077,426,4117,392,4186,392,4186,392],[3841,1800,3790,1743,3717,1726,3685,1696,3675,1629,3632,1482,3643,1442,3627,1356,3587,1258,3526,1208,3483,1132,3473,1091,3426,1063,3396,958,3398,869,3396,946,3384,998,3321,1072,3309,1144,3321,1218,3274,1225,3207,1197,3240,1108,3185,1053,3135,981,3084,971,3e3,1029,2962,1008,2900,960,2797,940,2711,964,2648,955,2596,1014,2507,1027,2480,981,2454,892,2389,862,2457,823,2381,867,2346,895,2356,968,2355,1009,2298,1071,2287,1114,2251,1168,2250,1226,2229,1265,2230,1337,2218,1379,2251,1409,2257,1494,2302,1568,2389,1561,2384,1958,2385,2e3,2500,2e3,2500,2200,2902,2200,3290,2200,3687,2200,3687,2200],[2287,1114,2223,1097,2172,1057,2100,948,2006,901,1909,907,1891,863,1839,828,1797,789,1671,751,1629,775,1528,742,1512,838,1498,880,1455,897,1396,955,1417,1002,1463,992,1547,998,1492,1089,1496,1156,1490,1222,1450,1286,1460,1333,1396,1335,1396,1400,1354,1437,1397,1568,1525,1663,1530,1793,1569,1996,1590,2039,1549,2073,1510,2131,1485,2286,1586,2341,1985,2149,2384,1958,2384,1958],[-7171,1971,-7162,1917,-7194,1862,-7171,1804,-7171,1804],[2127,5519,2231,5502,2276,5486,2273,5433,2089,5431,1966,5443,1966,5443],[13078,4222,13063,4290,13114,4293,13129,4411,13103,4497,13188,4532,13310,4514,13377,4612,13411,4721,13450,4758,13502,4848,13337,4818,13251,4779,13099,4779,13058,4873,12940,4944,12766,4976,12729,5074,12694,5135,12656,5178,12595,5279,12507,5316,12357,5346,12224,5343,12100,5325,12018,5275,12073,5252,12074,5196,12018,5164,11928,5058,11929,5014,11788,4951,11668,4989,11549,4981,11496,5014,11436,5025,11290,4954,11158,4938,11066,4913,10940,4929,10847,4928,10787,4979,10689,5027,10589,5041,10462,5027,10368,5009,10226,5051,10207,5126,10089,5152,9998,5163,9886,5205,9783,5101,9823,5042,9726,4973,9581,4998,9482,5001,9415,5048,9311,5049,9223,5080,9071,5033,8880,4947,8775,4930,8736,4922,8736,4922],[4858,4181,4799,4141,4737,4122,4669,4183,4578,4209,4547,4250,4454,4271,4393,4255,4240,4322,4092,4338,4008,4355,3995,4344],[3822,4710,3826,4755,3877,4783,3974,4790,3967,4878,4008,4931,3859,4993,3801,4992,3739,5038,3662,5023,3536,5058,3502,5121,3422,5126,3439,5177,3375,5233,3272,5224,3216,5206,3154,5274,3130,5307,3230,5313,3269,5335,3173,5379,3138,5416,3076,5481,3088,5555,2990,5579,2937,5567,2818,5617,2786,5676,2777,5724,2729,5747,2772,5779,2742,5872,2813,5930,2798,5948],[2807,6050,3021,6178,3114,6236,3152,6287,3004,6355,3044,6420,2954,6495,3022,6581,2905,6694,2998,6770,2845,6836,2859,6907,2940,6916,3110,6956,3110,6956],[3344,4597,3441,4600,3486,4577,3501,4574],[2859,6907,2901,6977,2773,7016,2618,6983,2569,6909,2473,6865,2366,6889,2236,6884,2125,6937,2064,6911,2003,6907,1988,6841,1799,6857,1773,6801,1677,6801,1611,6730,1511,6619,1356,6479,1392,6444,1357,6405,1258,6407,1193,6313,1199,6180,1263,6129,1230,6012,1147,5943,1103,5886,1103,5886],[1635,-2858,1682,-2808,1722,-2836,1739,-2878,1784,-2886,1847,-2905,1900,-2897,1990,-2846,1990,-2477,2076,-2587,2067,-2648,2089,-2683,2161,-2673,2211,-2628,2258,-2598,2283,-2550,2331,-2527,2373,-2539,2421,-2567,2503,-2572,2567,-2549,2594,-2470,2649,-2462,2679,-2424,2712,-2358,2802,-2283,2943,-2209,2984,-2210,3032,-2227,3119,-2225,3167,-2366,3193,-2437,3175,-2548,3133,-2566,3095,-2602,3068,-2640,3128,-2729,3187,-2718,3207,-2673,3283,-2674,3283,-2674],[2898,-2896,2854,-2865,2807,-2885,2753,-2924,2700,-2988,2775,-3064,2829,-3023,2885,-3007,2932,-2926,2898,-2896,2898,-2896],[-8830,1850,-8885,1788,-9007,1782,-9100,1782,-9100,1725,-9145,1725,-9108,1692,-9071,1669,-9046,1607,-9175,1607,-9223,1525,-9220,1483,-9223,1454],[-5762,-3022,-5698,-3011,-5597,-3088,-5457,-3149,-5379,-3205,-5321,-3273,-5365,-3320,-5337,-3377,-5337,-3377],[-5463,-2574,-5443,-2516,-5429,-2457,-5429,-2402,-5465,-2384,-5503,-2400,-5552,-2357,-5561,-2266,-5647,-2209,-5688,-2228,-5794,-2209,-5787,-2073,-5817,-2018,-5795,-1940,-5767,-1896,-5750,-1817,-5774,-1755,-5828,-1727,-5839,-1688,-5824,-1630,-6016,-1626,-6054,-1509,-6026,-1465,-6050,-1378,-6108,-1348,-6171,-1349,-6213,-1320,-6280,-1300,-6320,-1263,-6432,-1246,-6540,-1157,-6532,-1090,-6544,-1051,-6534,-976,-6665,-993,-6717,-1031,-6805,-1071,-6879,-1104,-6953,-1095,-7009,-1112,-7055,-1101,-7048,-949,-7130,-1008,-7219,-1005,-7256,-952,-7323,-946,-7301,-903,-7357,-842,-7399,-752,-7372,-692,-7312,-663,-7322,-609,-7296,-574,-7289,-528,-7175,-459,-7093,-440,-6989,-430,-6944,-156,-6942,-112,-6958,-55,-7002,-19,-7002,54,-6945,71,-6980,109,-6982,172,-6787,169,-6754,204,-6726,172,-6706,113,-6633,72,-6555,79,-6461,133,-6420,149,-6408,192,-6337,220,-6427,250,-6441,313,-6437,380,-6482,406,-6389,402,-6309,377,-6208,416,-6097,454,-6060,492,-6021,524,-6011,458,-5954,396,-5982,361,-5997,276,-5972,225,-5965,179,-5903,132,-5854,127,-5811,151,-5766,168,-5734,195,-5678,186,-5600,182,-5607,222,-5557,242,-5510,252,-5452,231,-5409,211,-5378,238,-5342,205,-5294,212,-5256,250,-5225,324,-5166,416,-5166,416],[-5817,-2018,-5911,-1936,-6004,-1934,-6179,-1963,-6226,-2051,-6229,-2105,-6269,-2225,-6269,-2225],[-6959,-1758,-6896,-1650,-6939,-1566,-6916,-1532,-6934,-1495,-6895,-1445,-6893,-1360,-6888,-1290,-6867,-1256,-6953,-1095,-6953,-1095],[-8030,-340,-8019,-382,-8044,-443,-8003,-435,-7962,-445,-7921,-496,-7864,-455,-7845,-387,-7784,-300,-7664,-261,-7554,-156,-7524,-91,-7537,-15,-7444,-53,-7412,-100,-7366,-126,-7307,-231,-7233,-244,-7178,-217,-7141,-234,-7081,-226,-7005,-272,-7069,-374,-6989,-430,-6989,-430],[-7537,-15,-7580,9,-7629,42,-7742,39,-7767,83,-7886,138,-7886,138],[-7788,722,-7775,771,-7724,794,-7747,852,-7735,867],[-7133,1178,-7197,1161,-7223,1111,-7261,1082,-7291,1045,-7303,974,-7331,915,-7279,908,-7266,863,-7236,800,-7245,742,-7196,699,-7067,709,-7009,696,-6939,610,-6899,621,-6827,615,-6770,627,-6752,556,-6774,522,-6782,450,-6762,384,-6734,354,-6781,282,-6745,260,-6718,225,-6688,125,-6688,125],[-8296,822,-8283,863,-8293,907,-8293,948,-8255,957],[-8571,1109,-8490,1095,-8435,1100,-8389,1073,-8366,1094],[-8732,1298,-8688,1326,-8676,1375,-8631,1377,-8580,1384,-8516,1436,-8492,1479,-8445,1462,-8398,1475,-8349,1502,-8315,1500],[-8779,1338,-8772,1378,-8851,1385,-8884,1414,-8935,1442,-8923,1487,-8868,1535,-8822,1573,-8822,1573],[-9010,1374,-8972,1413,-8935,1442,-8935,1442],[-8914,1781,-8915,1702,-8923,1589,-8893,1589],[-5976,837,-6055,778,-6030,704,-6116,670,-6114,623,-6073,520,-6073,520],[-5715,597,-5731,507,-5792,481,-5805,406,-5760,333,-5715,277,-5654,190,-5654,190],[-5396,576,-5448,490,-5440,421,-5401,362,-5418,319,-5427,273,-5452,231,-5452,231],[251,5115,312,5078,359,5038,429,4991,480,4999,568,4953,619,4946,666,4920,810,4902,759,4833,747,4762,674,4754,604,4673,602,4627,650,4643,684,4599,710,4533,675,4503,701,4425,755,4413,744,4369,744,4369],[299,4247,183,4234,70,4280,34,4258,-150,4303,-190,4342,-190,4342],[2943,-2209,2879,-2164,2802,-2149,2773,-2085,2730,-2039,2616,-1929,2585,-1871,2526,-1774,2638,-1785,2705,-1794,2760,-1729,2847,-1647,2895,-1604,2952,-1565,3027,-1551,3117,-1586,3164,-1607,3233,-1639,3285,-1671,3285,-1798,3265,-1867,3261,-1942,3266,-2031,3224,-2112,3119,-2225,3119,-2225],[1990,-2477,1990,-2185,2088,-2181,2091,-1825,2166,-1822,2320,-1787,2358,-1828,2422,-1789,2508,-1766,2526,-1774],[1173,-1730,1222,-1711,1281,-1694,1346,-1697,1406,-1742,1826,-1731,1896,-1779,2138,-1793,2321,-1752,2404,-1730,2468,-1735,2508,-1758,2508,-1766],[-1646,1614,-1612,1646,-1562,1637,-1514,1659,-1458,1660,-1410,1630,-1344,1604,-1283,1530,-1217,1462,-1212,1399,-1193,1342,-1155,1314,-1151,1244,-1220,1247,-1322,1258,-1370,1259,-1555,1263,-1615,1255,-1668,1239,-1668,1239],[-1684,1315,-1593,1313,-1551,1328,-1514,1351,-1471,1330,-1428,1328,-1384,1351,-1438,1363,-1508,1388,-1563,1362,-1671,1360,-1671,1360],[-1217,1462,-1167,1539,-1065,1513,-1009,1533,-955,1549,-554,1550,-532,1620,-597,2064,-645,2496,-492,2497,-155,2279,182,2061,206,2014,268,1986,315,1969,316,1906,427,1916,427,1685,372,1618,364,1557,275,1541,138,1532,102,1497,38,1493,-26,1492,-107,1497,-200,1456,-297,1380,-352,1334,-401,1347,-443,1254,-522,1171,-547,1095,-541,1037,-582,1022,-620,1052,-667,1043,-762,1015,-803,1021,-834,1049,-841,1091,-838,1139,-879,1181,-913,1231,-957,1219,-1016,1184,-1059,1192,-1104,1221,-1146,1208,-1151,1244],[-869,2740,-492,2497,-492,2497],[187,614,162,683,167,913,142,983,108,1018,77,1047,90,1100,145,1155,194,1164,249,1223,361,1166,380,1073,360,1033,322,944,291,914,272,851,275,787,269,626,269,626],[1450,1286,1418,1248,1332,1356,1230,1304,1153,1333,1099,1339,1011,1328,952,1285,902,1283,780,1334,733,1310,682,1311,645,1349,544,1387,437,1375,397,1296,368,1255,361,1166,361,1166],[215,1194,218,1263,102,1285,99,1334,43,1399,30,1444,38,1493,38,1493],[427,1916,568,1960,857,2157,1200,2347,1358,2304,1414,2249,1485,2286,1485,2286],[1418,1248,1458,1209,1442,1157,1357,1080,1331,1016,1317,964,1275,872,1222,831,1207,780,1184,740,1175,698,1106,664,1050,706,952,645,876,548,850,477,850,477],[1528,742,1478,641,1446,545,1456,503,1495,421,1541,333,1586,301,1591,256,1594,173,1515,196,1434,223,1308,227,1236,219,1175,233,1128,226,965,228,965,228],[106,593,84,628,57,691,49,741,71,831,46,868,37,947,37,1019,-5,1071,90,1100,90,1100],[-286,500,-325,625,-298,738,-256,822,-283,964,-296,1039,-294,1096,-120,1101,-76,1094,2,1102,2,1102],[-541,1037,-496,1015,-433,961,-398,986,-351,990,-283,964,-283,964],[-771,436,-763,519,-757,571,-799,613,-860,647,-839,691,-849,740,-822,812,-783,858,-808,938,-831,979,-803,1021,-803,1021],[-844,769,-893,731,-941,753,-934,793,-975,854,-1023,841,-1050,872,-1062,927,-1084,969,-1112,1005,-1192,1005,-1243,984,-1271,934,-1325,890,-1325,890],[-1513,1104,-1469,1153,-1412,1168,-1374,1181,-1372,1225,-1370,1259],[-1144,679,-1115,740,-1069,794,-1023,841,-1023,841],[1845,350,1781,356,1713,373,1654,320,1601,227,1601,227],[2457,823,2512,783,2580,698,2621,655,2647,595,2721,555,2737,523],[1299,-478,1262,-444,1191,-504,1191,-504],[1109,-398,1186,-343,1148,-277,1182,-251,1249,-239,1258,-195,1311,-243,1399,-247,1430,-200,1443,-133,1432,-55,1384,4,1428,120,1328,131,1300,183,1308,227,1308,227],[949,101,1128,106,1128,226,1128,226],[3276,-923,3323,-968,3349,-1053,3311,-1161,3331,-1244,3299,-1278,3269,-1371,3322,-1397,3018,-1480,3027,-1551,3027,-1551],[2321,-1752,2256,-1690,2189,-1608,2193,-1290,2402,-1291,2408,-1219,2390,-1172,2402,-1124,2391,-1093],[3456,-1152,3428,-1228,3456,-1358,3527,-1389,3569,-1461,3577,-1590,3534,-1611,3503,-1680,3438,-1618,3431,-1548,3452,-1501,3446,-1461,3407,-1436,3322,-1397,3322,-1397],[3207,-2673,3198,-2629,3184,-2584,3184,-2584],[2903,-284,2963,-292,2994,-235,3047,-241,3047,-241],[3513,3309,3555,3326,3584,3287,3554,3239,3498,3187,3493,3135,3540,3149,3492,2950,3427,3122,3427,3122],[3600,3465,3645,3459,3661,3420,3607,3382,3582,3328,3582,3328],[3554,3239,3554,3178,3540,3149],[1149,3314,1143,3237,1095,3208,1064,3176,995,3138,1006,3096,997,3054,948,3031,906,3210,844,3251,761,3334,753,3410,814,3466,838,3548,822,3643,842,3695,842,3695],[-867,2766,-867,2884,-706,2958,-606,2973,-524,3e3,-486,3050,-369,3090,-365,3164,-307,3172,-262,3209,-131,3226,-113,3265,-173,3392,-179,3453,-217,3517,-217,3517],[948,3031,980,2942,986,2896,968,2814,976,2769,963,2714,971,2651,932,2609,991,2537,995,2494,1031,2438,1077,2456,1156,2410,1200,2347,1200,2347],[3572,3271,3683,3231,3879,3338,3920,3216,3700,3151,3800,3051,3750,3e3,3674,2987,3650,2951,3607,2920,3495,2936,3495,2936],[5607,2606,5626,2571],[5640,2493,5589,2492,5580,2427,5553,2393,5553,2353,5523,2311,5521,2271,5200,2300,5162,2401,5158,2424],[5139,2463,5081,2475,5081,2475],[4842,2855,4771,2853,4746,2900,4657,2910,4730,3006,4798,2998,4798,2998],[3879,3338,4101,3442,4138,3563,4129,3636,4184,3661,4235,3723,4278,3739,4394,3726,4429,3700,4477,3717,4542,3598,4608,3568,4615,3509,4565,3475,4542,3397,4611,3302,4734,3247,4785,3171,4768,3098,4802,3045,4857,2993,4857,2993],[4657,2910,4471,2918,4189,3119,4040,3189,3920,3216,3920,3216],[5311,1665,5278,1735,5200,1900,5500,2e3,5567,2200,5521,2271,5521,2271],[10258,1219,10235,1339,10299,1423,10428,1442,10522,1427,10604,1388,10650,1457,10738,1420,10761,1354,10749,1234,10581,1157,10625,1096,10520,1089,10433,1049,10433,1049],[10214,622,10181,581,10116,569,10108,621,10026,664,10009,646],[9855,993,9904,1096,9959,1189,9920,1280,9921,1327,9910,1383,9843,1462,9819,1512,9890,1618,9850,1684,9786,1757,9738,1845,9780,1863,9825,1971,9896,1975,9954,2019,10012,2042,10055,2011,10060,1951,10128,1946,10104,1841,10106,1751,10211,1811,10300,1796,10320,1831,10396,1824,10472,1743,10478,1644,10559,1557,10554,1472,10522,1427,10522,1427],[10012,2042,10033,2079,10118,2144,10180,2117,10165,2232,10217,2246,10275,2168,10320,2077,10444,2076,10482,1989,10418,1962,10390,1927,10509,1867,10593,1748,10656,1660,10731,1591,10756,1520,10738,1420,10738,1420],[9237,2067,9230,2148,9267,2204,9317,2228,9306,2270,9329,2304,9333,2408,9411,2385,9455,2467,9460,2516,9515,2600,9513,2657,9642,2726,9713,2708,9705,2770,9733,2826,9791,2834,9825,2775,9868,2751,9871,2674,9867,2592,9772,2508,9761,2390,9866,2406,9890,2314,9953,2295,9924,2212,9998,2174,10042,2156,10115,2185,10118,2144,10118,2144],[10217,2246,10271,2271,10350,2270,10448,2282,10533,2335,10581,2298,10672,2279,10657,2222,10704,2181,10805,2155,10805,2155],[12835,3861,12778,3830,12707,3826,12668,3781,12624,3784,12618,3775],[12426,3993,12508,4057,12618,4111,12687,4182,12734,4150,12821,4147,12805,4199,12960,4242,13e3,4298,13064,4240,13064,4240],[11668,4989,11619,4913,11548,4814,11574,4773,11631,4785,11729,4770,11806,4807,11887,4775,11977,4705,11887,4680,11742,4667,11672,4639,11598,4573,11446,4534,11346,4481,11243,4501,11187,4510,11135,4446,11167,4407,11113,4341,11041,4287,10924,4252,10774,4248,10613,4214,10496,4160,10452,4191,10331,4191,10183,4251,10085,4266,9952,4252,9745,4275,9635,4273,9576,4332,9531,4424,9469,4435,9348,4498,9213,4512,9095,4529,9059,4572,9097,4689,9028,4769,8885,4807,8802,4860,8775,4930,8775,4930],[9267,2204,9214,2363,9171,2299,9116,2350,9147,2407,9191,2413,9238,2498,9180,2515,9087,2513,8992,2527,8983,2596,8935,2602,8856,2645,8821,2577,8893,2524,8831,2487,8808,2450,8870,2423,8853,2363,8888,2288,8903,2206,8903,2206],[6818,2369,6884,2436,7104,2436,7084,2521,7028,2572,7017,2649,6951,2694,7062,2799,7178,2791,7282,2896,7345,2998,7442,3098,7441,3169,7526,3227,7445,3277,7410,3344,7375,3432,7424,3475,7576,3451,7687,3465,7784,3549,7891,3432,7881,3351,7921,3299,7918,3248,7846,3262,7874,3152,7972,3088,8111,3018,8048,2973,8009,2879,8106,2842,8200,2793,8330,2736,8467,2724,8525,2673,8602,2663,8723,2640,8806,2641,8817,2681,8804,2745,8812,2788,8873,2809,8881,2730,8974,2672,9037,2688,9122,2681,9203,2684,9211,2745,9170,2777,9250,2790,9341,2864,9457,2928,9541,2903,9612,2945,9659,2883,9625,2841,9733,2826,9733,2826],[8881,2730,8948,2804,9002,2830,9073,2806,9126,2804,9170,2777,9170,2777],[8111,3018,8152,3042,8233,3011,8334,2946,8390,2932,8424,2884,8501,2864,8582,2820,8695,2797,8812,2788,8812,2788],[6150,2508,6188,2624,6332,2676,6323,2722,6275,2738,6273,2826,6177,2870,6137,2930,6087,2983,6255,2932,6355,2947,6415,2934,6505,2947,6635,2989,6638,3074,6694,3130,6768,3130,6856,3171,6932,3190,6926,3250,6969,3311,7032,3336,6993,3402,7088,3399,7116,3435,7161,3515,7150,3565,7126,3607,7185,3651,7292,3672,7407,3684,7458,3702,7516,3713,7590,3667,7619,3590,7784,3549,7784,3549],[6783,3715,6886,3734,6952,3761,7012,3759,7038,3814,7081,3849,7135,3826,7154,3791,7145,3707,7184,3674,7219,3695,7264,3705,7326,3750,7395,3742,7498,3742,7516,3713],[6087,2983,6178,3074,6170,3138,6094,3155,6086,3218,6054,3298,6096,3353,6053,3368,6080,3440,6121,3565,6223,3527,6298,3540,6319,3586,6398,3601,6455,3631,6474,3711,6559,3730,6622,3739,6652,3736],[7101,4024,7065,3994,6956,4010,6946,3953,7055,3960,7178,3928,7368,3943,7393,3851,7486,3838,7498,3742,7498,3742],[8026,4235,7854,4158,7819,4119,7691,4107,7653,4043,7547,4056,7478,4037,7382,3989,7368,3943,7368,3943],[6121,3565,6112,3649,6038,3653,5923,3741,5844,3752,5733,3803,5662,3812,5618,3794,5551,3796,5480,3739,5392,3720,5392,3720],[4477,3717,4422,3797,4411,3943,4479,3971,4495,3934,4546,3887,4614,3874,4768,3951,4835,3929,4801,3879,4863,3827,4888,3832],[3615,3582,3669,3626,3674,3682,3817,3690,3870,3671,3952,3672,4068,3709,4121,3707,4235,3723,4235,3723],[4614,3874,4574,3932,4530,3947,4479,3971,4440,4e3,4366,4025,4375,4074,4497,4125,4556,4081,4589,4022,4561,3990,4604,3963,4648,3946,4651,3877,4651,3877],[2064,6911,2198,6862,2354,6794,2357,6640,2390,6601,2390,6601],[3179,5210,3093,5204,3056,5132,3016,5142,2926,5137,2862,5143,2824,5157,2746,5159,2634,5183,2533,5191,2455,5189,2401,5162,2353,5158,2351,5202,2320,5249,2380,5269,2353,5347,2348,5391,2445,5391,2554,5428,2577,5485,2659,5517,2649,5561,2710,5578,2818,5617,2818,5617],[2960,4529,2915,4546,2868,4530,2823,4549,2866,4594,2894,4626,2976,4635,2956,4693,2941,4735,2912,4785,2867,4812,2826,4816,2752,4847,2686,4837,2620,4822,2521,4789,2440,4798,2376,4799,2314,4810,2271,4788,2208,4842,2228,4883,2278,4903,2252,4948,2343,5031,2392,5043,2353,5158,2353,5158],[2256,4909,2161,4947,2089,4933,2042,4943,1982,4922,1932,4957,1891,4944,1839,4999,1765,5005,1687,5047,1618,5042,1549,5078,1502,5111,1461,5175,1444,5263,1407,5298,1412,5376,1412,5376],[2273,5433,2324,5422,2348,5391],[2271,4788,2210,4767,2163,4699,2102,4632,2022,4613,1960,4617,1883,4591,1846,4576,1763,4595,1688,4638,1637,4684,1620,4685],[1698,4812,1690,4772,1634,4771,1620,4685,1514,4666,1463,4643,1381,4651,1238,4677,1215,4711,1117,4694,1044,4689,993,4692,948,4710,960,4752,1040,4730,1142,4752,1214,4770,1262,4767,1303,4764,1288,4829,1360,4888,1434,4856,1490,4896,1603,4873,1650,4879,1696,4860,1698,4812,1749,4787,1870,4788,1918,4811,1966,4827,2024,4833,2080,4862,2187,4832,2208,4842],[2823,4549,2805,4595,2816,4637,2813,4681,2755,4741,2723,4783,2692,4812,2662,4822],[2856,4371,2797,4381,2724,4418,2607,4394,2557,4369,2410,4374,2333,4390,2266,4424,2246,4470,2156,4477,2148,4518,2087,4542,2022,4613,2022,4613],[2105,5603,2220,5634,2388,5627,2486,5637,2553,5610,2649,5561,2649,5561],[2431,5779,2517,5797,2560,5785,2646,5748,2729,5747,2729,5747],[1502,5111,1457,5100,1406,5093,1334,5073,1297,5048,1224,5027,1252,4955,1303,4931,1360,4888,1360,4888],[960,4752,852,4783,747,4762,747,4762],[619,4946,624,4990,616,5080,599,5185,659,5185,684,5223,709,5314,691,5348],[853,5496,928,5483,992,5498,992,5498],[2800,4201,2714,4214,2612,4183,2611,4133,2520,4123,2449,4158,2369,4131,2295,4134,2288,4200,2238,4232,2261,4290,2298,4321,2250,4364,2266,4424,2266,4424],[2612,4183,2660,4156,2629,4094,2606,4082],[2015,3963,2062,4011,2100,4058,2167,4093,2206,4115,2260,4113,2295,4134,2295,4134],[4155,4154,4262,4158,4358,4109,4358,4109],[1937,4188,1974,4269,2028,4232,2059,4186,2060,4109,2102,4084,2102,4084],[1883,4591,1907,4552,1939,4524,1901,4486,1855,4508,1786,4507,1700,4523,1653,4521,1596,4523,1575,4482,1624,4435,1691,4367,1730,4345,1767,4303,1856,4265,1845,4248],[1371,4550,1441,4547,1493,4547,1532,4573,1577,4624,1657,4650,1657,4650],[1044,4689,1036,4648,992,4631,918,4644,897,4604,849,4600,776,4582,727,4578,684,4599,684,4599],[568,4953,578,5009,604,5013],[331,5135,405,5127,497,5147,561,5104,616,5080,616,5080],[-903,4188,-867,4214,-826,4228,-801,4179,-742,4179,-667,4188,-639,4138,-685,4111,-686,4033,-707,3971,-750,3963,-710,3903,-737,3837,-703,3808,-754,3743,-745,3710],[-757,5513,-737,5460,-757,5406,-695,5407,-620,5387,-620,5387],[1381,4651,1370,4602,1394,4559,1394,4559],[4497,4125,4596,4112,4650,4106,4615,4172,4641,4186],[11421,453,11466,401,11487,435,11535,432,11540,495,11545,545,11545,545],[1696,4860,1754,4880,1791,4900,1840,4931,1885,4950,1885,4950],[4308,1270,4235,1254,4201,1287,4160,1345,4115,1377,4090,1412,4003,1452,3934,1453,3851,1451,3791,1496,3759,1421,3643,1442,3643,1442],[4278,1635,4322,1667,4312,1709,4338,1758,4379,1732,4522,1743,4637,1723,4700,1695,4747,1712,4818,1817,4912,1862,5200,1900,5200,1900],[3398,3506,3353,3504,3292,3509,3273,3514],[2500,2200,2500,2568,2500,2924,2470,3004,2496,3066,2480,3109,2517,3157,2517,3157],[3530,551,3471,659,3425,683,3408,723,3357,771,3295,778,3329,836,3382,838,3398,869],[4235,1254,4200,1210,4166,1163,4176,1105,4231,1103,4278,1093,4256,1057,4293,1002,4330,954,4368,918,4695,800,4779,800,4779,800],[4314,1146,4278,1093,4278,1093],[3042,-114,2982,-144,2958,-134],[3083,351,3125,378,3188,356,3269,379,3339,379,3400,425,3400,425],[1901,4486,1912,4442,1960,4404,1945,4357,1903,4343,1856,4265,1856,4265],[2059,4186,2135,4221,2192,4230,2238,4232,2238,4232],[2158,4225,2177,4268,2127,4291,2081,4327,2050,4288,1996,4311,1949,4335,1922,4352],[2026,4281,2007,4259]]};var{V:cr,sm:Lt,mix:eo,clamp:Tu,mat:Su}=Nt,Bn=(s,t,n=1)=>{let i=s*Math.PI/180,r=t*Math.PI/180;return cr(Math.cos(i)*Math.sin(r),Math.sin(i),Math.cos(i)*Math.cos(r)).multiplyScalar(n)},Bl=(s,t,n)=>{let i=s.angleTo(t);return i<1e-4?s.clone():s.clone().multiplyScalar(Math.sin((1-n)*i)/Math.sin(i)).addScaledVector(t,Math.sin(n*i)/Math.sin(i))},Qd=(s,t,n)=>{class i extends Tn{getPoint(o){return o=Tu(o),Bl(s,t,o).multiplyScalar(1.012+n*Math.pow(Math.sin(Math.PI*o),1.2))}}return new i};function bu(s,t,n,i){let r=_t(512,320,a=>{a.fillStyle=i,a.beginPath(),a.roundRect(12,12,488,232,70),a.fill(),a.beginPath(),a.moveTo(120,230),a.lineTo(96,308),a.lineTo(214,236),a.fill(),a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.font='700 124px "Exo 2","Trebuchet MS",sans-serif',a.fillText(s,256,112),a.font="500 40px Poppins,sans-serif",a.fillText(t,256,198)}),o=new Zt(new Jt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.userData.k=[.24,.15],o}function wu(s){let t=new at,n=_t(640,140,o=>{o.font='600 62px "Exo 2",sans-serif';let a=o.measureText(s).width+80;o.fillStyle="#133838e8",o.beginPath(),o.roundRect(320-a/2,16,a,100,50),o.fill(),o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle",o.fillText(s,320,68)}),i=new Zt(new Jt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1})),r=new Zt(En("#ffc45c").material);return t.add(r,i),t.userData={s:i,p:r},t}var Mg=()=>{let s="#1b4d4d",t="#E2AE53",{pinta:n,mt:i}=Nt;return qt([n(new Ne(.42,.36,.32,24),s,i(0,-.2)),n(new Ee(1.15,.07,1.15),s,i(0,0,0,0,.785)),n(new Ne(.015,.015,.5,6),t,i(.62,-.25)),n(new Xt(.07,.2,10),t,i(.62,-.55)),n(new tt(.05,10,8),t,i(0,.05)),n(new Ee(.62,.015,.02),t,i(.31,.045))])},Sg=()=>{let s=[],{pinta:t,mt:n}=Nt;for(let i of[1,-1]){let r=(o,a,c=0)=>n(0,0,0,0,0,.22*i).multiply(n(o*i,a,c));s.push(t(new Ee(.62,.05,.85),"#E2AE53",r(.3,-.05)),t(new Ee(.56,.09,.77),"#fbfaf5",r(.29,.01)));for(let o=0;o<5;o++)s.push(t(new Ee(.38,.006,.03),"#5a8f88",r(.3,.06,-.27+o*.13)))}return qt(s)},bg=()=>{let{pinta:s,mt:t}=Nt;return qt([s(new Ee(1,.62,.36),"#f3f4f2"),s(new Ee(1.01,.22,.37),"#205B5B",t(0,-.05)),s(new Ne(.23,.25,.24,28),"#1b2a2e",t(0,0,.26,1.571)),s(new Kt(.2,.035,8,28),"#E2AE53",t(0,0,.38)),s(new Ne(.15,.15,.03,24),"#4d8ea6",t(0,0,.37,1.571)),s(new Ee(.3,.14,.22),"#1b2a2e",t(0,.36))])},wg=()=>{let s=_t(360,500,r=>{r.fillStyle="#143f52",r.fillRect(0,0,360,500),r.strokeStyle=r.fillStyle="#E2AE53",r.lineWidth=7,r.beginPath(),r.arc(180,235,78,0,7),r.stroke(),r.beginPath(),r.ellipse(180,235,33,78,0,0,7),r.stroke(),r.beginPath(),r.moveTo(102,235),r.lineTo(258,235),r.stroke(),r.textAlign="center",r.font="600 42px Poppins,sans-serif",r.fillText("PASSPORT",180,415)}),t=Su("#fff",{map:s,roughness:.6}),n=Su("#143f52"),i=Su("#f3f0e6");return new Le(new Ee(.72,1,.09),[n,i,i,i,t,t])};function e0(s,[t,n,i,r],o){let c=Math.round(1400*(r-i)/(n-t)*1.18),l=m=>(m-t)/(n-t)*1400,h=m=>(r-m)/(r-i)*c,f=_t(1400,c,m=>{let M=()=>{m.beginPath();for(let S of s){for(let _=0;_<S.length;_+=2)_?m.lineTo(l(S[_]/100),h(S[_+1]/100)):m.moveTo(l(S[0]/100),h(S[1]/100));m.closePath()}};m.save(),M(),m.clip(),o(m,1400,c),m.restore(),M(),m.lineJoin="round",m.strokeStyle="#ffe2a0",m.lineWidth=7,m.stroke()}),u=44,d=30,p=[],x=[],v=[];for(let m=0;m<=d;m++)for(let M=0;M<=u;M++){let S=Bn(eo(i,r,m/d),eo(t,n,M/u),1.0035);if(p.push(S.x,S.y,S.z),x.push(M/u,m/d),M<u&&m<d){let _=m*(u+1)+M;v.push(_,_+1,_+u+1,_+1,_+u+2,_+u+1)}}let g=new ot;return g.setAttribute("position",new Ve(p,3)),g.setAttribute("uv",new Ve(x,2)),g.setIndex(v),g.computeVertexNormals(),new Le(g,new rt({map:f,transparent:!0,opacity:0,depthWrite:!1,roughness:1,emissive:"#fff",emissiveMap:f,emissiveIntensity:.32}))}var Tg=(s,t,n)=>{for(let o=0;o<13;o++)s.fillStyle=o%2?"#fff":"#B22234",s.fillRect(0,o*n/13,t,n/13+1);let i=t*.42,r=n*7/13;s.fillStyle="#2f3266",s.fillRect(0,0,i,r),s.fillStyle="#fff";for(let o=0;o<9;o++)for(let a=0;a<(o%2?5:6);a++){let c=i*(a*2+1+o%2)/12,l=r*(o+1)/10;s.beginPath();for(let h=0;h<10;h++){let f=-1.5708+h*.6283,u=h%2?6.5:16;s.lineTo(c+Math.cos(f)*u,l+Math.sin(f)*u)}s.fill()}},Eu=(s,t,n)=>{s.fillStyle="#0a9a48",s.fillRect(0,0,t,n),s.fillStyle="#ffdf22",s.beginPath(),s.moveTo(t*.5,n*.1),s.lineTo(t*.93,n*.48),s.lineTo(t*.5,n*.86),s.lineTo(t*.07,n*.48),s.fill(),s.fillStyle="#123a86",s.beginPath(),s.arc(t*.5,n*.48,n*.17,0,7),s.fill(),s.strokeStyle="#fff",s.lineWidth=n*.028,s.save(),s.clip(),s.beginPath(),s.arc(t*.42,n*.86,n*.4,-2.2,-.6),s.stroke(),s.restore()};function t0(s,t,n=!1){let i=new Wt;i.background=new Fe("#06151b"),i.add(new Wn("#e8f3f6","#23404a",1.5));let r=new Ui("#fff3dc",2.6),o=cr(-.75,.42,.55).normalize();r.position.copy(o).multiplyScalar(5),i.add(r);{let N=[],D=[],G=os(7);for(let ye=0;ye<1500;ye++){let he=cr(G()-.5,G()-.5,G()-.5).normalize().multiplyScalar(26+G()*8);N.push(he.x,he.y,he.z);let Te=.25+G()**4*.75;D.push(Te,Te,Te*1.05)}let ie=new ot;ie.setAttribute("position",new Ve(N,3)),ie.setAttribute("color",new Ve(D,3)),i.add(new Es(ie,new es({size:1.7,sizeAttenuation:!1,vertexColors:!0})))}let a=new Ui("#ffffff",1.7);i.add(a,a.target);let c=new it,l=new at;i.add(l);let h={d:{value:t.dia},w:{value:t.agua},n:{value:t.nuvens},s:{value:o},g:{value:0},pt:{value:0}},f=new Le(new tt(1,128,80),new zt({uniforms:h,vertexShader:"varying vec2 u;varying vec3 N,W;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);W=q.xyz;N=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Ct+`varying vec2 u;varying vec3 N,W;uniform sampler2D d,w,n;uniform vec3 s;uniform float g,pt;void main(){vec3 c=texture2D(d,u).rgb;float a=smoothstep(.35,.75,texture2D(w,u).r);vec3 V=normalize(cameraPosition-W),M=normalize(N);
  c=pow(c,vec3(.8))*1.75;float ruga=fbm(u*vec2(900.,450.))*.6+fbm(u*vec2(2600.,1300.))*.4;c*=mix(1.,.72+.56*ruga,(1.-a)*pt*.75);c=mix(c,vec3(.018,.12,.2)+c*vec3(.42,.72,.86),a*.88);
  float dn=dot(M,s),l=smoothstep(-.25,.75,dn);vec3 o=c*(.2+.98*l);o*=1.-.34*texture2D(n,u+vec2(-.0016,.001)).r*g;vec3 H=normalize(s+V);o+=vec3(1.,.9,.7)*a*pow(max(dot(M,H),0.),400.)*.0;
  float r=pow(1.-max(dot(M,V),0.),3.2);o+=vec3(.22,.55,.8)*r*(.25+l)*.95;gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.y=-Math.PI/2,l.add(f);let u=new Le(new tt(1.011,96,60),new rt({color:"#fff",alphaMap:t.nuvens,transparent:!0,depthWrite:!1,roughness:1}));u.rotation.y=-Math.PI/2,l.add(u),l.add(new Le(new tt(1.14,64,40),new zt({transparent:!0,side:jt,depthWrite:!1,blending:ss,uniforms:{s:{value:o}},vertexShader:"varying vec3 n,p,w;void main(){n=normalize(normalMatrix*normal);w=normalize(position);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p,w;uniform vec3 s;void main(){float f=pow(clamp(dot(n,p)*1.55,0.,1.),4.2);gl_FragColor=vec4(vec3(.3,.66,1.)*f*(.45+.75*smoothstep(-.4,.7,dot(w,s))),f);}"})));let d=(N,D,G)=>{let ie=[];for(let Te of N)for(let De=0;De<Te.length-2;De+=2){let L=Bn(Te[De+1]/100,Te[De]/100,G),te=Bn(Te[De+3]/100,Te[De+2]/100,G);ie.push(L.x,L.y,L.z,te.x,te.y,te.z)}let ye=new ot;ye.setAttribute("position",new Ve(ie,3));let he=new Ao(ye,new Fr({color:D,transparent:!0,opacity:.4,depthWrite:!1}));return l.add(he),he},p=d(ca.fr,"#fff3d6",1.0025),x=d(ca.st,"#fff",1.0045),v=e0(ca.us,[-125.5,-66,24,50],Tg),g=e0(ca.br,[-74.5,-34,-34.2,5.6],Eu);l.add(v,g);let m=n?Bn(-22.9,-43.2):Bn(-23.4,-46.5),M=Bn(40.7,-73.9),S=Qd(m,M,.13),_=280,A=new In(S,_,.0032,8),C=new Le(A,new si({color:"#ffc65e",toneMapped:!1}));l.add(C);let I={NY:[40.7,-73.9],MIA:[25.8,-80.2],BOS:[42.4,-71],CHI:[41.9,-87.6],HOU:[29.8,-95.4],LA:[34,-118.2]},w=[n?[-23.5,-46.6,"S\xE3o Paulo","BOS"]:[-22.9,-43.2,"Rio de Janeiro","BOS"],[4.7,-74,"Bogot\xE1","MIA"],[38.7,-9.1,"Lisboa","BOS"],[-8.8,13.2,"Luanda","NY"],[19.4,-99.1,"Ciudad de M\xE9xico","HOU"],[40.4,-3.7,"Madrid","MIA"],[-12,-77,"Lima","HOU"],[6.5,3.4,"Lagos","NY"],[51.5,-.1,"London","CHI"],[-34.6,-58.4,"Buenos Aires","MIA"],[14.7,-17.4,"Dakar","NY"],[48.9,2.3,"Paris","NY"],[10.5,-66.9,"Caracas","MIA"],[-1.3,36.8,"Nairobi","BOS"],[-33.4,-70.6,"Santiago","LA"],[41.9,12.5,"Roma","CHI"],[18.5,-69.9,"Santo Domingo","NY"],[33.6,-7.6,"Casablanca","BOS"],[-16.5,-68.1,"La Paz","HOU"],[52.5,13.4,"Berlin","NY"],[-33.9,18.4,"Cape Town","MIA"],[30,31.2,"Cairo","NY"]],b=.85,y=w.length*b,{pinta:E,mt:O}=Nt,z=(N,D)=>{let G=[];for(let ye of[1,-1])for(let he of ye>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])G.push(N[he][0]*ye,N[he][1],N[he][2]);let ie=new ot;return ie.setAttribute("position",new Ve(G,3)),ie.setAttribute("uv",new Ve(new Float32Array(G.length/3*2),2)),E(ie,D)},H=qt([E(new Vn(.14,1.75,6,14).rotateX(Math.PI/2),"#ffffff"),z([[0,-.03,.36],[1.1,.05,-.32],[1.1,.05,-.48],[0,-.03,-.24]],"#eef2f2"),z([[0,.08,-.74],[.42,.12,-.98],[.42,.12,-1.08],[0,.08,-.98]],"#eef2f2"),E(new Ee(.03,.42,.26),"#E2AE53",O(0,.28,-.93,-.5)),E(new Ne(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",O(.36,-.12,.12)),E(new Ne(.075,.065,.3,10).rotateX(Math.PI/2),"#205B5B",O(-.36,-.12,.12))],{side:ut,roughness:.4,emissive:"#ffffff",emissiveIntensity:.12}),V=w.map(([N,D,G,ie],ye)=>{let he=Bn(N,D),Te=Bn(...I[ie]),De=he.angleTo(Te),L=Qd(he,Te,.05+De*.2),te=ye%3===1?"#a9f0dc":ye%3===2?"#ffffff":"#ffc65e",ae=new Le(new In(L,80,.0042,6),new zt({transparent:!0,depthWrite:!1,uniforms:{h:{value:0},o:{value:0},c:{value:new Fe(te)}},vertexShader:"varying float x;void main(){x=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float x;uniform float h,o;uniform vec3 c;void main(){if(x>h)discard;gl_FragColor=vec4(c,o*(.34+.66*exp(-(h-x)*4.5)));
#include <colorspace_fragment>
}`})),X=new Le(H.geometry,H.material),Q=wu(G);return Q.position.copy(he).multiplyScalar(1.006),l.add(ae,X,Q),{c:L,m:ae,av:X,et:Q,dur:3.6+De*2.6}});function j(N,D){V.forEach((G,ie)=>{let ye=N-ie*b,he=ye<0?-1:ye%y,Te=he>=0&&he<G.dur+1.6;if(G.m.visible=G.av.visible=G.et.visible=Te,!Te)return;let De=Lt(0,1,he/G.dur)*.5+Tu(he/G.dur)*.5,L=G.c.getPoint(De),te=G.c.getPoint(Math.min(1,De+.01)).sub(G.c.getPoint(Math.max(0,De-.01))).normalize(),ae=L.clone().normalize(),X=ae.clone().addScaledVector(te,-ae.dot(te)).normalize(),Q=te.clone().cross(X);G.m.material.uniforms.h.value=De,G.m.material.uniforms.o.value=1-Lt(G.dur,G.dur+1.6,he),G.av.position.copy(L),c.makeBasis(Q.negate(),X,te),G.av.quaternion.setFromRotationMatrix(c),G.av.scale.setScalar(.058*Lt(0,.5,he)*(1-Lt(G.dur-.25,G.dur+.15,he))+1e-4);let be=G.et.position.clone().normalize(),Se=Lt(.12,.4,be.dot(D.position.clone().normalize())),Ie=Lt(0,.35,he)*(1-Lt(1.9,2.6,he))*Se,We=D.position.distanceTo(G.et.position);G.et.visible=Ie>.01,G.et.userData.s.scale.set(.215*We,.047*We,1),G.et.userData.s.position.copy(be).multiplyScalar(.036*We),G.et.userData.s.material.opacity=Ie,G.et.userData.p.scale.setScalar(.06*We*Ie)})}let fe=wu(n?"Rio de Janeiro":"S\xE3o Paulo"),re=wu("Nova York");fe.position.copy(m).multiplyScalar(1.006),re.position.copy(M).multiplyScalar(1.006),l.add(fe,re);let Ae=Dn();l.add(Ae);let K=(N,D,G)=>{let ie=S.getPoint(N),ye=S.getPoint(Math.min(1,N+.01)).sub(ie).normalize(),he=ie.clone().normalize(),Te=ye.clone().cross(he).normalize();return ie.addScaledVector(Te,D).addScaledVector(he,G)},Z=()=>innerWidth/innerHeight<.8,J=[[bu("Ol\xE1","portugu\xEAs","#fff","#205B5B"),.24,-.17,.07,1],[wg(),.3,.17,.02,.1],[bu("Hola","espa\xF1ol","#133838","#E2AE53"),.42,.19,.07,1],[Sg(),.48,-.17,.02,.1],[bg(),.57,.17,.01,.09],[bu("Hello","English","#133838","#fff"),.66,-.19,.07,1],[Mg(),.73,.16,.03,.1]].map(([N,D,G,ie,ye])=>{l.add(N);let he=Te=>N.position.copy(K(D,G*Te,ie));return he(1),{m:N,t:D,e:ye,poe:he,q:new Ht().setFromUnitVectors(cr(0,1,0),N.position.clone().normalize())}}),ue=N=>{let D=S.getPoint(N),G=S.getPoint(Math.min(1,N+.004)).sub(S.getPoint(Math.max(0,N-.004))).normalize(),ie=D.clone().normalize(),ye=ie.clone().addScaledVector(G,-ie.dot(G)).normalize();return{p:D,f:G,r:ie,up:ye,s:G.clone().cross(ye).normalize()}},Re=Bn(39.5,-90,1);return{S:i,aviao:Ae,tamanho(){J.forEach(N=>N.poe(Z()?.31:1))},quadro(N,D,G,ie=0,ye=0,he=0,Te=0){let De=.05+.93*(Lt(0,5.7,N)*.45+Tu(N/5.7)*.55),{p:L,f:te,r:ae,up:X,s:Q}=ue(De);A.setDrawRange(0,Math.floor(_*De)*48),Ae.visible=ie<.02&&Te<.6,C.visible=Te<.75,Ae.position.copy(L),c.makeBasis(Q.clone().negate(),X,te),Ae.quaternion.setFromRotationMatrix(c),Ae.rotateZ(Math.sin(N*1.2)*.12),Ae.scale.setScalar(.055*(1-Lt(.15,.6,Te))*(Z()?.85:1)),Ae.userData.estado(G,{});for(let q of J){let $=Lt(q.t-.17,q.t-.08,De)*(1-Lt(q.t+.015,q.t+.07,De))*(1-ie),ge=Math.max(1e-4,(Z()?.5:1)*$);q.m.isSprite?q.m.scale.set(q.m.userData.k[0]*ge,q.m.userData.k[1]*ge,1):(q.m.scale.setScalar(q.e*ge),q.m.quaternion.copy(q.q),q.m.rotateY(G*.7+q.t*9),q.m.rotateX(.35)),q.m.visible=$>.001}let be=L.clone().addScaledVector(te,-.44).addScaledVector(ae,.29).addScaledVector(Q,-.08),Se=Z()?Bn(27,-82,2.15):Bn(24,-81,1.62),Ie=Lt(3.5,5.6,N),We=be.lerp(Se,Ie),$e=innerWidth/innerHeight,B=-49-29*Math.cos((ye-2)*2*Math.PI/(y*2)+.55)-he*30,T=Bn(17+3*Math.sin(ye*.12),B,$e>1.1?4.05:$e>.7?4.5:5.1),ne=Lt(0,1,ie),de=L.clone().addScaledVector(te,.1).addScaledVector(ae,-.05).lerp(Bl(M,Re.clone().normalize(),Z()?.12:.55),Ie),R=ae.clone().lerp(cr(0,1,0),Math.max(ne,Ie)).normalize();if(ne>0){let q=We.length();We=Bl(We.clone().normalize(),T.clone().normalize(),ne).multiplyScalar(eo(q,T.length(),ne)),de.lerp(cr(0,0,0),ne)}if(Te>0){let q=Bn(39.6,-73.4),$=Math.exp(eo(Math.log(We.length()-1),Math.log(.085),Te));We=Bl(We.clone().normalize(),q,Lt(0,.8,Te)).multiplyScalar(1+$),de.lerp(Bn(41.6,-74.2),Lt(0,.8,Te)),R.lerp(cr(0,1,0),Te).normalize()}We.length()<1.05&&We.setLength(1.05),a.position.copy(We),a.target.position.copy(de),a.intensity=1.7*(1-ne),D.up.copy(R),D.position.copy(We),D.lookAt(de);let F=We.length()-1;j(ye,D),C.material.opacity=(1-Lt(2.5,4.5,ye))*(1-Lt(.1,.7,Te)),C.material.transparent=!0,g.material.opacity=.8*(1-Lt(1.1,2.6,N))*(1-ie),v.material.opacity=Math.max(.92*Lt(2.7,4.3,N)*(1-ie),.55*ie)*(1-Lt(.1,.75,Te)),x.material.opacity=.55*Math.max(Lt(3.2,4.6,N)*(1-ie),0),p.material.opacity=eo(.42,.2,ie),h.pt.value=1-Lt(.5,1.6,F),h.g.value=u.material.opacity=eo(.3,.85,Lt(.25,2,F)),u.rotation.y=-Math.PI/2+G*.004;for(let[q,$]of[[fe,1-Lt(1.2,2.2,N)],[re,Lt(3.4,4.4,N)]]){let ge=q===re?Math.max($*(1-ie),0):$*(1-ie),Pe=D.position.distanceTo(q.position);q.visible=ge*(1-Te)>.01,q.userData.s.scale.set(.2*Pe,.044*Pe,1),q.userData.s.position.copy(q.position).normalize().multiplyScalar(.045*Pe),q.userData.s.material.opacity=ge*(1-Te),q.userData.p.scale.setScalar((.055+.02*Math.sin(G*5))*Pe)}return ne}}}var{V:Us,sm:li,mix:Ns,mat:Fl,sorte:Eg}=Nt;function n0(s){let t=new Wt,n=Us(-.55,.62,-.3).normalize(),i="#d3e0e8",r=new Fe("#86aecb"),o=new Fe("#06151b"),a=["#2f78bd","#93bfe0",i].map(b=>new Fe(b));t.fog=new Si(i,110,430);let c=qn("#2f78bd","#93bfe0",i,n,"#ffe9bd");t.add(c);{let b=new ai(s),y=new Wt;y.add(qn("#2f78bd","#93bfe0","#8a9a84",n,"#ffe9bd")),t.environment=b.fromScene(y,0,.1,2e3).texture,t.environmentIntensity=.6}t.add(new Wn("#dcebf6","#66704e",.9));let l=ar(n,"#fff0d2",3.1,n);t.add(l,l.target);let h=Eg(11);{let b=Fl("#fff",{roughness:1});b.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Ct).replace("#include <color_fragment>",`{float f=length(fwidth(wq));vec3 g=mix(vec3(.13,.21,.055),vec3(.26,.32,.10),fbm(wq*.22));g*=.8+.35*n2(wq*4.)*(1.-smoothstep(.1,.5,f));
   vec2 r=vec2(wq.x*.94+wq.y*.34,-wq.x*.34+wq.y*.94);vec2 b=vec2(6.2,3.4),c=floor(r/b),u=fract(r/b)*b;float ru=1.-smoothstep(.30,.30+f,min(min(u.x,b.x-u.x),min(u.y,b.y-u.y)));vec2 l=floor(r/vec2(.62,.85));float h=h2(l),k=h2(c+7.);vec3 t=h<.42?vec3(.42,.20,.12):h<.62?vec3(.50,.47,.43):h<.80?vec3(.60,.58,.54):vec3(.30,.31,.32);t*=.7+.5*h2(l+3.);t=mix(t,vec3(.40,.33,.28),smoothstep(.25,.9,f));t=mix(t,vec3(.10,.17,.05),step(.86,k)*.9);t=mix(t,vec3(.20,.20,.205),ru);
   float d=max(abs(wq.x-2.)-23.,max(-70.-wq.y,wq.y-133.));diffuseColor.rgb=mix(g,t,smoothstep(-.4,.4,d));}`)},b.customProgramCacheKey=()=>"mancha";let y=new Le(new gt(1500,1500).rotateX(-Math.PI/2),b);y.receiveShadow=!0,t.add(y)}let f=[];Al(t,h,f,{num:["28","10"],placa:"10-28",nome:"AEROPORTO INTERNACIONAL",sub:"DE S\xC3O PAULO, GUARULHOS"}),f.forEach(b=>b(.05));let u=Mu(b=>Eu(b,1140,600));u.position.set(9.6,0,31.8),u.scale.setScalar(.62),u.rotation.y=2.75,t.add(u);let d=()=>{let b=new rt({color:"#fff",roughness:1,envMapIntensity:.3});return b.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 oP;`+Kr).replace("#include <color_fragment>","{float b=n3(oP*.9),c=n3(oP*2.6);vec3 g=mix(vec3(.040,.085,.032),vec3(.095,.150,.058),b*.6+c*.4);g*=.6+.75*n3(oP*3.6);diffuseColor.rgb=g;}").replace("#include <normal_fragment_maps>","{float e=.12;vec3 p=oP*2.2;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-(viewMatrix*vec4(gr,0.)).xyz*4.);}")},b.customProgramCacheKey=()=>"mata",b},p=d();{let y=new gt(520,120,150,30).rotateX(-Math.PI/2),E=y.attributes.position,O=(z,H)=>.62+.26*Math.sin(z*.013+H)+.16*Math.sin(z*.031+H*2.1)+.07*Math.sin(z*.083+H*3);for(let z=0;z<E.count;z++){let H=E.getX(z),V=E.getZ(z),j=1-Math.abs(V)/60;E.setY(z,Math.pow(Math.max(0,j),.8)*(6+21*O(H,1.3))+1.4*Math.sin(H*.31+V*.2)*j+1.1*Math.sin(V*.4-H*.17)*j-.6)}y.computeVertexNormals();for(let[z,H,V,j]of[[205,70,-Math.PI/2+.1,1],[300,120,-Math.PI/2-.05,1.55]]){let fe=new Le(y,p);fe.position.set(z,0,H),fe.rotation.y=V,fe.scale.set(1,j,1),t.add(fe)}}{let b=[],y=[],E=["#efeae0","#e2d8c8","#d9dcdc","#cfc3b2","#f4f2ec","#c9ced0","#e6cfb4","#b9a99a"],O=["#a4512f","#b8643c","#8f4a30","#c7b9a6","#9aa0a2"],z=(V,j)=>{let fe=.35+h()*.5,re=.8+h()*.7,Ae=.8+h()*.7;y.push({x:V,y:0,z:j,w:re,d:Ae,h:fe,c:E[h()*8|0],r:.35},{x:V,y:fe,z:j,w:re+.12,d:Ae+.12,h:.1,c:O[h()*5|0],r:.35})};for(let V=0;V<900;V++){let j=27+h()*46,fe=-70+h()*330;z(j,fe)}for(let V=0;V<1100;V++){let j=-95+h()*122,fe=146+h()*170;z(j,fe)}for(let V=0;V<330;V++){let j=h(),fe=62+h()*78,re=-90+j*330,Ae=Math.exp(-((re-30)**2)/2600)+.75*Math.exp(-((re-135)**2)/1800);Ei(b,y,h,fe,re,2+h()*1.3,2+h()*1.3,3+h()*5+Ae*h()*13,E[h()*8|0],.35)}for(let V=0;V<120;V++){let j=-90+h()*150,fe=175+h()*130;Ei(b,y,h,j,fe,1.8+h(),1.8+h(),2+h()*5,E[h()*8|0],.35)}let H={value:.05};for(let V of[An(b,Yn(H,{sol:n}),40),An(y.filter(j=>!j.mi),Fl("#fff",{roughness:.85}),40,!1)])V.traverse(j=>j.castShadow=!1),t.add(V)}let x=Fl("#4a4e51",{roughness:.95}),v=(b,y,E,O)=>{let z=new Le(new gt(E,O).rotateX(-Math.PI/2),x);z.position.set(b,.03,y),z.receiveShadow=!0,t.add(z)};v(23.2,40,1.5,420),v(24.9,40,1.5,420),v(0,139.2,420,1.5),v(0,140.9,420,1.5);let g=170,m=new nn(new Ee(.24,.15,.5).translate(0,.11,0),Fl("#fff",{roughness:.35,metalness:.2}),g),M=new Tt,S=new Fe,_=[];for(let b=0;b<g;b++)_.push([b%4,h(),4+h()*2.5]),m.setColorAt(b,S.set(["#f4f4f2","#22262a","#9aa1a5","#b3262b","#e9e6df","#2b4f86"][h()*6|0]));m.frustumCulled=!1,t.add(m);{let b=[];for(let E=0;E<150;E++)b.push([20.2+h()*1.6,0,-60+E*1.25+h(),.7+h()*.6]);for(let E=0;E<90;E++)b.push([-19-h()*3,0,-60+E*2.1+h(),.7+h()*.7]);for(let E=0;E<260;E++)b.push([27+h()*44,0,-70+h()*300,.7+h()*.6]);for(let E=0;E<200;E++)b.push([-80+h()*100,0,147+h()*130,.7+h()*.7]);let y=[];for(let E=0;E<16;E++)y.push([19.4,0,14+E*3,.6+h()*.2]);t.add(jo(y),as({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:30})(b)),t.children.at(-1).traverse(E=>{E.isInstancedMesh&&!E.material.map&&(E.castShadow=!1)})}let A=[],C=Oi();for(let b=0;b<34;b++){let y=new Zt(new Jt({map:C,color:b%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));y.visible=!1,y.position.set((h()-.5)*150,14+h()*34,105+h()*170),y.scale.set(16+h()*30,6+h()*10,1),y.userData.o=.35+h()*.4,t.add(y),A.push(y)}let I=Dn();t.add(I);let w=b=>{let y=11+4*b+8.6*b*b,E=b-1.75,O=E>0?6.2*(Math.sqrt(E*E+.12)-.346):0,z=Math.max(0,b-2.35);return Us(0,Xn+.03+O+9*z*z*z+5*z*z,y)};return{S:t,aviao:I,quadro(b,y,E,O){let z=w(b);I.position.copy(z),I.rotation.set(-(li(1.5,2.05,b)*.17+li(1.9,2.8,b)*.07+li(2.6,3.5,b)*.1),0,Math.sin(b*2)*.02*li(1.9,2.4,b)),I.userData.estado(E,{gear:1-li(2.35,3,b),flap:.5*(1-li(2.6,3.4,b)),farol:1});let H=Us(-5.6,1.15,z.z+6.4-b*2.2),V=z.clone().add(Us(-7.2,2.2,-9.5)),j=li(1.1,2.9,b),fe=Us(Ns(z.x+1.2,z.x+5.5,j),Ns(1.45,z.y+2.6,j),Ns(z.z+.6,z.z+13,j)),re=li(2.55,3.75,b),Ae=O?.85:1;O&&(H.set(-5.5,1.4,z.z+5-b*1.6),V.copy(z).add(Us(-5.6,2.4,-9.5)),fe.set(Ns(0,z.x+1.4,j),Ns(1.9,z.y+1,j),Ns(z.z+.15,z.z+5,j))),y.position.copy(H).lerp(V,j).lerp(z.clone().add(Us(1.45,5.27,-8).divideScalar(Ae)),re),fe.lerp(z.clone().add(Us(0,-.9,1.8).divideScalar(Ae)),re),y.up.set(0,1,0),y.lookAt(fe);{let K=li(2.7,4.3,b),Z=li(2.6,4.05,b),J=c.material.uniforms;[J.a,J.b,J.c].forEach((ue,Re)=>ue.value.copy(a[Re]).lerp(o,K*[1,.9,.6][Re])),t.fog.color.copy(a[2]).lerp(r,Z),t.fog.near=Ns(110,22,Z),t.fog.far=Ns(430,120,Z),A.forEach(ue=>{let Re=ue.userData.o*li(2.4,3.1,b)*li(7,20,y.position.distanceTo(ue.position));ue.visible=Re>.01,ue.material.opacity=Re})}_.forEach(([K,Z,J],ue)=>{let Re=K%2?1:-1,N=((Z*400+Re*J*E*1.6)%400+400)%400-160;K<2?(M.position.set(Re>0?24.9:23.2,0,N),M.rotation.y=0):(M.position.set(N,0,Re>0?139.2:140.9),M.rotation.y=Math.PI/2),M.position[K<2?"x":"z"]+=ue%8<4?.32:-.32,M.updateMatrix(),m.setMatrixAt(ue,M.matrix)}),m.instanceMatrix.needsUpdate=!0,u.userData.vento(E),c.position.copy(y.position),l.userData.segue(z)}}}var{V:fn,sm:hi,mix:Fn,clamp:qx,mat:Vi,sorte:Ag}=Nt;function i0(s){let t=new Wt,n=fn(-.55,.62,-.3).normalize(),i="#cfe3ea",r=new Fe("#7fb2cf"),o=new Fe("#06151b"),a=["#2f7fc4","#8cc4e6",i].map(J=>new Fe(J));t.fog=new Si(i,120,520);let c=qn("#2f7fc4","#8cc4e6",i,n,"#ffe9bd");t.add(c);let l=rr("#0b5a6e","#a5d3e6",n,"#fff1cf",i,330);l.position.y=-.9,t.add(l);let h=new ai(s);{let J=new Wt;J.add(qn("#2f7fc4","#8cc4e6","#7fa3a0",n,"#ffe9bd")),t.environment=h.fromScene(J,0,.1,2e3).texture,t.environmentIntensity=.55}t.add(new Wn("#d6edf8","#5a6b4a",.9));let f=ar(n,"#fff0d2",3.1,n);t.add(f,f.target);let u=Ag(11);t.add(Ln([[-15,-75],[9,-78],[15,-40],[15,30],[13,92],[2,112],[-12,108],[-17,60],[-16,0]],.8,"#7f9a55","#b9a987",0)),t.add(Ln([[34,-90],[70,-120],[150,-130],[230,-60],[240,80],[190,170],[120,190],[98,120],[60,96],[70,60],[48,30],[36,-20]],1.2,"#5f8a4a","#ead9b0",.25)),t.add(Ln([[58,54],[74,46],[96,52],[108,76],[96,104],[72,106],[58,84]],1,"#4f7d42","#c9b893",.1));let d=Qo(170,4.4,["20","02"]);d.position.set(0,.03,15),t.add(d);let p=Vi("#5b6165",{roughness:.95}),x=new Le(new gt(2.4,120).rotateX(-Math.PI/2),p);x.position.set(8,.02,5),x.receiveShadow=!0,t.add(x);let v=J=>{let ue=new rt({color:"#fff",roughness:.95,envMapIntensity:.35});return ue.onBeforeCompile=Re=>{Re.uniforms.uH={value:J},Re.vertexShader=Re.vertexShader.replace("#include <common>",`#include <common>
varying vec3 oP,oN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oP=position;oN=normal;`),Re.fragmentShader=Re.fragmentShader.replace("#include <common>",`#include <common>
uniform float uH;uniform mat3 normalMatrix;varying vec3 oP,oN;`+Kr+"float ve;").replace("#include <color_fragment>",`{float s=normalize(oN).y,y=oP.y/uH,a=n3(oP*.42),b=n3(oP*1.9),e=n3(oP*vec3(1.5,.09,1.5)+4.),f=n3(oP*7.);float bs=1.-smoothstep(.10,.30,y);ve=smoothstep(.50,.62,s*.72+a*.34+b*.16+bs*.55);
 vec3 r=mix(vec3(.36,.32,.28),vec3(.52,.47,.41),a);r=mix(r,vec3(.17,.155,.15),smoothstep(.48,.72,e)*.75);r=mix(r,vec3(.60,.50,.38),smoothstep(.60,.78,n3(oP*vec3(.9,.25,.9)+9.))*.45);r*=.78+.44*f;r*=1.-.22*smoothstep(.02,.0,abs(fract(oP.y*.21+a*.8)-.5)-.0);
 vec3 g=mix(vec3(.055,.115,.030),vec3(.155,.235,.065),b*.7+f*.4);g*=.62+.75*n3(oP*3.4);diffuseColor.rgb=mix(r,g,ve);}`).replace("#include <normal_fragment_maps>","{float k=mix(1.6,2.9,ve),e=.12;vec3 p=oP*k;float n0=n3(p);vec3 gr=vec3(n3(p+vec3(e,0,0)),n3(p+vec3(0,e,0)),n3(p+vec3(0,0,e)))-n0;normal=normalize(normal-normalMatrix*(gr-dot(gr,oN)*oN)*mix(3.4,6.,ve));}")},ue.customProgramCacheKey=()=>"rocha",ue},g=(J,ue,Re,N,D,G,ie=1)=>{let ye=new tt(1,72,44,0,7,0,Math.PI/2),he=ye.attributes.position,Te=[],De=fn(),L=new Fe,te=new Fe("#8f8a80"),ae=new Fe("#6e6a66"),X=new Fe("#3f6e38"),Q=new Fe("#5a8747");for(let Se=0;Se<he.count;Se++){De.fromBufferAttribute(he,Se);let Ie=Math.atan2(De.z,De.x),We=De.y,$e=Math.hypot(De.x,De.z),B=.5*Math.sin(Ie*3+G)+.3*Math.sin(Ie*7+G*2+We*4)+.2*Math.sin(Ie*13-We*9+G),T=Math.pow($e,D)*(1+.07*B*(1-We*.6));he.setXYZ(Se,Math.cos(Ie)*T*Re*ie,(We+.02*Math.sin(Ie*5+We*14)*$e)*N,Math.sin(Ie)*T*Re)}ye.computeVertexNormals();let be=new Le(ye,v(N));return be.receiveShadow=!0,be.position.set(J,0,ue),t.add(be),be};g(84,78,15,38,.72,1),g(64,66,11,15,.8,3,1.2),g(190,120,34,58,.95,2),g(160,40,30,30,1,5),g(220,20,42,44,1,7),g(150,160,30,34,.95,4),g(120,-120,36,26,1,8),t.add(Ln([[110,176],[150,158],[196,176],[206,220],[186,256],[140,262],[104,230]],1.2,"#4f7d42","#c9b893",.05));{g(150,215,34,66,1.55,9);let J=[],ue="#e9e4d8";J.push(qe(Un([[0,.62,.5],[1.5,.5,.42],[3.2,.46,.38],[4.6,.52,.4],[5.4,.4,.34],[5.75,.16,.16]].map(([D,G,ie])=>({z:D,p:Array.from({length:12},(ye,he)=>{let Te=he/12*6.2832;return[Math.cos(Te)*G,Math.sin(Te)*ie]})}))).rotateX(-Math.PI/2),ue),qe(new tt(.34,14,10),ue,yn(0,6.15,.04,0,0,0,[.86,1.15,.95])),Rt(fn(0,5,0),fn(3.2,5.05,0),.42,ue,8,0,.17),Rt(fn(0,5,0),fn(-3.2,5.05,0),.42,ue,8,0,.17),qe(new tt(.2,8,6),ue,yn(3.35,5.05,0,0,0,0,[1.4,.8,.6])),qe(new tt(.2,8,6),ue,yn(-3.35,5.05,0,0,0,0,[1.4,.8,.6])));for(let D of[-1,1])J.push(qe(new Xt(.5,2.2,8),ue,yn(D*1,4.2,0,Math.PI,0,D*.42,[1,1,.45])));J.push(qe(new Ne(1,1.3,1.4,8),"#cfc8b8",yn(0,-.6,0)));let Re=yt(J),N=new Le(Re,new rt({vertexColors:!0,roughness:.8,emissive:"#fff",emissiveIntensity:.06}));N.position.set(150,67,215),N.rotation.y=Math.PI+.55,N.scale.setScalar(1.5),t.add(N)}let m=fn(64,15.4,66),M=fn(82,38.2,77),S=new Pn([m,m.clone().lerp(M,.5).add(fn(0,-1.7,0)),M]),_=Vi("#30383b");t.add(new Le(new In(S,30,.05,5),_));let A=new at;A.add(new Le(new Vn(.42,.9,6,14).rotateZ(Math.PI/2),Vi("#E2AE53",{roughness:.3})));let C=new Le(new Ee(1.5,.3,.88),Vi("#17323a",{roughness:.15,metalness:.5}));A.add(C),A.children.forEach(J=>J.position.y=-.9),A.scale.setScalar(1.25),t.add(A);for(let[J,ue]of[[m,1.2],[M,1.3]]){let Re=new Le(new Ee(2.4,ue,1.8),Vi("#e9e6dc"));Re.position.copy(J).add(fn(0,-.3,0)),t.add(Re)}let I=[],w=[],b=["#f1eadc","#e6d6bd","#f6f3ec","#dcc3a2","#cfdad6","#e9c9a8"];for(let J=0;J<230;J++){let ue=u(),Re=Fn(-86,30,ue)+u()*3,N=44+Math.abs(Re+28)*.16+u()*52,D=2.2+u()*5.5*(1-(N-44)/90);N<48||Ei(I,w,u,N,Re,2.2+u()*1.4,2.2+u()*1.6,D,b[u()*6|0],u()*.2)}let y={value:.05};for(let J of[An(I,Yn(y,{sol:n}),30),An(w.filter(ue=>!ue.mi),Vi("#fff"),30,!1)])J.traverse(ue=>ue.castShadow=!1),t.add(J);let E=[],O=[];E.push({x:12.6,y:0,z:-22,w:3,d:26,h:1.7,c:"#dfe8e6"}),O.push({x:12.2,y:1.7,z:-22,w:4.4,d:27,h:.16,c:"#205B5B"},{x:12.8,y:0,z:4,w:3.2,d:6,h:2,c:"#e8e4d8"},{x:11.17,y:0,z:4,w:.06,d:4.8,h:1.55,c:"#2b3a40"},...[-2,-1,0,1,2].map(J=>({x:11.13,y:0,z:4+J*.95,w:.05,d:.05,h:1.55,c:"#c9d2d4"})),{x:11.14,y:1.6,z:4,w:.05,d:5.2,h:.1,c:"#205B5B"},{x:12.8,y:2,z:4,w:3.5,d:6.3,h:.18,c:"#E2AE53"},{x:13,y:0,z:-38,w:.9,d:.9,h:4.4,c:"#efeee8"},{x:13,y:5.3,z:-38,w:2,d:2,h:.14,c:"#205B5B"}),t.add(Zn(E,Yn({value:.1},{sol:n})),Zn(O,Vi("#fff")));let z=new Le(new Ne(1,.75,.9,10),Vi("#1d3a42",{roughness:.12,metalness:.6}));z.position.set(13,4.85,-38),t.add(z);let H=[],V=[];for(let J=0;J<26;J++)H.push([10.8+u()*.6+J%2*2.6,0,14+J*2.6+u(),.8+u()*.35]);for(let J=0;J<34;J++)H.push([-9.4-u()*4.5,0,-55+J*4.6+u()*2,.8+u()*.4]);for(let J=0;J<60;J++)H.push([37+Math.abs(-28-(-86+J*1.9))*.09+u()*3,.2,-86+J*1.9,1+u()*.5]);for(let J=0;J<260;J++)V.push([Fn(62,104,u()),0,Fn(52,104,u()),1+u()*1.6]);for(let J=0;J<150;J++)V.push([Fn(-14,-10,u()),0,Fn(-60,100,u()),.6+u()*.5]);t.add(jo(H),as({cores:["#4f7d35","#3f6b2e","#5f8f3d","#375f2b","#6f9a45","#48752f","#5a8436"],longeZ:-999,fatia:26})(V.filter(J=>J[0]<0||Math.hypot(J[0]-84,J[2]-78)>13).map(J=>[J[0],J[1],J[2],J[3]*1.5]))),t.children.at(-1).traverse(J=>{J.isInstancedMesh&&J.material.map||(J.castShadow=!1)});let j=[];for(let J=0;J<11;J++){let ue=new at,Re=new Le(new tt(.5,14,8,0,7,Math.PI/2,Math.PI/2).scale(.5,.5,1.7),Vi("#f7f7f4")),N=new Gt([new Ce(0,0),new Ce(1,0),new Ce(0,2.7)]),D=new Le(new Zs(N).rotateY(Math.PI/2),Vi(J%3?"#fff":"#E2AE53",{side:ut}));D.position.y=.2,ue.add(Re,D),ue.position.set(20+u()*28,-.75,-20+J*13+u()*6),ue.rotation.y=u()*3,t.add(ue),j.push(ue)}let fe=[],re=Oi();for(let J=0;J<34;J++){let ue=new Zt(new Jt({map:re,color:J%3?"#ffffff":"#e6f0f4",transparent:!0,depthWrite:!1,fog:!1,opacity:0}));ue.visible=!1,ue.position.set((u()-.5)*150,14+u()*34,60+u()*170),ue.scale.set(16+u()*30,6+u()*10,1),ue.userData.o=.35+u()*.4,t.add(ue),fe.push(ue)}let Ae=fs("#f6f7f5","#205B5B",1.5);Ae.traverse(J=>J.castShadow=!1),t.add(Ae);let K=Dn();t.add(K);let Z=J=>{let ue=-34+4*J+8.6*J*J,Re=J-1.75,N=Re>0?6.2*(Math.sqrt(Re*Re+.12)-.346):0,D=Math.max(0,J-2.35);return fn(0,Xn+.03+N+9*D*D*D+5*D*D,ue)};return{S:t,aviao:K,quadro(J,ue,Re,N){let D=Z(J);K.position.copy(D),K.rotation.set(-(hi(1.5,2.05,J)*.17+hi(1.9,2.8,J)*.07+hi(2.6,3.5,J)*.1),0,Math.sin(J*2)*.02*hi(1.9,2.4,J)),K.userData.estado(Re,{gear:1-hi(2.35,3,J),flap:.5*(1-hi(2.6,3.4,J)),farol:1});let G=fn(-5.6,1.15,D.z+6.4-J*2.2),ie=D.clone().add(fn(-7.2,2.2,-9.5)),ye=hi(1.1,2.9,J);al=fn(Fn(D.x+1.2,D.x+5.5,ye),Fn(1.35,D.y+2.6,ye),Fn(D.z+.6,D.z+13,ye)),su=hi(2.55,3.75,J),e=N?.85:1,N&&(G.set(-5.5,1.4,D.z+5-J*1.6),ie.copy(D).add(fn(-5.6,2.4,-9.5)),al.set(Fn(0,D.x+1.4,ye),Fn(1.9,D.y+1,ye),Fn(D.z+.15,D.z+5,ye))),ue.position.copy(G).lerp(ie,ye).lerp(D.clone().add(fn(1.45,5.27,-8).divideScalar(e)),su),al.lerp(D.clone().add(fn(0,-.9,1.8).divideScalar(e)),su),ue.up.set(0,1,0),ue.lookAt(al);{let Te=hi(2.7,4.3,J),De=hi(2.5,4,J),L=c.material.uniforms;[L.a,L.b,L.c].forEach((te,ae)=>te.value.copy(a[ae]).lerp(o,Te*[1,.9,.6][ae])),t.fog.color.copy(a[2]).lerp(r,De),l.material.uniforms.n.value.copy(t.fog.color),t.fog.near=Fn(120,30,De),t.fog.far=Fn(520,170,De),l.material.uniforms.l.value=Fn(330,70,De),fe.forEach(te=>{let ae=te.userData.o*hi(2.4,3.1,J)*hi(7,20,ue.position.distanceTo(te.position));te.visible=ae>.01,te.material.opacity=ae})}let he=.5-.5*Math.cos(Re*.35);S.getPoint(he,A.position),j.forEach((Te,De)=>{Te.position.z+=.004,Te.rotation.z=Math.sin(Re*1.1+De)*.05}),l.material.uniforms.t.value=Re,c.position.copy(ue.position),Ae.position.set(24+1.5*Math.sin(Re*.6),-.8,-8+15*Re),Ae.rotation.y=.08*Math.cos(Re*.6),Ae.userData.passo(Re),f.userData.segue(D),sr(D,0,n)}}}var{V:ke,sm:Mn,mix:dn,clamp:s0,mat:to,sorte:Cg,mt:Ke,pinta:Je}=Nt,o0=20.6,ui=.55,lr=153.1,an=68,Ut=141,fi=212,ps=9,di=5.2,Rg=s=>an+Math.round((s-an)/di)*di;var a0=1.5,ds=s=>a0*(1-Mn(54,67,s)),Jx=`float deck(float z){return ${a0.toFixed(2)}*(1.-smoothstep(54.,67.,z));}`,Pg="float cam1(float z){return -6.+2.6*sin(z*.16);}float cam2(float z){return 8.6+2.2*sin(z*.13+1.);}",Cu=s=>-6+2.6*Math.sin(s*.16),Ru=s=>8.6+2.2*Math.sin(s*.13+1),r0=(s,t)=>{let n=(s-1.6)/5.4,i=(t-172)/12;return Math.hypot(n,i)-1-.18*Math.sin(Math.atan2(i,n)*3+1)-.08*Math.sin(Math.atan2(i,n)*7)},{AV:Ig,GL_AV:c0,comAv:l0,silhueta:Kx}=Nt;function Au(s,t,{tipo:n=0,mata:i={},perto:r=6,meio:o=17,longe:a=70,raio:c=.2}={}){let l={value:0},h=new rt({vertexColors:!0,roughness:.6,...i}),f=t.length,u=new Fe,d=new at;t.forEach(x=>{u.set(x.c),x.cr=[u.r,u.g,u.b],x.sa=Math.sin(x.a||0),x.ca=Math.cos(x.a||0),x.l??=1,x.f??=0,x.v??=0,x.s??=1,x.k??=0}),h.onBeforeCompile=x=>{l0(x),x.uniforms.uT=l,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 iA,iB,iK;attribute vec2 pt;uniform float uT;varying float vLuz,vFo;varying vec3 vW;`).replace("#include <beginnormal_vertex>","float gc=cos(iA.w),gs=sin(iA.w);mat2 gir=mat2(gc,-gs,gs,gc);vec3 objectNormal=normal;objectNormal.xz=gir*objectNormal.xz;").replace("#include <begin_vertex>",`vec3 transformed=position;vLuz=pt.y;vFo=${n?"1.":"pt.x"};
 ${n===1?"{float fa=uT*9.*iB.y+iB.x*40.,ab=abs(pt.x),pv=ab>1.5?.082:.052,sg=pt.x>0.?1.:-1.;if(ab>.5){float am=ab>1.5?-.55:.62,an=sin(fa)*sg*am*(iB.y>.5?1.:.05),dy=transformed.y-pv;float dob=ab<1.5&&transformed.y<.027?max(0.,sin(fa+1.2*sg))*.5*iB.y:0.;transformed.z+=-dy*sin(an)-dob*(.027-transformed.y);transformed.y=pv+dy*cos(an);}transformed.y+=abs(cos(fa))*.0022*iB.y;}":n===2?"if(abs(pt.x)>.5){float fa=uT*8.+iB.x*40.+(pt.x>0.?0.:3.1416),w=clamp((.056-transformed.y)/.037,0.,1.);transformed.z+=sin(fa)*.0085*w;transformed.y+=cos(fa)*.0085*w;}":""}
 transformed*=iB.z;transformed.xz=gir*transformed.xz;transformed+=iA.xyz;vW=transformed;`).replace("#include <color_vertex>",`vColor=color.rgb;if(color.r>.98&&color.b>.98)vColor.rgb=iK.rgb;${n?"else if(color.r>.98&&color.g>.98)vColor.rgb=fract(iK.rgb*3.7+iK.w)*vec3(.30,.30,.36)+.02;":""}`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vLuz,vFo;varying vec3 vW;`+c0).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.88,vFo);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor*=1.-vFo;`).replace("#include <aomap_fragment>",`{float sb=1.-.92*sombraAv(vW);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;${n?"":"vec3 rw=inverseTransformDirection(reflect(-geometryViewDir,normal),viewMatrix);float rf=reflAv(vW,rw)*(1.-vFo);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(.80,.84,.85),rf*.62);"}}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor*vLuz;`)},h.customProgramCacheKey=()=>"traf"+n;let p=s.map(x=>{let v=new Wo;for(let A in x.attributes)v.setAttribute(A,x.attributes[A]);x.index&&v.setIndex(x.index);let g=A=>{let C=new ws(new Float32Array(f*4),4);return C.setUsage(Hh),v.setAttribute(A,C),C},m=g("iA"),M=g("iB"),S=g("iK"),_=new Le(v,h);return _.frustumCulled=!1,_.receiveShadow=!0,d.add(_),{g:v,A:m,B:M,Q:S,o:_,n:0}});return d.userData.passo=(x,v,g,m)=>{l.value=x;for(let w of p)w.n=0;let M=v.position.x,S=v.position.y,_=v.position.z,A=a*a,C=r*r,I=o*o;for(let w=0;w<f;w++){let b=t[w];if(m<1&&w*.618034%1>m)continue;let y=(b.f+b.v*x)%b.l,E=b.x+b.sa*y,O=b.z+b.ca*y,z=b.y||0,H=b.a||0;if(b.tp===1)z=ds(O);else if(b.tp>1){let N=b.tp===2?Cu:Ru,D=N(O+.1)-N(O);E+=N(O),H=Math.atan2(D*b.ca,.1*b.ca)}let V=E-M,j=z-S,fe=O-_,re=V*V+j*j+fe*fe;if(re>A)continue;let Ae=!0;for(let N=0;N<5;N++){let D=g[N];if(D.normal.x*E+D.normal.y*(z+.05)+D.normal.z*O+D.constant<-c){Ae=!1;break}}if(!Ae)continue;let K=p[re>I?p.length-1:re>C?1:0],Z=K.n++*4,J=K.A.array,ue=K.B.array,Re=K.Q.array;J[Z]=E,J[Z+1]=z,J[Z+2]=O,J[Z+3]=H,ue[Z]=b.f,ue[Z+1]=b.v>.001?1:0,ue[Z+2]=b.s,ue[Z+3]=0,Re[Z]=b.cr[0],Re[Z+1]=b.cr[1],Re[Z+2]=b.cr[2],Re[Z+3]=b.k}for(let w of p)if(w.g.instanceCount=w.n,w.o.visible=w.n>0,w.n)for(let b of[w.A,w.B,w.Q])b.clearUpdateRanges(),b.addUpdateRange(0,w.n*4),b.needsUpdate=!0},d}function Dg(){let s=to("#fff",{roughness:.9});s.onBeforeCompile=n=>{l0(n),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float molh;${c0}${Ct}float fx(float d,float w,float f){return 1.-smoothstep(w-f,w+f,abs(d));}`).replace("#include <color_fragment>",`{vec2 fw=fwidth(wq)+1e-5;float u=mod(wq.x+${ps/2},${ps}.)-${ps/2},v=mod(wq.y-${an}.+${di/2},${di})-${di/2},f=max(fw.x,fw.y);bool cp=wq.y>${Ut}.&&wq.y<${fi}.&&abs(wq.x)<17.;if(cp)v=9.;
 float av=1.-smoothstep(.95-f,.95+f,abs(u)),ru=1.-smoothstep(.30-f,.30+f,abs(v)),as=max(av,ru);float det=1.-smoothstep(.004,.03,f);
 vec3 a=vec3(.150,.150,.150)*(.80+.45*fbm(wq*1.7))*(1.+.35*(n2(wq*95.)-.5)*det);float rem=step(.80,n2(floor(wq*vec2(1.1,.45))+7.));a*=1.-.22*rem*step(.2,n2(wq*.7));a*=1.-.18*smoothstep(.42,.58,n2(wq*vec2(9.,.35)));
 molh=as*smoothstep(.52,.74,fbm(wq*.9+4.));
 float cz=av*ru,fa=0.;float gst=smoothstep(.25,.7,n2(wq*13.))*.5+.5;fa=max(fa,fx(abs(u)-.47,.011,fw.x)*step(.5,fract(wq.y*2.4))*step(.62,abs(v)));fa=max(fa,fx(abs(v)-.45,.085,fw.y)*step(.5,fract(wq.x*7.2))*av);fa=max(fa,fx(abs(u)-1.13,.10,fw.x)*step(.5,fract(wq.y*7.2))*ru);fa=max(fa,fx(abs(v)-.60,.016,fw.y)*av);
 vec3 c=mix(a,vec3(.70,.70,.67),fa*gst*as);float am=max(fx(abs(u)-.016,.006,fw.x),0.)*step(.62,abs(v))*av;c=mix(c,vec3(.72,.50,.06),am*gst);
 float bu=length(vec2(u-.29,mod(wq.y+1.1,2.6)-1.3));c=mix(c,vec3(.05)*(1.+step(.5,fract(bu*90.))),(1.-smoothstep(.028,.030+f,bu))*av);
 vec2 l=wq/.088,lw=fwidth(l),lg=fract(l);float ju=max(1.-smoothstep(.02,.03+lw.x,min(lg.x,1.-lg.x)),1.-smoothstep(.02,.03+lw.y,min(lg.y,1.-lg.y)))*(1.-smoothstep(.3,.8,max(lw.x,lw.y)));vec3 cal=vec3(.40,.385,.36)*(.80+.28*h2(floor(l*.5))*det+.24*fbm(wq*2.))*(1.-.35*ju);cal*=1.-.35*smoothstep(.72,.8,n2(wq*31.))*det;
 float mf=max(fx(abs(u)-.965,.016,fw.x)*step(.30,abs(v)),fx(abs(v)-.312,.014,fw.y)*step(.95,abs(u)));cal=mix(cal,vec3(.56,.55,.52),mf);c=mix(cal,c,as);c*=1.-.45*fx(abs(u)-.94,.02,fw.x)*step(.3,abs(v));diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.92,.16,molh);`).replace("#include <aomap_fragment>","{vec3 w3=vec3(wq.x,0.,wq.y);float sb=1.-.94*sombraAv(w3);reflectedLight.directDiffuse*=sb;reflectedLight.directSpecular*=sb;reflectedLight.indirectDiffuse*=mix(.72,1.,sb);}")};let t=new Le(new gt(96,176).rotateX(-Math.PI/2),s);return t.position.set(0,0,an-1.4+88),t.receiveShadow=!0,t}function Lg(){let s=to("#fff",{roughness:1});s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
 varying vec2 wq;float ag;${Ct}${Pg}float lago(vec2 p){vec2 q=(p-vec2(1.6,172.))/vec2(5.4,12.);float a=atan(q.y,q.x);return length(q)-1.-.18*sin(a*3.+1.)-.08*sin(a*7.);}`).replace("#include <color_fragment>",`{float f=length(fwidth(wq));float g=fbm(wq*.55),h=n2(wq*26.);vec3 c=mix(vec3(.105,.170,.040),vec3(.235,.285,.075),g);c=mix(c,vec3(.36,.27,.09),smoothstep(.50,.78,fbm(wq*.8+9.))*.55);c*=.78+.44*h;c*=.94+.1*step(.5,fract((wq.x+wq.y*.6)*.55));float fo=step(.93,h2(floor(wq*22.)))*(1.-smoothstep(.01,.05,f));c=mix(c,vec3(.62,.30,.07),fo*.8);
 float d=min(abs(wq.x-cam1(wq.y))-.20,abs(wq.x-cam2(wq.y))-.20);d=min(d,abs(wq.y-155.-1.2*sin(wq.x*.35))-.16);d=min(d,abs(wq.y-191.-1.4*sin(wq.x*.3+2.))-.17);d=min(d,abs(length((wq-vec2(1.2,154.5))/vec2(1.,.8))-1.4)-.22);d=min(d,length(wq-vec2(1.2,154.5))-.62);d=min(d,max(abs(wq.x-.55)-.27,max(142.4-wq.y,wq.y-154.)));d=min(d,length(wq-vec2(1.57,149.))-.60);d=min(d,min(abs(abs(wq.x)-16.3)-.16,abs(wq.y-142.4)-.2));
 vec3 ca=vec3(.47,.43,.36)*(.85+.25*n2(wq*9.))*(1.-.12*step(.94,fract(wq.y*7.)));float cm=1.-smoothstep(-f,f+.01,d);c=mix(c,mix(vec3(.17,.12,.06),ca,cm),max(cm,1.-smoothstep(.02,.10,d)));
 float L=lago(wq);c=mix(c,vec3(.30,.25,.17)*(.7+.6*h),1.-smoothstep(.0,.035,L));ag=1.-smoothstep(-.004-f*.05,.004,L);c=mix(c,vec3(.022,.050,.046)+vec3(.03,.035,.02)*smoothstep(-.18,0.,L),ag);diffuseColor.rgb=c;}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(1.,.07,ag);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(ag>.0){vec2 e=vec2(n2(wq*7.)-.5,n2(wq*7.+9.)-.5)*.035;normal=normalize(mix(normal,normalize(normal+(viewMatrix*vec4(e.x,0.,e.y,0.)).xyz),ag));}`)};let t=new Le(new gt(34,fi-Ut).rotateX(-Math.PI/2),s);return t.position.set(0,.012,(Ut+fi)/2),t.receiveShadow=!0,t}function Ug(){let s=new at,t=Jr("#b59b7c",[.34,.17]),n=[],i=[],r=22,o=46,a=1.3,c=new Gt([[-1.75,-1.6],[1.75,-1.6],[1.62,6.6],[-1.62,6.6]].map(g=>new Ce(...g)));for(let g of[-.66,.66]){let m=new ns,M=.5;m.moveTo(g-M,.95),m.lineTo(g+M,.95),m.lineTo(g+M,4.05),m.quadraticCurveTo(g+M*.95,4.75,g,5.25),m.quadraticCurveTo(g-M*.95,4.75,g-M,4.05),m.lineTo(g-M,.95),c.holes.push(m)}for(let g of[r,o]){let m=new sn(c,{depth:.95,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:10}),M=new Le(m,t);M.position.set(0,0,g-.475),M.castShadow=M.receiveShadow=!0,s.add(M);for(let[S,_,A,C]of[[3.7,.16,1.35,6.6],[3.95,.14,1.55,6.76],[3.5,.3,1.2,6.9],[4,.5,1.5,.45],[4.5,1.1,2,-1.2]]){let I=new Le(new Ee(S,_,A),t);I.position.set(0,C+_/2,g),I.castShadow=I.receiveShadow=!0,s.add(I)}for(let S of[-1.55,0,1.55])for(let _ of[1,-1]){let A=new Le(new Ee(.24,5.9,.18),t);A.position.set(S*.98,3.55,g+_*.53),A.castShadow=!0,s.add(A)}}let l=(g,m,M,S,_)=>{for(let A of[-a,a]){let C=[];for(let I=0;I<=30;I++){let w=I/30;C.push(ke(A,dn(m,S,w)-_*4*w*(1-w),dn(g,M,w)))}i.push(Je(new In(new Pn(C),40,.038,7),"#5d544c"));for(let I=1;I<60;I++){let w=dn(g,M,I/60),b=I/60,y=dn(m,S,b)-_*4*b*(1-b),E=ds(w)+.05;y>E+.06&&i.push(Je(new Ee(.009,y-E,.009),"#6a625a",Ke(A,(y+E)/2,w)))}}};l(r,6.7,o,6.7,4.75),l(7,1.55,r,6.7,.5),l(o,6.7,61,.9,.5);for(let g of[r,o])for(let m of[1,-1])for(let M of[-a,a])for(let S=1;S<10;S++){let _=ke(M,6.6,g),A=ke(M,ds(g+m*S*.95)+.08,g+m*S*.95),C=A.clone().sub(_);i.push(Je(new Ne(.006,.006,C.length(),4),"#6f675f",new it().compose(_.add(A).multiplyScalar(.5),new Ht().setFromUnitVectors(ke(0,1,0),C.normalize()),ke(1,1,1))))}let h="#7d6a55";for(let g=6;g<67;g+=.62){let m=ds(g),M=ds(g+.62),S=Math.atan2(M-m,.62);for(let _ of[-a,a,-.05,.05]){let A=Math.abs(_)>1;n.push(Je(new Ee(A?.03:.018,.02,.63),h,Ke(_,(m+M)/2+(A?.17:.07),g+.31,-S))),A&&n.push(Je(new Ee(.03,.03,.63),h,Ke(_,(m+M)/2+.02,g+.31,-S)),Je(new Ee(.014,.18,.018),h,Ke(_,m+.09,g)),Je(new Ee(.01,.012,.64),h,Ke(_,(m+M)/2+.09,g+.31,-S+.25)))}n.push(Je(new Ee(2.7,.07,.06),"#5c5046",Ke(0,m-.08,g)))}for(let g=9;g<62;g+=3.1)for(let m of[-1.24,1.24]){let M=ds(g);n.push(Je(new Ne(.007,.01,.5,6),"#2f3a3a",Ke(m,M+.25,g)),Je(new tt(.024,8,6),"#fff0c8",Ke(m,M+.52,g)))}for(let g=58;g<66;g+=2.4)n.push(Je(new Ee(2.3,ds(g),.3),"#9b8468",Ke(0,ds(g)/2-.08,g)));let f=qt(n,{roughness:.7}),u=qt(i,{roughness:.5,metalness:.3});f.castShadow=u.castShadow=f.receiveShadow=!0,s.add(f,u);let d=new gt(2.62,62,1,124).rotateX(-Math.PI/2);d.translate(0,0,37);let p=d.attributes.position;for(let g=0;g<p.count;g++)p.setY(g,ds(p.getZ(g))+0);d.computeVertexNormals();let x=to("#fff",{roughness:.85,side:ut});x.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec2 wq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 wq;`+Ct).replace("#include <color_fragment>","{vec2 f=fwidth(wq)+1e-5;float x=abs(wq.x);vec3 a=vec3(.12,.122,.126)*(.8+.4*fbm(wq*2.2))*(1.-.2*n2(wq*vec2(11.,.4)));float fa=(1.-smoothstep(.010,.010+f.x,abs(x-.47)))*step(.5,fract(wq.y*2.4))+(1.-smoothstep(.008,.008+f.x,abs(x-.93)))+(1.-smoothstep(.007,.007+f.x,abs(x-.10)));a=mix(a,vec3(.72,.71,.66),min(fa,1.)*.85);float jt=1.-smoothstep(.01,.01+f.y,abs(fract(wq.y/3.1)-.5)*3.1);a*=1.-.5*jt;vec3 md=vec3(.36,.27,.18)*(.75+.4*h2(vec2(floor(wq.y*14.),1.)))*(1.-.5*step(.92,fract(wq.y*14.)));diffuseColor.rgb=mix(a,md,smoothstep(.97,.975,x));}")};let v=new Le(d,x);return v.receiveShadow=!0,s.add(v),s}function h0(s,t,n){let i=t||n,r=new Wt,o=ke(-.02,.5,-.8).normalize(),a="#dfcdb8";r.fog=new Si(a,60,300);let c=qn("#2e6db3","#9dbbd8",a,o,"#ffdca6");r.add(c);let l=rr("#15465a","#a3bccd",o,"#ffe2b0",a,230);l.position.set(0,-.9,60),r.add(l);{let R=new Wt;R.add(qn("#2e6db3","#a9c2da","#75695c",o,"#ffdca6")),r.environment=new ai(s).fromScene(R,0,.1,2e3).texture,r.environmentIntensity=.62}r.add(new Wn("#d8e0ec","#7d6a55",.95));let h=new Ui("#ffd7a2",4),f=t?2048:4096;h.castShadow=!0,h.shadow.mapSize.set(f,f),h.shadow.autoUpdate=!1,h.shadow.needsUpdate=!0,h.shadow.bias=-4e-4,h.shadow.normalBias=.035,h.target.position.set(0,0,95),h.position.copy(h.target.position).addScaledVector(o,160),r.add(h,h.target);{let R=h.shadow.camera,F=new it().lookAt(h.position,h.target.position,ke(0,1,0)).setPosition(h.position).invert(),q=new ii;for(let $ of[-20,22])for(let ge of[0,15])for(let Pe of[0,196])q.expandByPoint(ke($,ge,Pe).applyMatrix4(F));R.left=q.min.x,R.right=q.max.x,R.bottom=q.min.y,R.top=q.max.y,R.near=1,R.far=340}let u=Cg(41),d=to("#fff",{roughness:.8});r.add(Ln([[-20,-6],[-13,-9],[-6,-5],[-4.5,3],[-7,9],[-14,11],[-20,6]],.7,"#66874a","#a39681",.02));let p=El();p.position.set(-13,0,2),p.scale.setScalar(.6),p.rotation.y=Math.PI+.36,r.add(p),r.add(Ln([[-3,2],[3,-16],[40,-26],[70,-10],[74,20],[40,14],[14,10],[4,10],[-3,9]],.9,"#777566","#8b8175",0));let x=[],v=[],g=[],m=[],M=["#b9a48a","#cbb79a","#8f6250","#c2bcae","#d8cdb8","#7f94a0","#9c6650","#8aa3b2","#a98f72","#ded5c4"],S=.45,_=()=>M[u()*10|0];for(let R=0;R<70;R++){let F=6+u()*50,q=-12+u()*17;F<9&&q>-2||Ei(x,v,u,F,q,1.2+u(),1.2+u(),.8+u()*2.6,_(),0,S)}for(let R=0;R<(i?150:260);R++){let F=R%2?1:-1,q=F*(74+u()*50),$=-40+u()*250;m.push({x:q,y:-.4,z:$,w:3+u()*4,d:3+u()*5,h:1+u()*u()*9,c:_()})}for(let R of[1,-1])m.push({x:R*100,y:-1,z:90,w:60,d:300,h:.9,c:"#7f8168"});r.add(Ln([[-46,64],[-30,63.5],[0,63],[30,63.5],[46,64],[49,100],[49,240],[-49,240],[-49,100]],1,"#777468","#8b8175",-.03),Dg());let A=[[4.95,91.4,2.12],[-13.9,107,1.72],[-4.75,75.8,1.62]],C=[],I=(R,F,q,$,ge,Pe)=>Ei(x,v,u,R,F,q,$,ge,Pe,0,S);for(let R=-5;R<5;R++)for(let F=0;F<33;F++){let q=R*ps+1.4,$=(R+1)*ps-1.4,ge=an+F*di+.48,Pe=ge+di-.96;if(Pe>237||ge>fi+2&&(F+R)%7===3||Pe>Ut&&ge<fi&&$<18&&q>-18)continue;let U=ge<Ut?1:.62,Y=Math.exp(-((ge-100)**2)/900);for(let ee=0;ee<2;ee++){let ce=q;for(;ce<$-.1;){let xe=Math.min(1.15+u()*1.5,$-ce);$-ce-xe<.8&&(xe=$-ce);let Me=ce+xe/2,k=(Pe-ge)/2-.02,_e=ge+k/2+ee*(k+.04);if(ce+=xe,A.some(le=>Math.abs(le[0]-Me)<le[2]+xe/2-.15&&Math.abs(le[1]-_e)<le[2]+k/2-.15))continue;let we=Math.min(Me-q,$-Me)<1.6,Oe=(1.3+u()*2.4+(u()<.36?u()*7*(.45+Y):0)+(we?u()*2.6:0))*U;ge>Ut&&(Oe=1.5+u()*2.2+(u()<.12?u()*4:0)),ge<an+6&&Math.abs(Me)<6&&(Oe=Math.min(Oe,4)),I(Me,_e,xe-.03,k,Oe,_())}}}for(let[R,F,q]of A){let $=Math.floor(R/ps)*ps+1.4,ge=$+ps-2.8;for(let[Pe,U]of[[$,R-q],[R+q,ge]])if(U-Pe>.6)for(let Y of[1,-1])I((Pe+U)/2,F+Y*1.06,U-Pe-.05,2.06,2.6+u()*2.4,_())}let w={value:.09},b=Yn(w,{esc:S,sol:o,loja:1});for(let R of[[5.9,143.5-4],[-7.2,Ut-3.6]])x.push({x:R[0],y:0,z:R[1],w:1,d:1,h:R[0]>0?19:15,c:R[0]>0?"#e4e0d6":"#8fabbb"});{let R=Cl(Yn(w,{esc:.72,sol:o}));R.G.scale.setScalar(.56),R.G.position.set(4.95,0,91.4);let F=Rl(Yn(w,{esc:.72,sol:o}));F.G.scale.setScalar(.6),F.G.position.set(-13.9,0,107);let q=Pl();q.G.scale.setScalar(.5),q.G.position.set(-4.75,0,75.8),r.add(R.G,F.G,q.G)}let y=An(x,b),E=An(v.filter(R=>!R.mi),d,10,!1),O=An(v.filter(R=>R.mi),d,10,!1),z=An(m,Yn(w,{esc:.9,sol:o}),40);z.traverse(R=>R.castShadow=!1),r.add(y,E,O,z);{let R=x.filter(($,ge)=>$.y+$.h<5.5&&$.y+$.h>1.2&&ge%4===0).slice(0,90),F=new nn(Il(),new rt({vertexColors:!0,roughness:.9}),R.length),q=new it;R.forEach(($,ge)=>F.setMatrixAt(ge,q.compose(ke($.x-$.w*.25,$.y+$.h,$.z+$.d*.2),new Ht,ke(.42,.42,.42)))),F.castShadow=!0,F.frustumCulled=!1,r.add(F)}r.add(Ug(),Lg());{let R=[["STUDY IN","THE USA","#0f3f7d","#fff"],["BEM-VINDO","A NOVA YORK","#205B5B","#E2AE53"],["BIENVENIDO","A NUEVA YORK","#8c1d2c","#fff"],["WELCOME","TO NEW YORK","#E2AE53","#133838"],["SAES","Professional Services","#133838","#E2AE53"],["BROADWAY","TONIGHT 8 PM","#26124d","#ffd45e"]];for(let F=0;F<10;F++){let q=R[F%6],$=F%2?1:-1,ge=Rg(74+F*5.2)+2.6+(F%3-1)*.5,Pe=_t(512,320,(ee,ce,xe)=>{let Me=ee.createLinearGradient(0,0,ce,xe);Me.addColorStop(0,q[2]),Me.addColorStop(1,"#"+new Fe(q[2]).multiplyScalar(.55).getHexString()),ee.fillStyle=Me,ee.fillRect(0,0,ce,xe),ee.strokeStyle=q[3],ee.lineWidth=8,ee.strokeRect(14,14,ce-28,xe-28),ee.fillStyle=q[3],ee.textAlign="center",ee.font='700 86px "Exo 2",Arial,sans-serif',ee.fillText(q[0],ce/2,150,ce-70),ee.font='600 48px "Exo 2",Arial,sans-serif',ee.fillText(q[1],ce/2,232,ce-70)}),U=new Le(new gt(1.15,.72),new rt({color:"#111",emissive:"#fff",emissiveMap:Pe,emissiveIntensity:.95,roughness:.4}));U.position.set($*1.33,.95+F%3*.42,ge),U.rotation.y=-$*(Math.PI/2+0)+($>0?-.32:.32)*0,U.rotation.y=$>0?-Math.PI/2-.42:Math.PI/2+.42,r.add(U);let Y=new Le(new Ee(1.2,.77,.05),to("#22272a"));Y.position.copy(U.position).add(ke(Math.sin(U.rotation.y),0,Math.cos(U.rotation.y)).multiplyScalar(-.032)),Y.rotation.y=U.rotation.y,Y.castShadow=!0,r.add(Y)}}{let R=[],F=[],q="#2d4a3c";for(let U=0;U<15;U++){let Y=an+U*di;for(let ee of[1,-1]){let ce=ee*1.03,xe=Y-ee*.4;R.push(Je(new Ne(.01,.014,.42,8),"#3b4446",Ke(ce,.21,xe)),Je(new Ne(.006,.008,.5,6),"#3b4446",Ke(ce-ee*.25,.41,xe,0,0,Math.PI/2)));for(let Me of[.18,.46])R.push(Je(new Ee(.03,.078,.03),"#d79a16",Ke(ce-ee*Me,.365,xe)),Je(new Ne(.009,.009,.034,10).rotateX(Math.PI/2),"#401010",Ke(ce-ee*Me,.39,xe)),Je(new Ne(.009,.009,.034,10).rotateX(Math.PI/2),"#5dffa0",Ke(ce-ee*Me,.342,xe)));F.push(Ke(ce-ee*.02,.455,xe-.02,0,Math.PI)),R.push(Je(new Ne(.01,.013,.045,8),"#b8322a",Ke(ce,.022,Y+1.2)),Je(new tt(.011,8,6),"#b8322a",Ke(ce,.047,Y+1.2)));for(let Me=0;Me<3;Me++)R.push(Je(new Ee(.028,.055,.026),["#c23b2e","#2b61a8","#d9a31c"][Me],Ke(ce,.03,Y+3.3+Me*.036)));R.push(Je(new Ne(.016,.014,.05,10),"#2f3a36",Ke(ce,.026,Y-.44*ee)))}for(let ee of[1.4,3.8])for(let ce of[1,-1])R.push(Je(new Ne(.007,.011,.52,6),"#454d50",Ke(ce*1,.26,Y+ee)),Je(new Ee(.2,.008,.012),"#454d50",Ke(ce*.92,.52,Y+ee)),Je(new Ee(.055,.01,.022),"#fff0cf",Ke(ce*.83,.515,Y+ee)));if(U%3===1){let ee=U%2?1:-1,ce=ee*1.1,xe=Y+2.2;R.push(Je(new Ee(.07,.06,.13),"#d5dadb",Ke(ce,.055,xe)),Je(new Ne(.003,.003,.12,5),"#999",Ke(ce,.13,xe)));for(let Me=0;Me<8;Me++)R.push(Je(new Xt(.095,.035,8,1,!0,Me*.7854,.7854),Me%2?"#e9e4d6":"#c9302a",Ke(ce,.19,xe)))}if(U%4===2){let ee=U%2?-1:1,ce=ee*1.12,xe=Y+.95;for(let Me of[-.05,.05])R.push(Je(new Ee(.006,.055,.24),q,Ke(ce+Me,.03,xe)));R.push(Je(new Ee(.11,.055,.006),q,Ke(ce,.03,xe+.12)),Je(new gt(.095,.23).rotateX(-Math.PI/2),"#0c0d0e",Ke(ce,.004,xe)));for(let Me of[-.05,.05])R.push(Je(new Ne(.004,.004,.11,5),q,Ke(ce+Me,.055,xe-.12)),Je(new tt(.013,8,6),"#4fd08a",Ke(ce+Me,.118,xe-.12)))}}let $=_t(320,64,(U,Y,ee)=>{U.fillStyle="#14623d",U.fillRect(0,0,Y,ee),U.strokeStyle="#fff",U.lineWidth=3,U.strokeRect(5,5,Y-10,ee-10),U.fillStyle="#fff",U.font="700 42px Arial,sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillText("Broadway",Y/2,ee/2+3)}),ge=new nn(new Ee(.16,.032,.004),new rt({map:$,roughness:.5}),F.length);F.forEach((U,Y)=>ge.setMatrixAt(Y,U)),ge.frustumCulled=!1,r.add(ge);let Pe=qt(R,{roughness:.6});Pe.castShadow=!0,Pe.receiveShadow=!0,Pe.frustumCulled=!1,r.add(Pe)}let H=as({longeZ:i?150:164}),V=[];for(let R=0;R<14;R++)for(let F of[.85,1.75,2.65,3.45,4.25])for(let q of[1,-1])u()<.62&&!(q<0&&R>0&&R<4)&&V.push([q*1.06,0,an+R*di+F,.32+u()*.1]);for(let R=0;R<70;R++){let F=-44+R*1.28+u()*.5;Math.abs(F)>1.9&&V.push([F,0,64.7+u()*1.1,.45+u()*.35])}for(let R=0;R<9;R++)for(let F of[1,-1]){let q=143.5+R*1.12+(F>0?.3:0);F>0&&q>146.6&&q<150.3||V.push([ui+F*(.66+R%2*.1),.01,q,1+u()*.18,[1,2,0,3,1,5][(R*2+(F>0))%6]])}let j=(R,F)=>r0(R,F)>.1&&!(Math.abs(R-ui)<1.75&&F<156.8)&&!(Math.abs(R-.4)<1.15&&F>150&&F<163)&&Math.abs(R-Cu(F))>.5&&Math.abs(R-Ru(F))>.5&&Math.abs(F-155-1.2*Math.sin(R*.35))>.42&&Math.abs(F-191-1.4*Math.sin(R*.3+2))>.42&&Math.hypot(R-1.2,F-154.5)>2.1&&!(Math.hypot((R+11)/3.4,(F-166)/6)<1)&&!(Math.hypot((R-12.6)/2.6,(F-160)/5)<1);for(let R=0,F=0;F<(t?520:n?720:1e3)&&R<6e3;R++){let q=-15.8+u()*31.6,$=Ut+2.1+u()*(fi-Ut-3.4);!j(q,$)||Ng(q*.35,$*.35)<.3||(V.push([q,.01,$,.62+u()*.55]),F++)}for(let R=0;R<(i?130:210);R++){let F=-45+u()*90;V.push([F,.01,238.6+u()*(2+11*(1-(F/47)**2)),.8+u()*.8])}r.add(H(V));{let R=Jr("#d9cfbb",[.3,.12]),F=new Gt,q=2;F.moveTo(-q,0),F.lineTo(-q,.12),F.quadraticCurveTo(0,.86,q,.12),F.lineTo(q,0),F.lineTo(1.35,0),F.quadraticCurveTo(0,.92,-1.35,0);let $=new Le(new sn(F,{depth:.34,bevelEnabled:!1,curveSegments:24}),R);$.position.set(-3,0,168.6),$.rotation.y=.35,$.castShadow=$.receiveShadow=!0,r.add($);let ge=[];for(let Me=0;Me<=22;Me++){let k=-q+Me*2*q/22,_e=.12+2*.25*(1-(k/q)**2)*.74+0;for(let we of[.02,.32])ge.push(Je(new Ne(.008,.01,.09,6),"#e4dac6",Ke(k,_e+.04,we)));if(Me<22){let we=k+2*q/22,Oe=.12+.5*(1-(we/q)**2)*.74;for(let le of[.02,.32])ge.push(Je(new Ee(Math.hypot(we-k,Oe-_e)+.01,.016,.024),"#eee6d4",Ke((k+we)/2,(_e+Oe)/2+.09,le,0,0,Math.atan2(Oe-_e,we-k))))}}let Pe=qt(ge);Pe.position.copy($.position),Pe.rotation.copy($.rotation),r.add(Pe);let U=[[0,0],[.6,0],[.62,.07],[.55,.08],[.53,.04],[.12,.04],[.09,.2],[.26,.27],[.27,.3],[.07,.3],[.05,.44],[.14,.48],[.03,.5],[.03,.6],[0,.62]].map(Me=>new Ce(...Me)),Y=new Le(new hn(U,32),R);Y.position.set(1.2,.012,154.5),Y.castShadow=!0,r.add(Y);let ee=new Le(new Li(.53,32).rotateX(-Math.PI/2),to("#4c8390",{roughness:.08,metalness:.3}));ee.position.set(1.2,.066,154.5),r.add(ee);let ce=[];for(let Me=Ut+3;Me<fi-3;Me+=1.5)for(let[k,_e]of[[Cu,1],[Ru,-1]]){let we=k(Me)+_e*.27;r0(we,Me)<.05||ce.push(Je(new Ee(.035,.006,.15),"#6b4a2e",Ke(we,.036,Me)),Je(new Ee(.006,.034,.15),"#6b4a2e",Ke(we+_e*.018,.055,Me)),Je(new Ee(.03,.032,.008),"#2a2e2c",Ke(we,.018,Me+.05)),Je(new Ee(.03,.032,.008),"#2a2e2c",Ke(we,.018,Me-.05)),Je(new Ne(.005,.009,.24,6),"#1f2a27",Ke(we,.12,Me+.5)),Je(new tt(.017,8,6),"#fff3cf",Ke(we,.255,Me+.5)))}for(let Me=143.6;Me<152.6;Me+=1.45)for(let k of[1,-1]){let _e=ui+k*.355,we=Me===143.6?Me:Me-.1;ce.push(Je(new Ee(.035,.005,.17),"#6b4a2e",Ke(_e,.034,we+1)),Je(new Ee(.005,.032,.17),"#6b4a2e",Ke(_e+k*.018,.053,we+1)),Je(new Ee(.03,.032,.007),"#2a2e2c",Ke(_e,.017,we+1.06)),Je(new Ee(.03,.032,.007),"#2a2e2c",Ke(_e,.017,we+.94)),Je(new Ne(.005,.009,.26,7),"#1f2a27",Ke(_e,.13,we+.4)),Je(new tt(.018,9,7),"#fff3cf",Ke(_e,.275,we+.4)),Je(new Ne(.02,.012,.012,8),"#1f2a27",Ke(_e,.293,we+.4)))}for(let Me=0;Me<9;Me++){let k=u()*6.3,_e=.2+u()*.5,we=1.6+Math.cos(k)*5.4*_e,Oe=172+Math.sin(k)*12*_e;ce.push(Je(new tt(.075,10,5,0,6.3,1.57,1.57),["#a8542f","#e9e4d8","#2f6b62"][Me%3],Ke(we,.045,Oe,0,k,0,[.8,.55,2.1])),Je(new Vn(.014,.03,3,6),["#c9402f","#2b5fa5"][Me%2],Ke(we,.07,Oe)))}let xe=qt(ce);xe.castShadow=!0,xe.receiveShadow=!0,r.add(xe)}let fe=[],re=[],Ae=[],K=[],Z=[],J=["#f4f4f2","#1b1d20","#7d858a","#a11f22","#20406e","#c9cdd0","#30363a","#e9e6df","#5b1f28","#33564a"],ue=(R,F)=>{let q=u();q<.36?re.push({...R,c:"#f0ac12"}):q<.7?Ae.push({...R,c:J[u()*10|0]}):q<.955||F?K.push({...R,c:J[u()*10|0]}):Z.push({...R,c:"#eef0f1"})},Re=Ut-.6-6;for(let[R,F]of[[-.28,1.55],[-.7,1.15],[.28,1.45],[.7,1.05]])for(let q=0;q<Re-.8;q+=.62+u()*1.1)ue({x:R,z:R<0?6:Ut-.6,a:R<0?0:Math.PI,tp:1,v:F,f:q,l:Re},R===-.7);for(let R of[-3,-2,-1,1,2,3])for(let[F,q]of[[-.28,1.5],[-.7,1.1],[.28,1.4],[.7,1]]){let $=Math.abs(R)<2?Ut-an:fi-an;for(let ge=0;ge<$;ge+=1.1+u()*2.2)ue({x:R*ps+F,z:F<0?an:an+$,a:F<0?0:Math.PI,v:q,f:ge,l:$})}for(let R=0;R<15;R++)for(let F of[1,-1])for(let q=0;q<9;q++)u()<.8-q*.05&&ue({x:F*(1.42+q*.4+u()*.04),z:an+R*di-F*.15,a:-F*Math.PI/2},1);let N={roughness:.16,metalness:.28,envMapIntensity:1.25};for(let[R,F]of[[[Ll("taxi"),Ul("taxi"),oa("taxi")],re],[[Ll("sedan"),Ul("sedan"),oa("sedan")],Ae],[[Ll("suv"),Ul("suv"),oa("suv")],K],[[xu(1),xu(0),oa("onibus")],Z]])fe.push(Au(R,F,{mata:N,perto:t?3.4:i?4.2:5.2,meio:i?14:18,longe:62,raio:.25}));{let R=[[],[]],F=[],q=["#23282d","#7b2f2b","#2f4a6b","#c9b48c","#51603e","#8c8f92","#d9d4c8","#b0532c","#3a2f45","#c9403a","#1f5e5e","#e0b04a"],$=(U,Y)=>R[Y??u()*2|0].push({c:q[u()*12|0],k:u(),s:.86+u()*.24,...U});for(let U=0;U<620;U++){let Y=u()<.5?1:-1,ee=u()<.5;$({x:Y*(1.1+u()*.23),z:ee?an:Ut,a:ee?0:Math.PI,v:.085+u()*.06,f:u()*(Ut-an),l:Ut-an})}for(let U=0;U<14;U++)for(let Y of[1,-1]){for(let ee=0;ee<5;ee++)$({x:Y*(1+u()*.14),z:an+U*di+(u()<.5?1:-1)*(.38+u()*.14),a:-Y*Math.PI/2+(u()-.5)*.8});for(let ee=0;ee<2;ee++)$({x:Y*(1.12+u()*.2),z:an+U*di+.7+u()*3.6,a:u()*6.3})}for(let U=0;U<110;U++){let Y=u()<.5?1:-1,ee=u()<.5;$({x:Y*(1.02+u()*.2),z:ee?6:66,a:ee?0:Math.PI,tp:1,v:.09+u()*.05,f:u()*60,l:60})}let ge=fi-Ut-2;for(let U=0;U<230;U++){let Y=u()<.5,ee=u()<.5?2:3;$({x:(u()-.5)*.3,z:Y?Ut+1:fi-1,a:Y?0:Math.PI,tp:ee,v:.08+u()*.08,f:u()*ge,l:ge})}for(let U=0;U<44;U++){let Y=u()<.5;$({x:ui+(Y?-1:1)*(.05+u()*.16),z:Y?Ut+1.6:lr,a:Y?0:Math.PI,v:.07+u()*.05,f:u()*(lr-Ut-1.6),l:lr-Ut-1.6})}for(let U=0;U<34;U++){let Y=U<14,ee=u()<.5,ce=Y?lr-Ut-1.6:ge,xe={z:ee?Ut+(Y?1.6:1):Y?lr:fi-1,a:ee?0:Math.PI,tp:Y?0:U%2?2:3,v:.072,f:u()*ce,l:ce,s:.95},Me=Y?ui+(ee?-.14:.14):0;$({...xe,x:Me-.021},0),$({...xe,x:Me+.021,s:.88},1)}for(let U=0;U<44;U++){let Y=u()*6.3,ee=.78+u()*.9;$({x:1.2+Math.cos(Y)*ee,z:154.5+Math.sin(Y)*ee*.8,a:Y+1.6})}for(let U=0;U<50;U++)$({x:-11+(u()-.5)*5,z:166+(u()-.5)*9,a:u()*6.3});let Pe=["#b3262b","#205B5B","#E2AE53","#2b61a8","#e9e6df","#3a3f42","#d1495b"];for(let U=0;U<58;U++){let Y=U<16,ee=u()<.5,ce=Y?lr-Ut-1.6:ge;F.push({x:Y?ui+(ee?-.055:.055):ee?-.08:.08,z:ee?Ut+(Y?1.6:1):Y?lr:fi-1,a:ee?0:Math.PI,tp:Y?0:U%2?2:3,v:.55+u()*.3,f:u()*ce,l:ce,c:Pe[U%7],k:u(),s:1})}R.forEach((U,Y)=>fe.push(Au([vu(Y,!0),vu(Y,!1),$d()],U,{tipo:1,mata:{roughness:.85},perto:t?2.4:i?2.8:3.6,meio:9,longe:i?24:30,raio:.12}))),fe.push(Au([yu(!0),yu(!1)],F,{tipo:2,mata:{roughness:.5},perto:t?2.6:4,longe:34,raio:.12}))}fe.forEach(R=>r.add(R));{let R=[],F=($,ge,Pe,U,Y=1)=>{for(let ee of _u[$]())R.push(ee.applyMatrix4(Ke(ge,.013,Pe,0,U,0,Y)))};for(let[$,ge]of[[146.4,-1],[149.3,1],[151.6,-1],[144.6,1]])F("banco",ui+ge*.335,$,-ge*Math.PI/2);F("abraco",ui-.42,148.2,.7),F("abraco",ui+.5,151.9,2.1),F("abraco",2.75,154.2,1.2),F("pedido",.02,153.25,1.25),F("piquenique",ui-1.05,150.4,.5),F("piquenique",ui+1.25,147.2,2.2),F("piquenique",-1.6,156.9,1.1),r.add(Qr(R));let q=Jd();q.position.set(ui+1.02,.012,149),q.rotation.y=Math.PI+.26,q.scale.setScalar(.86),r.add(q)}let D=[[.1,163.4,.7],[1.9,165.2,-1.2],[-.9,166.6,2],[3.1,168.5,.2],[1,172.5,1.5]].map(([R,F,q])=>{let $=Qr(_u.barco());return $.position.set(R,.012,F),$.rotation.y=q,$.scale.setScalar(1.12),r.add($),$}),G=document.documentElement.lang==="es",ie=Kd("SAES PROFESSIONAL SERVICES",G?"Su futuro comienza aqu\xED":"O seu futuro come\xE7a aqui");ie.traverse(R=>R.castShadow=!1),r.add(ie);let ye=[[fs("#f6f7f5","#205B5B",1.7),(R,F)=>[F?-6.4+2.3*(R-1.6):-9+5.2*(R-1.6),17.6+1.2*Math.sin(R*.8)]],[fs("#16323c","#E2AE53",1.35),R=>[4.6+1.1*Math.sin(R*.55),9+7.4*(R-1.4)]],[fs("#b8322a","#f6f7f5",1.35),R=>[-5.2+1.2*Math.sin(R*.7+1),54-6.5*(R-1.5)]]];ye.forEach(([R])=>{R.traverse(F=>F.castShadow=!1),r.add(R)});let he=[],Te=Oi();for(let R=0;R<24;R++){let F=new Zt(new Jt({map:Te,color:"#f1e6d6",transparent:!0,depthWrite:!1}));r.add(F),he.push({s:F,x:[.88,-.86,.9][R%3],z:[80.6,92.4,103][R%3],f:R/24*3+u(),r:u()})}let De=[];for(let R=0;R<6;R++){let F=R<2,q=F?[Je(new Ee(.9,.36,3.2),"#d9772f"),Je(new Ee(.8,.3,2.8),"#e8842f",Ke(0,.33,0)),Je(new Ee(.82,.09,2.6),"#1d2a30",Ke(0,.36,0)),Je(new Ee(.5,.18,.5),"#f3efe6",Ke(0,.56,1)),Je(new Ne(.09,.09,.4,8),"#2b2f31",Ke(0,.68,-.3))]:[Je(new tt(.16,10,6,0,6.3,1.57,1.57),"#f4f2ec",Ke(0,.1,0,0,0,0,[.8,.8,2.6])),Je(new Ne(.008,.01,1.1,5),"#ddd",Ke(0,.6,.05)),Je(new Ne(.001,.3,1,3,1).scale(.05,1,1),"#fbfaf5",Ke(0,.62,-.16))],$=qt(q,{side:ut});$.position.set(F?6+R*9:-9+R*5,-.76,[24,40,16,30,38,50][R]),$.rotation.y=F?1.35:.6*R,r.add($),De.push($)}let L=Dn();L.traverse(R=>R.castShadow=!1),r.add(L);let te=ke(-Math.sin(.36),0,-Math.cos(.36)),ae=ke(-13,7.93,2),X=[[0,ke(-2.6,9.6,-18),ke(-9.4,5.2,6)],[1,ke(-3.6,8.8,-15),ke(-10.4,5.4,5)],[1.7,ke(-4.6,7.9,-10.6),ke(-10.4,5.4,7)],[2.4,ke(-4.4,6.9,-5),ke(-6.6,5.8,14)],[3.2,ke(-2,5.4,3.2),ke(-.6,5.4,26)],[4.4,ke(.35,3.5,12.4),ke(.2,4.3,33)],[5.2,ke(.64,2.48,23),ke(.3,3.5,50)],[6,ke(.58,2.5,37),ke(.2,3.7,64)],[6.8,ke(.62,2.3,49),ke(.1,2.4,72)],[7.6,ke(.15,1.25,63.5),ke(0,1,84)],[8.5,ke(-.8,.34,73),ke(-.55,.5,88)],[9.5,ke(-.905,.215,79.4),ke(-.62,.42,92)],[10.2,ke(-.58,.86,82),ke(-.1,.25,90)],[10.9,ke(-.25,2.9,87),ke(0,-.2,93.6)],[11.6,ke(-.1,4.9,97.5),ke(.1,1.3,111)],[12.2,ke(-.1,6.6,115),ke(.3,3,143)],[13,ke(.12,3.3,129.5),ke(.6,.7,148)],[13.8,ke(.4,.72,139.6),ke(.95,.52,149)],[14.6,ke(.5,.4,144.4),ke(1,.4,152)],[15.5,ke(.44,.33,149.3),ke(.82,.3,155.5)],[16.3,ke(-.05,.62,154),ke(.7,.45,165)],[17,ke(.1,1.5,160.5),ke(.9,3.2,176)],[19.6,ke(.5,9,190),ke(6,12,214)]],Q=(R,F,q)=>{let $=0;for(;$<R.length-2&&F>R[$+1][0];)$++;let[ge,Pe]=[R[$],R[$+1]],U=R[Math.max(0,$-1)],Y=R[Math.min(R.length-1,$+2)],ee=Pe[0]-ge[0],ce=s0((F-ge[0])/ee),xe=Pe[q].clone().sub(U[q]).multiplyScalar($?ee/(Pe[0]-U[0]):ee/(Pe[0]-ge[0])*.4),Me=Y[q].clone().sub(ge[q]).multiplyScalar(ee/(Y[0]-ge[0])),k=ce*ce,_e=k*ce;return ge[q].clone().multiplyScalar(2*_e-3*k+1).addScaledVector(xe,_e-2*k+ce).addScaledVector(Pe[q],3*k-2*_e).addScaledVector(Me,_e-k)},be=[[7.6,ke(-.75,30,12)],[9.6,ke(-1.1,30,26)],[10.5,ke(-1.1,30,37.5)],[10.95,ke(-1.1,30,44)],[11.4,ke(-1.1,30,53)],[12.8,ke(-.9,23,70)],[14.6,ke(-.8,15.2,92)],[15.9,ke(.2,12.6,120)],[16.6,ke(.8,12.2,141)],[17.1,ke(1.1,12.3,157)],[17.9,ke(1.4,12.8,183)],[18.7,ke(1.4,13,210)],[19.6,ke(1.4,12.9,238)],[20.6,ke(1.4,11.6,271)],[21.6,ke(1.4,8.6,305)]],Se=R=>{if(R>=6.8)return Q(be,R,1);let F=Q(X,R,1),q=Q(X,R+.06,1).sub(Q(X,R-.06,1)).setY(0).normalize(),$=dn(8.6,6.4,Mn(.4,2.3,R)),ge=dn(dn(-.9,.9,Mn(.6,1.8,R)),.3,Mn(1.9,3,R)),Pe=ke(F.x+q.x*$-q.z*ge,F.y-dn(1.5,1.25,Mn(.4,2.3,R)),F.z+q.z*$+q.x*ge),U=Q(X,R,2).sub(F).normalize(),Y=F.clone().addScaledVector(U,dn(6.6,3,Mn(2,3.5,R)));return Y.y-=dn(.95,.42,Mn(2.1,3.5,R)),Pe.lerp(Y,Mn(1.6,2.5,R))},Ie=[],We=[];{let R=new Map;L.traverse(F=>{if(F.isSprite||F.isPoints){We.push(F);return}if(!F.isMesh)return;let q=$=>{if(!R.has($)){let ge=$.clone();ge.onBeforeCompile=$.onBeforeCompile,Object.hasOwn($,"customProgramCacheKey")&&(ge.customProgramCacheKey=$.customProgramCacheKey),ge.transparent=!0,ge.depthWrite=!0,R.set($,ge),Ie.push([ge,$.opacity])}return R.get($)};F.material=Array.isArray(F.material)?F.material.map(q):q(F.material)})}pu(r);let $e=new Ts,B=new it,T=yt,ne=1,de={};return{S:r,aviao:L,luz:h,nivel(R){ne=R},pos:Se,quadro(R,F,q,$){let ge=Q(X,R,1),Pe=Q(X,R,2),U=Se(R),Y=Se(R+.05),ee=Y.clone().sub(U),ce=Se(R+.35).sub(Se(R+.3)),xe=Mn(17.2,19.4,R),Me=Math.atan2(ee.x,ee.z)-Math.atan2(ce.x,ce.z),k=Mn(16.5,18.9,R);ge.lerp(U.clone().add(ke(-4.4,2.5,-9.6)),k),Pe.lerp(U.clone().add(ke(9,-1.6,15)),k);{let le=1-Mn(.05,1.7,R);le>0&&(ge.y+=46*le*le,ge.z-=16*le*(1-le)+5*le,Pe.lerp(ke(-7.5,0,16),le*.7))}if(F.position.copy(ge),F.up.set(Math.sin(q*.7)*.004*(1-k),1,0),F.lookAt(Pe),F.updateMatrixWorld(),L.position.copy(U),L.rotation.order="YXZ",L.rotation.set(dn(-Math.atan2(ee.y,Math.hypot(ee.x,ee.z))*.7,-.05,xe),dn(Math.atan2(ee.x,ee.z),0,xe),dn(s0(Me*(R<6.8?1.1:2.4),R<6.8?-.2:-.45,R<6.8?.2:.45),0,xe)),R>1.6&&R<6.8){let le=Pe.clone().sub(ge).normalize(),pe=Mn(1.6,2.5,R),Ge=L.rotation;Ge.y+=Math.atan2(Math.sin(Math.atan2(le.x,le.z)-Ge.y),Math.cos(Math.atan2(le.x,le.z)-Ge.y))*pe,Ge.x=dn(Ge.x,-Math.asin(le.y),pe),Ge.z*=1-pe*.8}L.userData.estado(q,{farol:1,gear:xe,flap:xe});{let le=Mn(12.5,13.5,R);sr(U,L.rotation.y,ke(dn(.04,.16,le),1,-dn(1.6,2.2,le)),dn(3.3,5,le),R>15?0:-9)}let _e=U.x-o.x/o.y*U.y,we=U.z-o.z/o.y*U.y;{let le=R>6.8?1:1-Mn(2.3,3.35,R);L.visible=le>.01,Ie.forEach(([Ge,je])=>{Ge.opacity=je*le});let pe=R>6.8?1:1-Mn(1.5,2.3,R);We.forEach(Ge=>{let je=Ge.userData.b||(Ge.userData.b=Ge.scale.clone());Ge.scale.copy(je).multiplyScalar(Math.max(pe,.001)),pe<.01&&(Ge.visible=!1)})}Ig.r.value.set(_e,3.4,we+5.5,L.rotation.y),$e.setFromProjectionMatrix(B.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse));for(let le of fe)le.userData.passo(q,F,$e.planes,ne);l.material.uniforms.t.value=q,c.position.copy(F.position),De.forEach((le,pe)=>le.position.y=-.76+Math.sin(q*1.3+pe)*.02),D.forEach((le,pe)=>{le.position.y=.014+Math.sin(q*1.6+pe)*.003,le.rotation.z=Math.sin(q*1.2+pe*2)*.025}),O.visible=ge.y>1.5&&(R<1||R>7),ie.visible=R<5,ie.visible&&($?ie.position.set(5.3+(R-3)*.9,10+Math.sin(R*1.1)*.08,27):ie.position.set(3.6+(R-2.75)*5.4,8.15+Math.sin(R*1.1)*.08,17),ie.rotation.y=Math.PI/2,ie.userData.passo(q)),ye.forEach(([le,pe])=>{if(le.visible=R<7.4,!le.visible)return;let[Ge,je]=pe(R,$),[vt,dt]=pe(R+.05,$);le.position.set(Ge,-.84,je),le.rotation.y=Math.atan2(vt-Ge,dt-je),le.userData.passo(q)});let Oe=R>6&&R<12.5;he.forEach(le=>{if(le.s.visible=Oe,!Oe)return;let pe=(q*.35+le.f)%1;le.s.position.set(le.x+Math.sin(pe*3+le.r*6)*.05,.02+pe*.75,le.z+pe*.2),le.s.scale.setScalar(.1+pe*.55),le.s.material.opacity=.3*(1-pe)*Mn(0,.15,pe)})}}}function Ng(s,t){return .5+.5*Math.sin(s*1.7+Math.sin(t*1.3)*1.4)*Math.cos(t*1.1-Math.sin(s*.9))}var Bs=4.05,jn=9.75,mi=jn+o0,la=.75,$t=mi+7,pi=$t+2.5,Ol=$t+5,Bg=[[.4,0],[4.9,1],[7.3,2],[10.4,-1],[mi+.9,3],[$t-.65,-1]],Fg=()=>{let s=new zt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{q:{value:null},k:{value:0},a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ct+"varying vec2 v;uniform sampler2D q;uniform float k,a;void main(){float f=fbm(vec2(v.x*a*1.6,v.y*3.2)+vec2(k*.5,2.));gl_FragColor=vec4(texture2D(q,v).rgb,1.-smoothstep(f*.42,f*.42+.58,k));}"}),t=new Wt,n=new Le(new gt(2,2),s);return n.frustumCulled=!1,t.add(n),{s:t,m:s,x:null}},f0=(s,t)=>new Promise((n,i)=>{if(window[s])return n();let r=document.createElement("script");r.src=(window.BASE||"")+"js/"+t+".js?v=21",r.onload=n,r.onerror=i,document.head.append(r)}),u0=()=>f0("TERRA","terra").then(()=>Promise.all(["dia","agua","nuvens"].map(s=>new ko().loadAsync(window.TERRA[s])))).then(([s,t,n])=>{s.colorSpace=cn;for(let i of[s,t,n])i.anisotropy=8,i.wrapS=bs;return{dia:s,agua:t,nuvens:n}});function Og(s,{onCaption:t=()=>{},onEnd:n=()=>{},onCarga:i=()=>{},onPerda:r=()=>{},direto:o=!1,parado:a=!1,saida:c="sp"}={}){let l=new yl({antialias:!0,powerPreference:"high-performance"}),h=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75);l.setPixelRatio(h),l.toneMapping=Pc,l.toneMappingExposure=1,l.shadowMap.enabled=!0,l.shadowMap.type=Sc,l.autoClear=!1,s.appendChild(l.domElement);let f=Fg(),u=new gn(38,1,.02,1500),d=null,p=null,x=null,v=null,g=!0,m=!1,M=0,S=0,_=0,A=-2,C=!1,I=0,w=[],b=0,y="",E=0,O=h,z=!!window.__fraca||/Intel|Mali|Adreno|PowerVR|Iris|UHD/i.test((U=>{let Y=U.getExtension("WEBGL_debug_renderer_info");return Y?U.getParameter(Y.UNMASKED_RENDERER_WEBGL):""})(l.getContext())),H=null,V=0,j=0,fe=0,re=!0,Ae=()=>{let U=s.clientWidth||innerWidth,Y=s.clientHeight||innerHeight;if(!H){u.clearViewOffset(),l.setScissorTest(!1);return}let{x:ee,y:ce,w:xe,h:Me,k}=H,_e=2*Y*.5*Math.tan(Math.asin(1/u.position.length()))/Math.tan(u.fov*Math.PI/360),we=Math.min(xe,Me)*.9/_e,Oe=Math.pow(we,k);u.setViewOffset(U*Oe,Y*Oe,U*Oe/2-ee-xe/2,Y*Oe/2-ce-Me/2,U,Y),l.setScissorTest(!0),l.setScissor(Math.max(0,ee-2),Math.max(0,Y-ce-Me-2),xe+4,Me+4)},K=()=>{let U=s.clientWidth||innerWidth,Y=s.clientHeight||innerHeight;l.setSize(U,Y),u.aspect=U/Y,u.fov=54,u.updateProjectionMatrix(),p?.tamanho(),g&&p&&a&&G(pi+6,pi+6)},Z=(U,Y)=>{let ee=u.near!==U||u.far!==Y;u.near=U,u.far=Y,ee&&u.updateProjectionMatrix()},J=(U,Y=1)=>{let ee=u.aspect,ce=ee>=.8?38:U==="G"?54:54+(Math.min(76,Math.atan(Math.tan(.335)/ee)*114.6)-54)*Y;Math.abs(ce-u.fov)>.001&&(u.fov=ce,u.updateProjectionMatrix())},ue={A(U,Y,ee){return Z(.2,1400),J("A",1-$r(2.4,3.3,U)),l.toneMappingExposure=.95,d.quadro(Math.min(U,Bs+.7),u,Y,ee),d},G(U,Y){Z(.01,60),J("G"),l.toneMappingExposure=1.05;let ee=U<$t-1?$r(jn-1.15,jn+.55,U):1-$r($t-.55,$t+1.5,U);return p.quadro(U<$t-1?ci(U-Bs,0,5.7):5.7,u,Y,U<$t?0:ci((U-$t)/(pi-$t)),Math.max(0,U-$t-.7),V,ee),p},M(U,Y,ee){return Z(.03,1200),J("M"),l.toneMappingExposure=.92,v.quadro(U-jn,u,Y,ee),v},N(U,Y,ee){return Z(.2,1400),J("N"),l.toneMappingExposure=.92,x.quadro(U-mi,u,Y,ee),x}},Re=[[Bs,.55,"A","G",1],[jn,.5,"G","M",0],[mi,la,"M","N",1],[$t,.5,"N","G",0]],N=U=>({A:d,G:p,M:v,N:x})[U];function D([U,Y,ee,ce,xe],Me,k,_e){let we=l.getDrawingBufferSize(new Ce),Oe=ci((Me-U+Y)/(2*Y));(!f.x||f.x.image.width!==we.x||f.x.image.height!==we.y)&&(f.x?.dispose(),f.x=new Co(we.x,we.y),f.m.uniforms.q.value=f.x);let le=ue[ee](Me,k,_e);xe&&(le.aviao.visible=!1),l.render(le.S,u),xe&&(le.aviao.visible=!0),l.copyFramebufferToTexture(f.x),l.clear();let pe=ue[ce](Me,k,_e);if(l.render(pe.S,u),f.m.uniforms.k.value=Oe,f.m.uniforms.a.value=u.aspect,l.render(f.s,u),xe){let Ge=l.shadowMap.autoUpdate,je=pe.S.background;pe.S.background=null,l.shadowMap.autoUpdate=!1,l.clearDepth(),u.layers.set(1),l.render(pe.S,u),u.layers.set(0),l.shadowMap.autoUpdate=Ge,pe.S.background=je}}function G(U,Y){let ee=u.aspect<.8;U<$t+.5&&(u.clearViewOffset(),l.setScissorTest(!1)),l.clear();let ce=Re.find(k=>Math.abs(U-k[0])<k[1]&&N(k[2])&&N(k[3]));if(ce)return D(ce,U,Y,ee);let xe=U<Bs||!p?"A":U>=jn&&U<mi&&v?"M":U>=mi&&U<$t&&x?"N":"G";if(!N(xe))return;let Me=ue[xe](U,Y,ee);xe==="G"&&U>=$t+.5&&Ae(),l.render(Me.S,u)}let ie=U=>U<Bs||!p?"A":U>=jn&&U<mi+la?"M":U>=mi+la&&U<$t?"N":"G";function ye(U,Y){{let ce=ie(U);ce!==y&&(y=ce,!m&&q[ce]!==h&&(h=q[ce],w=[],b=0,l.setPixelRatio(h),K()))}let ee=-1;for(let[ce,xe]of Bg)U>=ce&&(ee=xe);ee!==A&&(A=ee,t(ee)),G(U,Y),U>=(j||Ol)&&!C&&(C=!0,n(),setTimeout(()=>{m||(he(d),he(x),he(v),d=x=v=null)},2500))}let he=U=>U?.S.traverse(Y=>{Y.geometry?.dispose(),[].concat(Y.material||[]).forEach(ee=>{ee.map?.dispose(),ee.dispose()})});function Te(U){if(!g)return;if(M=requestAnimationFrame(Te),document.hidden){I=0;return}if(m)return;if(I||(S=U-_*1e3),I){let ee=U-I;if(ee>80&&(S+=ee-80),E=ee>130?E+Math.min(ee,400):Math.max(0,E-ee*2),E>3500&&_<Ol-1.6&&!C&&!window.__semMedida&&(E=-1e9,Pe.skip()),ee<700&&(w.push(ee),b+=ee,w.length>8&&b>1400)){let ce=w.sort((Me,k)=>Me-k)[w.length*.6|0];w=[],b=0;let xe=Math.min(1,O)*.66;ce>27&&h>xe?(q[y]=h=Math.max(xe,h*(ce>45?.74:.86)),l.setPixelRatio(h),K()):ce>40&&y==="M"&&v?.nivel(.5)}}if(I=U,_=(U-S)/1e3,(!re||C)&&_<$t){if(!Se)return;S=U-(pi+.7)*1e3,_=pi+.7}let Y=_>=Bs-.55&&_<jn&&!Se?Bs-.55:_>=jn-.5&&_<mi&&!We?jn-.5:_>=mi-la&&_<$t&&!Ie?mi-la:0;Y&&(S=U-Y*1e3,_=Y,fe+=.012),_>=Bs+.9&&Se&&!be&&_<jn&&de().catch(F),We&&!Q&&_>=jn+.9&&_<$t&&R().catch(F),ye(_,_+fe)}let De=new ni(64,64),L=()=>new Promise(U=>requestAnimationFrame(()=>setTimeout(U,0))),te=async(U,Y)=>{if(U.S.traverse(ce=>{ce.isLight&&ce.layers.enable(1)}),U.aviao?.traverse(ce=>ce.layers.enable(1)),await l.compileAsync(U.S,u),!g)return;await L();let ee=H;H=null,l.setScissorTest(!1),u.clearViewOffset();for(let ce of Y)ce(),l.setRenderTarget(De),l.render(U.S,u),l.setRenderTarget(null),await L();H=ee},ae=null,X=null,Q=null,be=null,Se=!1,Ie=!1,We=!1,$e=!1,B=null,T=new Promise(U=>B=U),ne=()=>X??=(async()=>{if(ae=ae||await u0(),!g)return;let U=t0(l,ae,c==="rio");for(let Y in ae)l.initTexture(ae[Y]);await te(U,[()=>{Z(.01,60),U.quadro(2,u,0)}]),g&&(p=U,p.tamanho(),Se=!0)})(),de=()=>be??=(async()=>{if(await Promise.all([ne(),f0("ESTATUA","estatua")]),await L(),!g)return;let U=h0(l,innerWidth<700,z),Y=ee=>()=>{Z(.03,1200),U.quadro(ee,u,0)};await te(U,[Y(1),Y(4),Y(9.5),Y(14.6),Y(17.5)]),g&&(v=U,We=!0)})(),R=()=>Q??=(async()=>{if(await de(),await L(),!g)return;let U=jd(l),Y=ee=>()=>{Z(.2,1400),U.quadro(ee,u,0,!1)};await te(U,[Y(1),Y(4)]),g&&(x=U,Ie=!0)})(),F=U=>{console.warn("abertura",U),C||(C=!0,n())};l.domElement.addEventListener("webglcontextlost",U=>{if(U.preventDefault(),!g)return;g=!1,console.warn("abertura: placa de v\xEDdeo reiniciou");let Y=C;C=!0,r(Y)});let q=z?{A:Math.min(O,.85),G:Math.min(O,1.15),M:Math.min(O,.72),N:Math.min(O,.85)}:{A:O,G:O,M:O,N:O};async function $(){if(window.__semMedida||a)return;let U=l.getContext(),Y=new Uint8Array(4),ee=_e=>{h=_e,l.setPixelRatio(_e),K()},ce=_e=>{_e(),U.readPixels(0,0,1,1,U.RGBA,U.UNSIGNED_BYTE,Y);let we=performance.now();return _e(),_e(),U.readPixels(0,0,1,1,U.RGBA,U.UNSIGNED_BYTE,Y),(performance.now()-we)/2},xe=async(_e,we,Oe)=>{let le=O*.5,pe=O*.85;ee(le);let Ge=ce(we);if(await L(),Ge>70)return q[_e]=Oe,Ge;ee(pe);let je=ce(we);await L();let vt=Math.max(.01,(je-Ge)/(pe*pe-le*le)),dt=Math.max(0,Ge-vt*le*le);return q[_e]=Math.min(O,Math.max(Oe,Math.sqrt(Math.max(0,13.5-dt)/vt))),dt},Me=Math.min(1,O)*.7,k=await xe("M",()=>G(jn+15,1),Me);k>11&&v&&v.nivel(k>20?.45:.7),await xe("N",()=>G(mi+3.6,1),Me),q.A=Math.min(O,Math.max(q.N*.95,Me)),q.G=Math.min(O,Math.max(q.N*1.25,Me)),ee(q.A)}let ge=(async()=>{let U=u0();if(U.catch(()=>{}),await Promise.allSettled([document.fonts?.load('700 100px "Exo 2"'),document.fonts?.load("500 40px Poppins")]),o)ae=await U,await ne();else{let Y=performance.now(),ee=innerWidth<700?14e3:13e3;i(.06);let ce=c==="rio"?i0(l):n0(l);if(await te(ce,[()=>{Z(.2,1400),ce.quadro(1,u,0)},()=>ce.quadro(3,u,0)]),!g)return;d=ce,i(.25);let xe=(async()=>{for(let[Me,k]of[[ne,.42],[de,.8],[R,.95]]){if(!g||!re)return;await Me(),i(k)}g&&re&&!$e&&(K(),await $()),i(1)})();xe.catch(F),await Promise.race([xe,T,new Promise(Me=>setTimeout(Me,Math.max(0,ee-performance.now()+Y)))]),re||await ne()}g&&(K(),$e=!0,_=o?pi+.7:0,I=0,S=performance.now()-(o?(pi+.7)*1e3:0),a?G(pi+6,pi+6):M=requestAnimationFrame(Te))})();ge.catch(F),addEventListener("resize",K);let Pe={FIM:Ol,pronto:ge,tudo:()=>ge.then(R),nitido(){let U=q.G;h<U&&(h=U,w=[],l.setPixelRatio(h),K())},skip(){if(!$e||!p){re=!1,B(),C||(C=!0,n());return}if(_<Ol-.6){let U=_<$t?pi-1.5:_;_=U,S=performance.now()-U*1e3,j=U+1.5}},janela(U){H=U,a&&p&&G(pi+6,pi+6)},gira(U){V=U},get cedo(){return!p},get _d(){return{R:l,A:d,G:p,N:x,M:v,cam:u}},seek(U){m=!0,_=U,ye(U,U)},dispose(){g=!1,cancelAnimationFrame(M),removeEventListener("resize",K),[d,p,x,v].forEach(he),l.dispose(),l.forceContextLoss(),l.domElement.remove()}};return Pe}return b0(zg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
